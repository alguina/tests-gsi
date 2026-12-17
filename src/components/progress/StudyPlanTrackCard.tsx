"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useProfile } from "@/components/profile/ProfileProvider";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/useI18n";
import { computePlanTrack, localIsoDate, type PlanTrack, type PlanTrackStatus } from "@/lib/studyPlanProgress";
import { useStudyProgress } from "@/lib/useStudyProgress";

type StudyPlanTrackCardProps = {
  /** Temas con al menos una pregunta respondida (datos del servidor). */
  topicsWithActivity: readonly string[];
};

function subscribeToDay(): () => void {
  return () => undefined;
}

const STATUS_BADGE: Record<PlanTrackStatus, BadgeVariant> = {
  "before-start": "neutral",
  "on-track": "success",
  ahead: "success",
  behind: "danger",
  completed: "success",
};

function formatDay(isoDate: string, locale: string): string {
  if (!isoDate) return "";
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
    day: "numeric",
    month: "short",
  });
}

export function StudyPlanTrackCard({ topicsWithActivity }: StudyPlanTrackCardProps) {
  const { t, locale } = useI18n();
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-US", { maximumFractionDigits: 1 }),
    [locale],
  );
  const { profile } = useProfile();
  const progress = useStudyProgress(profile?.id);
  // La fecha se resuelve en el navegador: el servidor devuelve null y así no
  // choca con el HTML que llega ya renderizado.
  const today = useSyncExternalStore(
    subscribeToDay,
    localIsoDate,
    () => null,
  );

  const reviewed = useMemo(
    () => Object.entries(progress).filter(([, value]) => value.status === "completed").map(([key]) => key),
    [progress],
  );
  const inProgress = useMemo(
    () => Object.entries(progress).filter(([, value]) => value.status === "in-progress").map(([key]) => key),
    [progress],
  );

  const covered = useMemo(() => {
    const codes = new Set<string>(topicsWithActivity);
    reviewed.forEach((code) => codes.add(code));
    return [...codes];
  }, [reviewed, topicsWithActivity]);

  const track: PlanTrack | null = useMemo(
    () => (today ? computePlanTrack({ today, coveredTopicCodes: covered }) : null),
    [covered, today],
  );

  if (!track) return null;

  const practisedOnly = covered.filter(
    (code) => !reviewed.includes(code) && topicsWithActivity.includes(code),
  ).length;
  const behindDays = track.dayDifference;
  const difference =
    track.status === "completed"
      ? t("planTrack.finished")
      : track.status === "on-track"
        ? t("planTrack.sameDay")
        : behindDays > 0
          ? t("planTrack.daysBehind", { count: behindDays })
          : t("planTrack.daysAhead", { count: Math.abs(behindDays) });

  const summary = (() => {
    switch (track.status) {
      case "completed":
        return t("planTrack.summaryCompleted", { total: track.totalTopics });
      case "before-start":
        return t("planTrack.summaryBeforeStart", {
          date: formatDay(track.planStartDate, locale),
          actual: track.actualTopics,
        });
      case "behind":
        return t("planTrack.summaryBehind", {
          days: behindDays,
          expected: numberFormat.format(track.expectedTopics),
          actual: track.actualTopics,
        });
      case "ahead":
        return t("planTrack.summaryAhead", {
          days: Math.abs(behindDays),
          expected: numberFormat.format(track.expectedTopics),
          actual: track.actualTopics,
        });
      default:
        return t("planTrack.summaryOnTrack", {
          expected: numberFormat.format(track.expectedTopics),
          actual: track.actualTopics,
        });
    }
  })();

  return (
    <Card as="article">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-text-muted">
            {t("planTrack.eyebrow")}
          </p>
          <h2 className="mt-1 text-base font-medium tracking-tight text-text-primary">{t("planTrack.title")}</h2>
        </div>
        <Badge variant={STATUS_BADGE[track.status]}>{t(`planTrack.status.${track.status}`)}</Badge>
      </div>

      <p className="mt-2 text-sm leading-6 text-text-secondary">{summary}</p>

      <div className="mt-6">
        <div
          className="relative h-3 w-full rounded-full bg-surface-muted"
          role="img"
          aria-label={t("planTrack.barLabel", {
            actual: track.actualTopics,
            expected: track.expectedTopics,
            total: track.totalTopics,
          })}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-accent"
            style={{ width: `${track.actualFraction * 100}%` }}
          />
          <div
            className="absolute inset-y-0 w-0 -translate-x-1/2 border-l-2 border-dashed border-text-primary/60"
            style={{ left: `${track.expectedFraction * 100}%` }}
          />
          <div
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-accent"
            style={{ left: `${track.actualFraction * 100}%` }}
          />
        </div>

        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          <li className="flex items-center gap-2 rounded-md bg-surface-muted px-3 py-2">
            <span className="h-3 w-3 shrink-0 rounded-full bg-accent" aria-hidden />
            <span className="min-w-0 text-xs leading-5 text-text-secondary">
              {t("planTrack.actual")}
              <span className="block text-sm font-semibold text-text-primary">
                {t("planTrack.topicsValue", { count: numberFormat.format(track.actualTopics), total: track.totalTopics })}
              </span>
            </span>
          </li>
          <li className="flex items-center gap-2 rounded-md bg-surface-muted px-3 py-2">
            <span className="h-3 w-0 shrink-0 border-l-2 border-dashed border-text-primary/60" aria-hidden />
            <span className="min-w-0 text-xs leading-5 text-text-secondary">
              {t("planTrack.expected")}
              <span className="block text-sm font-semibold text-text-primary">
                {t("planTrack.topicsValue", { count: numberFormat.format(track.expectedTopics), total: track.totalTopics })}
              </span>
            </span>
          </li>
          <li className="flex items-center gap-2 rounded-md bg-surface-muted px-3 py-2">
            <span className="min-w-0 text-xs leading-5 text-text-secondary">
              {t("planTrack.difference")}
              <span className="block text-sm font-semibold text-text-primary">{difference}</span>
            </span>
          </li>
        </ul>
      </div>

      <p className="mt-4 border-t border-border-subtle pt-3 text-xs leading-5 text-text-muted">
        {t("planTrack.criteria", {
          reviewed: reviewed.length,
          practised: practisedOnly,
          started: inProgress.length,
        })}
      </p>
      <p className="mt-1 text-xs leading-5 text-text-muted">{t("planTrack.help")}</p>
    </Card>
  );
}
