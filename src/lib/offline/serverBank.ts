import topicMapRaw from "@/data/topic-map-v2.json";
import { clasificarPregunta } from "@/lib/questionEligibility";
import { getReliableOfficialTopic, TEMARIO_OFICIAL } from "@/lib/officialTopics";
import { studyPdfPath } from "@/lib/studyProgress";
import type {
  OfflineExplanation,
  OfflineExplanationSource,
  OfflineQuestion,
} from "@/lib/offline/types";
import { OFFLINE_BANK_VERSION } from "@/lib/offline/types";
import { visibleOptions } from "@/lib/answerOptions";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * El banco que se descarga para usar sin red.
 *
 * Solo entra lo que la app sirve de verdad: preguntas del programa A2 con
 * confianza alta (o revisada) asignadas a un tema de los 58. El resto del
 * banco importado (media, baja, sin tema) no se sirve ni con ni sin conexion,
 * asi que tampoco se descarga.
 *
 * La lista de ids sale del mapa de temas, que es el mismo que usa la app para
 * decidir que es jugable: no se recalcula a mano ni se pregunta a la base.
 */

let cachedEligibleIds: string[] | null = null;

export function getEligibleQuestionIds(): string[] {
  if (cachedEligibleIds) {
    return cachedEligibleIds;
  }

  cachedEligibleIds = Object.keys(
    topicMapRaw as Record<string, unknown>,
  ).filter((questionId) => clasificarPregunta(questionId) === "estudio");

  return cachedEligibleIds;
}

export type OfflineManifest = {
  version: string;
  total: number;
  pdfs: string[];
  routes: string[];
};

/** PDFs del temario (58 temas x 3) y pantallas que se guardan para abrir sin red. */
export function buildOfflineManifest(): OfflineManifest {
  const pdfs = TEMARIO_OFICIAL.flatMap((topic) => [
    studyPdfPath(topic, "long"),
    studyPdfPath(topic, "short"),
    studyPdfPath(topic, "preguntas"),
  ]);

  const routes = [
    "/",
    "/study",
    "/study/plan",
    "/train",
    "/test",
    "/progress",
    "/offline",
    "/more",
    ...TEMARIO_OFICIAL.map((topic) => `/study/${topic.bloque}.${topic.tema}`),
  ];

  return {
    version: OFFLINE_BANK_VERSION,
    total: getEligibleQuestionIds().length,
    pdfs,
    routes,
  };
}

type DbAnswerRow = {
  id: string;
  letter: string;
  text: string;
  is_correct: boolean;
};

type DbExplanationRow = {
  explanation: string;
  why_correct: string | null;
  why_others: string | null;
  sources: unknown;
  status: string;
};

type DbQuestionRow = {
  id: string;
  text: string;
  year: string | null;
  exam: string | null;
  answers: DbAnswerRow[] | null;
  question_explanations: DbExplanationRow | DbExplanationRow[] | null;
};

function parseSources(value: unknown): OfflineExplanationSource[] {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const title = String((item as { title?: unknown }).title ?? "").trim();
      const url = String((item as { url?: unknown }).url ?? "").trim();
      if (!title) return null;
      return url ? { title, url } : { title };
    })
    .filter((item): item is OfflineExplanationSource => item !== null);
}

function parseExplanation(
  row: DbExplanationRow | DbExplanationRow[] | null,
): OfflineExplanation | undefined {
  const value = Array.isArray(row) ? row[0] : row;
  if (!value) return undefined;

  const status =
    value.status === "reviewed" || value.status === "needs_update"
      ? value.status
      : "draft";

  return {
    explanation: String(value.explanation ?? ""),
    whyCorrect: value.why_correct ? String(value.why_correct) : null,
    whyOthers: value.why_others ? String(value.why_others) : null,
    sources: parseSources(value.sources),
    status,
  };
}

/**
 * Una pagina del banco, con opciones y explicacion incluidas.
 *
 * Se piden los ids de uno en uno en tandas cortas para que la URL no crezca:
 * PostgREST no admite filtrar por miles de ids de golpe.
 */
export async function loadOfflineBankPage(
  cursor: number,
  limit: number,
): Promise<{ items: OfflineQuestion[]; nextCursor: number | null; total: number }> {
  const eligible = getEligibleQuestionIds();
  const total = eligible.length;
  const start = Number.isFinite(cursor) && cursor > 0 ? Math.trunc(cursor) : 0;
  const size = Math.min(Math.max(Math.trunc(limit) || 0, 1), 200);
  const slice = eligible.slice(start, start + size);

  if (!slice.length) {
    return { items: [], nextCursor: null, total };
  }

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("questions")
    .select(
      "id, text, year, exam, answers(id, letter, text, is_correct), question_explanations(explanation, why_correct, why_others, sources, status)",
    )
    .in("id", slice)
    .eq("is_active", true);

  if (error) {
    throw new Error(`Failed to load offline bank: ${error.message}`);
  }

  const rowsById = new Map(
    ((data ?? []) as unknown as DbQuestionRow[]).map((row) => [row.id, row]),
  );

  const items: OfflineQuestion[] = [];

  for (const id of slice) {
    const row = rowsById.get(id);
    if (!row) continue;

    const answers = visibleOptions(
      (row.answers ?? []).map((answer) => ({
        id: answer.id,
        letter: answer.letter,
        text: answer.text,
        isCorrect: answer.is_correct,
      })),
    );

    if (answers.length < 2 || !answers.some((answer) => answer.isCorrect)) {
      continue;
    }

    const official = getReliableOfficialTopic(id);

    items.push({
      id: row.id,
      text: row.text,
      block: official?.titulo ?? null,
      topic: official ? `${official.bloque}.${official.tema}` : null,
      year: row.year,
      exam: row.exam,
      answers,
      explanation: parseExplanation(row.question_explanations),
    });
  }

  const nextCursor = start + size < total ? start + size : null;

  return { items, nextCursor, total };
}
