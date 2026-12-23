import { describe, expect, it } from "vitest";
import { computePriorityScore } from "@/lib/recommendations/priorityScore";
import { selectQuestionsFromBuckets } from "@/lib/recommendations/bucketSelector";
import { buildQuestionSignals } from "@/lib/recommendations/questionSignals";
import type { QuestionSignals } from "@/lib/recommendations/types";

const base = {
  topicWeakness: 0.4,
  questionFailureScore: 0,
  recencyNeed: 0.5,
  unseenBoost: 0,
  bookmarkBoost: 0,
  recentRepetitionPenalty: 0,
};

describe("recommendation ranking", () => {
  it("uses both priorities, while errors and repetition dominate them", () => {
    const low = computePriorityScore({ ...base, testPriority: 0.25, developmentPriority: 0.25 });
    const high = computePriorityScore({ ...base, testPriority: 1, developmentPriority: 1 });
    expect(high).toBeGreaterThan(low);
    expect(computePriorityScore({ ...base, testPriority: 1, developmentPriority: 0.25 })).toBeGreaterThan(low);
    expect(computePriorityScore({ ...base, testPriority: 0.25, developmentPriority: 1 })).toBeGreaterThan(low);
    expect(computePriorityScore({ ...base, questionFailureScore: 1, testPriority: 0.25, developmentPriority: 0.25 })).toBeGreaterThan(high);
    expect(computePriorityScore({ ...base, recentRepetitionPenalty: 0.35, testPriority: 1, developmentPriority: 1 })).toBeLessThan(low);
  });

  it("passes topic priorities to actual question signals", () => {
    const [low, high] = buildQuestionSignals({
      questions: [
        { id: "low", topic: "II.12", block: "CRM" },
        { id: "high", topic: "III.4", block: "Data modelling" },
      ],
      attempts: [],
      bookmarkedQuestionIds: new Set(),
      recentlySeenQuestionIds: new Set(),
      topicWeaknessByTopic: new Map(),
    });
    expect(high.priorityScore).toBeGreaterThan(low.priorityScore);
  });

  it("preserves ranking, requested buckets and uniqueness after shuffling ties", () => {
    const question = (questionId: string, priorityScore: number, bucket: QuestionSignals["bucket"]): QuestionSignals => ({
      ...base, questionId, priorityScore, bucket, topic: null, topicTitle: null,
      failureRate: 0, failCount: 0, latestIsCorrect: null, lastAttemptedAt: null,
    });
    const signals = [
      question("low-fail", 0.1, "failed"),
      question("high-fail", 0.9, "failed"),
      question("high-unseen", 0.8, "unseen"),
      question("low-unseen", 0.2, "unseen"),
      question("high-unseen", 0.8, "unseen"),
    ];
    const targets = { weakTopic: 0, failed: 1, unseen: 1, staleCorrect: 0 };
    const result = selectQuestionsFromBuckets(signals, targets, 2, "seed");
    expect(result.selected.map((q) => q.questionId)).toEqual(["high-fail", "high-unseen"]);
    expect(result.composition).toEqual(targets);
    expect(selectQuestionsFromBuckets(signals, targets, 2, "seed")).toEqual(result);
    const fallback = selectQuestionsFromBuckets(signals, { ...targets, weakTopic: 2, failed: 0, unseen: 0 }, 3, "seed");
    expect(fallback.selected.map((q) => q.questionId)).toEqual(["high-fail", "high-unseen", "low-unseen"]);
  });
});
