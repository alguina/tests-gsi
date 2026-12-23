/**
 * Study strategy for GSI A2 (ingreso libre), development-oriented practical.
 * Historical sample: 413 available exam questions, 2018/2019/2022/2024,
 * including available reserves and excluding one duplicate. This is a
 * manual, approximate classification, not an official INAP distribution.
 * Test bands use that frequency (9+ high, 6–8 medium, <=5 low), promoted
 * for topics highlighted in May 2026 and for the new standalone AI topic.
 * Development = depth needed for the development practical, independently
 * of test frequency. Study = agreed combined study priority, not an exam
 * probability. No topic is excluded.
 */
export type StudyPriority = "high" | "medium" | "low";
export type TopicStudyPriority = {
  historicalQuestions: number;
  test: StudyPriority;
  development: StudyPriority;
  study: StudyPriority;
};

export const HISTORICAL_SAMPLE_SIZE = 413;

export const TOPIC_STUDY_PRIORITIES: Readonly<Record<string, TopicStudyPriority>> = {
  "I.1": { historicalQuestions: 6, test: "medium", development: "low", study: "medium" },
  "I.2": { historicalQuestions: 5, test: "low", development: "low", study: "medium" },
  "I.3": { historicalQuestions: 7, test: "medium", development: "low", study: "medium" },
  "I.4": { historicalQuestions: 7, test: "medium", development: "low", study: "medium" },
  "I.5": { historicalQuestions: 5, test: "low", development: "low", study: "medium" },
  "I.6": { historicalQuestions: 6, test: "medium", development: "high", study: "high" },
  "I.7": { historicalQuestions: 7, test: "medium", development: "high", study: "high" },
  "I.8": { historicalQuestions: 9, test: "high", development: "high", study: "high" },
  "I.9": { historicalQuestions: 11, test: "high", development: "high", study: "high" },
  "I.10": { historicalQuestions: 7, test: "medium", development: "high", study: "high" },
  "II.1": { historicalQuestions: 9, test: "high", development: "medium", study: "high" },
  "II.2": { historicalQuestions: 12, test: "high", development: "low", study: "high" },
  "II.3": { historicalQuestions: 6, test: "medium", development: "medium", study: "medium" },
  "II.4": { historicalQuestions: 6, test: "medium", development: "high", study: "high" },
  "II.5": { historicalQuestions: 7, test: "high", development: "high", study: "high" },
  "II.6": { historicalQuestions: 4, test: "low", development: "high", study: "high" },
  "II.7": { historicalQuestions: 3, test: "low", development: "high", study: "high" },
  "II.8": { historicalQuestions: 12, test: "high", development: "medium", study: "high" },
  "II.9": { historicalQuestions: 7, test: "medium", development: "medium", study: "medium" },
  "II.10": { historicalQuestions: 5, test: "high", development: "high", study: "high" },
  "II.11": { historicalQuestions: 4, test: "low", development: "medium", study: "medium" },
  "II.12": { historicalQuestions: 5, test: "low", development: "low", study: "low" },
  "II.13": { historicalQuestions: 11, test: "high", development: "high", study: "high" },
  "II.14": { historicalQuestions: 4, test: "low", development: "low", study: "medium" },
  "II.15": { historicalQuestions: 4, test: "low", development: "medium", study: "low" },
  "II.16": { historicalQuestions: 6, test: "medium", development: "medium", study: "low" },
  "II.17": { historicalQuestions: 4, test: "high", development: "medium", study: "high" },
  "III.1": { historicalQuestions: 7, test: "medium", development: "high", study: "high" },
  "III.2": { historicalQuestions: 13, test: "high", development: "high", study: "high" },
  "III.3": { historicalQuestions: 6, test: "medium", development: "high", study: "high" },
  "III.4": { historicalQuestions: 12, test: "high", development: "high", study: "high" },
  "III.5": { historicalQuestions: 4, test: "low", development: "medium", study: "medium" },
  "III.6": { historicalQuestions: 7, test: "medium", development: "high", study: "high" },
  "III.7": { historicalQuestions: 7, test: "medium", development: "high", study: "high" },
  "III.8": { historicalQuestions: 4, test: "low", development: "medium", study: "medium" },
  "III.9": { historicalQuestions: 10, test: "high", development: "high", study: "high" },
  "III.10": { historicalQuestions: 8, test: "medium", development: "medium", study: "medium" },
  "III.11": { historicalQuestions: 8, test: "medium", development: "medium", study: "medium" },
  "III.12": { historicalQuestions: 8, test: "medium", development: "high", study: "high" },
  "III.13": { historicalQuestions: 8, test: "medium", development: "high", study: "high" },
  "III.14": { historicalQuestions: 7, test: "medium", development: "medium", study: "high" },
  "III.15": { historicalQuestions: 10, test: "high", development: "medium", study: "medium" },
  "IV.1": { historicalQuestions: 7, test: "medium", development: "medium", study: "medium" },
  "IV.2": { historicalQuestions: 3, test: "low", development: "medium", study: "medium" },
  "IV.3": { historicalQuestions: 4, test: "low", development: "medium", study: "medium" },
  "IV.4": { historicalQuestions: 7, test: "medium", development: "high", study: "high" },
  "IV.5": { historicalQuestions: 8, test: "medium", development: "medium", study: "medium" },
  "IV.6": { historicalQuestions: 10, test: "high", development: "medium", study: "high" },
  "IV.7": { historicalQuestions: 7, test: "medium", development: "low", study: "low" },
  "IV.8": { historicalQuestions: 5, test: "low", development: "medium", study: "medium" },
  "IV.9": { historicalQuestions: 5, test: "low", development: "low", study: "medium" },
  "IV.10": { historicalQuestions: 11, test: "high", development: "low", study: "high" },
  "IV.11": { historicalQuestions: 9, test: "high", development: "low", study: "medium" },
  "IV.12": { historicalQuestions: 11, test: "high", development: "high", study: "high" },
  "IV.13": { historicalQuestions: 5, test: "low", development: "medium", study: "medium" },
  "IV.14": { historicalQuestions: 8, test: "medium", development: "low", study: "low" },
  "IV.15": { historicalQuestions: 7, test: "medium", development: "low", study: "medium" },
  "IV.16": { historicalQuestions: 8, test: "medium", development: "low", study: "low" },
};

export function getTopicStudyPriority(code: string | null | undefined): TopicStudyPriority | undefined {
  return code && Object.prototype.hasOwnProperty.call(TOPIC_STUDY_PRIORITIES, code)
    ? TOPIC_STUDY_PRIORITIES[code]
    : undefined;
}

const PRIORITY_VALUES: Record<StudyPriority, number> = {
  low: 0.25,
  medium: 0.625,
  high: 1,
};

/** A modest boost, not a probability or a substitute for performance. */
export function getTopicPrioritySignals(code: string | null | undefined): {
  testPriority: number;
  developmentPriority: number;
} {
  const priority = getTopicStudyPriority(code);
  return priority
    ? { testPriority: PRIORITY_VALUES[priority.test], developmentPriority: PRIORITY_VALUES[priority.development] }
    : { testPriority: PRIORITY_VALUES.medium, developmentPriority: PRIORITY_VALUES.medium };
}
