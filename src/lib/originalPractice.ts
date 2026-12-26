import i7 from "@/data/original-practice/i7-v1.json";

export type OriginalPracticeQuestion = {
  id: string;
  externalId: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sources: { title: string; url: string }[];
};

export type OriginalPracticePack = {
  id: string;
  sourceId: string;
  title: string;
  sourceType: string;
  topic: string;
  verifiedAt: string;
  questions: OriginalPracticeQuestion[];
};

/** Independent questions, written from primary sources, not past-exam items. */
export const ORIGINAL_PRACTICE_PACKS: readonly OriginalPracticePack[] = [i7];

const originalTopics = new Map(
  ORIGINAL_PRACTICE_PACKS.flatMap((pack) =>
    pack.questions.map((question) => [question.id, pack.topic] as const),
  ),
);

export function getOriginalPracticeTopic(id: string): string | undefined {
  return originalTopics.get(id);
}

export function getOriginalPracticeIds(): string[] {
  return [...originalTopics.keys()];
}

export function isOriginalPracticeQuestion(id: string): boolean {
  return originalTopics.has(id);
}

export function hasOriginalPracticeTopic(topic: string): boolean {
  return ORIGINAL_PRACTICE_PACKS.some((pack) => pack.topic === topic && pack.questions.length > 0);
}
