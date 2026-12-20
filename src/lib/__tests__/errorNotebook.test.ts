import { describe, expect, it } from "vitest";
import {
  buildErrorNotebook,
  formatDateKey,
  getWeekStartKey,
  selectPendingReviewIds,
  type NotebookAttempt,
  type NotebookClassifier,
} from "@/lib/errorNotebook";

type Outcome = "correct" | "wrong" | "blank";

function attempt(
  questionId: string,
  outcome: Outcome,
  answeredAt: string,
): NotebookAttempt {
  if (outcome === "blank") {
    return {
      questionId,
      isCorrect: false,
      isBlank: true,
      answeredAt,
      selectedLetter: null,
      correctLetter: "A",
    };
  }

  return {
    questionId,
    isCorrect: outcome === "correct",
    isBlank: false,
    answeredAt,
    selectedLetter: outcome === "correct" ? "A" : "B",
    correctLetter: "A",
  };
}

const topics: Record<string, { topicKey: string; topicTitle: string }> = {
  q1: { topicKey: "I.1", topicTitle: "Tema uno" },
  q2: { topicKey: "I.2", topicTitle: "Tema dos" },
  q3: { topicKey: "I.2", topicTitle: "Tema dos" },
  q4: { topicKey: "II.3", topicTitle: "Tema tres" },
};

const classify: NotebookClassifier = (questionId) => topics[questionId] ?? null;

function build(attempts: NotebookAttempt[], now = new Date("2026-12-20T12:00:00+01:00")) {
  return buildErrorNotebook(attempts, {
    now,
    classify,
    topicOrder: ["I.1", "I.2", "II.3"],
  });
}

describe("error notebook: fallos", () => {
  it("no inventa nada cuando no hay intentos guardados", () => {
    const notebook = build([]);

    expect(notebook.entries).toHaveLength(0);
    expect(notebook.groups).toHaveLength(0);
    expect(notebook.summary).toMatchObject({
      pendingCount: 0,
      dominatedCount: 0,
      dominatedThisWeekCount: 0,
      excludedCount: 0,
      failureCount: 0,
      lastFailedAt: null,
    });
  });

  it("cuenta como fallo solo la respuesta contestada y errónea", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "blank", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-03T10:00:00+01:00"),
    ]);

    expect(notebook.entries).toHaveLength(1);
    expect(notebook.entries[0]).toMatchObject({
      questionId: "q1",
      failCount: 1,
      lastWrongLetter: "B",
      correctLetter: "A",
      attemptCount: 3,
      status: "pending",
      consecutiveCorrect: 1,
    });
  });

  it("un blanco no crea una entrada si nunca la falló", () => {
    const notebook = build([attempt("q1", "blank", "2026-12-01T10:00:00+01:00")]);

    expect(notebook.entries).toHaveLength(0);
    expect(notebook.summary.failureCount).toBe(0);
  });

  it("no cuenta los aciertos anteriores al último fallo", () => {
    const notebook = build([
      attempt("q1", "correct", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "wrong", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-03T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      failCount: 1,
      status: "pending",
      consecutiveCorrect: 1,
      dominatedAt: null,
    });
  });

  it("ordena los intentos por fecha aunque lleguen desordenados", () => {
    const notebook = build([
      attempt("q1", "correct", "2026-12-05T10:00:00+01:00"),
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-03T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      status: "dominated",
      consecutiveCorrect: 2,
    });
  });
});

