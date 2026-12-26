"use client";

import { useCallback, useEffect, useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { useProfile } from "@/components/profile/ProfileProvider";
import { PdfStudyReader } from "@/components/study/PdfStudyReader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n/useI18n";
import type { TemaOficial } from "@/lib/officialTopics";
import { hasOriginalPracticeTopic } from "@/lib/originalPractice";
import {
  getStudyProgress,
  resetStudyTopicProgress,
  saveStudyProgress,
  studyPdfPath,
  topicKey,
  updateStudyTopicProgress,
} from "@/lib/studyProgress";
import { useStudyProgress } from "@/lib/useStudyProgress";

type Props = {
  topic: TemaOficial;
  nextTopic: TemaOficial | null;
  hasQuestions: boolean;
};

type CompletionActionsProps = {
  topicKeyValue: string;
  status: "not-started" | "in-progress" | "completed";
  nextTopic: TemaOficial | null;
  hasQuestions: boolean;
  compact?: boolean;
  onToggleCompleted: () => void;
};

function CompletionActions({ topicKeyValue, status, nextTopic, hasQuestions, compact, onToggleCompleted }: CompletionActionsProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap gap-2">
      <Button size={compact ? "sm" : "md"} variant={status === "completed" ? "subtle" : "primary"} onClick={onToggleCompleted}>
        {status === "completed" ? t("study.markInProgress") : t("study.markCompleted")}
      </Button>
      {hasQuestions && (<Button size={compact ? "sm" : "md"} href={`/test?mode=official-topic&topic=${topicKeyValue}&count=10`} variant="secondary">{t("study.topicTest")}</Button>)}
      {hasOriginalPracticeTopic(topicKeyValue) && <Button size={compact ? "sm" : "md"} href={`/test?mode=official-topic&topic=${topicKeyValue}&count=25&source=original`} variant="secondary">{t("originalPractice.openTest")}</Button>}
      {nextTopic ? (
        <Button size={compact ? "sm" : "md"} href={`/study/${topicKey(nextTopic)}`} variant="secondary">{t("study.next")} →</Button>
      ) : (
        <Button size={compact ? "sm" : "md"} href="/study" variant="secondary">{t("study.back")}</Button>
      )}
    </div>
  );
}

export function StudyTopicPageContent({ topic, nextTopic, hasQuestions }: Props) {
  const { t } = useI18n();
  const { profile, isHydrated } = useProfile();
  const key = topicKey(topic);
  const progress = useStudyProgress(profile?.id);
  const [readerNonce, setReaderNonce] = useState(0);
  const current = progress[key];
  const page = current?.page ?? 1;
  const status = current?.status ?? "not-started";
  const longPdfUrl = studyPdfPath(topic, "long");

  useEffect(() => {
    if (!profile?.id) return;
    const stored = getStudyProgress(profile.id);
    if (!stored[key]) {
      saveStudyProgress(profile.id, updateStudyTopicProgress(stored, key, { status: "in-progress", page: 1 }));
    }
  }, [key, profile]);

  const persist = useCallback((update: { page?: number; status?: "in-progress" | "completed" }) => {
    if (!profile?.id) return false;
    return saveStudyProgress(profile.id, updateStudyTopicProgress(getStudyProgress(profile.id), key, update));
  }, [key, profile]);

  const saveVisiblePage = useCallback((nextPage: number) => persist({ page: nextPage }), [persist]);
  const toggleCompleted = useCallback(() => persist({ status: status === "completed" ? "in-progress" : "completed" }), [persist, status]);
  const resetTopic = useCallback(() => {
    if (!profile?.id) return;
    if (typeof window !== "undefined" && !window.confirm(t("study.resetConfirm"))) return;
    saveStudyProgress(profile.id, resetStudyTopicProgress(getStudyProgress(profile.id), key));
    setReaderNonce((value) => value + 1);
  }, [key, profile, t]);

  return (
    <PageContainer width="full" innerClassName="gap-4 sm:gap-8">
      <PageHeader
        className="pb-4 sm:pb-6 [&>div:first-child]:mb-4 sm:[&>div:first-child]:mb-7"
        backLink={{ href: "/study", label: t("study.back") }}
        eyebrow={`${t("study.topic")} ${key}`}
        title={topic.titulo}
        description={<span className="hidden sm:inline">{t("study.topicDescription")}</span>}
      />

      {!isHydrated ? null : !profile ? (
        <Card tone="warning"><p className="text-sm text-text-secondary">{t("study.chooseProfile")}</p></Card>
      ) : (
        <Card padding="sm" className="hidden sm:block">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{t("study.topicStatus")}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-surface-muted px-3 py-1 text-sm font-medium text-text-primary">{t(`study.status.${status}`)}</span>
                <span className="text-sm text-text-muted">{t("study.savedAutomatically", { page })}</span>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <Button href={studyPdfPath(topic, "short")} variant="secondary">{t("study.openShort")}</Button>
              <Button href={studyPdfPath(topic, "preguntas")} variant="secondary">{t("study.openPreguntas")}</Button>
              <Button variant="subtle" onClick={resetTopic}>{t("study.reset")}</Button>
              {hasQuestions && (<Button href={`/test?mode=official-topic&topic=${key}&count=10`} variant="secondary">{t("study.topicTest")}</Button>)}
              {hasOriginalPracticeTopic(key) && <Button href={`/test?mode=official-topic&topic=${key}&count=25&source=original`} variant="secondary">{t("originalPractice.openTest")}</Button>}
            </div>
          </div>
          <p className="mt-3 border-t border-border-subtle pt-3 text-xs text-text-muted">{hasQuestions ? t("study.testMetricsNote") : t("officialSyllabus.noHighQuestions")}</p>
        </Card>
      )}

      {profile ? (
        <PdfStudyReader
          key={`${key}-${readerNonce}`}
          pdfUrl={longPdfUrl}
          title={`${key} ${topic.titulo}`}
          initialPage={page}
          onPageChange={saveVisiblePage}
          fullscreenActions={<CompletionActions hasQuestions={hasQuestions} topicKeyValue={key} status={status} nextTopic={nextTopic} compact onToggleCompleted={toggleCompleted} />}
          settingsActions={(
            <div className="grid gap-2">
              <Button href={studyPdfPath(topic, "short")} variant="secondary" fullWidth>{t("study.openShort")}</Button>
              <Button href={studyPdfPath(topic, "preguntas")} variant="secondary" fullWidth>{t("study.openPreguntas")}</Button>
              {hasQuestions && (<Button href={`/test?mode=official-topic&topic=${key}&count=10`} variant="secondary" fullWidth>{t("study.topicTest")}</Button>)}
              {hasOriginalPracticeTopic(key) && <Button href={`/test?mode=official-topic&topic=${key}&count=25&source=original`} variant="secondary" fullWidth>{t("originalPractice.openTest")}</Button>}
            </div>
          )}
        >
          <div className="border-t border-border bg-background p-4 sm:p-6">
            <Card tone="muted" className="mx-auto max-w-4xl">
              <h2 className="text-lg font-semibold text-text-primary">{t("study.finishTitle")}</h2>
              <p className="mt-2 text-sm leading-6 text-text-secondary">{hasQuestions ? t("study.finishHelp") : t("officialSyllabus.noHighQuestions")}</p>
              <div className="mt-4">
                <CompletionActions hasQuestions={hasQuestions} topicKeyValue={key} status={status} nextTopic={nextTopic} onToggleCompleted={toggleCompleted} />
              </div>
            </Card>
          </div>
        </PdfStudyReader>
      ) : null}
    </PageContainer>
  );
}
