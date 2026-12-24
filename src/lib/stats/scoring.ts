export function computeNetScore(correct: number, wrong: number): number {
  return correct - wrong / 3;
}

/** Aciertos menos fallos/3, escalados sobre TODAS las preguntas, incluidos los blancos. */
export function normalizeNetScoreTo100(
  netScore: number,
  totalQuestions: number,
): number | null {
  if (totalQuestions <= 0) {
    return null;
  }

  return Math.round((netScore * (100 / totalQuestions)) * 100) / 100;
}
