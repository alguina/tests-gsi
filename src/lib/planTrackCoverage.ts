/**
 * Qué cuenta como avance en el indicador "on track".
 *
 * El avance refleja únicamente el progreso del lector del temario: temas
 * completados cuentan; temas en curso se muestran aparte y no cuentan.
 */
export type PlanTrackCoverage = {
  /** Temas que cuentan como avance: los completados, sin repetir. */
  covered: string[];
  /** Temas marcados como completados en el lector. */
  reviewed: string[];
  /** Temas empezados sin terminar en el lector. No cuentan. */
  started: string[];
};

export function buildPlanTrackCoverage({
  reviewedTopicCodes,
  startedTopicCodes = [],
}: {
  reviewedTopicCodes: readonly string[];
  startedTopicCodes?: readonly string[];
}): PlanTrackCoverage {
  const reviewed = [...new Set(reviewedTopicCodes)];
  const reviewedSet = new Set(reviewed);
  const started = [...new Set(startedTopicCodes)].filter((code) => !reviewedSet.has(code));

  return { covered: reviewed, reviewed, started };
}
