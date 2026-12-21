"use client";

import {
  backupStudyProgressOnce,
  getStudyProgress,
  mergeStudyProgressRows,
  writeStudyProgressCache,
  type StudyProgressChange,
  type StudyProgressMap,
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
 * - al guardar, el cambio se encola en IndexedDB y se sube en cuanto hay red;
 * - al abrir la app (y al volver la red) se sube lo pendiente, se lee la base y
 *   se junta con lo local: gana el avance mas avanzado de cada tema.
 *
 * Si la tabla no existe todavia o la red falla, no se pierde nada: lo local se
 * queda como esta y lo pendiente sigue en la cola para el siguiente intento.
 */

const TABLE = "study_progress";
const DEVICE_ID_KEY = "gsi-a2:device-id";
const FLUSH_DELAY_MS = 1500;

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

  scheduleFlush();
}

let flushTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleFlush(): void {
  if (typeof window === "undefined") return;

  if (flushTimer) clearTimeout(flushTimer);
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flushStudyProgressQueue().catch(() => undefined);
  }, FLUSH_DELAY_MS);
}

/**
 * Sube lo que haya en la cola. Lo que falla se queda en la cola: subir dos
 * veces la misma fila no hace nada, porque todo va con upsert por (perfil, tema).
 */
export async function flushStudyProgressQueue(): Promise<{ pushed: number; pending: number }> {
  const queue = await listProgressQueue().catch(() => []);

  if (!queue.length) return { pushed: 0, pending: 0 };
  if (!isOnline()) return { pushed: 0, pending: queue.length };

  let supabase;

  try {
    supabase = createBrowserSupabaseClient();
  } catch {
    return { pushed: 0, pending: queue.length };
  }

  const deviceId = getStudyDeviceId();
  const rows = queue.map((item) => ({
    user_id: item.profileId,
    topic_key: item.topicKey,
    status: item.status,
    page: item.page,
    updated_at: item.updatedAt,
    device_id: deviceId || null,
  }));

  const { error } = await supabase.from(TABLE).upsert(rows, { onConflict: "user_id,topic_key" });

  if (error) return { pushed: 0, pending: queue.length };

  await removeProgressRows(queue.map((item) => item.id)).catch(() => undefined);

  return { pushed: rows.length, pending: await countProgressQueue().catch(() => 0) };
}

async function syncOnce(profileId: string): Promise<StudyProgressSyncResult> {
  backupStudyProgressOnce(profileId);

  if (!isOnline()) {
    return {
      status: "offline",
      pulled: 0,
      pushed: 0,
      pending: await countProgressQueue().catch(() => 0),
    };
  }

  const flushed = await flushStudyProgressQueue();

  let supabase;

  try {
    supabase = createBrowserSupabaseClient();
  } catch {
    return { status: "unavailable", pulled: 0, pushed: flushed.pushed, pending: flushed.pending };
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select("topic_key,status,page,updated_at")
    .eq("user_id", profileId);

  if (error) {
    return { status: "unavailable", pulled: 0, pushed: flushed.pushed, pending: flushed.pending };
  }

  const remote = (data ?? []) as StudyProgressRow[];
  const local = getStudyProgress(profileId);
  const { merged, toPush } = mergeStudyProgressRows(local, remote);

  if (JSON.stringify(merged) !== JSON.stringify(local)) {
    writeStudyProgressCache(profileId, merged);
  }

  let pushed = flushed.pushed;

  if (toPush.length) {
    const deviceId = getStudyDeviceId();
    const { error: pushError } = await supabase
      .from(TABLE)
      .upsert(toDatabaseRows(profileId, toPush, deviceId), { onConflict: "user_id,topic_key" });

    if (!pushError) pushed += toPush.length;
  }

  return {
    status: "synced",
    pulled: remote.length,
    pushed,
    pending: await countProgressQueue().catch(() => 0),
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
