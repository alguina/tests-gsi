import type {
  TestAnswer,
  TestQuestion,
  TestQuestionResult,
  TestResult,
  TestSelection,
} from "@/lib/testSession";
import type { OfflineQuestion, OfflineSessionUpload } from "@/lib/offline/types";
import { visibleOptions } from "@/lib/answerOptions";
import { computeNetScore } from "@/lib/stats/scoring";

/**
 * Correccion de un test hecho sin red.
 *
 * Es la misma cuenta que hace `submitTestSession` en el servidor: letra
 * normalizada a mayusculas, en blanco si no hay letra valida, nota neta
 * aciertos - fallos/3 y precision sobre las respondidas. Vive aqui, separada
 * de IndexedDB y de la red, para poder probarla con tests normales.
 */

export function normalizeSelectedLetter(value: string | null): string | null {
  if (!value) return null;
  const letter = value.trim().toUpperCase();
  return letter.length ? letter : null;
}

export function formatQuestionMetadata(question: TestQuestion): string {
  return [question.block, question.topic, question.year, question.exam]
    .filter(Boolean)
    .map(String)
    .join(" / ");
}

export function toTestQuestion(question: OfflineQuestion): TestQuestion {
  return {
    id: question.id,
    text: question.text,
    block: question.block,
    topic: question.topic,
    year: question.year,
    exam: question.exam,
    answers: visibleOptions(
      question.answers.map(
        (answer): TestAnswer => ({
          id: answer.id,
          letter: answer.letter,
          text: answer.text,
          isCorrect: answer.isCorrect,
        }),
      ),
    ),
  };
}

export type GradeInput = {
  sessionId: string;
  mode: string;
  title: string | null;
  questions: TestQuestion[];
  selections: TestSelection[];
  durationSeconds?: number | null;
};

export function gradeTest({
  sessionId,
  mode,
  title,
  questions,
  selections,
  durationSeconds = null,
}: GradeInput): TestResult {
  const selectionMap = new Map(
    selections.map((selection) => [
      selection.questionId,
      selection.selectedLetter,
    ]),
  );

  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const questionResults: TestQuestionResult[] = questions.map((question) => {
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

  const netScore = computeNetScore(correctCount, wrongCount);
  const answeredCount = correctCount + wrongCount;
  const accuracyPercent =
    answeredCount > 0
      ? Math.round((correctCount / answeredCount) * 1000) / 10
      : null;

  return {
    sessionId,
    mode,
    title,
    correctCount,
    wrongCount,
    blankCount,
    netScore,
    accuracyPercent,
    questions: questionResults,
    durationSeconds,
  };
}

export type BuildUploadInput = {
  sessionId: string;
  userId: string;
  mode: string;
  title: string | null;
  result: TestResult;
  startedAt: string;
  completedAt?: string;
  selectionReason?: string | null;
};

/**
 * Filas exactas que se subiran a Supabase cuando vuelva la red.
 *
 * El id de la sesion lo genera el navegador, y las filas se suben con upsert:
 * si la subida se corta a medias y se repite, no se duplica nada.
 */
export function buildSessionUpload({
  sessionId,
  userId,
  mode,
  title,
  result,
  startedAt,
  completedAt = new Date().toISOString(),
  selectionReason = "offline",
}: BuildUploadInput): OfflineSessionUpload {
  const attempts = result.questions.map((question) => {
    const stored = question;
    const selectedAnswer = stored.answers.find(
      (answer) => answer.letter === stored.selectedLetter,
    );
    const correctAnswer = stored.answers.find((answer) => answer.isCorrect);

    return {
      session_id: sessionId,
      user_id: userId,
      question_id: stored.questionId,
      selected_answer_id: selectedAnswer?.id ?? null,
      selected_letter: stored.selectedLetter,
      correct_answer_id: correctAnswer?.id ?? null,
      correct_letter: stored.correctLetter || null,
      is_correct: stored.isCorrect,
      is_blank: stored.isBlank,
      answered_at: completedAt,
    };
  });

  return {
    id: sessionId,
    createdAt: completedAt,
    userId,
    session: {
      id: sessionId,
      user_id: userId,
      mode,
      title,
      total_questions: result.questions.length,
      correct_count: result.correctCount,
      wrong_count: result.wrongCount,
      blank_count: result.blankCount,
      net_score: result.netScore,
      duration_seconds: result.durationSeconds ?? null,
      started_at: startedAt,
      completed_at: completedAt,
      metadata: { source: "offline" },
    },
    sessionQuestions: result.questions.map((question, position) => ({
      session_id: sessionId,
      question_id: question.questionId,
      position,
      selection_reason: selectionReason,
    })),
    attempts,
  };
}
