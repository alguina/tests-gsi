import type { OfflineQuestion } from "@/lib/offline/types";

/**
 * Eleccion de preguntas sin red.
 *
 * El servidor pide una muestra aleatoria a la base y filtra por el banco de
 * estudio; aqui el banco ya esta filtrado, asi que basta con barajar. Para los
 * tests por tema se reparte igual que en `startOfficialTopicTestSession`:
 * cuota por tema y, si un tema se queda corto, lo que sobre de los demas.
 */

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(random() * (index + 1));
    [copy[index], copy[swapWith]] = [copy[swapWith], copy[index]];
  }

  return copy;
}

export function isPlayableQuestion(question: OfflineQuestion): boolean {
  return (
    question.answers.length >= 2 && question.answers.some((answer) => answer.isCorrect)
  );
}

export function pickRandomQuestions(
  pool: readonly OfflineQuestion[],
  count: number,
  random: () => number = Math.random,
): OfflineQuestion[] {
  if (count <= 0) return [];
  const playable = pool.filter(isPlayableQuestion);
  return shuffle(playable, random).slice(0, count);
}

export type TopicPick = {
  topics: string[];
  count: number;
};

export function pickTopicQuestions(
  pool: readonly OfflineQuestion[],
  { topics, count }: TopicPick,
  random: () => number = Math.random,
): OfflineQuestion[] {
  const keys = [...new Set(topics.map((topic) => topic.trim()).filter(Boolean))];

  if (!keys.length || count <= 0) return [];

  const byTopic = new Map<string, OfflineQuestion[]>();

  for (const key of keys) {
    byTopic.set(
      key,
      shuffle(
        pool.filter((question) => question.topic === key && isPlayableQuestion(question)),
        random,
      ),
    );
  }

  const quota = Math.floor(count / keys.length);
  const remainder = count % keys.length;
  const picked = new Set<string>();
  const result: OfflineQuestion[] = [];

  keys.forEach((key, index) => {
    const target = quota + (index < remainder ? 1 : 0);
    const available = byTopic.get(key) ?? [];

    for (const question of available.slice(0, target)) {
      if (picked.has(question.id) || result.length >= count) continue;
      picked.add(question.id);
      result.push(question);
    }
  });

  if (result.length < count) {
    const leftovers = shuffle(
      keys.flatMap((key) =>
        (byTopic.get(key) ?? []).filter((question) => !picked.has(question.id)),
      ),
      random,
    );

    for (const question of leftovers) {
      if (picked.has(question.id) || result.length >= count) continue;
      picked.add(question.id);
      result.push(question);
    }
  }

  return shuffle(result, random);
}
