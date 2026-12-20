import {
  getReliableOfficialTopic,
  TEMARIO_OFICIAL,
} from "@/lib/officialTopics";

/**
 * Cuaderno de errores: los fallos reales del perfil, sacados de los intentos
 * guardados en los tests (una fila de `attempts` por pregunta y sesión).
 *
 * Reglas, tal cual se explican en la pantalla:
 * - Un fallo es una respuesta contestada y incorrecta. Un blanco no cuenta
 *   como fallo, pero tampoco es un acierto: rompe la racha.
 * - Una pregunta pasa a dominada cuando se acierta dos veces seguidas desde
 *   el último fallo. La fecha de dominada es la del segundo acierto.
 * - Si vuelve a fallar, regresa a pendiente y su racha empieza de cero.
 *
 * Nada de esto se guarda en una tabla aparte: se calcula de los intentos, así
 * que el cuaderno siempre coincide con el historial guardado.
 */

/** Zona horaria con la que se decide qué cae en "esta semana". */
export const NOTEBOOK_TIME_ZONE = "Europe/Madrid";

/** Aciertos seguidos tras el último fallo que dejan la pregunta dominada. */
export const NOTEBOOK_DOMINATED_STREAK = 2;

export type NotebookAttempt = {
  questionId: string;
  isCorrect: boolean;
  isBlank: boolean;
  answeredAt: string;
  selectedLetter: string | null;
  correctLetter: string | null;
};

export type NotebookStatus = "pending" | "dominated";

export type NotebookEntry = {
  questionId: string;
  topicKey: string;
  topicTitle: string;
  /** Veces contestada mal (los blancos no cuentan). */
  failCount: number;
  lastFailedAt: string;
  lastAttemptAt: string;
  /** Letra que marcó en el último fallo. */
  lastWrongLetter: string | null;
  correctLetter: string | null;
  /** Aciertos seguidos desde el último fallo (0 o 1 si sigue pendiente). */
  consecutiveCorrect: number;
  status: NotebookStatus;
  /** Fecha del segundo acierto seguido, cuando quedó dominada. */
  dominatedAt: string | null;
  attemptCount: number;
};

export type NotebookGroup = {
  topicKey: string;
  topicTitle: string;
  entries: NotebookEntry[];
};

export type NotebookSummary = {
  pendingCount: number;
  dominatedCount: number;
  dominatedThisWeekCount: number;
  /** Lunes de la semana en curso, como fecha local (YYYY-MM-DD). */
  weekStartKey: string;
  /** Fallos de preguntas sin tema oficial fiable: no se pueden agrupar ni testear. */
  excludedCount: number;
  /** Preguntas falladas que forman el cuaderno (pendientes + dominadas). */
  failureCount: number;
  lastFailedAt: string | null;
};

export type NotebookClassification = {
  topicKey: string;
  topicTitle: string;
};

export type NotebookClassifier = (
  questionId: string,
) => NotebookClassification | null;

export type BuildNotebookOptions = {
  now?: Date;
  timeZone?: string;
  /** Permite inyectar un clasificador en pruebas; por defecto usa el temario oficial. */
  classify?: NotebookClassifier;
  /** Sustituye la lista de temas para ordenar los grupos. */
  topicOrder?: readonly string[];
};

const defaultClassifier: NotebookClassifier = (questionId) => {
  const topic = getReliableOfficialTopic(questionId);
  return topic
    ? { topicKey: `${topic.bloque}.${topic.tema}`, topicTitle: topic.titulo }
    : null;
};

const defaultTopicOrder = TEMARIO_OFICIAL.map(
  (topic) => `${topic.bloque}.${topic.tema}`,
);

function parseTime(value: string): number {
  const time = Date.parse(value);
  return Number.isNaN(time) ? 0 : time;
}

