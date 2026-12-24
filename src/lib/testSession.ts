import { DEFAULT_USER_ID } from "@/lib/currentUser";
import {
  createInitialDraftState,
  MAX_ALL_QUESTIONS_CAP,
  type TestDraftState,
} from "@/lib/testDraft";
import {
  countExplainedQuestions,
  selectExplainedQuestionIds,
} from "@/lib/questionExplanations";
import { logServerEvent } from "@/lib/server/logger";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getReliableOfficialTopic, TEMARIO_OFICIAL } from "@/lib/officialTopics";
import { getServedQuestionIds } from "@/lib/questionEligibility";
import { isOriginalPracticeQuestion } from "@/lib/originalPractice";
import { allocateQuotas, type RepartoBloques } from "@/lib/randomTestSelection";
import { visibleOptions } from "@/lib/answerOptions";
import { selectPendingReviewIds } from "@/lib/errorNotebook";
import { loadNotebookEntries } from "@/lib/errorNotebookServer";

export const TEST_QUESTION_COUNTS = [10, 25, 50, 100] as const;
export const FAILED_QUESTION_COUNTS = [10, 25, "all"] as const;
export const EXPLAINED_QUESTION_COUNTS = [5, 8, 10, "all"] as const;
export const TEST_MODE_RANDOM = "random" as const;
export const TEST_MODE_FAILED = "failed_questions" as const;
export const TEST_MODE_RECOMMENDED = "recommended" as const;
export const TEST_MODE_EXPLAINED = "explained" as const;
export const TEST_MODE_EXAM = "exam_simulation" as const;
export const TEST_MODE_OFFICIAL_TOPIC = "official_topic" as const;

export function isGeneralTrainingMode(mode: string): boolean {
  return mode !== TEST_MODE_EXAM && mode !== TEST_MODE_OFFICIAL_TOPIC;
}

export const EXAM_QUESTION_COUNTS = [50, 100] as const;
export const EXAM_TIME_LIMITS_MINUTES = [60, 90, 120] as const;
export const EXAM_DEFAULT_QUESTION_COUNT = 100;
export const EXAM_DEFAULT_TIME_LIMIT_SECONDS = 120 * 60;

export type TestAnswer = {
  id: string;
  letter: string;
  text: string;
  isCorrect: boolean;
};

export type TestQuestion = {
  id: string;
  text: string;
  block: string | null;
  topic: string | null;
  year: string | null;
  exam: string | null;
  answers: TestAnswer[];
};

export type TestSelection = {
  questionId: string;
  selectedLetter: string | null;
};

export type TestQuestionResult = {
  questionId: string;
  text: string;
  metadata: string;
  selectedLetter: string | null;
  correctLetter: string;
  isCorrect: boolean;
  isBlank: boolean;
  answers: TestAnswer[];
};

export type TestResult = {
  sessionId: string;
  mode: string;
  title: string | null;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netScore: number;
  accuracyPercent: number | null;
  questions: TestQuestionResult[];
  durationSeconds?: number | null;
  timeLimitSeconds?: number | null;
  normalizedNetScore?: number | null;
};

export type ExamTopicBreakdown = {
  topic: string;
  topicTitle: string | null;
  correct: number;
  wrong: number;
  blank: number;
  accuracy: number | null;
};

export type ExamSimulationComparison = {
  sessionId: string;
  completedAt: string;
  netScore: number;
  normalizedNetScore: number | null;
  durationSeconds: number | null;
};

export type ExamTestResult = TestResult & {
  durationSeconds: number | null;
  timeLimitSeconds: number | null;
  normalizedNetScore: number | null;
  previousSimulations: ExamSimulationComparison[];
  topicBreakdown: ExamTopicBreakdown[];
};

export type StartedTestSession = {
  draft?: TestDraftState;
  sessionId: string;
  questions: TestQuestion[];
  mode?: string;
  title?: string | null;
};

export type ResumedTestSession = StartedTestSession & {
  draft: TestDraftState;
  timeLimitSeconds?: number | null;
  startedAt?: string;
};

export type InProgressSession = {
  id: string;
  mode: string;
  title: string | null;
  totalQuestions: number;
  startedAt: string;
  lastActivityAt: string | null;
  answeredCount: number;
  timeLimitSeconds?: number | null;
};

type DbQuestionRow = {
  id: string;
  text: string;
  block: string | null;
  topic: string | null;
  year: string | null;
  exam: string | null;
};

type DbAnswerRow = {
  id: string;
  question_id: string;
  letter: string;
  text: string;
  is_correct: boolean;
};

type DbSessionRow = {
  id: string;
  mode: string;
  title: string | null;
  total_questions: number;
  correct_count: number;
  wrong_count: number;
  blank_count: number;
  net_score: number;
  completed_at: string | null;
  duration_seconds?: number | null;
  time_limit_seconds?: number | null;
  metadata?: Record<string, unknown> | null;
};

type SessionQuestionInsert = {
  questionId: string;
  position: number;
  selectionReason?: string;
  metadata?: Record<string, unknown>;
};

