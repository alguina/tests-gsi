"use client";

import { useMemo } from "react";
import syllabus from "@/data/gsi-temario-oficial.json";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { usePlanTrackCoverage, useToday } from "@/components/progress/usePlanTrack";
import { useI18n } from "@/lib/i18n/useI18n";
import { DAILY_STUDY_WINDOW, EXAM_PHASE_WEEKS, PLAN_MILESTONES, SECOND_PASS_WEEKS } from "@/lib/studyPlan";
import {
  buildFirstPassSchedule,
  computeWeekProgress,
  formatReviewTopicCodes,
  type PlanWeekStatus,
} from "@/lib/studyPlanProgress";

const WEEK_BADGE: Record<PlanWeekStatus, BadgeVariant> = {
  done: "success",
  current: "accent",
  missed: "danger",
  upcoming: "neutral",
};

function formatExamWeekDates(startDate: string, endDate: string, locale: string): string {
  const language = locale === "es" ? "es-ES" : "en-US";
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const monthFormat = new Intl.DateTimeFormat(language, { month: "short", timeZone: "UTC" });
  const dayFormat = new Intl.DateTimeFormat(language, { day: "numeric", timeZone: "UTC" });
  const startMonth = monthFormat.format(start);
  const endMonth = monthFormat.format(end);
  const startDay = dayFormat.format(start);
  const endDay = dayFormat.format(end);

  return locale === "es"
    ? startMonth === endMonth
      ? `${startDay}–${endDay} ${startMonth}`
      : `${startDay} ${startMonth}–${endDay} ${endMonth}`
    : startMonth === endMonth
      ? `${startMonth} ${startDay}–${endDay}`
      : `${startMonth} ${startDay}–${endMonth} ${endDay}`;
}

