import { beforeEach, describe, expect, it, vi } from "vitest";

type Filter = [string, unknown];

const state = vi.hoisted(() => ({
  upserts: [] as { table: string; rows: unknown; options: unknown }[],
  deletes: [] as { table: string; filters: Filter[] }[],
  reads: [] as { table: string; filters: Filter[] }[],
  writeError: null as { message: string } | null,
  readError: null as { message: string } | null,
  rows: [] as unknown[],
}));

vi.mock("@/lib/supabase/server", () => {
  function from(table: string) {
    const filters: Filter[] = [];

    return {
      upsert(rows: unknown, options: unknown) {
        state.upserts.push({ table, rows, options });
        return Promise.resolve({ error: state.writeError });
      },
      delete() {
        return {
          eq(key: string, value: unknown) {
            filters.push([key, value]);
            return {
              eq(nextKey: string, nextValue: unknown) {
                filters.push([nextKey, nextValue]);
                state.deletes.push({ table, filters });
                return Promise.resolve({ error: state.writeError });
              },
            };
          },
        };
      },
      select() {
        return {
          eq(key: string, value: unknown) {
            filters.push([key, value]);
            return {
              in(nextKey: string, nextValue: unknown) {
                filters.push([nextKey, nextValue]);
                state.reads.push({ table, filters });
                return Promise.resolve({
                  data: state.readError ? null : state.rows,
                  error: state.readError,
                });
              },
            };
          },
        };
      },
    };
  }

  return { createServerSupabaseClient: () => ({ from }) };
});

import {
  getQuestionBookmarks,
  getQuestionNotes,
  saveQuestionNote,
  toggleQuestionBookmark,
} from "@/lib/questionReview";

const userId = "11111111-1111-4111-8111-111111111111";
const questionId = "22222222-2222-4222-8222-222222222222";

describe("marcar una pregunta para repaso", () => {
  beforeEach(() => {
    state.upserts = [];
    state.deletes = [];
    state.reads = [];
    state.writeError = null;
    state.readError = null;
    state.rows = [];
  });

  it("guarda la marca en question_bookmarks para el perfil activo", async () => {
    await toggleQuestionBookmark(userId, questionId, true);

    expect(state.upserts).toEqual([
      {
        table: "question_bookmarks",
        rows: { user_id: userId, question_id: questionId },
        options: { onConflict: "user_id,question_id" },
      },
    ]);
    expect(state.deletes).toEqual([]);
  });

  it("quita la marca solo de esa pregunta y ese perfil", async () => {
    await toggleQuestionBookmark(userId, questionId, false);

    expect(state.deletes).toEqual([
      {
        table: "question_bookmarks",
        filters: [
          ["user_id", userId],
          ["question_id", questionId],
        ],
      },
    ]);
    expect(state.upserts).toEqual([]);
  });

  it("falla en voz alta cuando la base de datos rechaza la marca", async () => {
    state.writeError = {
      message:
        'new row violates row-level security policy for table "question_bookmarks"',
    };

    await expect(
      toggleQuestionBookmark(userId, questionId, true),
    ).rejects.toThrow(/Failed to bookmark question/);
  });

  it("falla en voz alta cuando la base de datos rechaza quitar la marca", async () => {
    state.writeError = { message: "permission denied" };

    await expect(
      toggleQuestionBookmark(userId, questionId, false),
    ).rejects.toThrow(/Failed to remove bookmark/);
  });

  it("devuelve las marcas del perfil y solo de las preguntas pedidas", async () => {
    state.rows = [{ question_id: questionId }];

    const bookmarks = await getQuestionBookmarks(userId, [
      questionId,
      "33333333-3333-4333-8333-333333333333",
    ]);

    expect(bookmarks).toEqual({ [questionId]: true });
    expect(state.reads).toEqual([
      {
        table: "question_bookmarks",
        filters: [
          ["user_id", userId],
          ["question_id", [questionId, "33333333-3333-4333-8333-333333333333"]],
        ],
      },
    ]);
  });

  it("no consulta la base si no hay preguntas", async () => {
    expect(await getQuestionBookmarks(userId, [])).toEqual({});
    expect(state.reads).toEqual([]);
  });

  it("devuelve una lista vacia si la lectura falla, sin romper los resultados", async () => {
    state.readError = { message: "boom" };

    await expect(getQuestionBookmarks(userId, [questionId])).resolves.toEqual(
      {},
    );
  });
});

describe("nota personal de una pregunta", () => {
  beforeEach(() => {
    state.upserts = [];
    state.deletes = [];
    state.reads = [];
    state.writeError = null;
    state.readError = null;
    state.rows = [];
  });

  it("guarda la nota recortada", async () => {
    await saveQuestionNote(userId, questionId, "  repasar el articulo 68  ");

    expect(state.upserts).toHaveLength(1);
    expect(state.upserts[0].table).toBe("question_notes");
    expect(state.upserts[0].rows).toMatchObject({
      user_id: userId,
      question_id: questionId,
      note: "repasar el articulo 68",
    });
    expect(state.upserts[0].options).toEqual({
      onConflict: "user_id,question_id",
    });
  });

  it("borra la nota cuando se deja vacia", async () => {
    await saveQuestionNote(userId, questionId, "   ");

    expect(state.upserts).toEqual([]);
    expect(state.deletes).toEqual([
      {
        table: "question_notes",
        filters: [
          ["user_id", userId],
          ["question_id", questionId],
        ],
      },
    ]);
  });

  it("falla en voz alta cuando la base rechaza la nota", async () => {
    state.writeError = { message: "denied" };

    await expect(saveQuestionNote(userId, questionId, "hola")).rejects.toThrow(
      /Failed to save note/,
    );
  });

  it("devuelve las notas del perfil", async () => {
    state.rows = [{ question_id: questionId, note: "repasar" }];

    expect(await getQuestionNotes(userId, [questionId])).toEqual({
      [questionId]: "repasar",
    });
  });
});
