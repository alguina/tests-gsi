"use server";

import { requireAdminFromCookie } from "@/app/actions/admin";
import { ORIGINAL_PRACTICE_PACKS } from "@/lib/originalPractice";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const LETTERS = ["A", "B", "C", "D"] as const;

/** Idempotent installation of repository-owned, fixed-ID question packs. */
export async function importOriginalPracticePack(packId: string): Promise<{ available: number; total: number }> {
  await requireAdminFromCookie();
  const pack = ORIGINAL_PRACTICE_PACKS.find((item) => item.id === packId);
  if (!pack) throw new Error("UNKNOWN_PRACTICE_PACK");
  const supabase = createServerSupabaseClient();
  const ids = pack.questions.map((question) => question.id);
  const [block] = pack.topic.split(".");

  // A fixed source ID and external ID prevent source duplication.
  const sourceResult = await supabase.from("sources").upsert({
    id: pack.sourceId,
    external_id: pack.id,
    title: pack.title,
    source_type: pack.sourceType,
  }, { onConflict: "id", ignoreDuplicates: true });
  if (sourceResult.error) throw new Error(sourceResult.error.message);

  const sourceCheck = await supabase.from("sources").select("id, external_id, source_type").eq("id", pack.sourceId).single();
  if (sourceCheck.error || sourceCheck.data?.external_id !== pack.id || sourceCheck.data?.source_type !== pack.sourceType) {
    throw new Error("PRACTICE_SOURCE_CONFLICT");
  }

  // Never overwrite question text, answers, flags or past attempts.
  // Rows are only usable once valid answers exist, as in the other training modes.
  const inserted = await supabase.from("questions").upsert(pack.questions.map((question) => ({
    id: question.id,
    external_id: question.externalId,
    source_id: pack.sourceId,
    text: question.text,
    block,
    topic: pack.topic,
    exam: "Banco propio · práctica original",
    year: null,
    is_active: true,
  })), { onConflict: "id", ignoreDuplicates: true });
  if (inserted.error) throw new Error(inserted.error.message);

  const questionCheck = await supabase.from("questions").select("id, source_id, external_id, text, is_active").in("id", ids);
  if (questionCheck.error) throw new Error(questionCheck.error.message);
  const byId = new Map((questionCheck.data ?? []).map((row) => [row.id as string, row]));
  for (const question of pack.questions) {
    const row = byId.get(question.id);
    if (!row || row.source_id !== pack.sourceId || row.external_id !== question.externalId || row.text !== question.text) {
      throw new Error("PRACTICE_QUESTION_CONFLICT");
    }
  }

  const answers = pack.questions.flatMap((question) => question.options.map((text, index) => ({
    question_id: question.id,
    letter: LETTERS[index],
    text,
    is_correct: index === question.correctIndex,
  })));
  const answerResult = await supabase.from("answers").upsert(answers, {
    onConflict: "question_id,letter", ignoreDuplicates: true,
  });
  if (answerResult.error) throw new Error(answerResult.error.message);

  const answerCheck = await supabase.from("answers").select("question_id, letter, text, is_correct").in("question_id", ids);
  if (answerCheck.error) throw new Error(answerCheck.error.message);
  const byAnswer = new Map((answerCheck.data ?? []).map((row) => [`${row.question_id}:${row.letter}`, row]));
  if (answerCheck.data?.length !== answers.length || answers.some((answer) => {
    const row = byAnswer.get(`${answer.question_id}:${answer.letter}`);
    return !row || row.text !== answer.text || row.is_correct !== answer.is_correct;
  })) throw new Error("PRACTICE_ANSWER_CONFLICT");

  const explanationResult = await supabase.from("question_explanations").upsert(
    pack.questions.map((question) => ({
      question_id: question.id,
      explanation: question.explanation,
      sources: question.sources,
      status: "draft", // Primary-source checked; no human review has been claimed.
    })),
    { onConflict: "question_id", ignoreDuplicates: true },
  );
  if (explanationResult.error) throw new Error(explanationResult.error.message);

  const explanationCheck = await supabase.from("question_explanations").select("question_id, explanation").in("question_id", ids);
  if (explanationCheck.error) throw new Error(explanationCheck.error.message);
  const explained = new Set((explanationCheck.data ?? []).filter((row) => Boolean(String(row.explanation ?? "").trim())).map((row) => row.question_id as string));
  if (ids.some((id) => !explained.has(id))) throw new Error("PRACTICE_EXPLANATION_MISSING");

  return {
    available: (questionCheck.data ?? []).filter((row) => row.is_active === true).length,
    total: pack.questions.length,
  };
}