async function persistSessionQuestions(
  sessionId: string,
  items: SessionQuestionInsert[],
): Promise<void> {
  if (!items.length) {
    return;
  }

  const supabase = createServerSupabaseClient();
  const rows = items.map((item) => ({
    session_id: sessionId,
    question_id: item.questionId,
    position: item.position,
    selection_reason: item.selectionReason ?? null,
    metadata: item.metadata ?? null,
  }));

  const { error } = await supabase.from("session_questions").insert(rows);

  if (error) {
    throw new Error(`Failed to save session questions: ${error.message}`);
  }
}

export async function startRandomTestSession(
  limit: number,
  userId: string = DEFAULT_USER_ID,
): Promise<StartedTestSession> {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("INVALID_QUESTION_COUNT");
  }

  const questions = await fetchRandomTestQuestions(limit);
  const supabase = createServerSupabaseClient();
  const questionIds = questions.map((question) => question.id);
  const draft = createInitialDraftState(questionIds);

  const { data: session, error: sessionError } = await supabase
    .from("test_sessions")
    .insert({
      user_id: userId,
      mode: TEST_MODE_RANDOM,
      title: `Random test (${limit})`,
      total_questions: limit,
      correct_count: 0,
      wrong_count: 0,
      blank_count: 0,
      net_score: 0,
      draft_state: draft,
    })
    .select("id")
    .single();

  if (sessionError || !session) {
    throw new Error(
      `Failed to create test session: ${sessionError?.message ?? "Unknown error"}`,
    );
  }

  return {
    sessionId: session.id,
    questions,
    mode: TEST_MODE_RANDOM,
    title: `Random test (${limit})`,
  };
}

export async function fetchTestQuestionsByIds(
  questionIds: string[],
): Promise<TestQuestion[]> {
  if (!questionIds.length) {
    return [];
  }

  const supabase = createServerSupabaseClient();

  const { data: questionRows, error: questionsError } = await supabase
    .from("questions")
    .select("id, text, block, topic, year, exam")
    .in("id", questionIds);

  if (questionsError) {
    throw new Error(`Failed to fetch questions: ${questionsError.message}`);
  }

  const rowById = new Map(
    ((questionRows ?? []) as DbQuestionRow[]).map((row) => [row.id, row]),
  );

  const orderedRows = questionIds
    .map((id) => rowById.get(id))
    .filter((row): row is DbQuestionRow => Boolean(row));

  const { data: answers, error: answersError } = await supabase
    .from("answers")
    .select("id, question_id, letter, text, is_correct")
    .in("question_id", orderedRows.map((row) => row.id));

  if (answersError) {
    throw new Error(`Failed to fetch answers: ${answersError.message}`);
  }

  const answersByQuestionId = groupAnswersByQuestionId(
    (answers ?? []) as DbAnswerRow[],
  );

  return orderedRows
    .map((question) => {
      const official = getReliableOfficialTopic(question.id);
      return {
        id: question.id,
        text: question.text,
        block: official?.titulo ?? null,
        topic: official ? `${official.bloque}.${official.tema}` : null,
        year: question.year,
        exam: question.exam,
        answers: answersByQuestionId.get(question.id) ?? [],
      };
    })
    .filter((question) => question.answers.length > 0);
}

export async function saveTestDraft(
  sessionId: string,
  userId: string,
  draft: TestDraftState,
): Promise<void> {
  const supabase = createServerSupabaseClient();

  const { error } = await supabase
    .from("test_sessions")
    .update({ draft_state: draft })
    .eq("id", sessionId)
    .eq("user_id", userId)
    .is("completed_at", null);

  if (error) {
    logServerEvent("autosave_failed", { sessionId, message: error.message }, "warn");
    throw new Error(`Failed to save draft: ${error.message}`);
  }
}

export async function getInProgressSession(
  userId: string,
): Promise<InProgressSession | null> {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from("test_sessions")
    .select("id, mode, title, total_questions, started_at, draft_state, time_limit_seconds")
    .eq("user_id", userId)
    .is("completed_at", null)
    .not("draft_state", "is", null)
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  const draft = data.draft_state as TestDraftState | null;
  const responses = draft?.responses ?? {};
  const answeredCount = Object.keys(responses).length;

  return {
    id: data.id,
    mode: data.mode,
    title: data.title,
    totalQuestions: data.total_questions,
    startedAt: data.started_at,
    lastActivityAt: draft?.lastActivityAt ?? null,
    answeredCount,
    timeLimitSeconds: data.time_limit_seconds ?? null,
  };
}

export async function resumeTestSession(
  sessionId: string,
  userId: string = DEFAULT_USER_ID,
): Promise<ResumedTestSession> {
  const supabase = createServerSupabaseClient();

  const { data: session, error } = await supabase
    .from("test_sessions")
    .select(
      "id, mode, title, draft_state, completed_at, time_limit_seconds, started_at",
    )
    .eq("id", sessionId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !session) {
    throw new Error("SESSION_NOT_FOUND");
  }

  if (session.completed_at) {
    throw new Error("SESSION_ALREADY_COMPLETED");
  }

  const draft = session.draft_state as TestDraftState | null;

  if (!draft?.questionIds?.length) {
    throw new Error("SESSION_DRAFT_MISSING");
  }

  const questions = await fetchTestQuestionsByIds(draft.questionIds);

  if (!questions.length) {
    throw new Error("NO_QUESTIONS_AVAILABLE");
  }

  return {
    sessionId: session.id,
    questions,
    mode: session.mode,
    title: session.title,
    draft,
    timeLimitSeconds: session.time_limit_seconds ?? null,
    startedAt: session.started_at,
  };
}

