import { TestPageContent } from "@/components/pages/TestPageContent";
import { parseOfficialTopicParam } from "@/lib/officialTopicSelection";
import { RECOMMENDED_DEFAULT_COUNT } from "@/lib/recommendations/constants";
import {
  EXPLAINED_QUESTION_COUNTS,
  FAILED_QUESTION_COUNTS,
  TEST_QUESTION_COUNTS,
} from "@/lib/testSession";

type TestPageProps = {
  searchParams: Promise<{
    count?: string;
    mode?: string;
    topic?: string | string[];
    filter?: string;
    source?: string;
    resume?: string;
  }>;
};

function parseCount(
  value: string | undefined,
  allowed: readonly (number | "all")[],
): number | "all" | undefined {
  if (!value) {
    return undefined;
  }

  if (value === "all") {
    return allowed.includes("all") ? "all" : undefined;
  }

  const count = Number(value);

  return allowed.includes(count) ? count : undefined;
}

export default async function TestPage({ searchParams }: TestPageProps) {
  const params = await searchParams;
  const mode = params.mode ?? "random";
  const resumeSessionId = params.resume;

  if (resumeSessionId) {
    return <TestPageContent resumeSessionId={resumeSessionId} />;
  }

  if (mode === "official-topic") {
    // `topic` admite un tema, varios por comas o el parametro repetido.
    const topics = parseOfficialTopicParam(params.topic);
    const count = Number(params.count ?? 10);
    if (topics.length && [10, 25, 50].includes(count)) {
      return <TestPageContent autoStart={{ mode: "official-topic", count, topics, originalOnly: params.source === "original" }} />;
    }
  }

  if (mode === "failed") {
    const count = parseCount(params.count, FAILED_QUESTION_COUNTS);

    if (count !== undefined) {
      return (
        <TestPageContent
          autoStart={{ mode: "failed", count }}
        />
      );
    }
  }

  if (mode === "explained") {
    const count = parseCount(params.count, EXPLAINED_QUESTION_COUNTS);

    if (count !== undefined) {
      return (
        <TestPageContent
          autoStart={{ mode: "explained", count }}
        />
      );
    }
  }

  if (mode === "recommended") {
    const count = Number(params.count);
    const recommendedCount = [10, 25, 50, 100].includes(count)
      ? count
      : RECOMMENDED_DEFAULT_COUNT;

    return (
      <TestPageContent
        autoStart={{ mode: "recommended", count: recommendedCount }}
      />
    );
  }

  const count = Number(params.count);
  const autoStartCount = TEST_QUESTION_COUNTS.includes(
    count as (typeof TEST_QUESTION_COUNTS)[number],
  )
    ? count
    : undefined;

  return (
    <TestPageContent
      autoStart={
        autoStartCount
          ? { mode: "random", count: autoStartCount }
          : undefined
      }
    />
  );
}
