"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { loadExplainedQuestionsCount, loadFailedQuestionsCount, loadStudyRecommendation } from "@/app/actions/test";
import { PageContainer } from "@/components/layout/PageContainer";
import { useProfile } from "@/components/profile/ProfileProvider";
import { QuestionCountSelector } from "@/components/training/QuestionCountSelector";
import { TrainingModePanel } from "@/components/training/TrainingModePanel";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { TabPanel, Tabs } from "@/components/ui/Tabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n/useI18n";
import { buildOfficialTopicTestHref } from "@/lib/officialTopicSelection";
import { formatRecommendationReason } from "@/lib/recommendations/formatReasons";
import { RECOMMENDED_DEFAULT_COUNT } from "@/lib/recommendations/constants";
import type { StudyRecommendation } from "@/lib/recommendations/types";
import type { TopicSummary } from "@/lib/studyMetrics";
import {
  EXAM_DEFAULT_QUESTION_COUNT,
  EXAM_DEFAULT_TIME_LIMIT_SECONDS,
  EXAM_QUESTION_COUNTS,
  EXAM_TIME_LIMITS_MINUTES,
  EXPLAINED_QUESTION_COUNTS,
  FAILED_QUESTION_COUNTS,
  TEST_QUESTION_COUNTS,
} from "@/lib/testSession";

const RECOMMENDED_QUESTION_COUNTS = [10, 25, 50] as const;
const OFFICIAL_TOPIC_QUESTION_COUNTS = [10, 25, 50] as const;

const TRAIN_TABS = [
  "random",
  "recommended",
  "mistakes",
  "explained",
  "topic",
  "simulation",
] as const;

type TrainTabId = (typeof TRAIN_TABS)[number];

type TrainPageContentProps = {
  hasRecommendationData?: boolean;
  topics?: TopicSummary[];
};

function isTrainTab(value: string | null): value is TrainTabId {
  return TRAIN_TABS.includes(value as TrainTabId);
}