export async function discardTestSession(
  sessionId: string,
  userId: string = DEFAULT_USER_ID,
): Promise<void> {
  const supabase = createServerSupabaseClient();

  const { error } = await supabase
    .from("test_sessions")
    .delete()
    .eq("id", sessionId)
    .eq("user_id", userId)
    .is("completed_at", null);

  if (error) {
    throw new Error(`Failed to discard session: ${error.message}`);
  }
}

function resolveQuestionLimit(
  requested: number | "all",
  available: number,
): number {
  if (requested === "all") {
    return Math.min(available, MAX_ALL_QUESTIONS_CAP);
  }

  return Math.min(requested, available);
}

export async function countFailedQuestions(userId: string): Promise<number> {
  const ids = await selectFailedQuestionIds(userId, MAX_ALL_QUESTIONS_CAP);
  return ids.length;
}

export async function countExplainedQuestionsAvailable(): Promise<number> {
  return countExplainedQuestions();
}

export async function startExplainedQuestionsSession(
  requested: number | "all",
  userId: string = DEFAULT_USER_ID,
): Promise<StartedTestSession> {
  const available = await countExplainedQuestions();

  if (!available) {
    throw new Error("NO_EXPLAINED_QUESTIONS");
  }

  const limit = resolveQuestionLimit(requested, available);
  const questionIds = await selectExplainedQuestionIds(limit);

  if (!questionIds.length) {
    throw new Error("NO_EXPLAINED_QUESTIONS");
  }

  const questions = await fetchTestQuestionsByIds(questionIds);

  if (!questions.length) {
    throw new Error("NO_EXPLAINED_QUESTIONS");
  }

  const supabase = createServerSupabaseClient();
  const draft = createInitialDraftState(questions.map((question) => question.id));
  const title = `Explained questions (${questions.length})`;

  const { data: session, error: sessionError } = await supabase
    .from("test_sessions")
    .insert({
      user_id: userId,
      mode: TEST_MODE_EXPLAINED,
      title,
      total_questions: questions.length,
      correct_count: 0,
      wrong_count: 0,
      blank_count: 0,
      net_score: 0,
      draft_state: draft,
    })
    .select("id")
    .single();

  if (sessionError || !session) {
    throw new Error(
      `Failed to create test session: ${sessionError?.message ?? "Unknown error"}`,
    );
  }

  return {
    sessionId: session.id,
    questions,
    mode: TEST_MODE_EXPLAINED,
    title,
  };
}

export async function selectFailedQuestionIds(
  userId: string,
  limit: number,
): Promise<string[]> {
  // Una sola regla de "fallo pendiente" en toda la app: la del cuaderno de
  // errores. Así el contador de inicio, Entrenar > Fallos y el cuaderno no
  // pueden dar números distintos.
  const entries = await loadNotebookEntries(userId);
  return selectPendingReviewIds(entries, limit);
}

export async function startFailedQuestionsSession(
  requested: number | "all",
  userId: string = DEFAULT_USER_ID,
): Promise<StartedTestSession> {
  const availableIds = await selectFailedQuestionIds(
    userId,
    MAX_ALL_QUESTIONS_CAP,
  );

  if (!availableIds.length) {
    throw new Error("NO_FAILED_QUESTIONS");
  }

  const limit = resolveQuestionLimit(requested, availableIds.length);
  const questionIds = availableIds.slice(0, limit);
  const questions = await fetchTestQuestionsByIds(questionIds);

  if (!questions.length) {
    throw new Error("NO_FAILED_QUESTIONS");
  }

  const draft = createInitialDraftState(questionIds);
  const supabase = createServerSupabaseClient();

  const { data: session, error: sessionError } = await supabase
    .from("test_sessions")
    .insert({
      user_id: userId,
      mode: TEST_MODE_FAILED,
      title: `Review mistakes (${questions.length})`,
      total_questions: questions.length,
      correct_count: 0,
      wrong_count: 0,
      blank_count: 0,
      net_score: 0,
      draft_state: draft,
    })
    .select("id")
    .single();

  if (sessionError || !session) {
    throw new Error(
      `Failed to create test session: ${sessionError?.message ?? "Unknown error"}`,
    );
  }

  return {
    sessionId: session.id,
    questions,
    mode: TEST_MODE_FAILED,
    title: `Review mistakes (${questions.length})`,
  };
}

