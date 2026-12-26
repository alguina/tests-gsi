import { beforeEach, describe, expect, it, vi } from "vitest";
import { getOfficialTopic, getOfficialTopicQuestionIds } from "../officialTopics";
import { isOriginalPracticeQuestion } from "../originalPractice";
const state = vi.hoisted(() => ({ inserted: null as Record<string, unknown> | null, empty: false }));
vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: () => ({ from(table: string) {
    let ids: string[] = [];
    let activeOnly = false;
    const query = {
      select() { return query; },
      in(_key: string, values: string[]) { ids = values; return query; },
      eq() { activeOnly = true; return query; },
      insert(payload: Record<string, unknown>) { state.inserted = payload; return query; },
      async single() { return { data: { id: "test-session" }, error: null }; },
      then(resolve: (value: unknown) => void) {
        const data = state.empty ? [] : table === "answers" ? ids.flatMap((id) => [
          { id: `${id}-a`, question_id: id, letter: "A", text: "Answer", is_correct: true },
          { id: `${id}-b`, question_id: id, letter: "B", text: "Other", is_correct: false },
        ]) : ids.map((id) => activeOnly ? { id } : { id, text: "Question", topic: "legacy" });
        return Promise.resolve({ data, error: null }).then(resolve);
      },
    };
    return query;
  } }),
}));
import { startOfficialTopicTestSession } from "../testSession";

describe("startOfficialTopicTestSession", () => {
  beforeEach(() => { state.inserted = null; state.empty = false; });
  it("creates a bounded high-confidence distinct test for the selected profile, preserving official config", async () => {
    const test = await startOfficialTopicTestSession("I.1", 10, "test-profile");
    expect(test.questions).toHaveLength(10);
    const ids = test.questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(10);
    expect(ids.every((id) => getOfficialTopicQuestionIds("I.1").includes(id))).toBe(true);
    expect(ids.every((id) => getOfficialTopic(id)?.confianza === "alta")).toBe(true);
    expect(test.draft?.config?.officialTopic).toBe("I.1");
    expect(state.inserted?.user_id).toBe("test-profile");
    expect(state.inserted?.total_questions).toBe(10);
  });
  it.each([25, 50])("supports %i distinct questions when the pool is large enough", async (count) => {
    const test = await startOfficialTopicTestSession("I.1", count, "test-profile");
    expect(test.questions).toHaveLength(count);
    expect(new Set(test.questions.map((q) => q.id)).size).toBe(count);
    expect(test.questions.every((q) => getOfficialTopic(q.id)?.confianza === "alta")).toBe(true);
  });
  it("uses available questions when the topic has fewer than requested", async () => {
    const test = await startOfficialTopicTestSession("III.8", 25, "test-profile");
    expect(test.questions).toHaveLength(2);
    expect(state.inserted?.total_questions).toBe(2);
  });
  it("rejects unknown topics and invalid counts without creating a session", async () => {
    await expect(startOfficialTopicTestSession("sin_asignar", 10)).rejects.toThrow("NO_TOPIC_QUESTIONS");
    await expect(startOfficialTopicTestSession("I.1", 999)).rejects.toThrow("INVALID_QUESTION_COUNT");
    expect(state.inserted).toBeNull();
  });
  it("does not create empty tests when live questions are unavailable", async () => {
    state.empty = true;
    await expect(startOfficialTopicTestSession("I.1", 10)).rejects.toThrow("NO_TOPIC_QUESTIONS");
    expect(state.inserted).toBeNull();
  });
  it("supports original-only practice without falling back to past-exam items", async () => {
    const test = await startOfficialTopicTestSession("I.7", 25, "test-profile", true);
    expect(test.questions).toHaveLength(25);
    expect(test.questions.every((q) => isOriginalPracticeQuestion(q.id))).toBe(true);
    expect(test.draft?.config?.officialTopicOrigin).toBe("original");
    expect(state.inserted?.user_id).toBe("test-profile");
    state.inserted = null;
    await expect(startOfficialTopicTestSession("I.1", 10, "test-profile", true)).rejects.toThrow("NO_TOPIC_QUESTIONS");
    expect(state.inserted).toBeNull();
  });
  it("accepts a single topic inside a list and keeps the legacy config field", async () => {
    const test = await startOfficialTopicTestSession(["I.1"], 10, "test-profile");
    expect(test.questions).toHaveLength(10);
    expect(test.draft?.config?.officialTopic).toBe("I.1");
    expect(test.draft?.config?.officialTopics).toEqual(["I.1"]);
  });
  it("mixes questions from every selected topic, spread evenly", async () => {
    const test = await startOfficialTopicTestSession(["I.1", "I.2"], 10, "test-profile");
    const ids = test.questions.map((q) => q.id);
    expect(ids).toHaveLength(10);
    expect(new Set(ids).size).toBe(10);
    const pool = new Set([...getOfficialTopicQuestionIds("I.1"), ...getOfficialTopicQuestionIds("I.2")]);
    expect(ids.every((id) => pool.has(id))).toBe(true);
    expect(ids.every((id) => getOfficialTopic(id)?.confianza === "alta")).toBe(true);
    const perTopic = ids.map((id) => `${getOfficialTopic(id)!.bloque}.${getOfficialTopic(id)!.tema}`);
    expect(perTopic.filter((key) => key === "I.1")).toHaveLength(5);
    expect(perTopic.filter((key) => key === "I.2")).toHaveLength(5);
    expect(test.draft?.config?.officialTopics).toEqual(["I.1", "I.2"]);
    expect(test.draft?.config?.officialTopic).toBeUndefined();
    expect(state.inserted?.total_questions).toBe(10);
  });
  it("fills from the other topics when one has fewer questions than its share", async () => {
    const test = await startOfficialTopicTestSession(["I.1", "III.8"], 10, "test-profile");
    const ids = test.questions.map((q) => q.id);
    expect(ids).toHaveLength(10);
    const fromShortTopic = ids.filter((id) => `${getOfficialTopic(id)!.bloque}.${getOfficialTopic(id)!.tema}` === "III.8");
    expect(fromShortTopic.length).toBeLessThanOrEqual(2);
    expect(ids.length - fromShortTopic.length).toBeGreaterThanOrEqual(8);
  });
  it("rejects an empty selection or an unknown topic inside the list", async () => {
    await expect(startOfficialTopicTestSession([], 10)).rejects.toThrow("NO_TOPIC_QUESTIONS");
    await expect(startOfficialTopicTestSession(["I.1", "sin_asignar"], 10)).rejects.toThrow("NO_TOPIC_QUESTIONS");
    expect(state.inserted).toBeNull();
  });
});