export function TrainPageContent({
  hasRecommendationData: hasRecommendationDataProp,
  topics = [],
}: TrainPageContentProps = {}) {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") ?? searchParams.get("focus");
  const initialTab = tabParam === "failed" ? "mistakes" : tabParam;
  const { profile } = useProfile();

  const activeTab: TrainTabId = isTrainTab(initialTab) ? initialTab : "random";
  const [selectedCount, setSelectedCount] = useState<number>(10);
  const [failedCount, setFailedCount] = useState<number | null>(null);
  const [explainedCount, setExplainedCount] = useState<number | null>(null);
  const [selectedFailedCount, setSelectedFailedCount] = useState<number | "all">(
    10,
  );
  const [selectedExplainedCount, setSelectedExplainedCount] = useState<
    number | "all"
  >(8);
  const [recommendedCount, setRecommendedCount] = useState<number>(
    RECOMMENDED_DEFAULT_COUNT,
  );
  const [recommendation, setRecommendation] = useState<StudyRecommendation | null>(
    null,
  );
  const [examQuestionCount, setExamQuestionCount] = useState(
    EXAM_DEFAULT_QUESTION_COUNT,
  );
  const [examTimeMinutes, setExamTimeMinutes] = useState(
    EXAM_DEFAULT_TIME_LIMIT_SECONDS / 60,
  );
  const [selectedTopics, setSelectedTopics] = useState<string[]>(() => {
    const firstWithQuestions = topics.find((topic) => topic.totalQuestions > 0)?.topic;
    return firstWithQuestions ? [firstWithQuestions] : [];
  });
  const [selectedTopicCount, setSelectedTopicCount] = useState<number>(10);
  const [hasRecommendationDataState, setHasRecommendationDataState] =
    useState(false);

  const hasRecommendationData =
    hasRecommendationDataProp ?? hasRecommendationDataState;

  const tabs = useMemo(
    () => [
      { id: "random", label: t("training.random") },
      { id: "recommended", label: t("training.recommended") },
      { id: "mistakes", label: t("training.mistakes") },
      { id: "explained", label: t("training.explained") },
      { id: "topic", label: t("training.byTopic") },
      { id: "simulation", label: t("training.simulation") },
    ],
    [t],
  );

  useEffect(() => {
    void loadFailedQuestionsCount(profile?.id).then(setFailedCount);
    void loadExplainedQuestionsCount().then(setExplainedCount);
    void loadStudyRecommendation(profile?.id, RECOMMENDED_DEFAULT_COUNT).then(
      (value) => {
        setRecommendation(value);
        if (hasRecommendationDataProp === undefined) {
          setHasRecommendationDataState(Boolean(value?.topics.length));
        }
      },
    );
  }, [hasRecommendationDataProp, profile?.id]);

  function handleTabChange(tabId: string) {
    if (!isTrainTab(tabId)) {
      return;
    }

    router.replace(`/train?tab=${tabId}`, { scroll: false });
  }

  function handleStartRandomTest() {
    router.push(`/test?count=${selectedCount}`);
  }

  function handleStartFailedTest() {
    router.push(`/test?mode=failed&count=${selectedFailedCount}`);
  }

  function handleStartExplainedTest() {
    router.push(`/test?mode=explained&count=${selectedExplainedCount}`);
  }

  function handleStartRecommendedTest() {
    router.push(`/test?mode=recommended&count=${recommendedCount}`);
  }

  function handleStartTopicTest() {
    if (!selectedTopics.length) {
      return;
    }

    router.push(buildOfficialTopicTestHref(selectedTopics, selectedTopicCount));
  }

  function toggleTopic(topic: string) {
    setSelectedTopics((current) =>
      current.includes(topic)
        ? current.filter((key) => key !== topic)
        : [...current, topic],
    );
  }

  function handleStartExamSimulation() {
    router.push(
      `/test/exam?start=1&count=${examQuestionCount}&time=${examTimeMinutes}`,
    );
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow={t("trainSection.eyebrow")}
        title={t("nav.train")}
        description={t("trainSection.description")}
      />

      <Tabs
        tabs={tabs}
        value={activeTab}
        onChange={handleTabChange}
        ariaLabel={t("nav.train")}
      />

      <TabPanel id="random" labelledBy="tab-random" hidden={activeTab !== "random"}>
        <TrainingModePanel
          title={t("training.randomTitle")}
          description={t("training.randomDescription")}
          controls={
            <QuestionCountSelector
              label={t("test.numberOfQuestions")}
              options={TEST_QUESTION_COUNTS}
              value={selectedCount}
              onChange={setSelectedCount}
            />
          }
          action={
            <Button onClick={handleStartRandomTest}>
              {t("training.startRandom")}
            </Button>
          }
        />
      </TabPanel>

      <TabPanel
        id="recommended"
        labelledBy="tab-recommended"
        hidden={activeTab !== "recommended"}
      >
        <TrainingModePanel
          title={t("training.recommendedTitle")}
          description={t("training.recommendedDescription")}
          helperText={
            !hasRecommendationData
              ? t("training.notEnoughDataForRecommendations")
              : undefined
          }
          controls={
            hasRecommendationData ? (
              <>
                {recommendation?.reasons.length ? (
                  <ul className="space-y-2 rounded-md bg-surface-muted p-3 text-sm text-text-secondary">
                    {recommendation.reasons.map((reason) => (
                      <li key={reason.code}>
                        {formatRecommendationReason(t, reason)}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <QuestionCountSelector
                  label={t("test.numberOfQuestions")}
                  options={RECOMMENDED_QUESTION_COUNTS}
                  value={recommendedCount}
                  onChange={setRecommendedCount}
                />
              </>
            ) : undefined
          }
          action={
            <Button
              onClick={handleStartRecommendedTest}
              disabled={!hasRecommendationData}
            >
              {t("training.startRecommended")}
            </Button>
          }
        />
      </TabPanel>

      <TabPanel
        id="mistakes"
        labelledBy="tab-mistakes"
        hidden={activeTab !== "mistakes"}
      >
        <TrainingModePanel
          title={t("training.mistakesTitle")}
          description={t("training.mistakesDescription")}
          emptyState={
            failedCount === 0
              ? {
                  title: t("test.noFailedQuestions"),
                  description: t("training.mistakesDescription"),
                }
              : undefined
          }
          controls={
            failedCount !== null && failedCount > 0 ? (
              <QuestionCountSelector
                label={t("test.numberOfQuestions")}
                options={FAILED_QUESTION_COUNTS}
                value={selectedFailedCount}
                onChange={setSelectedFailedCount}
              />
            ) : undefined
          }
          action={
            failedCount !== null && failedCount > 0 ? (
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button onClick={handleStartFailedTest}>
                  {t("training.startMistakes")}
                </Button>
                <Button href="/error-notebook" variant="secondary">
                  {t("errorNotebook.openFromTrain")}
                </Button>
              </div>
            ) : undefined
          }
        />
      </TabPanel>

      <TabPanel
        id="explained"
        labelledBy="tab-explained"
        hidden={activeTab !== "explained"}
      >
        <TrainingModePanel
          title={t("training.explainedTitle")}
          description={t("training.explainedDescription")}
          helperText={
            explainedCount !== null && explainedCount > 0
              ? t("training.explainedAvailable", { count: explainedCount })
              : undefined
          }
          emptyState={
            explainedCount === 0
              ? {
                  title: t("test.noExplainedQuestions"),
                  description: t("training.explainedEmptyDescription"),
                }
              : undefined
          }
          controls={
            explainedCount !== null && explainedCount > 0 ? (
              <QuestionCountSelector
                label={t("test.numberOfQuestions")}
                options={EXPLAINED_QUESTION_COUNTS}
                value={selectedExplainedCount}
                onChange={setSelectedExplainedCount}
              />
            ) : undefined
          }
          action={
            explainedCount !== null && explainedCount > 0 ? (
              <Button onClick={handleStartExplainedTest}>
                {t("training.startExplained")}
              </Button>
            ) : undefined
          }
        />
      </TabPanel>

      <TabPanel id="topic" labelledBy="tab-topic" hidden={activeTab !== "topic"}>
        <TrainingModePanel
          title={t("training.byTopicTitle")}
          description={t("training.byTopicDescription")}
          emptyState={
            topics.length === 0
              ? {
                  title: t("reviewTopics.noTopicsFound"),
                  description: t("reviewTopics.noTopicsDescription"),
                }
              : undefined
          }
          controls={
            topics.length > 0 ? (
              <>
                <fieldset>
                  <legend className="text-sm font-medium text-text-primary">
                    {t("training.topicsLabel")}
                  </legend>
                  <div className="mt-3 max-h-72 space-y-4 overflow-y-auto rounded-md border border-border p-3">
                    {["I", "II", "III", "IV"].map((block) => {
                      const blockTopics = topics.filter((topic) =>
                        topic.topic.startsWith(`${block}.`),
                      );

                      if (!blockTopics.length) {
                        return null;
                      }

                      return (
                        <div key={block}>
                          <p className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted">
                            {t("officialSyllabus.block", { bloque: block })}
                          </p>
                          <div className="mt-2 space-y-1.5">
                            {blockTopics.map((topic) => (
                              <Checkbox
                                key={topic.topic}
                                name={`topic-${topic.topic}`}
                                className="flex w-full items-start"
                                checked={selectedTopics.includes(topic.topic)}
                                disabled={topic.totalQuestions === 0}
                                onChange={() => toggleTopic(topic.topic)}
                                label={`${topic.displayLabel}${
                                  topic.totalQuestions === 0
                                    ? ` · ${t("officialSyllabus.noHighQuestions")}`
                                    : ""
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-text-secondary">
                      {t("training.topicsSelected", { count: selectedTopics.length })}
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedTopics([])}
                      disabled={selectedTopics.length === 0}
                    >
                      {t("training.clearTopics")}
                    </Button>
                  </div>
                  <p className="mt-2 text-xs text-text-secondary">
                    {t("training.byTopicMultiHelp")}
                  </p>
                </fieldset>
                <QuestionCountSelector
                  label={t("test.numberOfQuestions")}
                  options={OFFICIAL_TOPIC_QUESTION_COUNTS}
                  value={selectedTopicCount}
                  onChange={setSelectedTopicCount}
                />
              </>
            ) : undefined
          }
          action={
            topics.length > 0 ? (
              <Button onClick={handleStartTopicTest} disabled={selectedTopics.length === 0}>
                {t("training.startByTopic")}
              </Button>
            ) : undefined
          }
        />
      </TabPanel>

      <TabPanel
        id="simulation"
        labelledBy="tab-simulation"
        hidden={activeTab !== "simulation"}
      >
        <TrainingModePanel
          title={t("training.simulationTitle")}
          description={t("training.simulationDescription")}
          helperText={t("exam.scoringRules")}
          controls={
            <>
              <QuestionCountSelector
                label={t("exam.questionCount")}
                options={EXAM_QUESTION_COUNTS}
                value={examQuestionCount}
                onChange={setExamQuestionCount}
              />
              <QuestionCountSelector
                label={t("exam.timeLimit")}
                options={EXAM_TIME_LIMITS_MINUTES}
                value={examTimeMinutes}
                onChange={setExamTimeMinutes}
                formatLabel={(minutes) => t("exam.minutes", { count: minutes })}
              />
            </>
          }
          action={
            <Button onClick={handleStartExamSimulation}>
              {t("training.startSimulation")}
            </Button>
          }
        />
      </TabPanel>
    </PageContainer>
  );
}

/** @deprecated Use TrainPageContent */
export const TakeTestPageContent = TrainPageContent;