function shuffleInPlace<T>(items: T[]): T[] {
  // Fisher-Yates: random sample without duplicate imported copies.
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/**
 * Preguntas jugables (activas, con dos opciones y una correcta) de una lista de
 * ids, en el orden recibido y como mucho `limit`.
 *
 * Small batches avoid REST URL and row limits, and skip inactive/empty rows.
 */
async function collectPlayableQuestions(
  ids: string[],
  limit: number,
  batchSize = 30,
): Promise<TestQuestion[]> {
  if (limit <= 0) return [];
  const supabase = createServerSupabaseClient();
  const collected: TestQuestion[] = [];
  const size = Math.max(1, Math.trunc(batchSize));

  for (let offset = 0; offset < ids.length && collected.length < limit; offset += size) {
    const slice = ids.slice(offset, offset + size);
    const { data, error } = await supabase.from("questions").select("id")
      .in("id", slice).eq("is_active", true);
    if (error) throw new Error(`Failed to fetch questions: ${error.message}`);
    const active = new Set((data ?? []).map((row) => row.id as string));
    const batch = await fetchTestQuestionsByIds(slice.filter((id) => active.has(id)));
    collected.push(...batch.filter((q) => q.answers.length >= 2 && q.answers.some((a) => a.isCorrect)));
  }

  return collected.slice(0, limit);
}

/**
 * Test por uno o varios temas oficiales (confianza alta).
 *
 * Con varios temas el reparto es equitativo: cada tema aporta su cuota y, si
 * uno se queda corto, el resto del test se rellena con lo que sobre de los
 * demas. El orden final se baraja para que los temas no salgan agrupados.
 */
export async function startOfficialTopicTestSession(
  topicSelection: string | readonly string[],
  count: number,
  userId: string = DEFAULT_USER_ID,
  originalOnly = false,
): Promise<StartedTestSession> {
  if (![10, 25, 50].includes(count)) throw new Error("INVALID_QUESTION_COUNT");
  const { findOfficialTopic, getOfficialTopicQuestionIds } = await import("@/lib/officialTopics");
  const keys = [...new Set(
    (Array.isArray(topicSelection) ? topicSelection : [topicSelection])
      .map((key) => String(key).trim())
      .filter(Boolean),
  )];
  if (!keys.length) throw new Error("NO_TOPIC_QUESTIONS");
  const topics = keys.map((key) => ({ key, tema: findOfficialTopic(key) }));
  if (topics.some(({ tema }) => !tema)) throw new Error("NO_TOPIC_QUESTIONS");

  const pools = new Map<string, string[]>(
    keys.map((key) => [key, shuffleInPlace(getOfficialTopicQuestionIds(key).filter((id) => !originalOnly || isOriginalPracticeQuestion(id)))]),
  );
  const quota = Math.floor(count / keys.length);
  const remainder = count % keys.length;
  const questions: TestQuestion[] = [];
  const picked = new Set<string>();

  for (let index = 0; index < keys.length && questions.length < count; index++) {
    const target = quota + (index < remainder ? 1 : 0);
    if (target <= 0) continue;
    const batch = await collectPlayableQuestions(pools.get(keys[index])!, target);
    for (const question of batch) {
      if (picked.has(question.id) || questions.length >= count) continue;
      picked.add(question.id);
      questions.push(question);
    }
  }

  if (questions.length < count) {
    const leftovers = shuffleInPlace(
      keys.flatMap((key) => pools.get(key)!.filter((id) => !picked.has(id))),
    );
    const fill = await collectPlayableQuestions(leftovers, count - questions.length);
    for (const question of fill) {
      if (picked.has(question.id) || questions.length >= count) continue;
      picked.add(question.id);
      questions.push(question);
    }
  }

  if (!questions.length) throw new Error("NO_TOPIC_QUESTIONS");
  shuffleInPlace(questions);
  const draft = createInitialDraftState(questions.map((q) => q.id));
  draft.config = {
    officialTopic: keys.length === 1 ? keys[0] : undefined,
    officialTopics: keys,
    officialTopicConfidence: "alta",
    ...(originalOnly ? { officialTopicOrigin: "original" as const } : {}),
  };
  const topicSummary = keys.length === 1
    ? `BOE ${keys[0]} - ${topics[0].tema!.titulo}`
    : `BOE ${keys.slice(0, 3).join(", ")}${keys.length > 3 ? ` y ${keys.length - 3} temas más` : ""}`;
  const title = originalOnly
    ? `Banco propio · ${topicSummary} (${questions.length})`
    : `${topicSummary} (provisional, ${questions.length})`;
  const supabase = createServerSupabaseClient();
  const { data: session, error } = await supabase.from("test_sessions").insert({
    user_id: userId, mode: TEST_MODE_OFFICIAL_TOPIC, title,
    total_questions: questions.length, correct_count: 0, wrong_count: 0,
    blank_count: 0, net_score: 0, draft_state: draft,
  }).select("id").single();
  if (error || !session) throw new Error(`Failed to create test session: ${error?.message ?? "Unknown error"}`);
  return { sessionId: session.id, questions, mode: TEST_MODE_OFFICIAL_TOPIC, title, draft };
}

export async function startRecommendedTestSession(
  requestedCount: number,
  userId: string = DEFAULT_USER_ID,
): Promise<StartedTestSession & { recommendationMetadata: Record<string, unknown> }> {
  const { buildStudyRecommendation } = await import(
    "@/lib/recommendations/buildRecommendation"
  );
  const recommendation = await buildStudyRecommendation(userId, requestedCount);

  if (!recommendation.questionIds.length) {
    throw new Error("NO_QUESTIONS_AVAILABLE");
  }

  const questions = await fetchTestQuestionsByIds(recommendation.questionIds);

  if (!questions.length) {
    throw new Error("NO_QUESTIONS_AVAILABLE");
  }

  const questionIds = questions.map((question) => question.id);
  const draft = createInitialDraftState(questionIds);
  const supabase = createServerSupabaseClient();
  const metadata = {
    reasons: recommendation.reasons,
    composition: recommendation.composition,
    bucketTargets: recommendation.metadata.bucketTargets,
    topics: recommendation.topics,
    generatedAt: recommendation.metadata.generatedAt,
  };

  const { data: session, error: sessionError } = await supabase
    .from("test_sessions")
    .insert({
      user_id: userId,
      mode: TEST_MODE_RECOMMENDED,
      title: `Recommended training (${questions.length})`,
      total_questions: questions.length,
      correct_count: 0,
      wrong_count: 0,
      blank_count: 0,
      net_score: 0,
      draft_state: draft,
      metadata,
    })
    .select("id")
    .single();

  if (sessionError || !session) {
    throw new Error(
      `Failed to create test session: ${sessionError?.message ?? "Unknown error"}`,
    );
  }

  const signalById = new Map(
    recommendation.questionIds.map((questionId, index) => [questionId, index]),
  );

  await persistSessionQuestions(
    session.id,
    questionIds.map((questionId, index) => ({
      questionId,
      position: index + 1,
      selectionReason: "recommended",
      metadata: { order: signalById.get(questionId) ?? index },
    })),
  );

  return {
    sessionId: session.id,
    questions,
    mode: TEST_MODE_RECOMMENDED,
    title: `Recommended training (${questions.length})`,
    recommendationMetadata: metadata,
  };
}

export async function startExamSimulationSession(
  questionCount: number = EXAM_DEFAULT_QUESTION_COUNT,
  timeLimitSeconds: number = EXAM_DEFAULT_TIME_LIMIT_SECONDS,
  userId: string = DEFAULT_USER_ID,
): Promise<StartedTestSession> {
  if (!Number.isInteger(questionCount) || questionCount <= 0) {
    throw new Error("INVALID_QUESTION_COUNT");
  }

  if (!Number.isInteger(timeLimitSeconds) || timeLimitSeconds <= 0) {
    throw new Error("INVALID_TIME_LIMIT");
  }

  const questions = await fetchRandomTestQuestions(questionCount);
  const questionIds = questions.map((question) => question.id);
  const draft = createInitialDraftState(questionIds);
  const supabase = createServerSupabaseClient();

  const { data: session, error: sessionError } = await supabase
    .from("test_sessions")
    .insert({
      user_id: userId,
      mode: TEST_MODE_EXAM,
      title: `Exam simulation (${questions.length})`,
      total_questions: questions.length,
      correct_count: 0,
      wrong_count: 0,
      blank_count: 0,
      net_score: 0,
      draft_state: draft,
      time_limit_seconds: timeLimitSeconds,
      metadata: {
        questionCount,
        timeLimitSeconds,
      },
    })
    .select("id")
    .single();

  if (sessionError || !session) {
    throw new Error(
      `Failed to create test session: ${sessionError?.message ?? "Unknown error"}`,
    );
  }

  await persistSessionQuestions(
    session.id,
    questionIds.map((questionId, index) => ({
      questionId,
      position: index + 1,
      selectionReason: "exam_random",
    })),
  );

  return {
    sessionId: session.id,
    questions,
    mode: TEST_MODE_EXAM,
    title: `Exam simulation (${questions.length})`,
  };
}

/** Tanda de ids por consulta en el test aleatorio: 100 ids caben de sobra en la URL. */
const RANDOM_QUESTION_BATCH = 100;

/**
 * Temas del programa por bloque, tal como los fija el anexo IX de la
 * convocatoria (BOE-A-2026-24839): 10 + 17 + 15 + 16 = 58.
 */
function temasPorBloque(): RepartoBloques {
  const weights: RepartoBloques = {};

  for (const tema of TEMARIO_OFICIAL) {
    weights[tema.bloque] = (weights[tema.bloque] ?? 0) + 1;
  }

  return weights;
}

let cacheIdsPorBloque: Map<string, string[]> | null = null;

/** Banco servible repartido por bloque del programa (una vez por proceso). */
function getServedIdsByBlock(): Map<string, string[]> {
  if (cacheIdsPorBloque) {
    return cacheIdsPorBloque;
  }

  const porBloque = new Map<string, string[]>();

  for (const questionId of getServedQuestionIds()) {
    const bloque = getReliableOfficialTopic(questionId)?.bloque;

    if (!bloque) {
      continue;
    }

    const lista = porBloque.get(bloque);

    if (lista) {
      lista.push(questionId);
    } else {
      porBloque.set(bloque, [questionId]);
    }
  }

  cacheIdsPorBloque = porBloque;
  return porBloque;
}

/**
 * Preguntas de un test aleatorio (Entrenar > Aleatorio y simulacro de examen).
 *
 * Antes se pedian a la base con la funcion `get_random_questions`, que hace
 * `order by random()` sobre las 77.961 filas del banco: en produccion pasaba del
 * limite de tiempo y devolvia timeout, asi que el test no llegaba a cargar.
 *
 * Ahora se eligen en la propia app sobre el banco servible (las preguntas
 * distintas de confianza alta del mapa de temas, el mismo conjunto que usan los
 * tests por tema y el modo sin conexion) y se piden a la base solo las que hacen
 * falta, en tandas cortas.
 *
 * El reparto no es a partes iguales entre bloques: va en proporcion a los temas
 * que la convocatoria asigna a cada bloque (anexo IX, punto 4: 10/17/15/16 de
 * 58), que es el unico reparto por bloques que fija el BOE. Ver
 * `randomTestSelection`.
 */
export async function fetchRandomTestQuestions(
  limit: number,
): Promise<TestQuestion[]> {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("INVALID_QUESTION_COUNT");
  }

  const poolByBlock = getServedIdsByBlock();
  const available: RepartoBloques = {};

  for (const [bloque, ids] of poolByBlock) {
    available[bloque] = ids.length;
  }

  const quotas = allocateQuotas(limit, temasPorBloque(), available);
  const picked: TestQuestion[] = [];
  const pickedIds = new Set<string>();

  for (const [bloque, quota] of Object.entries(quotas)) {
    if (quota <= 0) {
      continue;
    }

    const candidates = shuffleInPlace([...(poolByBlock.get(bloque) ?? [])]);
    const batch = await collectPlayableQuestions(
      candidates.slice(0, Math.max(quota * 3, 30)),
      quota,
      RANDOM_QUESTION_BATCH,
    );

    for (const question of batch) {
      if (pickedIds.has(question.id) || picked.length >= limit) {
        continue;
      }

      pickedIds.add(question.id);
      picked.push(question);
    }
  }

  if (!picked.length) {
    throw new Error("NO_QUESTIONS_AVAILABLE");
  }

  // Si algun bloque se ha quedado corto (filas inactivas o sin opciones
  // validas), el resto del test se completa con lo que quede del banco.
  if (picked.length < limit) {
    const remaining = shuffleInPlace(
      getServedQuestionIds().filter((questionId) => !pickedIds.has(questionId)),
    );
    const missing = limit - picked.length;
    const fill = await collectPlayableQuestions(
      remaining.slice(0, Math.max(missing * 4, 100)),
      missing,
      RANDOM_QUESTION_BATCH,
    );

    for (const question of fill) {
      if (pickedIds.has(question.id) || picked.length >= limit) {
        continue;
      }

      pickedIds.add(question.id);
      picked.push(question);
    }
  }

  if (picked.length < limit) {
    throw new Error(`INSUFFICIENT_QUESTIONS:${picked.length}`);
  }

  // El test sale mezclado: los bloques no van agrupados.
  return shuffleInPlace(picked);
}

