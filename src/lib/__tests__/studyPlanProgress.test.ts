import { describe, expect, it } from "vitest";
import { FIRST_PASS_WEEKS, PLAN_MILESTONES } from "@/lib/studyPlan";
import { TEMARIO_OFICIAL } from "@/lib/officialTopics";
import {
  buildFirstPassSchedule,
  computePlanTrack,
  expectedTopicsByDate,
  ON_TRACK_TOLERANCE_DAYS,
  parseTopicCodes,
  planDateForTopics,
  planTotalTopics,
} from "@/lib/studyPlanProgress";

const schedule = buildFirstPassSchedule();
const allCodes = schedule.flatMap((week) => week.topics);

/** Los primeros N temas del plan, en orden. */
function firstTopics(count: number): string[] {
  return allCodes.slice(0, count);
}

describe("calendario de la primera vuelta", () => {
  it("reparte los 58 temas oficiales sin repetir ni dejar huecos", () => {
    expect(planTotalTopics(schedule)).toBe(58);
    expect(new Set(allCodes).size).toBe(58);
    expect([...allCodes].sort()).toEqual(TEMARIO_OFICIAL.map((tema) => `${tema.bloque}.${tema.tema}`).sort());
  });

  it("encadena las semanas sin días sueltos entre ellas", () => {
    for (let index = 1; index < schedule.length; index += 1) {
      const previousEnd = Date.parse(`${schedule[index - 1].week.endDate}T00:00:00Z`);
      const currentStart = Date.parse(`${schedule[index].week.startDate}T00:00:00Z`);
      expect(currentStart - previousEnd).toBe(86_400_000);
    }
  });

  it("respeta los hitos del plan", () => {
    const cumulativeByEndDate = new Map(schedule.map((item) => [item.week.endDate, item.lastTopicIndex]));
    const milestoneDates = ["2027-01-03", "2027-01-31", "2027-02-28", "2027-03-07"];
    expect(PLAN_MILESTONES.map((milestone) => milestone.completed)).toEqual([10, 31, 52, 58]);
    PLAN_MILESTONES.forEach((milestone, index) => {
      expect(cumulativeByEndDate.get(milestoneDates[index])).toBe(milestone.completed);
    });
  });

  it("lee los tramos de temas del texto del plan", () => {
    expect(parseTopicCodes("I.1–I.3")).toEqual(["I.1", "I.2", "I.3"]);
    expect(parseTopicCodes("II.16–II.17 + III.1–III.4")).toEqual([
      "II.16",
      "II.17",
      "III.1",
      "III.2",
      "III.3",
      "III.4",
    ]);
    expect(parseTopicCodes("III.15 + IV.1–IV.4")).toEqual(["III.15", "IV.1", "IV.2", "IV.3", "IV.4"]);
    expect(parseTopicCodes("")).toEqual([]);
  });

  it("no pide temas antes de empezar y pide todos al terminar", () => {
    expect(expectedTopicsByDate("2026-12-14")).toBe(0);
    expect(expectedTopicsByDate("2026-12-15")).toBe(0);
    expect(expectedTopicsByDate("2026-12-20")).toBe(3);
    expect(expectedTopicsByDate("2027-01-03")).toBe(10);
    expect(expectedTopicsByDate("2027-03-07")).toBe(58);
    expect(expectedTopicsByDate("2027-04-01")).toBe(58);
  });

  it("avanza dentro de la semana en curso", () => {
    const wednesday = expectedTopicsByDate("2026-12-16");
    const friday = expectedTopicsByDate("2026-12-18");
    expect(wednesday).toBeGreaterThan(0);
    expect(wednesday).toBeLessThan(friday);
    expect(friday).toBeLessThan(3);
  });

  it("invierte la cuenta: qué día tocaba el avance actual", () => {
    expect(planDateForTopics(0)).toBe("2026-12-15");
    expect(planDateForTopics(3)).toBe("2026-12-20");
    expect(planDateForTopics(10)).toBe("2027-01-03");
    expect(planDateForTopics(58)).toBe("2027-03-07");
  });
});

