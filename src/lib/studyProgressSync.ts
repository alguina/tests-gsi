"use client";

import {
  backupStudyProgressOnce,
  getStudyProgress,
  isNewer,
  mergeStudyProgressRows,
  studyProgressFromRow,
  writeStudyProgressCache,
  type StudyProgressChange,
  type StudyProgressMap,
  type StudyProgressMergeMode,
  type StudyProgressRow,
} from "@/lib/studyProgress";
import {
  countProgressQueue,
  enqueueProgressRows,
  listProgressQueue,
  removeProgressRows,
} from "@/lib/offline/idb";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

/**
 * Avance de lectura compartido entre dispositivos.
 *
 * El avance se guarda en la base por perfil (`study_progress`), asi que el Mac
 * y el iPhone ven lo mismo. La copia del navegador (localStorage) sigue siendo
 * la que pinta la pantalla y la que funciona sin conexion:
 *
 * - al guardar, el cambio se encola en IndexedDB (sobrevive a cerrar la app);
 * - al abrir la app, al volver la red y al volver a la pestana se lee la base,
 *   se junta con lo local y se sube solo lo que la base no tiene.
 *
 * La primera vez que un aparato sincroniza un perfil, la base manda: el primero
 * que abre la app la siembra con su avance y el otro solo rellena los temas que
 * falten, sin pisar nada de lo que ya hay. Asi lo del Mac es lo valido y el
 * iPhone solo aporta lo que alli no exista. A partir de ahi manda la fecha del
 * ultimo cambio.
 *
 * Lo que se sube se compara antes con la base: un aparato que estuvo sin
 * conexion no puede pisar con su pagina vieja una pagina mas avanzada que otro
 * aparato ya habia subido.
 *
 * Si la tabla no existe todavia o la red falla, no se pierde nada: lo local se
 * queda como esta y lo pendiente sigue en la cola para el siguiente intento.
 */

const TABLE = "study_progress";
const DEVICE_ID_KEY = "gsi-a2:device-id";
const MIGRATED_PREFIX = "gsi-a2:study-progress-migrated";
const FLUSH_DELAY_MS = 2000;

export type StudyProgressSyncStatus = "synced" | "offline" | "unavailable" | "skipped";

export type StudyProgressSyncResult = {
  status: StudyProgressSyncStatus;
  pulled: number;
  pushed: number;
  pending: number;
};

function isOnline(): boolean {
  return typeof navigator === "undefined" ? true : navigator.onLine;
}

/** Identificador de este aparato, solo para saber quien escribio cada fila. */
export function getStudyDeviceId(): string {
  if (typeof window === "undefined") return "";

  try {
    const existing = window.localStorage.getItem(DEVICE_ID_KEY);
    if (existing) return existing;

    const created = window.crypto?.randomUUID?.() ?? `device-${Date.now()}`;
    window.localStorage.setItem(DEVICE_ID_KEY, created);
    return created;
  } catch {
    return "";
  }
}

function toDatabaseRows(
  profileId: string,
  rows: StudyProgressRow[],
  deviceId: string,
): Record<string, unknown>[] {
  return rows.map((row) => ({
    user_id: profileId,
    topic_key: row.topic_key,
    status: row.status,
    page: row.page,
    updated_at: row.updated_at,
    device_id: deviceId || null,
  }));
}

/**
 * Si este aparato ya paso su primera migracion para el perfil. Antes de eso la
 * base manda (el primero que abre la siembra, el otro solo rellena huecos).
 */
export function hasMigratedStudyProgress(profileId: string): boolean {
  if (typeof window === "undefined") return false;

  try {
    return window.localStorage.getItem(`${MIGRATED_PREFIX}:${profileId}`) !== null;
  } catch {
    return false;
  }
}

function markStudyProgressMigrated(profileId: string): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(`${MIGRATED_PREFIX}:${profileId}`, new Date().toISOString());
  } catch {
    // Sin marca, el siguiente arranque vuelve a hacer la migracion: no rompe nada.
  }
}

/**
 * Si un cambio local debe subirse o si la base manda.
 *
 * En la primera migracion solo se sube lo que la base no tiene. Despues manda
 * la fecha del ultimo cambio.
 */
export function shouldPush(
  change: StudyProgressRow,
  remote: StudyProgressRow | undefined,
  mode: StudyProgressMergeMode = "normal",
): boolean {
  if (!remote) return true;
  if (mode === "migration") return false;

  return isNewer(change.updated_at, remote.updated_at);
}

/** Guarda en la cola los cambios de un guardado local y programa la subida. */
export async function enqueueStudyProgressChanges(
  profileId: string,
  changes: StudyProgressChange[],
): Promise<void> {
  if (!profileId || !changes.length) return;

  try {
    await enqueueProgressRows(
      changes.map((change) => ({
        id: `${profileId}:${change.topic_key}`,
        profileId,
        topicKey: change.topic_key,
        status: change.status,
        page: change.page,
        updatedAt: change.updated_at,
      })),
    );
  } catch {
    return;
  }

  scheduleSync(profileId);
}

