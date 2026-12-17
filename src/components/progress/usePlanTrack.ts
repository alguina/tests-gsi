"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useProfile } from "@/components/profile/ProfileProvider";
import {
  computePlanTrack,
  localIsoDate,
  type PlanTrack,
} from "@/lib/studyPlanProgress";
import { useStudyProgress } from "@/lib/useStudyProgress";
import { buildPlanTrackCoverage, type PlanTrackCoverage } from "@/lib/planTrackCoverage";

function subscribeToDay(): () => void {
  return () => undefined;
}

/**
 * Fecha de hoy en el navegador. El servidor devuelve null para que el HTML que
 * llega ya renderizado no choque con el del cliente.
 */
export function useToday(): string | null {
  return useSyncExternalStore(subscribeToDay, localIsoDate, () => null);
}

export type PlanTrackState = PlanTrackCoverage & {
  track: PlanTrack;
};

/**
 * Temas que cuentan como avance, con el criterio único de `planTrackCoverage`:
 * los completados en el lector. Las preguntas respondidas no suman temas.
 */
export function usePlanTrackCoverage(topicsWithActivity: readonly string[]): PlanTrackCoverage {
  const { profile } = useProfile();
  const progress = useStudyProgress(profile?.id);

  const reviewed = useMemo(
    () => Object.entries(progress).filter(([, value]) => value.status === "completed").map(([key]) => key),
    [progress],
  );
  const started = useMemo(
    () => Object.entries(progress).filter(([, value]) => value.status === "in-progress").map(([key]) => key),
    [progress],
  );

  return useMemo(
    () =>
      buildPlanTrackCoverage({
        reviewedTopicCodes: reviewed,
        startedTopicCodes: started,
        topicsWithActivity,
      }),
    [reviewed, started, topicsWithActivity],
  );
}

/**
 * Estado del indicador "on track". Todo sale de `computePlanTrack`, que a su vez
 * lee `FIRST_PASS_WEEKS`: si cambia el plan, cambia el indicador.
 */
export function usePlanTrack(topicsWithActivity: readonly string[] = []): PlanTrackState | null {
  const today = useToday();
  const coverage = usePlanTrackCoverage(topicsWithActivity);

  const track = useMemo(
    () => (today ? computePlanTrack({ today, coveredTopicCodes: coverage.covered }) : null),
    [coverage.covered, today],
  );

  if (!track) return null;
  return { track, ...coverage };
}
