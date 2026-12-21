import {
  buildErrorNotebook,
  type NotebookAttempt,
  type NotebookEntry,
  type NotebookSummary,
} from "@/lib/errorNotebook";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isPlaceholderOptionText } from "@/lib/answerOptions";

/**
 * Carga del cuaderno de errores desde los datos guardados.
 *
 * Solo se leen intentos reales (`attempts`), notas por pregunta
 * (`question_notes`) y el enunciado con sus opciones. Si algo no se puede
 * leer, se devuelve el fallo para que la pantalla avise en vez de enseñar
 * cifras que no son.
 */

const PROFILE_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ATTEMPT_PAGE_SIZE = 500;
const DETAIL_CHUNK_SIZE = 50;

export type NotebookAnswerView = {
  letter: string;
  text: string;
};

export type NotebookEntryView = NotebookEntry & {
  /** Enunciado; null si la pregunta ya no existe en el banco. */
  text: string | null;
  lastWrongAnswerText: string | null;
  correctAnswerText: string | null;
};

export type NotebookGroupView = {
  topicKey: string;
  topicTitle: string;
  entries: NotebookEntryView[];
};

export type ErrorNotebookData = {
  groups: NotebookGroupView[];
  summary: NotebookSummary;
  notes: Record<string, string>;
  notesAvailable: boolean;
};

type AttemptRow = {
  id: string;
  question_id: string;
  is_correct: boolean | null;
  is_blank: boolean | null;
  answered_at: string | null;
  selected_letter: string | null;
  correct_letter: string | null;
};

export function isValidProfileId(userId: string): boolean {
  return PROFILE_ID_PATTERN.test(userId);
}

/**
 * Todos los intentos del perfil, de cualquier tipo de test guardado, con
 * paginación por clave para no quedarse en el límite de filas de la API.
 */
export async function loadNotebookAttempts(
  userId: string,
): Promise<NotebookAttempt[]> {
  const supabase = createServerSupabaseClient();
  const attempts: NotebookAttempt[] = [];
  let lastId: string | undefined;

  for (;;) {
    let query = supabase
      .from("attempts")
      .select(
        "id, question_id, is_correct, is_blank, answered_at, selected_letter, correct_letter",
      )
      .eq("user_id", userId)
      .order("id", { ascending: true })
      .limit(ATTEMPT_PAGE_SIZE);

    if (lastId) {
      query = query.gt("id", lastId);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error("NOTEBOOK_ATTEMPTS_FAILED");
    }

    const rows = (data ?? []) as AttemptRow[];

    for (const row of rows) {
      if (!row.question_id) {
        continue;
      }

      attempts.push({
        questionId: row.question_id,
        isCorrect: row.is_correct === true,
        isBlank: row.is_blank === true,
        answeredAt: row.answered_at ?? "",
        selectedLetter: row.selected_letter,
        correctLetter: row.correct_letter,
      });
    }

    if (rows.length < ATTEMPT_PAGE_SIZE) {
      break;
    }

    lastId = rows[rows.length - 1].id;
  }

  return attempts;
}

/** Intentos del perfil ya convertidos en entradas del cuaderno. */
export async function loadNotebookEntries(
  userId: string,
): Promise<NotebookEntry[]> {
  const attempts = await loadNotebookAttempts(userId);
  return buildErrorNotebook(attempts).entries;
}

type QuestionDetail = {
  text: string | null;
  answers: Map<string, string>;
};

async function loadQuestionDetails(
  questionIds: string[],
): Promise<Map<string, QuestionDetail>> {
  const supabase = createServerSupabaseClient();
  const details = new Map<string, QuestionDetail>();

  for (let index = 0; index < questionIds.length; index += DETAIL_CHUNK_SIZE) {
    const chunk = questionIds.slice(index, index + DETAIL_CHUNK_SIZE);

    const [questionsResult, answersResult] = await Promise.all([
      supabase.from("questions").select("id, text").in("id", chunk),
      supabase
        .from("answers")
        .select("question_id, letter, text")
        .in("question_id", chunk),
    ]);

    if (questionsResult.error || answersResult.error) {
      throw new Error("NOTEBOOK_DETAILS_FAILED");
    }

    for (const row of (questionsResult.data ?? []) as {
      id: string;
      text: string | null;
    }[]) {
      details.set(row.id, { text: row.text ?? null, answers: new Map() });
    }

    for (const row of (answersResult.data ?? []) as {
      question_id: string;
      letter: string | null;
      text: string | null;
    }[]) {
      const detail = details.get(row.question_id);

      if (!detail || !row.letter) {
        continue;
      }

      if (isPlaceholderOptionText(row.text)) {
        continue;
      }

      detail.answers.set(row.letter.trim().toUpperCase(), row.text ?? "");
    }
  }

  return details;
}

async function loadNotes(
  userId: string,
  questionIds: string[],
): Promise<{ notes: Record<string, string>; available: boolean }> {
  if (!questionIds.length) {
    return { notes: {}, available: true };
  }

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("question_notes")
    .select("question_id, note")
    .eq("user_id", userId)
    .in("question_id", questionIds);

  if (error) {
    return { notes: {}, available: false };
  }

  return {
    notes: Object.fromEntries(
      ((data ?? []) as { question_id: string; note: string | null }[])
        .filter((row) => typeof row.note === "string")
        .map((row) => [row.question_id, row.note as string]),
    ),
    available: true,
  };
}

/** Cuaderno listo para pintar. Devuelve null si no se pudo leer el historial. */
export async function loadErrorNotebook(
  userId: string,
  now: Date = new Date(),
): Promise<ErrorNotebookData | null> {
  if (!isValidProfileId(userId)) {
    return null;
  }

  let notebook;

  try {
    notebook = buildErrorNotebook(await loadNotebookAttempts(userId), { now });
  } catch {
    return null;
  }

  const questionIds = notebook.entries.map((entry) => entry.questionId);
  let details: Map<string, QuestionDetail>;

  try {
    details = await loadQuestionDetails(questionIds);
  } catch {
    return null;
  }

  const { notes, available } = await loadNotes(userId, questionIds);

  const groups: NotebookGroupView[] = notebook.groups.map((group) => ({
    topicKey: group.topicKey,
    topicTitle: group.topicTitle,
    entries: group.entries.map((entry) => {
      const detail = details.get(entry.questionId);
      const lastWrongAnswerText = entry.lastWrongLetter
        ? (detail?.answers.get(entry.lastWrongLetter.toUpperCase()) ?? null)
        : null;
      const correctAnswerText = entry.correctLetter
        ? (detail?.answers.get(entry.correctLetter.toUpperCase()) ?? null)
        : null;

      return {
        ...entry,
        text: detail?.text ?? null,
        lastWrongAnswerText,
        correctAnswerText,
      };
    }),
  }));

  return {
    groups,
    summary: notebook.summary,
    notes,
    notesAvailable: available,
  };
}
