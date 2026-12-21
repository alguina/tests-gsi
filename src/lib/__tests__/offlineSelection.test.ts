import { describe, expect, it } from "vitest";
import {
  isPlayableQuestion,
  pickRandomQuestions,
  pickTopicQuestions,
  shuffle,
} from "@/lib/offline/selection";
import type { OfflineQuestion } from "@/lib/offline/types";

function offlineQuestion(
  id: string,
  topic: string | null,
  options: { correct?: boolean; answers?: number } = {},
): OfflineQuestion {
  const count = options.answers ?? 4;
  return {
    id,
    text: `Pregunta ${id}`,
    block: "Bloque",
    topic,
    year: null,
    exam: null,
    answers: Array.from({ length: count }, (_, index) => ({
      id: `${id}-${index}`,
      letter: String.fromCharCode(65 + index),
      text: `Opcion ${index}`,
      isCorrect: options.correct === false ? false : index === 0,
    })),
  };
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe("shuffle", () => {
  it("no pierde ni repite elementos", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    const result = shuffle(items, seededRandom(7));
    expect([...result].sort((a, b) => a - b)).toEqual(items);
  });
});

describe("isPlayableQuestion", () => {
  it("exige dos opciones y una correcta", () => {
    expect(isPlayableQuestion(offlineQuestion("a", "I.1"))).toBe(true);
    expect(isPlayableQuestion(offlineQuestion("b", "I.1", { answers: 1 }))).toBe(false);
    expect(isPlayableQuestion(offlineQuestion("c", "I.1", { correct: false }))).toBe(false);
  });
});

describe("pickRandomQuestions", () => {
  it("devuelve el numero pedido y nunca repite", () => {
    const pool = Array.from({ length: 40 }, (_, index) =>
      offlineQuestion(`q${index}`, "I.1"),
    );

    const picked = pickRandomQuestions(pool, 10, seededRandom(3));

    expect(picked).toHaveLength(10);
    expect(new Set(picked.map((question) => question.id)).size).toBe(10);
  });

  it("descarta preguntas no jugables y se queda con lo que hay", () => {
    const pool = [
      offlineQuestion("ok1", "I.1"),
      offlineQuestion("sin-correcta", "I.1", { correct: false }),
      offlineQuestion("ok2", "I.1"),
    ];

    const picked = pickRandomQuestions(pool, 10, seededRandom(1));

    expect(picked.map((question) => question.id).sort()).toEqual(["ok1", "ok2"]);
  });
});

describe("pickTopicQuestions", () => {
  it("reparte una cuota por tema", () => {
    const pool = [
      ...Array.from({ length: 20 }, (_, index) => offlineQuestion(`a${index}`, "I.1")),
      ...Array.from({ length: 20 }, (_, index) => offlineQuestion(`b${index}`, "II.2")),
    ];

    const picked = pickTopicQuestions(
      pool,
      { topics: ["I.1", "II.2"], count: 10 },
      seededRandom(11),
    );

    expect(picked).toHaveLength(10);
    expect(picked.filter((question) => question.topic === "I.1")).toHaveLength(5);
    expect(picked.filter((question) => question.topic === "II.2")).toHaveLength(5);
  });

  it("rellena con otro tema cuando uno se queda corto", () => {
    const pool = [
      ...Array.from({ length: 2 }, (_, index) => offlineQuestion(`a${index}`, "I.1")),
      ...Array.from({ length: 30 }, (_, index) => offlineQuestion(`b${index}`, "II.2")),
    ];

    const picked = pickTopicQuestions(
      pool,
      { topics: ["I.1", "II.2"], count: 10 },
      seededRandom(5),
    );

    expect(picked).toHaveLength(10);
    expect(picked.filter((question) => question.topic === "I.1")).toHaveLength(2);
    expect(picked.filter((question) => question.topic === "II.2")).toHaveLength(8);
  });

  it("no inventa preguntas de un tema que no esta guardado", () => {
    const pool = Array.from({ length: 10 }, (_, index) =>
      offlineQuestion(`b${index}`, "II.2"),
    );

    const picked = pickTopicQuestions(
      pool,
      { topics: ["III.4"], count: 5 },
      seededRandom(2),
    );

    expect(picked).toHaveLength(0);
  });
});
