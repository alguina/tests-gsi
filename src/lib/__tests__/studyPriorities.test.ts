import { describe, expect, it } from "vitest";
import syllabus from "@/data/gsi-temario-oficial.json";
import {
  getTopicPrioritySignals,
  getTopicStudyPriority,
  HISTORICAL_SAMPLE_SIZE,
  TOPIC_STUDY_PRIORITIES,
} from "@/lib/studyPriorities";

describe("development study strategy", () => {
  it("covers the official syllabus exactly once, including II.17", () => {
    const keys = syllabus.map((topic) => `${topic.bloque}.${topic.tema}`).sort();
    expect(Object.keys(TOPIC_STUDY_PRIORITIES).sort()).toEqual(keys);
    expect(keys).toHaveLength(58);
    expect(getTopicStudyPriority("II.17")?.test).toBe("high");
    expect(Object.values(TOPIC_STUDY_PRIORITIES).reduce((sum, topic) => sum + topic.historicalQuestions, 0)).toBe(HISTORICAL_SAMPLE_SIZE);
  });

  it("keeps test frequency and practical depth independent", () => {
    expect(getTopicStudyPriority("IV.11")).toMatchObject({ test: "high", development: "low" });
    expect(getTopicStudyPriority("II.6")).toMatchObject({ test: "low", development: "high" });
    expect(getTopicPrioritySignals("III.4")).toEqual({ testPriority: 1, developmentPriority: 1 });
    expect(getTopicPrioritySignals(null)).toEqual({ testPriority: 0.625, developmentPriority: 0.625 });
  });
});
