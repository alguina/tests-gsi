"use client";

import { useMemo } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/useI18n";
import { PlanTrackBar } from "@/components/progress/PlanTrackBar";
import { STATUS_BADGE, planTrackDifference, planTrackSummary } from "@/components/progress/planTrackText";
import { usePlanTrack } from "@/components/progress/usePlanTrack";

type StudyPlanTrackCardProps = {
  /** Temas con al menos una pregunta respondida (datos del servidor). */
  topicsWithActivity: readonly string[];
};

export function StudyPlanTrackCard({ topicsWithActivity }: StudyPlanTrackCardProps) {
  const { t, locale } = useI18n();
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-US", { maximumFractionDigits: 1 }),
    [locale],
  );
  const state = usePlanTrack(topicsWithActivity);

  if (!state) return null;

  const { track, reviewed, inProgress, practisedOnly } = state;
  const difference = planTrackDifference(track, t);
  const summary = planTrackSummary(track, t, numberFormat, locale);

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
        <PlanTrackBar
          actualFraction={track.actualFraction}
          expectedFraction={track.expectedFraction}
          label={t("planTrack.barLabel", {
            actual: track.actualTopics,
            expected: track.expectedTopics,
            total: track.totalTopics,
          })}
        />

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
          practised: practisedOnly.length,
          started: inProgress.length,
        })}
      </p>
      <p className="mt-1 text-xs leading-5 text-text-muted">{t("planTrack.help")}</p>
    </Card>
  );
}