export function StudyPlanPageContent() {
  const { t, locale } = useI18n();
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-US", { maximumFractionDigits: 1 }),
    [locale],
  );
  const today = useToday();
  const { covered } = usePlanTrackCoverage();
  const schedule = useMemo(() => buildFirstPassSchedule(), []);
  const weeks = useMemo(
    () => (today ? computeWeekProgress({ today, coveredTopicCodes: covered, schedule }) : null),
    [covered, schedule, today],
  );
  const currentWeek = weeks?.find((week) => week.isCurrent) ?? null;

  return (
    <PageContainer>
      <PageHeader backLink={{ href: "/study", label: t("study.back") }} eyebrow={t("studyPlan.eyebrow")} title={t("studyPlan.title")} description={t("studyPlan.description")} />

      <Card tone="muted">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
          {t("studyPlan.windowTitle", { start: DAILY_STUDY_WINDOW.start, end: DAILY_STUDY_WINDOW.end })}
        </p>
        <p className="mt-1 text-sm leading-6 text-text-primary">{t("studyPlan.windowReading")}</p>
        <p className="mt-1 text-sm leading-6 text-text-secondary">{t("studyPlan.windowMobile")}</p>
      </Card>

      <Card tone="muted">
        <p className="text-sm leading-6 text-text-secondary">{t("studyPlan.assumptions")}</p>
        <p className="mt-2 text-sm font-medium text-text-primary">{t("studyPlan.target")}</p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-text-primary">{t("studyPlan.priorityTitle")}</h2>
        <p className="mt-2 text-sm leading-6 text-text-primary">{t("studyPlan.priorityBody")}</p>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{t("studyPlan.prioritySupuesto")}</p>
      </Card>

      <Card as="section">
        <h2 className="text-lg font-semibold text-text-primary">{t("studyPriority.focusTitle")}</h2>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{t("studyPriority.planHelp")}</p>
        <ul className="mt-3 grid gap-2 text-sm text-text-primary sm:grid-cols-2">
          {(["useCases", "context", "classes", "entityRelationship", "relational", "architecture", "integration", "security", "delivery", "planning"] as const).map((skill) => (
            <li className="rounded-md border border-border px-3 py-2" key={skill}>{t(`studyPriority.skill.${skill}`)}</li>
          ))}
        </ul>
        <Button href="/study" variant="secondary" className="mt-4">{t("studyPriority.viewTopics")}</Button>
      </Card>

      <section>
        <h2 className="text-lg font-semibold text-text-primary">{t("studyPlan.firstPass")}</h2>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{t("studyPlan.firstPassHelp")}</p>

        {currentWeek ? (
          <Card tone="muted" className="mt-4" padding="sm">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
              {t("studyPlan.currentWeek", { dates: currentWeek.week.dates })}
            </p>
            <p className="mt-1 text-sm leading-6 text-text-primary">
              {t("studyPlan.currentWeekSummary", {
                done: numberFormat.format(currentWeek.completedTopics),
                total: currentWeek.topics.length,
                expected: numberFormat.format(currentWeek.expectedTopics),
              })}
            </p>
            <p className="mt-1 text-xs leading-5 text-text-muted">{t("studyPlan.weekHelp")}</p>
          </Card>
        ) : null}

        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="hidden grid-cols-[1fr_1fr_1.6fr_1.2fr] gap-4 border-b border-border bg-surface-muted px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-muted sm:grid">
            <span>{t("studyPlan.dates")}</span>
            <span>{t("studyPlan.topics")}</span>
            <span>{t("studyPlan.weeklyWork")}</span>
            <span>{t("studyPlan.weekProgress")}</span>
          </div>
          {schedule.map((item) => {
            const week = weeks?.[item.index] ?? null;
            const isCurrent = week?.isCurrent ?? false;

            return (
              <div
                key={item.week.dates}
                className={`grid gap-2 border-b border-border-subtle px-4 py-4 last:border-0 sm:grid-cols-[1fr_1fr_1.6fr_1.2fr] sm:gap-4 ${
                  isCurrent ? "border-l-2 border-l-accent bg-accent-muted/40" : ""
                }`}
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.week.dates}</p>
                  {isCurrent ? (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                      {t("studyPlan.youAreHere")}
                    </p>
                  ) : null}
                </div>
                <p className="text-sm font-semibold text-accent">{item.week.topics}</p>
                <div>
                  <p className="text-sm text-text-secondary">
                    {t(item.week.practice === "holiday" ? "studyPlan.practiceHoliday" : "studyPlan.practiceNormal")}
                  </p>
                  {week ? (
                    <p className="mt-1 text-xs leading-5 text-text-muted">
                      {t("studyPlan.reviewTopics", {
                        d7: formatReviewTopicCodes(week.reviewD7Topics),
                        d30: formatReviewTopicCodes(week.reviewD30Topics),
                      })}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1">
                  {week ? (
                    <>
                      <Badge variant={WEEK_BADGE[week.status]}>{t(`studyPlan.weekStatus.${week.status}`)}</Badge>
                      <p className="text-sm font-medium text-text-primary">
                        {t("studyPlan.weekDone", {
                          done: numberFormat.format(week.completedTopics),
                          total: week.topics.length,
                        })}
                      </p>
                      {week.status === "current" ? (
                        <p className="text-xs leading-5 text-text-secondary">
                          {t("studyPlan.weekExpectedToday", { expected: numberFormat.format(week.expectedTopics) })}
                        </p>
                      ) : null}
                      {week.status === "missed" ? (
                        <p className="text-xs leading-5 text-text-secondary">
                          {t("studyPlan.weekPending", { count: week.pendingTopics })}
                        </p>
                      ) : null}
                    </>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-text-primary">{t("studyPlan.milestones")}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PLAN_MILESTONES.map((milestone) => (
            <Card key={milestone.date} variant="stat" as="div">
              <p className="text-xs uppercase tracking-wide text-text-muted">{milestone.date}</p>
              <p className="mt-1 text-lg font-semibold text-text-primary">{milestone.completed} / {syllabus.length}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-text-primary">{t("studyPlan.secondPass")}</h2>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{t("studyPlan.secondPassHelp")}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SECOND_PASS_WEEKS.map((week) => (
            <Card key={week.startDate} padding="sm">
              <p className="text-xs font-medium text-text-muted">
                {formatExamWeekDates(week.startDate, week.endDate, locale)}
              </p>
              <p className="mt-1 font-semibold text-text-primary">
                {t(`studyPlan.secondPassWeek.${week.content}`)}
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                {t(week.content === "travel" ? "studyPlan.secondPassTravelPractice" : "studyPlan.secondPassPractice")}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <Card>
          <h2 className="text-lg font-semibold text-text-primary">{t("studyPlan.examPhase")}</h2>
          <p className="mt-2 text-sm leading-6 text-text-secondary">{t("studyPlan.examPhaseHelp")}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {EXAM_PHASE_WEEKS.map((week) => (
              <Card key={week.startDate} padding="sm" variant="default">
                <p className="text-xs font-medium text-text-muted">
                  {formatExamWeekDates(week.startDate, week.endDate, locale)}
                </p>
                <p className="mt-1 text-sm leading-5 text-text-secondary">
                  {t(`studyPlan.examPhaseWeek.${week.content}`)}
                </p>
              </Card>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <Card>
          <h2 className="text-lg font-semibold text-text-primary">{t("studyPlan.cadence")}</h2>
          <p className="mt-2 text-sm leading-6 text-text-secondary">{t("studyPlan.cadenceHelp")}</p>
          <p className="mt-3 text-sm font-medium text-text-primary">{t("studyPlan.delayRule")}</p>
        </Card>
      </section>
    </PageContainer>
  );
}