const syncTimers = new Map<string, ReturnType<typeof setTimeout>>();

function scheduleSync(profileId: string): void {
  if (typeof window === "undefined") return;

  const previous = syncTimers.get(profileId);
  if (previous) clearTimeout(previous);

  syncTimers.set(
    profileId,
    setTimeout(() => {
      syncTimers.delete(profileId);
      void syncStudyProgressOnce(profileId).catch(() => undefined);
    }, FLUSH_DELAY_MS),
  );
}

async function syncOnce(profileId: string): Promise<StudyProgressSyncResult> {
  backupStudyProgressOnce(profileId);

  const queued = await listProgressQueue().catch(() => []);
  const pending = queued.length;

  if (!isOnline()) {
    return { status: "offline", pulled: 0, pushed: 0, pending };
  }

  let supabase;

  try {
    supabase = createBrowserSupabaseClient();
  } catch {
    return { status: "unavailable", pulled: 0, pushed: 0, pending };
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select("topic_key,status,page,updated_at")
    .eq("user_id", profileId);

  if (error) {
    return { status: "unavailable", pulled: 0, pushed: 0, pending };
  }

  const remote = (data ?? []) as StudyProgressRow[];
  const remoteByKey = new Map<string, StudyProgressRow>();
  for (const row of remote) remoteByKey.set(row.topic_key, row);

  const mode: StudyProgressMergeMode = hasMigratedStudyProgress(profileId) ? "normal" : "migration";
  const local = getStudyProgress(profileId);
  const { merged, toPush } = mergeStudyProgressRows(local, remote, mode);

  // Lo que se manda: lo que el navegador tiene por delante de la base, mas los
  // cambios que quedaron en la cola (los reinicios solo viven ahi).
  const candidates = new Map<string, StudyProgressRow>();
  for (const item of queued) {
    candidates.set(item.topicKey, {
      topic_key: item.topicKey,
      status: item.status,
      page: item.page,
      updated_at: item.updatedAt,
    });
  }
  for (const row of toPush) {
    candidates.set(row.topic_key, row);
  }

  const rows = [...candidates.values()].filter((row) =>
    shouldPush(row, remoteByKey.get(row.topic_key), mode),
  );
  const settledIds = queued
    .filter((item) => candidates.has(item.topicKey))
    .map((item) => item.id);

  let pushed = 0;

  if (rows.length) {
    const deviceId = getStudyDeviceId();
    const { error: pushError } = await supabase
      .from(TABLE)
      .upsert(toDatabaseRows(profileId, rows, deviceId), { onConflict: "user_id,topic_key" });

    if (pushError) {
      return { status: "unavailable", pulled: remote.length, pushed: 0, pending };
    }

    pushed = rows.length;

    // Lo que se acaba de subir es lo que vale aqui tambien: un reinicio borra el
    // tema del navegador en el mismo paso, sin esperar a la siguiente vuelta.
    for (const row of rows) {
      if (row.status === "not-started") {
        delete merged[row.topic_key];
      } else {
        merged[row.topic_key] = studyProgressFromRow(row);
      }
    }
  }

  if (JSON.stringify(merged) !== JSON.stringify(local)) {
    writeStudyProgressCache(profileId, merged);
  }

  // La cola se vacia cuando la base ya tiene la decision (subida o descartada
  // por estar por detras de lo que ya habia).
  if (settledIds.length) {
    await removeProgressRows(settledIds).catch(() => undefined);
  }

  if (mode === "migration") {
    markStudyProgressMigrated(profileId);
  }

  return {
    status: "synced",
    pulled: remote.length,
    pushed,
    pending: await countProgressQueue().catch(() => Math.max(0, pending - settledIds.length)),
  };
}

const inFlight = new Map<string, Promise<StudyProgressSyncResult>>();

/** Una sola sincronizacion a la vez por perfil. */
export function syncStudyProgressOnce(profileId: string): Promise<StudyProgressSyncResult> {
  if (!profileId) {
    return Promise.resolve({ status: "skipped", pulled: 0, pushed: 0, pending: 0 });
  }

  const running = inFlight.get(profileId);
  if (running) return running;

  const run = syncOnce(profileId)
    .catch((): StudyProgressSyncResult => ({ status: "unavailable", pulled: 0, pushed: 0, pending: 0 }))
    .finally(() => inFlight.delete(profileId));

  inFlight.set(profileId, run);
  return run;
}

/** Lo que queda por subir de este perfil, para poder avisar en pantalla. */
export async function countPendingStudyProgress(profileId: string): Promise<number> {
  const queue = await listProgressQueue().catch(() => []);
  return queue.filter((item) => item.profileId === profileId).length;
}

export type { StudyProgressMap };