export async function submitTestSession(
  sessionId: string,
  questions: TestQuestion[],
  selections: TestSelection[],
  userId: string = DEFAULT_USER_ID,
  options?: { durationSeconds?: number },
): Promise<TestResult> {
  if (!sessionId) {
    throw new Error("MISSING_SESSION_ID");
  }

  if (!questions.length) {
    throw new Error("EMPTY_TEST");
  }

  const supabase = createServerSupabaseClient();

  const { data: existingSession, error: sessionLookupError } = await supabase
    .from("test_sessions")
    .select("id, mode, title, user_id, completed_at")
    .eq("id", sessionId)
    .eq("user_id", userId)
    .maybeSingle();

  if (sessionLookupError) {
    logServerEvent("submit_failed", {
      sessionId,
      stage: "lookup",
      message: sessionLookupError.message,
    }, "error");
    throw new Error(
      `Failed to load test session: ${sessionLookupError.message}`,
    );
  }

  if (!existingSession) {
    throw new Error("SESSION_NOT_FOUND");
  }

  if (existingSession.completed_at) {
    const existingResult = await getSessionResult(sessionId, userId);

    if (existingResult) {
      return existingResult;
    }

    throw new Error("SESSION_ALREADY_COMPLETED");
  }

  const questionIds = questions.map((question) => question.id);
  const serverQuestions = await fetchTestQuestionsByIds(questionIds);

  if (serverQuestions.length !== questionIds.length) {
    throw new Error("QUESTIONS_FETCH_FAILED");
  }

  const selectionMap = new Map(
    selections.map((selection) => [
      selection.questionId,
      selection.selectedLetter,
    ]),
  );

  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const questionResults: TestQuestionResult[] = serverQuestions.map((question) => {
    const selectedLetter = normalizeSelectedLetter(
      selectionMap.get(question.id) ?? null,
    );
    const correctAnswer = question.answers.find((answer) => answer.isCorrect);

    if (!correctAnswer) {
      throw new Error("QUESTIONS_FETCH_FAILED");
    }

    const validLetters = new Set(
      question.answers.map((answer) => answer.letter.trim().toUpperCase()),
    );
    const normalizedSelection =
      selectedLetter && validLetters.has(selectedLetter) ? selectedLetter : null;
    const correctLetter = correctAnswer.letter;
    const isBlank = normalizedSelection === null;
    const isCorrect = !isBlank && normalizedSelection === correctLetter;

    if (isBlank) {
      blankCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    return {
      questionId: question.id,
      text: question.text,
      metadata: formatQuestionMetadata(question),
      selectedLetter: normalizedSelection,
      correctLetter,
      isCorrect,
      isBlank,
      answers: question.answers,
    };
  });

  const netScore = correctCount - wrongCount / 3;
  const answeredCount = correctCount + wrongCount;
  const accuracyPercent =
    answeredCount > 0
      ? Math.round((correctCount / answeredCount) * 1000) / 10
      : null;

  const completedAt = new Date().toISOString();

  const { data: updatedSession, error: sessionUpdateError } = await supabase
    .from("test_sessions")
    .update({
      total_questions: serverQuestions.length,
      correct_count: correctCount,
      wrong_count: wrongCount,
      blank_count: blankCount,
      net_score: netScore,
      completed_at: completedAt,
      draft_state: null,
      ...(options?.durationSeconds !== undefined
        ? { duration_seconds: options.durationSeconds }
        : {}),
    })
    .eq("id", sessionId)
    .eq("user_id", userId)
    .is("completed_at", null)
    .select("id")
    .maybeSingle();

  if (sessionUpdateError) {
    logServerEvent("submit_failed", {
      sessionId,
      stage: "update_session",
      message: sessionUpdateError.message,
    }, "error");
    throw new Error(
      `Failed to save test session: ${sessionUpdateError.message}`,
    );
  }

  if (!updatedSession) {
    const existingResult = await getSessionResult(sessionId, userId);

    if (existingResult) {
      return existingResult;
    }

    throw new Error("SESSION_ALREADY_COMPLETED");
  }

  const attemptRows = questionResults.map((result) => {
    const question = serverQuestions.find((item) => item.id === result.questionId);
    const correctAnswer = question?.answers.find((answer) => answer.isCorrect);
    const selectedAnswer = question?.answers.find(
      (answer) => answer.letter === result.selectedLetter,
    );

    return {
      session_id: sessionId,
      user_id: userId,
      question_id: result.questionId,
      selected_answer_id: selectedAnswer?.id ?? null,
      selected_letter: result.selectedLetter,
      correct_answer_id: correctAnswer?.id ?? null,
      correct_letter: result.correctLetter || null,
      is_correct: result.isCorrect,
      is_blank: result.isBlank,
      answered_at: completedAt,
    };
  });

  const { error: attemptsError } = await supabase.from("attempts").upsert(
    attemptRows,
    { onConflict: "session_id,question_id", ignoreDuplicates: true },
  );

  if (attemptsError) {
    logServerEvent("submit_failed", {
      sessionId,
      stage: "insert_attempts",
      message: attemptsError.message,
    }, "error");
    throw new Error(`Failed to save attempts: ${attemptsError.message}`);
  }

  return {
    sessionId,
    mode: existingSession.mode,
    title: existingSession.title,
    correctCount,
    wrongCount,
    blankCount,
    netScore,
    accuracyPercent,
    questions: questionResults,
    durationSeconds: options?.durationSeconds ?? null,
  };
}

export async function getExamSessionResult(
  sessionId: string,
  userId: string = DEFAULT_USER_ID,
): Promise<ExamTestResult | null> {
  const baseResult = await getSessionResult(sessionId, userId);

  if (!baseResult || baseResult.mode !== TEST_MODE_EXAM) {
    return null;
  }

  const supabase = createServerSupabaseClient();

  const { data: session } = await supabase
    .from("test_sessions")
    .select("duration_seconds, time_limit_seconds, completed_at")
    .eq("id", sessionId)
    .eq("user_id", userId)
    .maybeSingle();

  const { data: previousSessions } = await supabase
    .from("test_sessions")
    .select(
      "id, completed_at, net_score, correct_count, wrong_count, duration_seconds",
    )
    .eq("user_id", userId)
    .eq("mode", TEST_MODE_EXAM)
    .not("completed_at", "is", null)
    .neq("id", sessionId)
    .order("completed_at", { ascending: false })
    .limit(10);

  const answeredCount = baseResult.correctCount + baseResult.wrongCount;
  const normalizedNetScore =
    answeredCount > 0
      ? Math.round((baseResult.netScore * (100 / answeredCount)) * 100) / 100
      : null;

  const { data: attemptRows } = await supabase
    .from("attempts")
    .select(
      "question_id, is_correct, is_blank",
    )
    .eq("session_id", sessionId)
    .eq("user_id", userId);

  const topicStats = new Map<
    string,
    {
      titles: Map<string, number>;
      correct: number;
      wrong: number;
      blank: number;
    }
  >();

  for (const attempt of attemptRows ?? []) {
    const official = getReliableOfficialTopic(attempt.question_id as string);
    const topic = official ? `${official.bloque}.${official.tema}` : "unknown";
    const block = official?.titulo ?? "";
    const stats = topicStats.get(topic) ?? {
      titles: new Map<string, number>(),
      correct: 0,
      wrong: 0,
      blank: 0,
    };

    if (block) {
      stats.titles.set(block, (stats.titles.get(block) ?? 0) + 1);
    }

    if (attempt.is_blank) {
      stats.blank += 1;
    } else if (attempt.is_correct) {
      stats.correct += 1;
    } else {
      stats.wrong += 1;
    }

    topicStats.set(topic, stats);
  }

  const topicBreakdown: ExamTopicBreakdown[] = [...topicStats.entries()].map(
    ([topic, stats]) => {
      const answered = stats.correct + stats.wrong;
      const topicTitle =
        [...stats.titles.entries()].sort((left, right) => right[1] - left[1])[0]
          ?.[0] ?? null;

      return {
        topic,
        topicTitle,
        correct: stats.correct,
        wrong: stats.wrong,
        blank: stats.blank,
        accuracy:
          answered > 0
            ? Math.round((stats.correct / answered) * 1000) / 10
            : null,
      };
    },
  );

  const previousSimulations: ExamSimulationComparison[] = (
    previousSessions ?? []
  ).map((row) => {
    const prevAnswered = row.correct_count + row.wrong_count;

    return {
      sessionId: row.id,
      completedAt: row.completed_at as string,
      netScore: Number(row.net_score ?? 0),
      normalizedNetScore:
        prevAnswered > 0
          ? Math.round(
              (Number(row.net_score ?? 0) * (100 / prevAnswered)) * 100,
            ) / 100
          : null,
      durationSeconds: row.duration_seconds ?? null,
    };
  });

  return {
    ...baseResult,
    durationSeconds: session?.duration_seconds ?? null,
    timeLimitSeconds: session?.time_limit_seconds ?? null,
    normalizedNetScore,
    previousSimulations,
    topicBreakdown,
  };
}

export async function getSessionResult(
  sessionId: string,
  userId: string = DEFAULT_USER_ID,
): Promise<TestResult | null> {
  const supabase = createServerSupabaseClient();

  const { data: session, error: sessionError } = await supabase
    .from("test_sessions")
    .select(
      "id, mode, title, total_questions, correct_count, wrong_count, blank_count, net_score, completed_at",
    )
    .eq("id", sessionId)
    .eq("user_id", userId)
    .maybeSingle();

  if (sessionError || !session) {
    return null;
  }

  const sessionRow = session as DbSessionRow & {
    mode: string;
    title: string | null;
  };

  if (!sessionRow.completed_at) {
    return null;
  }

  const { data: attemptRows, error: attemptsError } = await supabase
    .from("attempts")
    .select(
      "question_id, selected_letter, correct_letter, is_correct, is_blank, questions(id, text, block, topic, year, exam)",
    )
    .eq("session_id", sessionId)
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (attemptsError || !attemptRows?.length) {
    return null;
  }

  const questionIds = attemptRows.map((attempt) => attempt.question_id);

  const { data: answers, error: answersError } = await supabase
    .from("answers")
    .select("id, question_id, letter, text, is_correct")
    .in("question_id", questionIds);

  if (answersError) {
    return null;
  }

  const answersByQuestionId = groupAnswersByQuestionId(
    (answers ?? []) as DbAnswerRow[],
  );

  const answeredCount = sessionRow.correct_count + sessionRow.wrong_count;
  const accuracyPercent =
    answeredCount > 0
      ? Math.round((sessionRow.correct_count / answeredCount) * 1000) / 10
      : null;

  const questions: TestQuestionResult[] = attemptRows.map((attempt) => {
    const question = extractQuestionRow(attempt.questions);
    const official = getReliableOfficialTopic(attempt.question_id);

    return {
      questionId: attempt.question_id,
      text: question?.text ?? "",
      metadata: question
        ? formatQuestionMetadata({
            block: official?.titulo ?? null,
            topic: official ? `${official.bloque}.${official.tema}` : null,
            year: question.year,
            exam: question.exam,
          } as TestQuestion)
        : "",
      selectedLetter: attempt.selected_letter,
      correctLetter: attempt.correct_letter ?? "",
      isCorrect: attempt.is_correct,
      isBlank: attempt.is_blank,
      answers: answersByQuestionId.get(attempt.question_id) ?? [],
    };
  });

  return {
    sessionId: sessionRow.id,
    mode: sessionRow.mode ?? TEST_MODE_RANDOM,
    title: sessionRow.title ?? null,
    correctCount: sessionRow.correct_count,
    wrongCount: sessionRow.wrong_count,
    blankCount: sessionRow.blank_count,
    netScore: Number(sessionRow.net_score ?? 0),
    accuracyPercent,
    questions,
  };
}

function extractQuestionRow(
  value: DbQuestionRow | DbQuestionRow[] | null | undefined,
): DbQuestionRow | null {
  if (!value) {
    return null;
  }

  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value;
}

function groupAnswersByQuestionId(
  answers: DbAnswerRow[],
): Map<string, TestAnswer[]> {
  const grouped = new Map<string, TestAnswer[]>();

  for (const answer of answers) {
    const current = grouped.get(answer.question_id) ?? [];
    current.push({
      id: answer.id,
      letter: answer.letter,
      text: answer.text,
      isCorrect: answer.is_correct,
    });
    grouped.set(answer.question_id, current);
  }

  for (const [questionId, questionAnswers] of grouped) {
    grouped.set(
      questionId,
      visibleOptions(
        questionAnswers.sort((left, right) =>
          left.letter.localeCompare(right.letter),
        ),
      ),
    );
  }

  return grouped;
}

function normalizeSelectedLetter(value: string | null): string | null {
  if (!value) {
    return null;
  }

  const letter = value.trim().toUpperCase();
  return letter.length ? letter : null;
}

function formatQuestionMetadata(question: TestQuestion): string {
  return [question.block, question.topic, question.year, question.exam]
    .filter(Boolean)
    .map(String)
    .join(" / ");
}
