import { beforeEach, describe, expect, it, vi } from "vitest";
import { getOfficialTopic } from "../officialTopics";
import { esPreguntaDeEstudio, getServedQuestionIds } from "../questionEligibility";

const state = vi.hoisted(() => ({
  inserted: null as Record<string, unknown> | null,
  empty: false,
  rpcCalls: 0,
}));

/**
 * Base falsa: devuelve activas todas las preguntas pedidas y dos opciones por
 * pregunta. A proposito no expone `rpc`, para que el test falle si el test
 * aleatorio vuelve a depender de una funcion de la base.
 */
vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: () => ({
    rpc: () => {
      state.rpcCalls += 1;
      throw new Error("rpc no disponible: el test aleatorio no debe llamar a la base");
    },
    from(table: string) {
      let ids: string[] = [];
      let activeOnly = false;
      const query = {
        select() {
          return query;
        },
        in(_key: string, values: string[]) {
          ids = values;
          return query;
        },
        eq() {
          activeOnly = true;
          return query;
        },
        insert(payload: Record<string, unknown>) {
          state.inserted = payload;
          return query;
        },
        async single() {
          return { data: { id: "test-session" }, error: null };
        },
        then(resolve: (value: unknown) => void) {
          const data = state.empty
            ? []
            : table === "answers"
              ? ids.flatMap((id) => [
                  { id: `${id}-a`, question_id: id, letter: "A", text: "Answer", is_correct: true },
                  { id: `${id}-b`, question_id: id, letter: "B", text: "Other", is_correct: false },
                ])
              : ids.map((id) =>
                  activeOnly ? { id } : { id, text: "Question", block: "legacy", topic: "legacy" },
                );
          return Promise.resolve({ data, error: null }).then(resolve);
        },
      };
      return query;
    },
  }),
}));

import { fetchRandomTestQuestions, startRandomTestSession } from "../testSession";

describe("banco servible", () => {
  it("ofrece un id por pregunta distinta de confianza alta", () => {
    const ids = getServedQuestionIds();
    expect(ids).toHaveLength(3913);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => esPreguntaDeEstudio(id))).toBe(true);
  });
});

describe("test aleatorio sin la funcion get_random_questions", () => {
  beforeEach(() => {
    state.inserted = null;
    state.empty = false;
    state.rpcCalls = 0;
  });

  it("monta un test de preguntas distintas del banco servible", async () => {
    const questions = await fetchRandomTestQuestions(10);
    const ids = questions.map((question) => question.id);
    const pool = new Set(getServedQuestionIds());

    expect(ids).toHaveLength(10);
    expect(new Set(ids).size).toBe(10);
    expect(ids.every((id) => pool.has(id))).toBe(true);
    expect(ids.every((id) => getOfficialTopic(id)?.confianza === "alta")).toBe(true);
    expect(questions.every((question) => question.answers.length >= 2)).toBe(true);
    expect(state.rpcCalls).toBe(0);
  });

  it("reparte por bloques en proporcion a los temas del programa, no a partes iguales", async () => {
    const questions = await fetchRandomTestQuestions(10);
    const perBlock: Record<string, number> = {};

    for (const question of questions) {
      const bloque = getOfficialTopic(question.id)!.bloque;
      perBlock[bloque] = (perBlock[bloque] ?? 0) + 1;
    }

    // Anexo IX, punto 4: 10/17/15/16 temas de 58.
    expect(perBlock).toEqual({ I: 2, II: 3, III: 2, IV: 3 });
  });

  it("sale mezclado: los bloques no van agrupados", async () => {
    const questions = await fetchRandomTestQuestions(100);
    const blocks = questions.map((question) => getOfficialTopic(question.id)!.bloque);
    const changes = blocks.filter((bloque, index) => index > 0 && bloque !== blocks[index - 1]);

    expect(blocks).toHaveLength(100);
    expect(changes.length).toBeGreaterThan(50);
  });

  it("no repite el mismo test dos veces seguidas", async () => {
    const first = (await fetchRandomTestQuestions(25)).map((question) => question.id);
    const second = (await fetchRandomTestQuestions(25)).map((question) => question.id);

    expect(first.join(",")).not.toBe(second.join(","));
  });

  it("crea la sesion en modo aleatorio y con la correccion de siempre", async () => {
    const started = await startRandomTestSession(10, "test-profile");

    expect(started.mode).toBe("random");
    expect(started.questions).toHaveLength(10);
    const draft = state.inserted?.draft_state as { questionIds?: string[] } | undefined;
    expect(draft?.questionIds).toHaveLength(10);
    expect(state.inserted?.user_id).toBe("test-profile");
    expect(state.inserted?.mode).toBe("random");
    expect(state.inserted?.total_questions).toBe(10);
    expect(state.inserted?.net_score).toBe(0);
  });

  it.each([0, -5, 2.5])("rechaza el numero de preguntas %s", async (count) => {
    await expect(fetchRandomTestQuestions(count)).rejects.toThrow(
      "INVALID_QUESTION_COUNT",
    );
    await expect(startRandomTestSession(count)).rejects.toThrow(
      "INVALID_QUESTION_COUNT",
    );
    expect(state.inserted).toBeNull();
  });

  it("avisa en vez de crear un test vacio si la base no devuelve preguntas", async () => {
    state.empty = true;
    await expect(startRandomTestSession(10)).rejects.toThrow(
      "NO_QUESTIONS_AVAILABLE",
    );
    expect(state.inserted).toBeNull();
  });
});
