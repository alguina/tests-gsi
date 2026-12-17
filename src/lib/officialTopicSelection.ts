import { findOfficialTopic } from "@/lib/officialTopics";

/**
 * Seleccion de varios temas oficiales en un mismo test.
 *
 * El enlace de siempre (`?mode=official-topic&topic=I.1`) sigue valiendo. El
 * parametro `topic` admite un tema, varios separados por comas
 * (`topic=I.1,II.3`) o el parametro repetido (`topic=I.1&topic=II.3`). Todo se
 * normaliza a una lista sin duplicados y sin temas que no existan en el
 * temario, para que un enlace viejo o mal escrito no rompa la pagina.
 */
export const MAX_OFFICIAL_TOPICS_PER_TEST = 58;

export function parseOfficialTopicParam(
  value: string | string[] | undefined,
): string[] {
  const chunks = value === undefined ? [] : Array.isArray(value) ? value : [value];
  const keys: string[] = [];

  for (const chunk of chunks) {
    for (const part of chunk.split(",")) {
      const key = part.trim();

      if (!key || keys.includes(key) || keys.length >= MAX_OFFICIAL_TOPICS_PER_TEST) {
        continue;
      }

      if (!findOfficialTopic(key)) {
        continue;
      }

      keys.push(key);
    }
  }

  return keys;
}

export function buildOfficialTopicTestHref(
  topics: readonly string[],
  count: number,
): string {
  return `/test?mode=official-topic&topic=${encodeURIComponent(topics.join(","))}&count=${count}`;
}

export function formatOfficialTopicsLabel(topics: readonly string[]): string {
  return topics.join(", ");
}
