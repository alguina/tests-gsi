import { describe, expect, it } from "vitest";
import {
  diffStudyProgress,
  mergeStudyProgressRows,
  type StudyProgressMap,
  type StudyProgressRow,
} from "@/lib/studyProgress";

function row(
  topicKey: string,
  status: StudyProgressRow["status"],
  page: number,
  updatedAt: string,
): StudyProgressRow {
  return { topic_key: topicKey, status, page, updated_at: updatedAt };
}

function entry(status: "in-progress" | "completed", page: number, updatedAt: string) {
  return { status, page, updatedAt };
}

describe("primera migracion: la base manda y el aparato nuevo solo rellena huecos", () => {
  it("con la base vacia siembra todo lo que tiene el aparato", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 12, "2026-12-20T10:00:00.000Z") };

    const { merged, toPush } = mergeStudyProgressRows(local, [], "migration");

    expect(merged).toEqual(local);
    expect(toPush).toEqual([row("I.4", "in-progress", 12, "2026-12-20T10:00:00.000Z")]);
  });

  it("no pisa un tema que la base ya tiene, aunque aqui vaya mas avanzado", () => {
    // El Mac dejo I.4 en la pagina 10; el iPhone lo tiene en la 40.
    const local: StudyProgressMap = { "I.4": entry("in-progress", 40, "2026-12-21T23:00:00.000Z") };
    const remote = [row("I.4", "in-progress", 10, "2026-12-21T20:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "migration");

    expect(merged["I.4"]).toEqual(entry("in-progress", 10, "2026-12-21T20:00:00.000Z"));
    expect(toPush).toEqual([]);
  });

  it("no pisa un completado de la base con un avance mas alto en curso", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 60, "2026-12-21T23:00:00.000Z") };
    const remote = [row("I.4", "completed", 20, "2026-12-21T20:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "migration");

    expect(merged["I.4"].status).toBe("completed");
    expect(merged["I.4"].page).toBe(20);
    expect(toPush).toEqual([]);
  });

  it("un tema reiniciado en la base borra el avance de este aparato", () => {
    // Reiniciado en el Mac; el iPhone lo tenia completado.
    const local: StudyProgressMap = { "I.5": entry("completed", 31, "2026-12-21T23:00:00.000Z") };
    const remote = [row("I.5", "not-started", 1, "2026-12-21T22:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "migration");

    expect(merged).toEqual({});
    expect(toPush).toEqual([]);
  });

  it("rellena los temas que la base no tiene", () => {
    const local: StudyProgressMap = {
      "I.4": entry("in-progress", 12, "2026-12-21T20:00:00.000Z"),
      "I.5": entry("completed", 31, "2026-12-21T21:00:00.000Z"),
    };
    const remote = [row("I.4", "in-progress", 10, "2026-12-21T19:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "migration");

    expect(merged["I.4"].page).toBe(10);
    expect(merged["I.5"]).toEqual(entry("completed", 31, "2026-12-21T21:00:00.000Z"));
    expect(toPush).toEqual([row("I.5", "completed", 31, "2026-12-21T21:00:00.000Z")]);
  });
});

describe("sincronizacion normal: manda la fecha del ultimo cambio", () => {
  it("lo mas reciente del aparato se queda y se sube", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 40, "2026-12-21T23:00:00.000Z") };
    const remote = [row("I.4", "in-progress", 10, "2026-12-21T20:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "normal");

    expect(merged["I.4"].page).toBe(40);
    expect(toPush).toEqual([row("I.4", "in-progress", 40, "2026-12-21T23:00:00.000Z")]);
  });

  it("lo mas reciente de la base se queda", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 40, "2026-12-21T20:00:00.000Z") };
    const remote = [row("I.4", "in-progress", 10, "2026-12-21T23:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "normal");

    expect(merged["I.4"].page).toBe(10);
    expect(toPush).toEqual([]);
  });

  it("un reinicio posterior en otro aparato borra el tema aqui", () => {
    const local: StudyProgressMap = { "I.4": entry("completed", 31, "2026-12-20T10:00:00.000Z") };
    const remote = [row("I.4", "not-started", 1, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "normal");

    expect(merged).toEqual({});
    expect(toPush).toEqual([]);
  });

  it("volver a empezar un tema despues de un reinicio lo recupera", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 3, "2026-12-21T12:00:00.000Z") };
    const remote = [row("I.4", "not-started", 1, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote, "normal");

    expect(merged["I.4"].page).toBe(3);
    expect(toPush).toEqual([row("I.4", "in-progress", 3, "2026-12-21T12:00:00.000Z")]);
  });

  it("rellena un tema que este aparato no tiene", () => {
    const { merged, toPush } = mergeStudyProgressRows(
      {},
      [row("I.4", "completed", 31, "2026-12-19T18:00:00.000Z")],
      "normal",
    );

    expect(merged).toEqual({ "I.4": entry("completed", 31, "2026-12-19T18:00:00.000Z") });
    expect(toPush).toEqual([]);
  });
});

describe("que hay que subir de un guardado local", () => {
  it("sube el tema nuevo y el que cambia de pagina", () => {
    const previous: StudyProgressMap = { "I.4": entry("in-progress", 10, "2026-12-20T10:00:00.000Z") };
    const next: StudyProgressMap = {
      "I.4": entry("in-progress", 11, "2026-12-21T10:00:00.000Z"),
      "I.5": entry("in-progress", 1, "2026-12-21T10:05:00.000Z"),
    };

    const changes = diffStudyProgress(previous, next, new Date("2026-12-21T10:10:00.000Z"));

    expect(changes).toEqual([
      row("I.4", "in-progress", 11, "2026-12-21T10:00:00.000Z"),
      row("I.5", "in-progress", 1, "2026-12-21T10:05:00.000Z"),
    ]);
  });

  it("un tema reiniciado viaja como lapida", () => {
    const previous: StudyProgressMap = { "I.4": entry("completed", 31, "2026-12-20T10:00:00.000Z") };

    const changes = diffStudyProgress(previous, {}, new Date("2026-12-21T10:10:00.000Z"));

    expect(changes).toEqual([row("I.4", "not-started", 1, "2026-12-21T10:10:00.000Z")]);
  });

  it("no sube nada si el guardado no cambia el avance", () => {
    const previous: StudyProgressMap = { "I.4": entry("in-progress", 10, "2026-12-20T10:00:00.000Z") };
    const next: StudyProgressMap = { "I.4": entry("in-progress", 10, "2026-12-21T10:00:00.000Z") };

    expect(diffStudyProgress(previous, next)).toEqual([]);
  });
});