describe("indicador on track", () => {
  it("en plazo: va justo donde pide el calendario", () => {
    const track = computePlanTrack({ today: "2027-01-03", coveredTopicCodes: firstTopics(10) });
    expect(track.status).toBe("on-track");
    expect(track.actualTopics).toBe(10);
    expect(track.expectedTopics).toBe(10);
    expect(track.topicDifference).toBe(0);
    expect(track.dayDifference).toBe(0);
  });

  it("en plazo: unos días de adelanto, dentro del margen", () => {
    const track = computePlanTrack({ today: "2027-01-01", coveredTopicCodes: firstTopics(10) });
    expect(track.status).toBe("on-track");
    expect(track.dayDifference).toBe(-ON_TRACK_TOLERANCE_DAYS);
    expect(track.actualFraction).toBeGreaterThan(track.expectedFraction);
  });

  it("adelantado: lleva más temas de los que tocan", () => {
    const track = computePlanTrack({ today: "2027-01-10", coveredTopicCodes: firstTopics(18) });
    expect(track.status).toBe("ahead");
    expect(track.actualTopics).toBe(18);
    expect(track.dayDifference).toBeLessThan(-ON_TRACK_TOLERANCE_DAYS);
    expect(track.topicDifference).toBeGreaterThan(0);
    expect(track.actualFraction).toBeGreaterThan(track.expectedFraction);
  });

  it("atrasado: va por detrás de la fecha", () => {
    const track = computePlanTrack({ today: "2027-01-17", coveredTopicCodes: firstTopics(6) });
    expect(track.status).toBe("behind");
    expect(track.dayDifference).toBeGreaterThan(ON_TRACK_TOLERANCE_DAYS);
    expect(track.topicDifference).toBeLessThan(0);
    expect(track.actualFraction).toBeLessThan(track.expectedFraction);
  });

  it("atrasado: con el plan ya terminado y temas pendientes", () => {
    const track = computePlanTrack({ today: "2027-03-20", coveredTopicCodes: firstTopics(40) });
    expect(track.status).toBe("behind");
    expect(track.expectedTopics).toBe(58);
  });

  it("hoy antes de empezar el plan", () => {
    const track = computePlanTrack({ today: "2026-12-10", coveredTopicCodes: [] });
    expect(track.status).toBe("before-start");
    expect(track.expectedTopics).toBe(0);
    expect(track.actualTopics).toBe(0);
    expect(track.actualFraction).toBe(0);
    expect(track.expectedFraction).toBe(0);
    expect(track.planStartDate).toBe("2026-12-15");
  });

  it("antes de empezar, pero ya con temas hechos: cuenta los temas y no lo llama adelantado", () => {
    const track = computePlanTrack({ today: "2026-12-10", coveredTopicCodes: firstTopics(2) });
    expect(track.status).toBe("before-start");
    expect(track.actualTopics).toBe(2);
  });

  it("terminado: los 58 temas cubiertos", () => {
    const track = computePlanTrack({ today: "2027-02-01", coveredTopicCodes: firstTopics(58) });
    expect(track.status).toBe("completed");
    expect(track.actualFraction).toBe(1);
    expect(track.expectedTopics).toBeLessThan(58);
  });

  it("no cuenta temas que no son de la primera vuelta ni repetidos", () => {
    const track = computePlanTrack({
      today: "2026-12-20",
      coveredTopicCodes: ["I.1", "I.1", "IX.9", "bloque-raro"],
    });
    expect(track.actualTopics).toBe(1);
  });

  it("las fracciones de la barra siempre quedan entre 0 y 1", () => {
    const track = computePlanTrack({ today: "2027-06-01", coveredTopicCodes: firstTopics(58) });
    expect(track.actualFraction).toBeLessThanOrEqual(1);
    expect(track.expectedFraction).toBeLessThanOrEqual(1);
    expect(track.expectedFraction).toBe(1);
  });

  it("sigue al plan si se cambian las fechas del calendario", () => {
    const shifted = FIRST_PASS_WEEKS.map((week) => ({
      ...week,
      startDate: shift(week.startDate, -7),
      endDate: shift(week.endDate, -7),
    }));
    const movedSchedule = buildFirstPassSchedule(shifted);
    const track = computePlanTrack({
      today: "2026-12-27",
      coveredTopicCodes: firstTopics(10),
      schedule: movedSchedule,
    });
    expect(track.status).toBe("on-track");
    expect(track.planStartDate).toBe("2026-12-08");
  });
});

function shift(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
