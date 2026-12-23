import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  BUCKET_RATIOS,
  RECOMMENDED_DEFAULT_COUNT,
} from "@/lib/recommendations/constants";
import { selectQuestionsFromBuckets } from "@/lib/recommendations/bucketSelector";
import {
  buildQuestionSignals,
  buildRecommendationReasons,
  computeTopicWeakness,
} from "@/lib/recommendations/questionSignals";
import { computeBucketTargets } from "@/lib/recommendations/priorityScore";
import type { StudyRecommendation } from "@/lib/recommendations/types";
import { RECENT_REPETITION_DAYS } from "@/lib/recommendations/constants";
import { TEST_MODE_OFFICIAL_TOPIC } from "@/lib/testSession";
import { getCanonicalQuestionId, getReliableOfficialTopic } from "@/lib/officialTopics";
import { getServedQuestionIds } from "@/lib/questionEligibility";
import type { QuestionSignals } from "@/lib/recommendations/types";

export async function buildStudyRecommendation(
  userId: string,
  suggestedCount: number = RECOMMENDED_DEFAULT_COUNT,
): Promise<StudyRecommendation> {
  const supabase = createServerSupabaseClient();
  const now = new Date();

  const [attemptsResult, bookmarksResult, recentSessionsResult] =
    await Promise.all([
      supabase
        .from("attempts")
        .select("question_id, is_correct, is_blank, answered_at, test_sessions!inner(mode)")
        .eq("user_id", userId)
        .neq("test_sessions.mode", TEST_MODE_OFFICIAL_TOPIC)
        .order("answered_at", { ascending: false }),
      supabase
        .from("question_bookmarks")
        .select("question_id")
        .eq("user_id", userId),
      supabase
        .from("test_sessions")
        .select("draft_state, completed_at, created_at, mode")
        .eq("user_id", userId)
        .neq("mode", TEST_MODE_OFFICIAL_TOPIC)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  const questions = getServedQuestionIds().flatMap((id) => {
    const official = getReliableOfficialTopic(id);
    return official
      ? [{
          id,
          topic: `${official.bloque}.${official.tema}`,
          block: official.titulo,
        }]
      : [];
  });
  const attempts = (attemptsResult.data ?? []).map((row) => ({
    ...row,
    question_id: getCanonicalQuestionId(row.question_id as string),
  }));
  const bookmarkedQuestionIds = new Set(
    (bookmarksResult.data ?? []).map((row) => getCanonicalQuestionId(row.question_id as string)),
  );

  const recentlySeenQuestionIds = new Set<string>();
  const repetitionCutoff = now.getTime() - RECENT_REPETITION_DAYS * 24 * 60 * 60 * 1000;

  for (const session of recentSessionsResult.data ?? []) {
    const draft = session.draft_state as { questionIds?: string[] } | null;
    const sessionTime = new Date(
      session.completed_at ?? session.created_at ?? now.toISOString(),
    ).getTime();

    if (sessionTime >= repetitionCutoff) {
      for (const questionId of draft?.questionIds ?? []) {
        recentlySeenQuestionIds.add(getCanonicalQuestionId(questionId));
      }
    }
  }

  const topicStats = new Map<
    string,
    { total: number; seen: Set<string>; wrong: number; answered: number; unseen: number }
  >();

  for (const question of questions) {
    const topic = String(question.topic ?? "").trim();
    const stats = topicStats.get(topic) ?? {
      total: 0,
      seen: new Set<string>(),
      wrong: 0,
      answered: 0,
      unseen: 0,
    };
    stats.total += 1;
    topicStats.set(topic, stats);
  }

  const questionsById = new Map(questions.map((question) => [question.id, question]));

  for (const attempt of attempts) {
    const question = questionsById.get(attempt.question_id);
    const topic = String(question?.topic ?? "").trim();

    if (!topic) {
      continue;
    }

    const stats = topicStats.get(topic)!;
    stats.seen.add(attempt.question_id as string);

    if (attempt.is_blank) {
      continue;
    }

    stats.answered += 1;

    if (!attempt.is_correct) {
      stats.wrong += 1;
    }
  }

  for (const [topic, stats] of topicStats) {
    stats.unseen = stats.total - stats.seen.size;
    topicStats.set(topic, stats);
  }

  const topicWeaknessByTopic = new Map<string, number>();

  for (const [topic, stats] of topicStats) {
    topicWeaknessByTopic.set(
      topic,
      computeTopicWeakness({
        topic,
        wrong: stats.wrong,
        answered: stats.answered,
        unseenCount: stats.unseen,
        totalQuestions: stats.total,
      }),
    );
  }

  const signals = buildQuestionSignals({
    questions,
    attempts,
    bookmarkedQuestionIds,
    recentlySeenQuestionIds,
    topicWeaknessByTopic,
    now,
  });

  const bucketTargets = computeBucketTargets(
    suggestedCount,
    BUCKET_RATIOS,
  ) as Record<import("@/lib/recommendations/types").BucketName, number>;

  const seed = `${userId}:${now.toISOString().slice(0, 10)}:${suggestedCount}`;
  // Rank against the distinct mapped bank, then verify availability and a
  // correct answer for candidates. Avoid unbounded Supabase queries (1,000-row cap).
  const available: QuestionSignals[] = [];
  let remaining = signals;
  let selection = selectQuestionsFromBuckets(available, bucketTargets, suggestedCount, seed);
  while (remaining.length > 0) {
    const candidateCount = Math.min(remaining.length, Math.max(suggestedCount * 2, 1));
    const candidateTargets = computeBucketTargets(candidateCount, BUCKET_RATIOS) as typeof bucketTargets;
    const { selected: candidates } = selectQuestionsFromBuckets(
      remaining, candidateTargets, candidateCount, seed,
    );
    if (!candidates.length) break;

    const eligible = new Set<string>();
    for (let offset = 0; offset < candidates.length; offset += 100) {
      const ids = candidates.slice(offset, offset + 100).map((signal) => signal.questionId);
      const { data, error } = await supabase
        .from("questions")
        .select("id, answers!inner(is_correct)")
        .eq("is_active", true)
        .eq("answers.is_correct", true)
        .in("id", ids);
      if (error) throw new Error(error.message);
      for (const row of data ?? []) eligible.add(row.id as string);
    }

    available.push(...candidates.filter((signal) => eligible.has(signal.questionId)));
    const checked = new Set(candidates.map((signal) => signal.questionId));
    remaining = remaining.filter((signal) => !checked.has(signal.questionId));
    selection = selectQuestionsFromBuckets(available, bucketTargets, suggestedCount, seed);
    if (selection.selected.length >= suggestedCount) break;
  }
  const { selected, composition } = selection;

  const topicMap = new Map<string, string | null>();

  for (const signal of selected) {
    if (!signal.topic) {
      continue;
    }

    topicMap.set(signal.topic, signal.topicTitle);
  }

  const topics = [...topicMap.entries()].map(([topic, topicTitle]) => ({
    topic,
    topicTitle,
  }));

  const reasons = buildRecommendationReasons({
    signals,
    topicWeaknessByTopic,
    now,
  });

  return {
    suggestedCount,
    topics,
    reasons,
    composition,
    questionIds: selected.map((signal) => signal.questionId),
    metadata: {
      bucketTargets,
      generatedAt: now.toISOString(),
    },
  };
}
