"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useProfile } from "@/components/profile/ProfileProvider";
import {
  computePlanTrack,
  localIsoDate,
  type PlanTrack,
} from "@/lib/studyPlanProgress";
import { useStudyProgress } from "@/lib/useStudyProgress";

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

export type CoveredTopics = {
  /** Temas que cuentan como hechos: revisados en local y practicados en tests. */
  covered: string[];
  /** Temas marcados como completados en el lector de temario. */
  reviewed: string[];
  /** Temas empezados sin terminar: no cuentan como hechos. */
  inProgress: string[];
  /** Temas con tests hechos pero sin marcar como completados. */
  practisedOnly: string[];
};

export function useCoveredTopics(topicsWithActivity: readonly string[]): CoveredTopics {
  const { profile } = useProfile();
  const progress = useStudyProgress(profile?.id);

  const reviewed = useMemo(
    () => Object.entries(progress).filter(([, value]) => value.status === "completed").map(([key]) => key),
    [progress],
  );
  const inProgress = useMemo(
    () => Object.entries(progress).filter(([, value]) => value.status === "in-progress").map(([key]) => key),
    [progress],
  );

  return useMemo(() => {
    const codes = new Set<string>(topicsWithActivity);
    reviewed.forEach((code) => codes.add(code));
    const practisedOnly = topicsWithActivity.filter((code) => !reviewed.includes(code));
    return { covered: [...codes], reviewed, inProgress, practisedOnly };
  }, [inProgress, reviewed, topicsWithActivity]);
}

export type PlanTrackState = {
  track: PlanTrack;
} & CoveredTopics;

/**
 * Estado del indicador "on track". Todo sale de `computePlanTrack`, que a su vez
 * lee `FIRST_PASS_WEEKS`: si cambia el plan, cambia el indicador.
 */
export function usePlanTrack(topicsWithActivity: readonly string[]): PlanTrackState | null {
  const today = useToday();
  const covered = useCoveredTopics(topicsWithActivity);

  const track = useMemo(
    () => (today ? computePlanTrack({ today, coveredTopicCodes: covered.covered }) : null),
    [covered.covered, today],
  );

  if (!track) return null;
  return { track, ...covered };
}
