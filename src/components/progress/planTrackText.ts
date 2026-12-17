"use client";

import type { BadgeVariant } from "@/components/ui/Badge";
import type { PlanTrack, PlanTrackStatus } from "@/lib/studyPlanProgress";
import type { TranslationParams } from "@/lib/i18n/types";

type Translate = (key: string, params?: TranslationParams) => string;

export const STATUS_BADGE: Record<PlanTrackStatus, BadgeVariant> = {
  "before-start": "neutral",
  "on-track": "success",
  ahead: "success",
  behind: "danger",
  completed: "success",
};

export function formatDay(isoDate: string, locale: string): string {
  if (!isoDate) return "";
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
    day: "numeric",
    month: "short",
  });
}

/** "Al día", "5 días atrasado"… */
export function planTrackDifference(track: PlanTrack, t: Translate): string {
  if (track.status === "completed") return t("planTrack.finished");
  if (track.status === "on-track") return t("planTrack.sameDay");
  return track.dayDifference > 0
    ? t("planTrack.daysBehind", { count: track.dayDifference })
    : t("planTrack.daysAhead", { count: Math.abs(track.dayDifference) });
}

/** Frase que resume el estado: qué pedía el plan y qué hay hecho. */
export function planTrackSummary(
  track: PlanTrack,
  t: Translate,
  numberFormat: Intl.NumberFormat,
  locale: string,
): string {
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
        days: track.dayDifference,
        expected: numberFormat.format(track.expectedTopics),
        actual: track.actualTopics,
      });
    case "ahead":
      return t("planTrack.summaryAhead", {
        days: Math.abs(track.dayDifference),
        expected: numberFormat.format(track.expectedTopics),
        actual: track.actualTopics,
      });
    default:
      return t("planTrack.summaryOnTrack", {
        expected: numberFormat.format(track.expectedTopics),
        actual: track.actualTopics,
      });
  }
}
