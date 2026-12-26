import { describe, expect, it } from "vitest";
import { getStudyUpdates } from "@/lib/studyUpdates";

describe("study updates", () => {
  it("includes dated official-source notes for the first seven topics", () => {
    const all = Array.from({ length: 7 }, (_, index) => {
      const result = getStudyUpdates("I." + (index + 1));
      expect(result).toHaveLength(1);
      expect(result[0].verifiedAt).toBe("2026-12-26");
      return result[0].entries;
    }).flat();
    expect(all.length).toBe(32);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    for (const entry of all) {
      expect(entry.url).toMatch(/^https:\/\//);
      expect(entry.title.length).toBeGreaterThan(0);
      expect(entry.text.length).toBeGreaterThan(0);
    }
  });

  it("handles topics that have not yet been reviewed", () => {
    expect(getStudyUpdates("I.8")).toEqual([]);
    expect(getStudyUpdates("unknown")).toEqual([]);
  });
});
