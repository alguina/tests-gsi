"use client";

import { useMemo, useState } from "react";
import { saveNoteAction } from "@/app/actions/test";
import { PageContainer } from "@/components/layout/PageContainer";
import { useProfile } from "@/components/profile/ProfileProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { SelectableOption } from "@/components/ui/SelectableOption";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { TabPanel, Tabs } from "@/components/ui/Tabs";
import { useI18n } from "@/lib/i18n/useI18n";
import type {
  ErrorNotebookData,
  NotebookEntryView,
  NotebookGroupView,
} from "@/lib/errorNotebookServer";
import { MAX_ALL_QUESTIONS_CAP } from "@/lib/testDraft";
import { FAILED_QUESTION_COUNTS } from "@/lib/testSession";
import { cn } from "@/lib/ui/cn";
import { controlStyles, spacing, typography } from "@/lib/ui/tokens";

type ErrorNotebookPageContentProps = {
  data: ErrorNotebookData | null;
};

type NotebookTab = "pending" | "dominated";

/** Longitud a partir de la cual el enunciado se recorta en la lista. */
const SHORT_STATEMENT_LENGTH = 180;

function filterGroups(
  groups: NotebookGroupView[],
  status: NotebookTab,
): NotebookGroupView[] {
  return groups
    .map((group) => ({
      ...group,
      entries: group.entries.filter((entry) => entry.status === status),
    }))
    .filter((group) => group.entries.length > 0);
}

function countEntries(groups: NotebookGroupView[]): number {
  return groups.reduce((total, group) => total + group.entries.length, 0);
}

