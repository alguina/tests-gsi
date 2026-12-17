import { describe, expect, it } from "vitest";
import { buildPlanTrackCoverage } from "@/lib/planTrackCoverage";
import { buildFirstPassSchedule, computePlanTrack } from "@/lib/studyPlanProgress";

const schedule = buildFirstPassSchedule();
const allCodes = schedule.flatMap((week) => week.topics);

describe("qué cuenta como avance del plan", () => {
  it("solo cuentan los temas completados, no los que tienen preguntas respondidas", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: ["I.1", "I.2"],
      startedTopicCodes: ["I.3"],
      topicsWithActivity: ["I.1", "II.1", "II.2", "II.3", "III.1"],
    });

    expect(coverage.covered).toEqual(["I.1", "I.2"]);
    expect(coverage.practisedOnly).toEqual(["II.1", "II.2", "II.3", "III.1"]);
    expect(coverage.started).toEqual(["I.3"]);
  });

  it("el indicador cuenta los mismos temas que los contadores de completados", () => {
    const reviewed = ["I.1", "I.2"];
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: reviewed,
      startedTopicCodes: ["I.3", "I.4"],
      // Muchas respuestas repartidas por el temario no mueven el avance.
      topicsWithActivity: allCodes.slice(0, 29),
    });
    const track = computePlanTrack({ today: "2026-12-17", coveredTopicCodes: coverage.covered });

    expect(track.actualTopics).toBe(reviewed.length);
    expect(track.actualTopics).toBe(2);
  });

  it("un tema completado que también tiene preguntas no se cuenta dos veces", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: ["I.1", "I.1"],
      topicsWithActivity: ["I.1", "I.2"],
    });

    expect(coverage.covered).toEqual(["I.1"]);
    expect(coverage.practisedOnly).toEqual(["I.2"]);
  });

  it("un tema empezado y además con preguntas no aparece dos veces en las líneas aparte", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: [],
      startedTopicCodes: ["I.5"],
      topicsWithActivity: ["I.5"],
    });

    expect(coverage.covered).toEqual([]);
    expect(coverage.started).toEqual(["I.5"]);
    expect(coverage.practisedOnly).toEqual([]);
  });

  it("sin temas completados el avance es cero aunque haya respuestas", () => {
    const coverage = buildPlanTrackCoverage({
      reviewedTopicCodes: [],
      topicsWithActivity: allCodes.slice(0, 30),
    });
    const track = computePlanTrack({ today: "2027-01-15", coveredTopicCodes: coverage.covered });

    expect(track.actualTopics).toBe(0);
    expect(track.actualFraction).toBe(0);
  });
});
