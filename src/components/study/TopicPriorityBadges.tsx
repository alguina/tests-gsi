"use client";

import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n/useI18n";
import { getTopicStudyPriority, type StudyPriority } from "@/lib/studyPriorities";

const VARIANTS: Record<StudyPriority, BadgeVariant> = {
  high: "accent",
  medium: "neutral",
  low: "neutral",
};

export function TopicPriorityBadges({ code, detail = false }: { code: string; detail?: boolean }) {
  const { t } = useI18n();
  const priority = getTopicStudyPriority(code);
  if (!priority) return null;

  return (
    <div className="mt-2 space-y-1">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={VARIANTS[priority.study]}>
          {t("studyPriority.study")}: {t(`studyPriority.level.${priority.study}`)}
        </Badge>
        <span className="text-xs text-text-secondary">
          {t("studyPriority.test")}: {t(`studyPriority.level.${priority.test}`)}
          {" · "}
          {t("studyPriority.development")}: {t(`studyPriority.level.${priority.development}`)}
        </span>
      </div>
      {detail && <p className="text-xs text-text-muted">{t("studyPriority.historicalCount", { count: priority.historicalQuestions })}</p>}
    </div>
  );
}
