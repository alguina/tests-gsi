import december from "@/data/study-updates-2026-12.json";

export type StudyUpdate = {
  id: string;
  kind: "correction" | "review";
  title: string;
  text: string;
  source: string;
  url: string;
  page?: number;
};

type StudyUpdateEdition = {
  verifiedAt: string;
  topics: Record<string, StudyUpdate[]>;
};

const editions: StudyUpdateEdition[] = [december as StudyUpdateEdition];

export function getStudyUpdates(topicCode: string) {
  return editions.flatMap((edition) => {
    const entries = edition.topics[topicCode] ?? [];
    return entries.length ? [{ verifiedAt: edition.verifiedAt, entries }] : [];
  });
}
