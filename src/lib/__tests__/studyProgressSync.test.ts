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

describe("juntar el avance del navegador con el de la base", () => {
  it("con la base vacia sube lo que ya tenia el navegador", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 12, "2026-12-20T10:00:00.000Z") };

    const { merged, toPush } = mergeStudyProgressRows(local, []);

    expect(merged).toEqual(local);
    expect(toPush).toEqual([row("I.4", "in-progress", 12, "2026-12-20T10:00:00.000Z")]);
  });

  it("rellena los temas que este aparato no tiene", () => {
    const local: StudyProgressMap = {};
    const remote = [row("I.4", "completed", 31, "2026-12-19T18:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged).toEqual({ "I.4": entry("completed", 31, "2026-12-19T18:00:00.000Z") });
    expect(toPush).toEqual([]);
  });

  it("gana la pagina mas alta", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 40, "2026-12-21T09:00:00.000Z") };
    const remote = [row("I.4", "in-progress", 10, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged["I.4"].page).toBe(40);
    expect(toPush).toEqual([row("I.4", "in-progress", 40, "2026-12-21T09:00:00.000Z")]);
  });

  it("completado manda sobre en curso aunque la pagina sea menor", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 60, "2026-12-21T11:00:00.000Z") };
    const remote = [row("I.4", "completed", 20, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged["I.4"]).toEqual(entry("completed", 20, "2026-12-21T10:00:00.000Z"));
    expect(toPush).toEqual([]);
  });

  it("con el mismo avance gana el mas reciente y no se sube nada", () => {
    const local: StudyProgressMap = { "I.4": entry("in-progress", 12, "2026-12-21T09:00:00.000Z") };
    const remote = [row("I.4", "in-progress", 12, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged["I.4"].updatedAt).toBe("2026-12-21T10:00:00.000Z");
    expect(toPush).toEqual([]);
  });

  it("un reinicio posterior en otro aparato borra el tema aqui", () => {
    const local: StudyProgressMap = { "I.4": entry("completed", 31, "2026-12-20T10:00:00.000Z") };
    const remote = [row("I.4", "not-started", 1, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged).toEqual({});
    expect(toPush).toEqual([]);
  });

  it("un reinicio anterior a lo local no puede pisar el avance bueno", () => {
    const local: StudyProgressMap = { "I.4": entry("completed", 31, "2026-12-21T10:00:00.000Z") };
    const remote = [row("I.4", "not-started", 1, "2026-12-20T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged["I.4"]).toEqual(entry("completed", 31, "2026-12-21T10:00:00.000Z"));
    expect(toPush).toEqual([row("I.4", "completed", 31, "2026-12-21T10:00:00.000Z")]);
  });

  it("la lapida de la base no resucita un tema en los demas aparatos", () => {
    const local: StudyProgressMap = {};
    const remote = [row("I.5", "not-started", 1, "2026-12-21T10:00:00.000Z")];

    const { merged, toPush } = mergeStudyProgressRows(local, remote);

    expect(merged).toEqual({});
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
    const next: StudyProgressMap = {};

    const changes = diffStudyProgress(previous, next, new Date("2026-12-21T10:10:00.000Z"));

    expect(changes).toEqual([row("I.4", "not-started", 1, "2026-12-21T10:10:00.000Z")]);
  });

  it("no sube nada si el guardado no cambia el avance", () => {
    const previous: StudyProgressMap = { "I.4": entry("in-progress", 10, "2026-12-20T10:00:00.000Z") };
    const next: StudyProgressMap = { "I.4": entry("in-progress", 10, "2026-12-21T10:00:00.000Z") };

    expect(diffStudyProgress(previous, next)).toEqual([]);
  });
});

describe("que se puede subir sin pisar lo que ya hay en la base", () => {
  it("un aparato que estuvo sin conexion no pisa una pagina mas avanzada", async () => {
    const { shouldPush } = await import("@/lib/studyProgressSync");

    const older = row("I.4", "in-progress", 10, "2026-12-21T23:00:00.000Z");
    const fromBase = row("I.4", "in-progress", 40, "2026-12-21T22:00:00.000Z");

    expect(shouldPush(older, fromBase)).toBe(false);
    expect(shouldPush(fromBase, older)).toBe(true);
  });

  it("completado en la base no se pisa con una pagina mas alta en curso", async () => {
    const { shouldPush } = await import("@/lib/studyProgressSync");

    expect(shouldPush(row("I.4", "in-progress", 60, "2026-12-21T23:00:00.000Z"), row("I.4", "completed", 20, "2026-12-21T22:00:00.000Z"))).toBe(false);
  });

  it("un reinicio manda solo si es posterior a lo que hay en la base", async () => {
    const { shouldPush } = await import("@/lib/studyProgressSync");

    const reset = row("I.4", "not-started", 1, "2026-12-21T23:00:00.000Z");
    const fromBase = row("I.4", "completed", 31, "2026-12-21T22:00:00.000Z");

    expect(shouldPush(reset, fromBase)).toBe(true);
    expect(shouldPush({ ...reset, updated_at: "2026-12-21T21:00:00.000Z" }, fromBase)).toBe(false);
  });

  it("un tema que la base no tiene se sube siempre", async () => {
    const { shouldPush } = await import("@/lib/studyProgressSync");

    expect(shouldPush(row("I.4", "in-progress", 1, "2026-12-21T23:00:00.000Z"), undefined)).toBe(true);
  });
});