/** Fecha local (YYYY-MM-DD) de un instante, en la zona indicada. */
export function formatDateKey(
  value: string | Date,
  timeZone: string = NOTEBOOK_TIME_ZONE,
): string {
  const date = typeof value === "string" ? new Date(value) : value;

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((item) => item.type === type)?.value ?? "";

  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** Lunes de la semana del instante dado, como fecha local (YYYY-MM-DD). */
export function getWeekStartKey(
  now: Date,
  timeZone: string = NOTEBOOK_TIME_ZONE,
): string {
  const todayKey = formatDateKey(now, timeZone);
  const [year, month, day] = todayKey.split("-").map(Number);

  if (!year || !month || !day) {
    return "";
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  const daysSinceMonday = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - daysSinceMonday);

  return date.toISOString().slice(0, 10);
}

function sortAttempts(attempts: NotebookAttempt[]): NotebookAttempt[] {
  return [...attempts].sort(
    (left, right) =>
      parseTime(left.answeredAt) - parseTime(right.answeredAt),
  );
}

type QuestionAnalysis = {
  failCount: number;
  lastFailedAt: string;
  lastAttemptAt: string;
  lastWrongLetter: string | null;
  correctLetter: string | null;
  consecutiveCorrect: number;
  dominatedAt: string | null;
  attemptCount: number;
};

/** Estado de una pregunta a partir de sus intentos, en orden. Null si nunca la falló. */
function analyseQuestion(
  attempts: NotebookAttempt[],
): QuestionAnalysis | null {
  const ordered = sortAttempts(attempts);
  let failCount = 0;
  let lastFailIndex = -1;

  ordered.forEach((attempt, index) => {
    if (!attempt.isBlank && !attempt.isCorrect) {
      failCount += 1;
      lastFailIndex = index;
    }
  });

  if (!failCount) {
    return null;
  }

  let consecutiveCorrect = 0;

  for (let index = lastFailIndex + 1; index < ordered.length; index += 1) {
    const attempt = ordered[index];
    consecutiveCorrect =
      !attempt.isBlank && attempt.isCorrect ? consecutiveCorrect + 1 : 0;
  }

  const lastFail = ordered[lastFailIndex];
  const dominated = consecutiveCorrect >= NOTEBOOK_DOMINATED_STREAK;
  const dominatedAttempt = dominated
    ? ordered[lastFailIndex + NOTEBOOK_DOMINATED_STREAK]
    : null;

  return {
    failCount,
    lastFailedAt: lastFail.answeredAt,
    lastAttemptAt: ordered[ordered.length - 1].answeredAt,
    lastWrongLetter: lastFail.selectedLetter,
    correctLetter: lastFail.correctLetter,
    consecutiveCorrect,
    dominatedAt: dominatedAttempt ? dominatedAttempt.answeredAt : null,
    attemptCount: ordered.length,
  };
}

function sortEntriesForStudy(entries: NotebookEntry[]): NotebookEntry[] {
  return [...entries].sort((left, right) => {
    if (right.failCount !== left.failCount) {
      return right.failCount - left.failCount;
    }

    const byLastFailure =
      parseTime(right.lastFailedAt) - parseTime(left.lastFailedAt);

    return byLastFailure !== 0
      ? byLastFailure
      : left.questionId.localeCompare(right.questionId);
  });
}

export type ErrorNotebook = {
  entries: NotebookEntry[];
  groups: NotebookGroup[];
  summary: NotebookSummary;
};

/**
 * Construye el cuaderno completo a partir de los intentos del perfil.
 *
 * Los intentos de preguntas sin tema oficial fiable no se agrupan: se cuentan
 * aparte para poder avisar en la pantalla en vez de inventarles un tema.
 */
export function buildErrorNotebook(
  attempts: NotebookAttempt[],
  options: BuildNotebookOptions = {},
): ErrorNotebook {
  const now = options.now ?? new Date();
  const timeZone = options.timeZone ?? NOTEBOOK_TIME_ZONE;
  const classify = options.classify ?? defaultClassifier;
  const topicOrder = options.topicOrder ?? defaultTopicOrder;
  const orderIndex = new Map(topicOrder.map((key, index) => [key, index]));

  const attemptsByQuestion = new Map<string, NotebookAttempt[]>();

  for (const attempt of attempts) {
    const current = attemptsByQuestion.get(attempt.questionId);

    if (current) {
      current.push(attempt);
    } else {
      attemptsByQuestion.set(attempt.questionId, [attempt]);
    }
  }

  const entries: NotebookEntry[] = [];
  let excludedCount = 0;

  for (const [questionId, questionAttempts] of attemptsByQuestion) {
    const analysis = analyseQuestion(questionAttempts);

    if (!analysis) {
      continue;
    }

    const classification = classify(questionId);

    if (!classification) {
      excludedCount += 1;
      continue;
    }

    entries.push({
      questionId,
      topicKey: classification.topicKey,
      topicTitle: classification.topicTitle,
      failCount: analysis.failCount,
      lastFailedAt: analysis.lastFailedAt,
      lastAttemptAt: analysis.lastAttemptAt,
      lastWrongLetter: analysis.lastWrongLetter,
      correctLetter: analysis.correctLetter,
      consecutiveCorrect: analysis.consecutiveCorrect,
      status:
        analysis.consecutiveCorrect >= NOTEBOOK_DOMINATED_STREAK
          ? "dominated"
          : "pending",
      dominatedAt: analysis.dominatedAt,
      attemptCount: analysis.attemptCount,
    });
  }

  const groupsByTopic = new Map<string, NotebookGroup>();

  for (const entry of entries) {
    const group = groupsByTopic.get(entry.topicKey);

    if (group) {
      group.entries.push(entry);
    } else {
      groupsByTopic.set(entry.topicKey, {
        topicKey: entry.topicKey,
        topicTitle: entry.topicTitle,
        entries: [entry],
      });
    }
  }

  const groups = [...groupsByTopic.values()]
    .map((group) => ({
      ...group,
      entries: sortEntriesForStudy(group.entries),
    }))
    .sort((left, right) => {
      const leftIndex = orderIndex.get(left.topicKey) ?? Number.MAX_SAFE_INTEGER;
      const rightIndex =
        orderIndex.get(right.topicKey) ?? Number.MAX_SAFE_INTEGER;

      return leftIndex !== rightIndex
        ? leftIndex - rightIndex
        : left.topicKey.localeCompare(right.topicKey);
    });

  const weekStartKey = getWeekStartKey(now, timeZone);
  const pending = entries.filter((entry) => entry.status === "pending");
  const dominated = entries.filter((entry) => entry.status === "dominated");
  const dominatedThisWeek = dominated.filter((entry) => {
    if (!entry.dominatedAt) {
      return false;
    }

    return formatDateKey(entry.dominatedAt, timeZone) >= weekStartKey;
  });
  const lastFailedAt = entries.reduce<string | null>((latest, entry) => {
    if (!latest) {
      return entry.lastFailedAt;
    }

    return parseTime(entry.lastFailedAt) > parseTime(latest)
      ? entry.lastFailedAt
      : latest;
  }, null);

  return {
    entries,
    groups,
    summary: {
      pendingCount: pending.length,
      dominatedCount: dominated.length,
      dominatedThisWeekCount: dominatedThisWeek.length,
      weekStartKey,
      excludedCount,
      failureCount: entries.length,
      lastFailedAt,
    },
  };
}

/** Pendientes ordenadas de más fallada a menos fallada. */
export function selectPendingReviewIds(
  entries: NotebookEntry[],
  limit: number,
): string[] {
  return sortEntriesForStudy(
    entries.filter((entry) => entry.status === "pending"),
  )
    .slice(0, Math.max(0, Math.trunc(limit)))
    .map((entry) => entry.questionId);
}
