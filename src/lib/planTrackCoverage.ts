/**
 * Qué cuenta como avance en el indicador "on track".
 *
 * Un solo criterio para el panel de Progreso, la franja de Estudiar y el
 * calendario: temas completados en el lector del temario. Los temas con
 * preguntas respondidas pero sin marcar, y los empezados sin terminar, se
 * enseñan aparte y nunca suman como "llevas N temas".
 */
export type PlanTrackCoverage = {
  /** Temas que cuentan como avance: los completados, sin repetir. */
  covered: string[];
  /** Temas marcados como completados en el lector. */
  reviewed: string[];
  /** Temas empezados sin terminar. No cuentan. */
  started: string[];
  /** Temas con preguntas respondidas pero sin marcar como completados. No cuentan. */
  practisedOnly: string[];
};

export function buildPlanTrackCoverage({
  reviewedTopicCodes,
  startedTopicCodes = [],
  topicsWithActivity = [],
}: {
  reviewedTopicCodes: readonly string[];
  startedTopicCodes?: readonly string[];
  topicsWithActivity?: readonly string[];
}): PlanTrackCoverage {
  const reviewed = [...new Set(reviewedTopicCodes)];
  const reviewedSet = new Set(reviewed);
  const started = [...new Set(startedTopicCodes)].filter((code) => !reviewedSet.has(code));
  const startedSet = new Set(started);
  const practisedOnly = [...new Set(topicsWithActivity)].filter(
    (code) => !reviewedSet.has(code) && !startedSet.has(code),
  );

  return { covered: reviewed, reviewed, started, practisedOnly };
}