export function ErrorNotebookPageContent({
  data,
}: ErrorNotebookPageContentProps) {
  const { t, locale } = useI18n();
  const { profile } = useProfile();

  const [tab, setTab] = useState<NotebookTab>("pending");
  const [reviewCount, setReviewCount] = useState<number | "all">(10);
  const [notes, setNotes] = useState<Record<string, string>>(data?.notes ?? {});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>(
    data?.notes ?? {},
  );
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
  const [noteErrorId, setNoteErrorId] = useState<string | null>(null);
  const [noteSavedId, setNoteSavedId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const dateFormat = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-US", {
        day: "numeric",
        month: "short",
      }),
    [locale],
  );

  const formatDate = (value: string | null): string => {
    if (!value) {
      return "";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
  };

  const pendingGroups = useMemo(
    () => (data ? filterGroups(data.groups, "pending") : []),
    [data],
  );
  const dominatedGroups = useMemo(
    () => (data ? filterGroups(data.groups, "dominated") : []),
    [data],
  );

  async function handleSaveNote(questionId: string) {
    const value = draftNotes[questionId] ?? "";
    setSavingNoteId(questionId);
    setNoteErrorId(null);
    setNoteSavedId(null);

    const result = await saveNoteAction(questionId, value, profile?.id);

    setSavingNoteId(null);

    if (!result.ok) {
      setNoteErrorId(questionId);
      return;
    }

    setNotes((previous) => {
      const next = { ...previous };
      const trimmed = value.trim();

      if (trimmed) {
        next[questionId] = trimmed;
      } else {
        delete next[questionId];
      }

      return next;
    });
    setDraftNotes((previous) => ({ ...previous, [questionId]: value.trim() }));
    setNoteSavedId(questionId);
  }

  function toggleExpanded(questionId: string) {
    setExpandedIds((current) =>
      current.includes(questionId)
        ? current.filter((id) => id !== questionId)
        : [...current, questionId],
    );
  }

  function renderEntry(entry: NotebookEntryView) {
    const isDominated = entry.status === "dominated";
    const note = notes[entry.questionId] ?? "";
    const isNoteOpen = openNoteId === entry.questionId;
    const questionText = entry.text ?? t("errorNotebook.questionUnavailable");
    const isLong = questionText.length > SHORT_STATEMENT_LENGTH;
    const isExpanded = expandedIds.includes(entry.questionId);

    return (
      <li key={entry.questionId} className="py-4 first:pt-0 last:pb-0">
        <p
          className={cn(
            "text-sm leading-relaxed text-text-primary",
            isLong && !isExpanded ? "line-clamp-3" : undefined,
          )}
        >
          {questionText}
        </p>
        {isLong ? (
          <button
            type="button"
            className={cn(
              typography.meta,
              "mt-1 underline decoration-border underline-offset-2 transition hover:text-text-secondary",
              controlStyles.focusRing,
            )}
            aria-expanded={isExpanded}
            onClick={() => toggleExpanded(entry.questionId)}
          >
            {isExpanded
              ? t("errorNotebook.showLess")
              : t("errorNotebook.showMore")}
          </button>
        ) : null}

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <Badge variant={isDominated ? "success" : "warning"}>
            {isDominated
              ? t("errorNotebook.badgeDominated")
              : t("errorNotebook.badgePending")}
          </Badge>
          <span className={typography.meta}>
            {t("errorNotebook.failedTimes", { count: entry.failCount })}
          </span>
          <span className={typography.meta} aria-hidden="true">
            ·
          </span>
          <span className={typography.meta}>
            {t("errorNotebook.lastFailed", {
              date: formatDate(entry.lastFailedAt),
            })}
          </span>
          {isDominated ? (
            <span className={typography.meta}>
              {t("errorNotebook.dominatedOn", {
                date: formatDate(entry.dominatedAt),
              })}
            </span>
          ) : entry.consecutiveCorrect > 0 ? (
            <span className={typography.meta}>
              {t("errorNotebook.streak", { count: entry.consecutiveCorrect })}
            </span>
          ) : null}
        </div>

        <dl className="mt-3 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
          <div className="flex gap-1.5">
            <dt className="shrink-0 text-text-muted">
              {t("errorNotebook.yourAnswer")}:
            </dt>
            <dd className="min-w-0 text-danger">
              {entry.lastWrongLetter
                ? `${entry.lastWrongLetter}${
                    entry.lastWrongAnswerText
                      ? ` — ${entry.lastWrongAnswerText}`
                      : ""
                  }`
                : t("errorNotebook.noAnswer")}
            </dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="shrink-0 text-text-muted">
              {t("errorNotebook.correctAnswer")}:
            </dt>
            <dd className="min-w-0 text-success">
              {entry.correctLetter
                ? `${entry.correctLetter}${
                    entry.correctAnswerText
                      ? ` — ${entry.correctAnswerText}`
                      : ""
                  }`
                : t("errorNotebook.noAnswer")}
            </dd>
          </div>
        </dl>

        <div className="mt-3">
          <Button
            variant="link"
            size="sm"
            aria-expanded={isNoteOpen}
            onClick={() =>
              setOpenNoteId((current) =>
                current === entry.questionId ? null : entry.questionId,
              )
            }
          >
            {note ? t("errorNotebook.noteEdit") : t("errorNotebook.noteAdd")}
          </Button>

          {isNoteOpen ? (
            <div className="mt-2 space-y-2">
              <textarea
                rows={3}
                value={draftNotes[entry.questionId] ?? ""}
                onChange={(event) =>
                  setDraftNotes((previous) => ({
                    ...previous,
                    [entry.questionId]: event.target.value,
                  }))
                }
                placeholder={t("errorNotebook.notePlaceholder")}
                aria-label={t("errorNotebook.noteAdd")}
                className={cn(
                  spacing.controlRadius,
                  controlStyles.field,
                  controlStyles.fieldText,
                  "min-h-20 px-3 py-2 leading-6",
                )}
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="subtle"
                  size="sm"
                  onClick={() => void handleSaveNote(entry.questionId)}
                  disabled={savingNoteId === entry.questionId}
                >
                  {savingNoteId === entry.questionId
                    ? t("errorNotebook.noteSaving")
                    : t("errorNotebook.noteSave")}
                </Button>
                {noteSavedId === entry.questionId ? (
                  <span className={cn(typography.meta, "text-success")}>
                    {t("errorNotebook.noteSaved")}
                  </span>
                ) : null}
                {noteErrorId === entry.questionId ? (
                  <span className={cn(typography.meta, "text-danger")}>
                    {t("errorNotebook.noteSaveFailed")}
                  </span>
                ) : null}
              </div>
            </div>
          ) : note ? (
            <p className="mt-2 border-l-2 border-border pl-3 text-xs leading-relaxed text-text-secondary">
              {note}
            </p>
          ) : null}
        </div>
      </li>
    );
  }

  function renderGroups(groups: NotebookGroupView[]) {
    return groups.map((group) => (
      <Card key={group.topicKey} as="section" padding="sm">
        <SectionHeader
          title={`${group.topicKey} · ${group.topicTitle}`}
          action={
            <span className={typography.meta}>
              {t("errorNotebook.groupCount", { count: group.entries.length })}
            </span>
          }
        />
        <ul className="mt-3 divide-y divide-border-subtle">
          {group.entries.map((entry) => renderEntry(entry))}
        </ul>
      </Card>
    ));
  }

  const summary = data?.summary;

  return (
    <PageContainer>
      <PageHeader
        eyebrow={t("errorNotebook.eyebrow")}
        title={t("errorNotebook.title")}
        description={t("errorNotebook.description")}
      />

      {!data || !summary ? (
        <Card tone="danger">{t("errorNotebook.loadError")}</Card>
      ) : summary.failureCount === 0 ? (
        <EmptyState
          title={t("errorNotebook.noDataTitle")}
          description={t("errorNotebook.noDataDescription")}
          action={
            <Button href="/train" variant="secondary">
              {t("errorNotebook.goToTrain")}
            </Button>
          }
        />
      ) : (
        <>
          <section
            className="grid grid-cols-2 gap-3"
            aria-label={t("errorNotebook.title")}
          >
            <StatCard
              label={t("errorNotebook.pending")}
              value={summary.pendingCount}
            />
            <StatCard
              label={t("errorNotebook.dominatedThisWeek")}
              value={summary.dominatedThisWeekCount}
            />
          </section>

          {summary.excludedCount > 0 ? (
            <Card tone="muted" padding="sm">
              <p className={typography.meta}>
                {t("errorNotebook.excludedNotice", {
                  count: summary.excludedCount,
                })}
              </p>
            </Card>
          ) : null}

          <Card as="section">
            <SectionHeader
              title={t("errorNotebook.reviewTitle")}
              description={t("errorNotebook.reviewDescription")}
            />

            {summary.pendingCount > 0 ? (
              <>
                <div
                  className="mt-4 grid grid-cols-3 gap-3"
                  role="group"
                  aria-label={t("errorNotebook.reviewTitle")}
                >
                  {FAILED_QUESTION_COUNTS.map((option) => (
                    <SelectableOption
                      key={String(option)}
                      selected={reviewCount === option}
                      onClick={() => setReviewCount(option)}
                      className="min-h-11"
                    >
                      {option === "all"
                        ? t("errorNotebook.reviewAll", {
                            count: summary.pendingCount,
                          })
                        : t("test.questionsCount", { count: option })}
                    </SelectableOption>
                  ))}
                </div>

                <Button
                  className="mt-4"
                  fullWidth
                  href={`/test?mode=failed&count=${reviewCount}`}
                >
                  {t("errorNotebook.reviewStart")}
                </Button>

                <p className={cn("mt-3", typography.meta)}>
                  {t("errorNotebook.reviewOrder")}
                </p>

                {reviewCount === "all" &&
                summary.pendingCount > MAX_ALL_QUESTIONS_CAP ? (
                  <p className={cn("mt-2", typography.meta)}>
                    {t("errorNotebook.reviewCapNote", {
                      cap: MAX_ALL_QUESTIONS_CAP,
                      count: summary.pendingCount,
                    })}
                  </p>
                ) : null}
              </>
            ) : (
              <p className={cn("mt-3", typography.body)}>
                {t("errorNotebook.noPending")}
              </p>
            )}
          </Card>

          {!data.notesAvailable ? (
            <Card tone="warning" padding="sm">
              <p className={typography.meta}>
                {t("errorNotebook.notesUnavailable")}
              </p>
            </Card>
          ) : null}

          <Tabs
            tabs={[
              {
                id: "pending",
                label: t("errorNotebook.tabPending", {
                  count: countEntries(pendingGroups),
                }),
              },
              {
                id: "dominated",
                label: t("errorNotebook.tabDominated", {
                  count: countEntries(dominatedGroups),
                }),
              },
            ]}
            value={tab}
            onChange={(value) => setTab(value as NotebookTab)}
            ariaLabel={t("errorNotebook.title")}
          />

          <TabPanel
            id="pending"
            labelledBy="tab-pending"
            hidden={tab !== "pending"}
          >
            {pendingGroups.length ? (
              <div className="flex flex-col gap-4">
                {renderGroups(pendingGroups)}
              </div>
            ) : (
              <Card>
                <p className={typography.body}>{t("errorNotebook.noPending")}</p>
              </Card>
            )}
          </TabPanel>

          <TabPanel
            id="dominated"
            labelledBy="tab-dominated"
            hidden={tab !== "dominated"}
          >
            {dominatedGroups.length ? (
              <div className="flex flex-col gap-4">
                {renderGroups(dominatedGroups)}
              </div>
            ) : (
              <Card>
                <p className={typography.body}>
                  {t("errorNotebook.noDominated")}
                </p>
              </Card>
            )}
          </TabPanel>
        </>
      )}
    </PageContainer>
  );
}
