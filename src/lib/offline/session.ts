"use client";

import {
  getQuestionsByIds,
  enqueueSession,
  listQuestionKeys,
  listQuestionKeysByTopic,
  getQuestion,
} from "@/lib/offline/idb";
import { buildSessionUpload, gradeTest, toTestQuestion } from "@/lib/offline/grading";
import {
  pickRandomQuestions,
  pickTopicQuestions,
} from "@/lib/offline/selection";
import { syncOfflineQueueOnce } from "@/lib/offline/sync";
import type { OfflineQuestion } from "@/lib/offline/types";
import { isOriginalPracticeQuestion } from "@/lib/originalPractice";
import {
  createInitialDraftState,
  type TestDraftState,
} from "@/lib/testDraft";
import type {
  StartedTestSession,
  TestQuestion,
  TestResult,
  TestSelection,
} from "@/lib/testSession";

/** Mismos valores que usa el servidor, sin arrastrar su modulo aqui. */
const MODE_RANDOM = "random";
const MODE_OFFICIAL_TOPIC = "official_topic";

/**
 * Test sin red, de principio a fin en el navegador.
 *
 * Las preguntas salen de la copia local, la correccion es la misma cuenta que
 * hace el servidor y el resultado se guarda en la cola para subirlo cuando
 * vuelva la conexion. El id de sesion se genera aqui, asi que la subida
 * posterior es idempotente.
 */

export type OfflineStartInput = {
  mode: "random" | "official-topic";
  count: number;
  topics?: string[];
  originalOnly?: boolean;
  userId: string;
};

export type OfflineSessionHandle = StartedTestSession & {
  offline: true;
  startedAt: string;
};

function newSessionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  // Reserva para navegadores viejos: uuid v4 a mano.
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

async function loadPool(topics?: string[]): Promise<OfflineQuestion[]> {
  if (topics?.length) {
    const keys = [...new Set(topics.map((topic) => topic.trim()).filter(Boolean))];
    const perTopic = await Promise.all(keys.map((key) => listQuestionKeysByTopic(key)));
    return getQuestionsByIds([...new Set(perTopic.flat())]);
  }

  const keys = await listQuestionKeys();
  return getQuestionsByIds(keys);
}

export async function startOfflineTestSession({
  mode,
  count,
  topics,
  originalOnly = false,
  userId,
}: OfflineStartInput): Promise<OfflineSessionHandle> {
  if (!Number.isInteger(count) || count <= 0) {
    throw new Error("INVALID_QUESTION_COUNT");
  }

  const loaded = await loadPool(mode === "official-topic" ? topics : undefined);
  const pool = originalOnly ? loaded.filter((question) => isOriginalPracticeQuestion(question.id)) : loaded;

  const picked =
    mode === "official-topic"
      ? pickTopicQuestions(pool, { topics: topics ?? [], count })
      : pickRandomQuestions(pool, count);

  if (!picked.length) {
    throw new Error(
      mode === "official-topic" ? "NO_TOPIC_QUESTIONS" : "NO_QUESTIONS_AVAILABLE",
    );
  }

  if (mode === "official-topic" && topics?.length) {
    const missing = topics.some(
      (topic) => !picked.some((question) => question.topic === topic),
    );

    if (missing && picked.length < count) {
      // Un tema sin preguntas guardadas: mejor avisar que servir otro tema.
      throw new Error("NO_TOPIC_QUESTIONS");
    }
  }

  const questions: TestQuestion[] = picked.map(toTestQuestion);
  const sessionId = newSessionId();
  const startedAt = new Date().toISOString();
  const keys = mode === "official-topic" ? (topics ?? []) : [];

  const draft: TestDraftState = createInitialDraftState(
    questions.map((question) => question.id),
  );
  draft.startedAt = startedAt;

  if (keys.length) {
    draft.config = {
      officialTopic: keys.length === 1 ? keys[0] : undefined,
      officialTopics: keys,
      officialTopicConfidence: "alta",
      ...(originalOnly ? { officialTopicOrigin: "original" as const } : {}),
    };
  }

  const title =
    mode === "official-topic"
      ? `${originalOnly ? "Banco propio · " : ""}BOE ${keys.join(", ")} (sin conexión, ${questions.length})`
      : `Random test (${questions.length})`;

  return {
    offline: true,
    sessionId,
    questions,
    mode: mode === "official-topic" ? MODE_OFFICIAL_TOPIC : MODE_RANDOM,
    title,
    draft,
    startedAt,
  };
}

export type OfflineSubmitInput = {
  sessionId: string;
  mode: string;
  title: string | null;
  questions: TestQuestion[];
  selections: TestSelection[];
  userId: string;
  startedAt: string;
  durationSeconds?: number | null;
};

export type OfflineSubmitResult = {
  result: TestResult;
  queued: boolean;
  pending: number;
};

export async function submitOfflineTestSession({
  sessionId,
  mode,
  title,
  questions,
  selections,
  userId,
  startedAt,
  durationSeconds = null,
}: OfflineSubmitInput): Promise<OfflineSubmitResult> {
  const result = gradeTest({
    sessionId,
    mode,
    title,
    questions,
    selections,
    durationSeconds,
  });

  const upload = buildSessionUpload({
    sessionId,
    userId,
    mode,
    title,
    result,
    startedAt,
    selectionReason: "offline",
  });

  await enqueueSession(upload);

  // Si en este momento ya hay red, se sube sin esperar a nada.
  const sync = await syncOfflineQueueOnce();

  return { result, queued: sync.pending > 0, pending: sync.pending };
}

/** Explicaciones guardadas, para poder abrir "Ver explicación" sin red. */
export async function getOfflineExplanations(
  questionIds: string[],
): Promise<Record<string, OfflineQuestion["explanation"]>> {
  const entries = await Promise.all(
    questionIds.map(async (id) => {
      const question = await getQuestion(id);
      return [id, question?.explanation] as const;
    }),
  );

  const result: Record<string, NonNullable<OfflineQuestion["explanation"]>> = {};

  for (const [id, explanation] of entries) {
    if (explanation) {
      result[id] = explanation;
    }
  }

  return result;
}
