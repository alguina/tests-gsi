import { describe, expect, it } from "vitest";
import {
  buildSessionUpload,
  gradeTest,
  normalizeSelectedLetter,
} from "@/lib/offline/grading";
import type { TestQuestion } from "@/lib/testSession";

function question(
  id: string,
  correctLetter: string,
  extra: Partial<TestQuestion> = {},
): TestQuestion {
  return {
    id,
    text: `Pregunta ${id}`,
    block: "Bloque",
    topic: "I.1",
    year: "2025",
    exam: "GSI",
    answers: ["A", "B", "C", "D"].map((letter) => ({
      id: `${id}-${letter}`,
      letter,
      text: `Opcion ${letter}`,
      isCorrect: letter === correctLetter,
    })),
    ...extra,
  };
}

describe("gradeTest", () => {
  const questions = [question("q1", "B"), question("q2", "A"), question("q3", "D")];

  it("cuenta aciertos, fallos y blancos como el servidor", () => {
    const result = gradeTest({
      sessionId: "s1",
      mode: "random",
      title: "Random test (3)",
      questions,
      selections: [
        { questionId: "q1", selectedLetter: "b" },
        { questionId: "q2", selectedLetter: "C" },
        { questionId: "q3", selectedLetter: null },
      ],
    });

    expect(result.correctCount).toBe(1);
    expect(result.wrongCount).toBe(1);
    expect(result.blankCount).toBe(1);
    expect(result.netScore).toBeCloseTo(1 - 1 / 3, 10);
    expect(result.accuracyPercent).toBe(50);
    expect(result.questions[0].selectedLetter).toBe("B");
    expect(result.questions[0].isCorrect).toBe(true);
    expect(result.questions[1].isCorrect).toBe(false);
    expect(result.questions[2].isBlank).toBe(true);
  });

  it("trata una letra que no existe como blanco", () => {
    const result = gradeTest({
      sessionId: "s2",
      mode: "random",
      title: null,
      questions: [question("q1", "B")],
      selections: [{ questionId: "q1", selectedLetter: "Z" }],
    });

    expect(result.blankCount).toBe(1);
    expect(result.wrongCount).toBe(0);
    expect(result.questions[0].selectedLetter).toBeNull();
  });

  it("deja la precision en null cuando no se responde nada", () => {
    const result = gradeTest({
      sessionId: "s3",
      mode: "random",
      title: null,
      questions: [question("q1", "B")],
      selections: [],
    });

    expect(result.accuracyPercent).toBeNull();
    expect(result.blankCount).toBe(1);
  });
});

describe("buildSessionUpload", () => {
  it("genera filas con el id de sesion del navegador y sin duplicados", () => {
    const questions = [question("q1", "B"), question("q2", "A")];
    const result = gradeTest({
      sessionId: "session-offline-1",
      mode: "random",
      title: "Random test (2)",
      questions,
      selections: [
        { questionId: "q1", selectedLetter: "B" },
        { questionId: "q2", selectedLetter: null },
      ],
    });

    const upload = buildSessionUpload({
      sessionId: "session-offline-1",
      userId: "user-1",
      mode: "random",
      title: "Random test (2)",
      result,
      startedAt: "2026-12-21T07:00:00.000Z",
      completedAt: "2026-12-21T07:10:00.000Z",
    });

    expect(upload.id).toBe("session-offline-1");
    expect(upload.session.id).toBe("session-offline-1");
    expect(upload.session.total_questions).toBe(2);
    expect(upload.session.completed_at).toBe("2026-12-21T07:10:00.000Z");
    expect(upload.session.metadata).toEqual({ source: "offline" });
    expect(upload.sessionQuestions).toHaveLength(2);
    expect(upload.sessionQuestions.map((row) => row.position)).toEqual([0, 1]);
    expect(new Set(upload.sessionQuestions.map((row) => row.question_id)).size).toBe(2);

    const [first, second] = upload.attempts;
    expect(first.selected_answer_id).toBe("q1-B");
    expect(first.correct_answer_id).toBe("q1-B");
    expect(first.is_correct).toBe(true);
    expect(second.selected_answer_id).toBeNull();
    expect(second.is_blank).toBe(true);
    expect(second.correct_answer_id).toBe("q2-A");
  });
});

describe("normalizeSelectedLetter", () => {
  it("normaliza a mayusculas y descarta vacios", () => {
    expect(normalizeSelectedLetter(" b ")).toBe("B");
    expect(normalizeSelectedLetter("")).toBeNull();
    expect(normalizeSelectedLetter(null)).toBeNull();
  });
});
