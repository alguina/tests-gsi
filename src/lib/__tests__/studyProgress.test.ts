import { describe, expect, it } from "vitest";
import { FIRST_PASS_WEEKS, PLAN_MILESTONES } from "@/lib/studyPlan";
import { parseStudyProgress, resetStudyTopicProgress, studyProgressStorageKey, studyPdfPath, updateStudyTopicProgress } from "@/lib/studyProgress";
import { isGeneralTrainingMode, TEST_MODE_OFFICIAL_TOPIC } from "@/lib/testSession";

describe("study progress", () => {
  it("builds stable PDF paths", () => {
    expect(studyPdfPath({ bloque: "III", tema: 9 }, "long")).toBe("/study/long/III_09_Version_larga.pdf");
    expect(studyPdfPath({ bloque: "III", tema: 9 }, "short")).toBe("/study/short/III_09_Version_corta.pdf");
  });

  it("keeps v1 bookmarks and completed topics independent of the new AI lesson", () => {
    expect(studyProgressStorageKey("alex")).toBe("gsi-a2:study-progress:v1:alex");
    const saved = parseStudyProgress('{"III.5":{"status":"completed","page":5},"IV.16":{"status":"in-progress","page":2}}');
    expect(saved["II.17"]).toBeUndefined();
    const next = updateStudyTopicProgress(saved, "II.17", { page: 3 });
    expect(next).toMatchObject({ ...saved, "II.17": { page: 3, status: "in-progress" } });
    expect(studyPdfPath({ bloque: "II", tema: 17 }, "long")).toBe("/study/long/II_17_Version_larga.pdf");
    expect(studyPdfPath({ bloque: "II", tema: 17 }, "short")).toBe("/study/short/II_17_Version_corta.pdf");
  });

  it("includes the new lesson once and updates the unchanged exam calendar", () => {
    expect(FIRST_PASS_WEEKS.filter(w => w.topics.includes("II.17"))).toHaveLength(1);
    expect(PLAN_MILESTONES.map(m => m.completed)).toEqual([3, 8, 18, 33, 43, 53, 58]);
  });

  it("resets one topic to not started without touching the others", () => {
    const saved = parseStudyProgress('{"I.1":{"status":"completed","page":9},"I.2":{"status":"in-progress","page":3}}');
    const next = resetStudyTopicProgress(saved, "I.1");
    expect(next["I.1"]).toBeUndefined();
    expect(next["I.2"]).toEqual({ status: "in-progress", page: 3, updatedAt: expect.any(String) });
    expect(Object.keys(next)).toEqual(["I.2"]);
  });

  it("normalizes stored progress", () => {
    expect(parseStudyProgress('{"I.1":{"status":"completed","page":0,"updatedAt":"2026-11-15T00:00:00.000Z"}}')).toEqual({
      "I.1": { status: "completed", page: 1, updatedAt: "2026-11-15T00:00:00.000Z" },
    });
  });

  it("updates one topic without losing the rest", () => {
    const next = updateStudyTopicProgress(
      { "I.1": { status: "completed", page: 4, updatedAt: "2026-11-14T00:00:00.000Z" } },
      "III.9",
      { page: 7 },
      new Date("2026-11-15T00:00:00.000Z"),
    );
    expect(next["I.1"].status).toBe("completed");
    expect(next["III.9"]).toEqual({ status: "in-progress", page: 7, updatedAt: "2026-11-15T00:00:00.000Z" });
  });

  it("keeps official topic tests out of general training metrics", () => {
    expect(isGeneralTrainingMode(TEST_MODE_OFFICIAL_TOPIC)).toBe(false);
    expect(isGeneralTrainingMode("random")).toBe(true);
  });
});
