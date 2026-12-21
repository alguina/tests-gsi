import type { TemaOficial } from "@/lib/officialTopics";

export type StudyTopicStatus = "not-started" | "in-progress" | "completed";

export type StudyTopicProgress = {
  status: Exclude<StudyTopicStatus, "not-started">;
  page: number;
  updatedAt: string;
};

export type StudyProgressMap = Record<string, StudyTopicProgress>;

const STORAGE_PREFIX = "gsi-a2:study-progress:v1";
const BACKUP_PREFIX = "gsi-a2:study-progress:v1-backup";
export const STUDY_PROGRESS_EVENT = "gsi-a2:study-progress";

export function topicKey(topic: Pick<TemaOficial, "bloque" | "tema">): string {
  return `${topic.bloque}.${topic.tema}`;
}

export type StudyPdfEdition = "long" | "short" | "preguntas";

export function studyPdfPath(
  topic: Pick<TemaOficial, "bloque" | "tema">,
  edition: StudyPdfEdition,
): string {
  const number = String(topic.tema).padStart(2, "0");
  if (edition === "preguntas") {
    return `/study/preguntas/${topic.bloque}_${number}_Preguntas.pdf`;
  }
  const suffix = edition === "long" ? "larga" : "corta";
  return `/study/${edition}/${topic.bloque}_${number}_Version_${suffix}.pdf`;
}

export function studyProgressStorageKey(profileId: string): string {
  return `${STORAGE_PREFIX}:${profileId}`;
}

/** Copia del avance que tenia este navegador antes de sincronizar con la base. */
export function studyProgressBackupKey(profileId: string): string {
  return `${BACKUP_PREFIX}:${profileId}`;
}

function readRaw(profileId: string): string | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(studyProgressStorageKey(profileId));
  } catch {
    return null;
  }
}

export function parseStudyProgress(value: string | null): StudyProgressMap {
  if (!value) return {};

  try {
    const parsed = JSON.parse(value) as Record<string, Partial<StudyTopicProgress>>;
    const result: StudyProgressMap = {};

    for (const [key, item] of Object.entries(parsed)) {
      if (item.status !== "in-progress" && item.status !== "completed") continue;
      result[key] = {
        status: item.status,
        page: Math.max(1, Math.trunc(Number(item.page) || 1)),
        updatedAt:
          typeof item.updatedAt === "string" ? item.updatedAt : new Date(0).toISOString(),
      };
    }

    return result;
  } catch {
    return {};
  }
}

export function getStudyProgress(profileId: string): StudyProgressMap {
  return parseStudyProgress(readRaw(profileId));
}

/**
 * Guarda el avance del perfil. Devuelve false si el navegador no deja escribir
 * (modo privado, almacenamiento lleno o bloqueado), para que la pantalla pueda
 * avisar en vez de fallar en silencio.
 *
 * El avance se queda en localStorage como copia local (asi la app funciona sin
 * conexion y pinta al instante) y ademas se encola para la base, que es lo que
 * comparten el Mac y el iPhone.
 */
export function saveStudyProgress(profileId: string, progress: StudyProgressMap): boolean {
  const previous = getStudyProgress(profileId);

  if (!writeStudyProgressCache(profileId, progress)) {
    return false;
  }

  const changes = diffStudyProgress(previous, progress);

  if (changes.length) {
    void import("@/lib/studyProgressSync")
      .then((sync) => sync.enqueueStudyProgressChanges(profileId, changes))
      .catch(() => undefined);
  }

  return true;
}

/**
 * Escribe la copia local y avisa a las pantallas, sin encolar nada: lo usa la
 * sincronizacion al dejar en el navegador lo que ya esta en la base.
 */
export function writeStudyProgressCache(
  profileId: string,
  progress: StudyProgressMap,
): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(studyProgressStorageKey(profileId), JSON.stringify(progress));
  } catch {
    return false;
  }

  window.dispatchEvent(new CustomEvent(STUDY_PROGRESS_EVENT, { detail: { profileId } }));
  return true;
}

/**
 * Copia el avance que ya tenia este navegador a una clave aparte, una sola vez.
 * La clave de siempre no se borra nunca: sigue siendo la copia local.
 */
export function backupStudyProgressOnce(profileId: string): void {
  if (typeof window === "undefined" || !profileId) return;

  try {
    const backupKey = studyProgressBackupKey(profileId);
    if (window.localStorage.getItem(backupKey) !== null) return;

    const raw = window.localStorage.getItem(studyProgressStorageKey(profileId));
    if (raw === null) return;

    window.localStorage.setItem(backupKey, raw);
  } catch {
    // Sin copia no se toca nada mas: el avance sigue donde estaba.
  }
}

/**
 * Deja un tema como no empezado, en la pagina 1, sin tocar el resto de temas
 * del perfil ni nada fuera del progreso de lectura.
 */
export function resetStudyTopicProgress(progress: StudyProgressMap, key: string): StudyProgressMap {
  const next = { ...progress };
  delete next[key];
  return next;
}

