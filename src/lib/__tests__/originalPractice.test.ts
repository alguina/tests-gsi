import { describe, expect, it } from "vitest";
import { ORIGINAL_PRACTICE_PACKS, getOriginalPracticeTopic, getOriginalPracticeIds } from "../originalPractice";
import { getOfficialTopic, getOfficialTopicQuestionIds, getCanonicalQuestionId } from "../officialTopics";
import { getServedQuestionIds } from "../questionEligibility";

describe("independent GSI practice packs", () => {
  it("uses fixed unique IDs, distinct answer options, balanced answer positions, and primary sources", () => {
    const ids = new Set<string>();
    const texts = new Set<string>();
    for (const pack of ORIGINAL_PRACTICE_PACKS) {
      expect(pack.questions.length).toBeGreaterThan(0);
      expect(pack.sourceType).toBe("original-practice");
      const positions = [0, 0, 0, 0];
      for (const question of pack.questions) {
        expect(question.id).toMatch(/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/);
        expect(ids.has(question.id)).toBe(false);
        ids.add(question.id);
        expect(texts.has(question.text.trim().toLowerCase())).toBe(false);
        texts.add(question.text.trim().toLowerCase());
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        positions[question.correctIndex] += 1;
        expect(question.explanation.length).toBeGreaterThan(35);
        expect(question.sources.length).toBeGreaterThan(0);
        for (const source of question.sources) {
          expect(new URL(source.url).hostname).toMatch(/^(www\.)?boe\.es$|^eur-lex\.europa\.eu$/);
          expect(source.title).toContain("art.");
        }
      }
      expect(Math.max(...positions) - Math.min(...positions)).toBeLessThanOrEqual(1);
    }
    expect(getOriginalPracticeIds()).toHaveLength(ids.size);
  });

  it("maps questions to their real topic and serves each exactly once", () => {
    for (const pack of ORIGINAL_PRACTICE_PACKS) {
      for (const question of pack.questions) {
        expect(getCanonicalQuestionId(question.id)).toBe(question.id);
        expect(getOriginalPracticeTopic(question.id)).toBe(pack.topic);
        const topic = getOfficialTopic(question.id);
        expect(`${topic?.bloque}.${topic?.tema}`).toBe(pack.topic);
        expect(getOfficialTopicQuestionIds(pack.topic).filter((id) => id === question.id)).toHaveLength(1);
        expect(getServedQuestionIds().filter((id) => id === question.id)).toHaveLength(1);
      }
    }
  });
});
