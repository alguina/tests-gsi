import { describe, expect, it } from "vitest";
import { buildPlanTrackCoverage } from "@/lib/planTrackCoverage";
import { buildFirstPassSchedule, computePlanTrack } from "@/lib/studyPlanProgress";

const schedule = buildFirstPassSchedule();
const allCodes = schedule.flatMap((week) => week.topics);

describe("qué cuenta como avance del plan", () => {
  it("solo cuentan los temas completados en el lector; los empezados se muestran aparte", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: ["I.1", "I.2"],
      startedTopicCodes: ["I.3"],
    });

    expect(coverage.covered).toEqual(["I.1", "I.2"]);
    expect(coverage.reviewed).toEqual(["I.1", "I.2"]);
    expect(coverage.started).toEqual(["I.3"]);
  });

  it("el indicador cuenta los mismos temas que los contadores de completados", () => {
    const reviewed = ["I.1", "I.2"];
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: reviewed,
      startedTopicCodes: ["I.3", "I.4"],
    });
    const track = computePlanTrack({ today: "2026-12-17", coveredTopicCodes: coverage.covered });

    expect(track.actualTopics).toBe(reviewed.length);
    expect(track.actualTopics).toBe(2);
  });

  it("deduplica los temas completados y evita contar también como en curso un completado", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: ["I.1", "I.1"],
      startedTopicCodes: ["I.1", "I.2"],
    });

    expect(coverage.covered).toEqual(["I.1"]);
    expect(coverage.started).toEqual(["I.2"]);
  });

  it("sin temas completados el avance es cero aunque el lector tenga temas en curso", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: [],
      startedTopicCodes: allCodes.slice(0, 30),
    });
    const track = computePlanTrack({ today: "2027-01-15", coveredTopicCodes: coverage.covered });

    expect(track.actualTopics).toBe(0);
    expect(track.actualFraction).toBe(0);
    expect(coverage.started).toHaveLength(30);
  });
});
