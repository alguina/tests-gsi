"use client";

import { useMemo } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/useI18n";
import { PlanTrackBar } from "@/components/progress/PlanTrackBar";
import { STATUS_BADGE, planTrackDifference, planTrackSummary } from "@/components/progress/planTrackText";
import { usePlanTrack } from "@/components/progress/usePlanTrack";

type StudyPlanTrackCompactProps = {
  /** Temas con al menos una pregunta respondida (datos del servidor). */
  topicsWithActivity: readonly string[];
};

/**
 * La misma información que la tarjeta de Progreso, en una franja: sirve para
 * ver si va en plazo sin salir de la pantalla donde estudia.
 */
export function StudyPlanTrackCompact({ topicsWithActivity }: StudyPlanTrackCompactProps) {
  const { t, locale } = useI18n();
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-US", { maximumFractionDigits: 1 }),
    [locale],
  );
  const state = usePlanTrack(topicsWithActivity);

  if (!state) return null;

  const { track, reviewed, started, practisedOnly } = state;
  const difference = planTrackDifference(track, t);
  const summary = planTrackSummary(track, t, numberFormat, locale);

  return (
    <Card as="article" variant="editorial" padding="sm" className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-text-muted">
          {t("planTrack.title")}
        </p>
        <Badge variant={STATUS_BADGE[track.status]}>{t(`planTrack.status.${track.status}`)}</Badge>
      </div>

      <p className="mt-1.5 text-sm leading-6 text-text-secondary">{summary}</p>

      <PlanTrackBar
        size="compact"
        className="mt-3"
        actualFraction={track.actualFraction}
        expectedFraction={track.expectedFraction}
        label={t("planTrack.barLabel", {
          actual: track.actualTopics,
          expected: track.expectedTopics,
          total: track.totalTopics,
        })}
      />

      <dl className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-xs leading-5 text-text-muted">
        <div className="flex items-baseline gap-1.5">
          <span className="h-2 w-2 self-center rounded-full bg-accent" aria-hidden />
          <dt>{t("planTrack.actual")}</dt>
          <dd className="text-sm font-semibold text-text-primary">
            {t("planTrack.topicsValue", {
              count: numberFormat.format(track.actualTopics),
              total: track.totalTopics,
            })}
          </dd>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="h-2.5 w-0 self-center border-l-2 border-dashed border-text-primary/60" aria-hidden />
          <dt>{t("planTrack.expected")}</dt>
          <dd className="text-sm font-semibold text-text-primary">
            {t("planTrack.topicsValue", {
              count: numberFormat.format(track.expectedTopics),
              total: track.totalTopics,
            })}
          </dd>
        </div>
        <div className="flex items-baseline gap-1.5">
          <dt>{t("planTrack.difference")}</dt>
          <dd className="text-sm font-semibold text-text-primary">{difference}</dd>
        </div>
      </dl>

      <p className="mt-2 text-xs leading-5 text-text-muted">
        {t("planTrack.criteria", {
          reviewed: reviewed.length,
          practised: practisedOnly.length,
          started: started.length,
        })}
      </p>
      <p className="mt-1 text-xs leading-5 text-text-muted">{t("planTrack.compactHelp")}</p>
    </Card>
  );
}
