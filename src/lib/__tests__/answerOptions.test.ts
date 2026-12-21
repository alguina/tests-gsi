import { describe, expect, it } from "vitest";
import {
  hasPlaceholderOptions,
  isPlaceholderOptionText,
  visibleOptions,
} from "@/lib/answerOptions";
import { gradeTest } from "@/lib/offline/grading";
import type { TestAnswer, TestQuestion } from "@/lib/testSession";

function answer(
  letter: string,
  text: string,
  isCorrect = false,
): TestAnswer {
  return { id: `answer-${letter}`, letter, text, isCorrect };
}

function question(answers: TestAnswer[]): TestQuestion {
  return {
    id: "question-1",
    text: "¿Cuál es la respuesta correcta?",
    block: null,
    topic: "I.4",
    year: null,
    exam: null,
    answers,
  };
}

describe("isPlaceholderOptionText", () => {
  it("marca como relleno un guion suelto y sus variantes", () => {
    for (const text of ["-", "—", "–", "−", " - ", "----", "...", "…", "", "   "]) {
      expect(isPlaceholderOptionText(text)).toBe(true);
    }
  });

  it("no marca como relleno una opción con texto", () => {
    for (const text of [
      "Ninguna de las anteriores",
      "1",
      "II",
      "A)",
      "Todas las respuestas son correctas",
    ]) {
      expect(isPlaceholderOptionText(text)).toBe(false);
    }
  });
});

describe("visibleOptions", () => {
  it("deja tres opciones cuando la cuarta es un guion", () => {
    const options = [
      answer("A", "Primera"),
      answer("B", "Segunda", true),
      answer("C", "Tercera"),
      answer("D", "-"),
    ];

    const visible = visibleOptions(options);

    expect(visible.map((option) => option.letter)).toEqual(["A", "B", "C"]);
    expect(hasPlaceholderOptions(visible)).toBe(false);
  });

  it("no toca la letra de la respuesta correcta", () => {
    const options = [
      answer("A", "Primera", true),
      answer("B", "Segunda"),
      answer("C", "Tercera"),
      answer("D", "-"),
    ];

    const visible = visibleOptions(options);
    const correct = visible.find((option) => option.isCorrect);

    expect(correct?.letter).toBe("A");
    expect(visible).toHaveLength(3);
  });

  it("deja la pregunta entera si al limpiar se queda sin opciones suficientes", () => {
    const options = [
      answer("A", "Primera", true),
      answer("B", "-"),
      answer("C", "—"),
      answer("D", "..."),
    ];

    expect(visibleOptions(options)).toHaveLength(4);
  });

  it("deja la pregunta entera si la correcta fuese el relleno", () => {
    const options = [
      answer("A", "Primera"),
      answer("B", "Segunda"),
      answer("C", "Tercera"),
      answer("D", "-", true),
    ];

    expect(visibleOptions(options)).toHaveLength(4);
  });

  it("no inventa ni reordena opciones cuando todas son reales", () => {
    const options = [
      answer("A", "Primera"),
      answer("B", "Segunda", true),
      answer("C", "Tercera"),
      answer("D", "Cuarta"),
    ];

    expect(visibleOptions(options)).toEqual(options);
  });
});

describe("corrección con tres opciones", () => {
  const threeOptions = question([
    answer("A", "Primera"),
    answer("B", "Segunda", true),
    answer("C", "Tercera"),
  ]);

  function grade(selectedLetter: string | null) {
    return gradeTest({
      sessionId: "session-1",
      mode: "random",
      title: null,
      questions: [threeOptions],
      selections: [{ questionId: "question-1", selectedLetter }],
    });
  }

  it("acierto: neto 1", () => {
    const result = grade("B");

    expect(result.correctCount).toBe(1);
    expect(result.netScore).toBe(1);
    expect(result.questions[0].correctLetter).toBe("B");
  });

  it("fallo: neto -1/3", () => {
    const result = grade("A");

    expect(result.wrongCount).toBe(1);
    expect(result.netScore).toBeCloseTo(-1 / 3, 10);
  });

  it("en blanco: neto 0", () => {
    const result = grade(null);

    expect(result.blankCount).toBe(1);
    expect(result.netScore).toBe(0);
  });

  it("una letra que ya no existe cuenta como blanco", () => {
    const result = grade("D");

    expect(result.blankCount).toBe(1);
    expect(result.wrongCount).toBe(0);
    expect(result.netScore).toBe(0);
  });
});