describe("error notebook: regla de dominada", () => {
  it("con un solo acierto después del fallo sigue pendiente", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-02T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      status: "pending",
      consecutiveCorrect: 1,
      dominatedAt: null,
    });
    expect(notebook.summary).toMatchObject({
      pendingCount: 1,
      dominatedCount: 0,
    });
  });

  it("pasa a dominada con dos aciertos seguidos y guarda la fecha del segundo", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-04T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      status: "dominated",
      consecutiveCorrect: 2,
      dominatedAt: "2026-12-04T10:00:00+01:00",
    });
    expect(notebook.summary).toMatchObject({
      pendingCount: 0,
      dominatedCount: 1,
    });
  });

  it("mantiene la fecha en la que quedó dominada aunque siga acertando", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-04T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-06T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      status: "dominated",
      consecutiveCorrect: 3,
      dominatedAt: "2026-12-04T10:00:00+01:00",
    });
  });

  it("un blanco rompe la racha y la deja pendiente", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "blank", "2026-12-03T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      status: "pending",
      consecutiveCorrect: 0,
      failCount: 1,
    });
  });

  it("vuelve a pendiente si falla otra vez después de dominarla", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "correct", "2026-12-04T10:00:00+01:00"),
      attempt("q1", "wrong", "2026-12-06T10:00:00+01:00"),
    ]);

    expect(notebook.entries[0]).toMatchObject({
      status: "pending",
      failCount: 2,
      consecutiveCorrect: 0,
      dominatedAt: null,
      lastFailedAt: "2026-12-06T10:00:00+01:00",
    });
  });

  it("cuenta las dominadas de esta semana en hora de Madrid", () => {
    const notebook = build(
      [
        // Lunes 14 a las 00:30 en Madrid: entra en la semana en curso.
        attempt("q1", "wrong", "2026-12-10T10:00:00+01:00"),
        attempt("q1", "correct", "2026-12-13T10:00:00+01:00"),
        attempt("q1", "correct", "2026-12-13T23:30:00+00:00"),
        // Domingo 13 a las 23:30 en Madrid: es de la semana anterior.
        attempt("q2", "wrong", "2026-12-10T10:00:00+01:00"),
        attempt("q2", "correct", "2026-12-12T10:00:00+01:00"),
        attempt("q2", "correct", "2026-12-13T22:30:00+00:00"),
      ],
      new Date("2026-12-20T12:00:00+01:00"),
    );

    expect(notebook.summary.weekStartKey).toBe("2026-12-14");
    expect(notebook.summary.dominatedCount).toBe(2);
    expect(notebook.summary.dominatedThisWeekCount).toBe(1);
  });
});

describe("error notebook: agrupación y repaso", () => {
  it("agrupa por tema en el orden del temario y cuenta los fallos sin tema", () => {
    const notebook = build([
      attempt("q4", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q3", "wrong", "2026-12-02T10:00:00+01:00"),
      attempt("q1", "wrong", "2026-12-03T10:00:00+01:00"),
      attempt("sin-tema", "wrong", "2026-12-04T10:00:00+01:00"),
    ]);

    expect(notebook.groups.map((group) => group.topicKey)).toEqual([
      "I.1",
      "I.2",
      "II.3",
    ]);
    expect(notebook.groups[1].entries.map((entry) => entry.questionId)).toEqual([
      "q3",
    ]);
    expect(notebook.summary.excludedCount).toBe(1);
    expect(notebook.summary.failureCount).toBe(3);
  });

  it("ordena el repaso de más fallada a menos y deja fuera las dominadas", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q2", "wrong", "2026-12-02T10:00:00+01:00"),
      attempt("q2", "wrong", "2026-12-03T10:00:00+01:00"),
      attempt("q3", "wrong", "2026-12-04T10:00:00+01:00"),
      attempt("q3", "correct", "2026-12-05T10:00:00+01:00"),
      attempt("q3", "correct", "2026-12-06T10:00:00+01:00"),
    ]);

    expect(selectPendingReviewIds(notebook.entries, 10)).toEqual(["q2", "q1"]);
    expect(selectPendingReviewIds(notebook.entries, 1)).toEqual(["q2"]);
  });

  it("respeta el tope de preguntas del test", () => {
    const notebook = build([
      attempt("q1", "wrong", "2026-12-01T10:00:00+01:00"),
      attempt("q2", "wrong", "2026-12-02T10:00:00+01:00"),
      attempt("q4", "wrong", "2026-12-03T10:00:00+01:00"),
    ]);

    expect(selectPendingReviewIds(notebook.entries, 0)).toEqual([]);
    expect(selectPendingReviewIds(notebook.entries, 2)).toHaveLength(2);
  });
});

describe("error notebook: fechas de la semana", () => {
  it("empieza la semana en lunes", () => {
    expect(getWeekStartKey(new Date("2026-12-20T12:00:00+01:00"))).toBe(
      "2026-12-14",
    );
    expect(getWeekStartKey(new Date("2026-12-14T00:00:00+01:00"))).toBe(
      "2026-12-14",
    );
    expect(getWeekStartKey(new Date("2026-01-01T12:00:00+01:00"))).toBe(
      "2025-12-29",
    );
  });

  it("pasa a fecha local de Madrid", () => {
    expect(formatDateKey("2026-12-13T23:30:00+00:00")).toBe("2026-12-14");
    expect(formatDateKey("2026-07-13T23:30:00+00:00")).toBe("2026-07-14");
  });
});