export function updateStudyTopicProgress(
  progress: StudyProgressMap,
  key: string,
  update: Partial<Pick<StudyTopicProgress, "status" | "page">>,
  now: Date = new Date(),
): StudyProgressMap {
  const current = progress[key];
  return {
    ...progress,
    [key]: {
      status: update.status ?? current?.status ?? "in-progress",
      page: Math.max(1, Math.trunc(update.page ?? current?.page ?? 1)),
      updatedAt: now.toISOString(),
    },
  };
}

// ---------------------------------------------------------------------------
// Sincronizacion con la base
// ---------------------------------------------------------------------------

/** Una fila de la tabla `study_progress`. */
export type StudyProgressRow = {
  topic_key: string;
  status: StudyTopicStatus;
  page: number;
  updated_at: string;
};

export type StudyProgressChange = StudyProgressRow;

function statusRank(status: StudyTopicStatus): number {
  if (status === "completed") return 2;
  if (status === "in-progress") return 1;
  return 0;
}

function timeOf(value: string): number {
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : 0;
}

export function isNewer(candidate: string, reference: string): boolean {
  return timeOf(candidate) > timeOf(reference);
}

/** Cual de los dos avances esta mas avanzado: completado manda, luego la pagina. */
export function compareAdvance(a: StudyProgressRow, b: StudyProgressRow): number {
  const rank = statusRank(a.status) - statusRank(b.status);
  if (rank !== 0) return rank;
  return a.page - b.page;
}

function toRow(key: string, progress: StudyTopicProgress): StudyProgressRow {
  return {
    topic_key: key,
    status: progress.status,
    page: progress.page,
    updated_at: progress.updatedAt,
  };
}

export function studyProgressFromRow(row: StudyProgressRow): StudyTopicProgress {
  return {
    status: row.status === "completed" ? "completed" : "in-progress",
    page: Math.max(1, Math.trunc(Number(row.page)) || 1),
    updatedAt: row.updated_at,
  };
}

/**
 * Junta lo que tiene este navegador con lo que hay en la base, tema por tema.
 *
 * Gana el avance mas avanzado (completado antes que en curso, y dentro de eso
 * la pagina mas alta), que es el criterio de Alex: lo valido es lo del Mac, y
 * lo del iPhone solo rellena los temas que en el Mac no existan. Un reinicio
 * hecho en otro aparato manda solo si es posterior al avance local.
 *
 * Devuelve el mapa que debe quedar en el navegador y las filas que hay que
 * subir porque el navegador va por delante de la base.
 */
export function mergeStudyProgressRows(
  local: StudyProgressMap,
  remote: StudyProgressRow[],
): { merged: StudyProgressMap; toPush: StudyProgressRow[] } {
  const remoteByKey = new Map<string, StudyProgressRow>();
  for (const row of remote) {
    remoteByKey.set(row.topic_key, row);
  }

  const merged: StudyProgressMap = {};
  const toPush: StudyProgressRow[] = [];
  const keys = new Set([...Object.keys(local), ...remoteByKey.keys()]);

  for (const key of keys) {
    const localEntry = local[key];
    const remoteRow = remoteByKey.get(key);

    if (!localEntry) {
      if (!remoteRow || remoteRow.status === "not-started") continue;
      merged[key] = studyProgressFromRow(remoteRow);
      continue;
    }

    if (!remoteRow) {
      merged[key] = localEntry;
      toPush.push(toRow(key, localEntry));
      continue;
    }

    if (remoteRow.status === "not-started") {
      if (isNewer(remoteRow.updated_at, localEntry.updatedAt)) continue;
      merged[key] = localEntry;
      toPush.push(toRow(key, localEntry));
      continue;
    }

    const localRow = toRow(key, localEntry);
    const order = compareAdvance(localRow, remoteRow);

    if (order > 0) {
      merged[key] = localEntry;
      toPush.push(localRow);
      continue;
    }

    if (order < 0) {
      merged[key] = studyProgressFromRow(remoteRow);
      continue;
    }

    merged[key] = isNewer(localEntry.updatedAt, remoteRow.updated_at)
      ? localEntry
      : studyProgressFromRow(remoteRow);
  }

  return { merged, toPush };
}

/**
 * Cambios que hay que subir desde un guardado local: los temas que aparecen o
 * cambian, y como lapida los que desaparecen (reiniciar un tema).
 */
export function diffStudyProgress(
  previous: StudyProgressMap,
  next: StudyProgressMap,
  now: Date = new Date(),
): StudyProgressChange[] {
  const changes: StudyProgressChange[] = [];
  const nowIso = now.toISOString();

  for (const [key, value] of Object.entries(next)) {
    const before = previous[key];
    if (before && before.status === value.status && before.page === value.page) continue;

    changes.push({
      topic_key: key,
      status: value.status,
      page: value.page,
      updated_at: value.updatedAt || nowIso,
    });
  }

  for (const key of Object.keys(previous)) {
    if (next[key]) continue;
    changes.push({ topic_key: key, status: "not-started", page: 1, updated_at: nowIso });
  }

  return changes;
}
