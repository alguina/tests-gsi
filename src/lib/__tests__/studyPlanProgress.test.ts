import { describe, expect, it } from "vitest";
import { EXAM_PHASE_WEEKS, FIRST_PASS_WEEKS, PLAN_MILESTONES, SECOND_PASS_WEEKS } from "@/lib/studyPlan";
import { TEMARIO_OFICIAL } from "@/lib/officialTopics";
import {
  buildFirstPassSchedule,
  computePlanTrack,
  computeWeekProgress,
  expectedTopicsByDate,
  formatReviewTopicCodes,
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
    // El primer hito es el punto de partida: los tres temas del tramo ya visto.
    expect(PLAN_MILESTONES[0].completed).toBe(schedule[0].topics.length);
    const milestones: [string, number][] = [
      ["2026-12-27", 8],
      ["2027-01-10", 18],
      ["2027-01-31", 33],
      ["2027-02-14", 43],
      ["2027-02-28", 53],
      ["2027-03-07", 58],
    ];
    expect(PLAN_MILESTONES.slice(1).map((milestone) => milestone.completed)).toEqual(
      milestones.map(([, completed]) => completed),
    );
    milestones.forEach(([endDate, completed]) => {
      expect(cumulativeByEndDate.get(endDate)).toBe(completed);
    });
    // El último hito cae el último día de la primera vuelta.
    expect(schedule[schedule.length - 1].week.endDate).toBe("2027-03-07");
    expect(PLAN_MILESTONES[PLAN_MILESTONES.length - 1].completed).toBe(planTotalTopics(schedule));
  });

  it("va a 5 temas por semana desde el 21 dic hasta el 7 mar", () => {
    const weekly = schedule.slice(1);
    expect(weekly).toHaveLength(11);
    expect(weekly.every((item) => item.topics.length === 5)).toBe(true);
    expect(weekly[0].week.startDate).toBe("2026-12-21");
    expect(weekly[0].topics[0]).toBe("I.4");
    expect(weekly[weekly.length - 1].week.endDate).toBe("2027-03-07");
    expect(weekly[weekly.length - 1].topics.at(-1)).toBe("IV.16");
  });

  it("cada tramo empieza en lunes y el primero recoge lo ya visto", () => {
    for (const item of schedule.slice(1)) {
      expect(new Date(`${item.week.startDate}T00:00:00Z`).getUTCDay()).toBe(1);
    }
    expect(schedule[0].topics).toHaveLength(3);
    expect(schedule[0].week.startDate).toBe("2026-12-15");
    expect(schedule[0].week.endDate).toBe("2026-12-20");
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
    expect(expectedTopicsByDate("2027-01-03")).toBe(12);
    expect(expectedTopicsByDate("2027-03-07")).toBe(58);
    expect(expectedTopicsByDate("2027-04-01")).toBe(58);
  });

  it("el indicador cuadra con los hitos del calendario", () => {
    // El hito se cumple el domingo que cierra cada tramo, pero el plan lo pide
    // el viernes: el fin de semana no cuenta.
    // El tramo 21–27 dic cierra el domingo 27, pero el 25 es festivo: el plan
    // no pide su último tema hasta el lunes 28.
    expect(expectedTopicsByDate("2026-12-27")).toBe(7);
    expect(planDateForTopics(8)).toBe("2026-12-28");

    const milestones: [string, string, number][] = [
      ["2027-01-10", "2027-01-08", 18],
      ["2027-01-31", "2027-01-29", 33],
      ["2027-02-14", "2027-02-12", 43],
      ["2027-02-28", "2027-02-26", 53],
      // El último hito cierra la primera vuelta: la cuenta devuelve el fin del plan.
      ["2027-03-07", "2027-03-07", 58],
    ];
    milestones.forEach(([weekEnd, lastStudyDay, completed]) => {
      expect(expectedTopicsByDate(weekEnd)).toBe(completed);
      expect(planDateForTopics(completed)).toBe(lastStudyDay);
    });
  });

  it("avanza de lunes a viernes dentro de la semana en curso", () => {
    // El primer tramo son 3 temas en cuatro días de plan (mar 15 – vie 18).
    expect(expectedTopicsByDate("2026-12-16")).toBe(1.5);
    expect(expectedTopicsByDate("2026-12-18")).toBe(3);
    // El fin de semana no pide nada: sábado y domingo se quedan donde acabó el viernes.
    expect(expectedTopicsByDate("2026-12-19")).toBe(3);
    expect(expectedTopicsByDate("2026-12-20")).toBe(3);
  });

  it("el fin de semana no deja deuda: el lunes no arranca atrasado", () => {
    // Sábado 26: los 5 temas de la semana hechos el viernes. El 25 es festivo,
    // así que el plan pide 7: el tema del festivo cae el lunes.
    const saturday = computePlanTrack({ today: "2026-12-26", coveredTopicCodes: firstTopics(8) });
    expect(saturday.status).toBe("on-track");
    expect(saturday.expectedTopics).toBe(7);

    // Lunes 28 por la mañana, con los mismos 8 temas: el plan pide el de hoy,
    // no cuatro días de retraso por el fin de semana.
    const monday = computePlanTrack({ today: "2026-12-28", coveredTopicCodes: firstTopics(8) });
    expect(monday.status).toBe("on-track");
    expect(monday.dayDifference).toBe(0);
  });

  it("invierte la cuenta: qué día tocaba el avance actual", () => {
    expect(planDateForTopics(0)).toBe("2026-12-15");
    expect(planDateForTopics(3)).toBe("2026-12-18");
    expect(planDateForTopics(10)).toBe("2026-12-29");
    expect(planDateForTopics(58)).toBe("2027-03-07");
  });
});

describe("festivos que no cuentan como día de plan", () => {
  it("el 25 de diciembre y el 1 de enero no piden tema", () => {
    // El 24 ya pide 7; el festivo no adelanta el reparto ni deja deuda.
    expect(expectedTopicsByDate("2026-12-24")).toBe(7);
    expect(expectedTopicsByDate("2026-12-25")).toBe(7);
    expect(expectedTopicsByDate("2026-12-26")).toBe(7);
    expect(expectedTopicsByDate("2026-12-31")).toBe(12);
    expect(expectedTopicsByDate("2027-01-01")).toBe(12);
    expect(expectedTopicsByDate("2027-01-02")).toBe(12);
  });

  it("los temas del festivo caen en los días que quedan y el plan acaba igual", () => {
    // El tema que tocaba el 25 (el 8.º del plan) se pide el lunes 28.
    expect(planDateForTopics(8)).toBe("2026-12-28");
    expect(expectedTopicsByDate("2026-12-28")).toBe(9);
    // El 1 de enero tampoco mueve la primera vuelta: sigue cerrando el 7 de marzo.
    expect(planDateForTopics(58)).toBe("2027-03-07");
    expect(expectedTopicsByDate("2027-03-07")).toBe(58);
  });

  it("lo estudiado en festivo cuenta como adelanto, nunca como deuda", () => {
    const christmas = computePlanTrack({ today: "2026-12-25", coveredTopicCodes: firstTopics(8) });
    expect(christmas.status).not.toBe("behind");
    expect(christmas.expectedTopics).toBe(7);
    expect(christmas.topicDifference).toBe(1);

    const newYear = computePlanTrack({ today: "2027-01-01", coveredTopicCodes: firstTopics(12) });
    expect(newYear.status).toBe("on-track");
    expect(newYear.expectedTopics).toBe(12);
    expect(newYear.dayDifference).toBe(0);
  });

  it("la semana del festivo pide lo suyo, pero no el tema del festivo", () => {
    const weeks = computeWeekProgress({ today: "2026-12-25", coveredTopicCodes: firstTopics(4) });
    expect(weeks[1].isCurrent).toBe(true);
    expect(weeks[1].topics).toHaveLength(5);
    expect(weeks[1].expectedTopics).toBe(4);
  });

  it("el resto de días de diario siguen pidiendo tema", () => {
    expect(expectedTopicsByDate("2027-01-07")).toBe(17);
    expect(expectedTopicsByDate("2027-01-08")).toBe(18);
  });
});

describe("segunda vuelta y fase final del calendario", () => {
  it("cubre la segunda vuelta de 5 semanas, incluido el viaje, en tramos consecutivos", () => {
    expect(SECOND_PASS_WEEKS).toHaveLength(5);
    expect(SECOND_PASS_WEEKS.map((week) => week.content)).toEqual([
      "blockI",
      "blockII",
      "travel",
      "blockIII",
      "blockIV",
    ]);
    expect(SECOND_PASS_WEEKS[0].startDate).toBe("2027-03-08");
    expect(SECOND_PASS_WEEKS.at(-1)?.endDate).toBe("2027-04-11");
    expect(SECOND_PASS_WEEKS[2]).toMatchObject({
      startDate: "2027-03-22",
      endDate: "2027-03-28",
      content: "travel",
    });

    const ranges = [...FIRST_PASS_WEEKS, ...SECOND_PASS_WEEKS, ...EXAM_PHASE_WEEKS];
    for (let index = 1; index < ranges.length; index += 1) {
      const previousEnd = Date.parse(`${ranges[index - 1].endDate}T00:00:00Z`);
      const currentStart = Date.parse(`${ranges[index].startDate}T00:00:00Z`);
      expect(currentStart - previousEnd).toBe(86_400_000);
    }
  });

  it("cubre la fase de examen del 12 de abril al 31 de mayo con 4+2+1 semanas", () => {
    expect(EXAM_PHASE_WEEKS).toHaveLength(7);
    expect(EXAM_PHASE_WEEKS[0].startDate).toBe("2027-04-12");
    expect(EXAM_PHASE_WEEKS.at(-1)?.endDate).toBe("2027-05-31");
    expect(EXAM_PHASE_WEEKS.filter((week) => week.content === "intensive")).toHaveLength(4);
    expect(EXAM_PHASE_WEEKS.filter((week) => week.content === "consolidation")).toHaveLength(2);
    expect(EXAM_PHASE_WEEKS.filter((week) => week.content === "taper")).toHaveLength(1);
  });
});

describe("indicador on track", () => {
  it("en plazo: va justo donde pide el calendario", () => {
    const track = computePlanTrack({ today: "2027-01-31", coveredTopicCodes: firstTopics(33) });
    expect(track.status).toBe("on-track");
    expect(track.actualTopics).toBe(33);
    expect(track.expectedTopics).toBe(33);
    expect(track.topicDifference).toBe(0);
    expect(track.dayDifference).toBe(0);
  });

  it("en plazo: unos días de adelanto, dentro del margen", () => {
    const track = computePlanTrack({ today: "2027-01-27", coveredTopicCodes: firstTopics(33) });
    expect(track.status).toBe("on-track");
    expect(track.dayDifference).toBe(-ON_TRACK_TOLERANCE_DAYS);
    expect(track.actualFraction).toBeGreaterThan(track.expectedFraction);
  });

  it("adelantado: lleva más temas de los que tocan", () => {
    const track = computePlanTrack({ today: "2027-01-10", coveredTopicCodes: firstTopics(24) });
    expect(track.status).toBe("ahead");
    expect(track.actualTopics).toBe(24);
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
      coveredTopicCodes: firstTopics(13),
      schedule: movedSchedule,
    });
    expect(track.status).toBe("on-track");
    expect(track.planStartDate).toBe("2026-12-08");
  });
});

describe("avance semana a semana del calendario", () => {
  it("marca la semana en curso y deja las siguientes como pendientes", () => {
    const weeks = computeWeekProgress({ today: "2026-12-17", coveredTopicCodes: ["I.1"] });

    expect(weeks[0].status).toBe("current");
    expect(weeks[0].isCurrent).toBe(true);
    expect(weeks[0].completedTopics).toBe(1);
    expect(weeks[0].pendingTopics).toBe(2);
    // 17 dic es el tercer día de plan de un tramo de cuatro: el plan pide 2,3 de los 3 temas.
    expect(weeks[0].expectedTopics).toBe(2.3);
    expect(weeks[1].status).toBe("upcoming");
    expect(weeks[1].expectedTopics).toBe(0);
    expect(weeks.filter((week) => week.isCurrent)).toHaveLength(1);
  });

  it("semana pasada cumplida: los temas de esa semana están hechos", () => {
    const weeks = computeWeekProgress({
      today: "2026-12-27",
      coveredTopicCodes: ["I.1", "I.2", "I.3"],
    });

    expect(weeks[0].status).toBe("done");
    expect(weeks[0].isCurrent).toBe(false);
    expect(weeks[0].completedTopics).toBe(3);
    expect(weeks[0].expectedTopics).toBe(3);
    expect(weeks[0].pendingTopics).toBe(0);
    expect(weeks[1].status).toBe("current");
  });

  it("semana pasada sin cumplir: quedan temas sin hacer", () => {
    const weeks = computeWeekProgress({
      today: "2026-12-27",
      coveredTopicCodes: ["I.1", "I.2"],
    });

    expect(weeks[0].status).toBe("missed");
    expect(weeks[0].completedTopics).toBe(2);
    expect(weeks[0].expectedTopics).toBe(3);
    expect(weeks[0].pendingTopics).toBe(1);
  });

  it("asigna los repasos D+7 y D+30 a las semanas 1, 2, 5 y 11", () => {
    const weeks = computeWeekProgress({ today: "2027-03-07", coveredTopicCodes: allCodes });

    // Semana 1 (21–27 dic): D+7 usa el tramo previo; D+30 todavía no existe.
    expect(weeks[1].reviewD7Topics).toEqual(["I.1", "I.2", "I.3"]);
    expect(weeks[1].reviewD30Topics).toEqual([]);
    // Semana 2: D+7 es la semana 1 y D+30 todavía no existe.
    expect(weeks[2].reviewD7Topics).toEqual(["I.4", "I.5", "I.6", "I.7", "I.8"]);
    expect(weeks[2].reviewD30Topics).toEqual([]);
    // Semana 5: D+7 mira la 4 y D+30 la 1.
    expect(weeks[5].reviewD7Topics).toEqual(["II.9", "II.10", "II.11", "II.12", "II.13"]);
    expect(weeks[5].reviewD30Topics).toEqual(["I.4", "I.5", "I.6", "I.7", "I.8"]);
    // Semana 11: D+7 mira la 10 y D+30 la 7.
    expect(weeks[11].reviewD7Topics).toEqual(["IV.7", "IV.8", "IV.9", "IV.10", "IV.11"]);
    expect(weeks[11].reviewD30Topics).toEqual(["III.7", "III.8", "III.9", "III.10", "III.11"]);
  });

  it("formatea listas vacías y semanas que cruzan bloques sin sugerir rangos", () => {
    expect(formatReviewTopicCodes([])).toBe("—");
    expect(formatReviewTopicCodes(["I.4", "I.5", "I.6"])).toBe("I.4–I.6");
    expect(formatReviewTopicCodes(["I.9", "I.10", "II.1", "II.2", "II.3"])).toBe(
      "I.9, I.10, II.1, II.2, II.3",
    );
  });

  it("las semanas futuras no piden nada y no cuentan temas de otros tramos", () => {
    const weeks = computeWeekProgress({
      today: "2026-12-17",
      coveredTopicCodes: ["I.1", "II.4", "IX.9"],
    });

    expect(weeks[0].completedTopics).toBe(1);
    expect(weeks[3].status).toBe("upcoming");
    expect(weeks[3].completedTopics).toBe(1);
    expect(weeks[3].expectedTopics).toBe(0);
    expect(weeks.reduce((total, week) => total + week.topics.length, 0)).toBe(58);
  });

  it("si va por delante, la semana en curso sale cumplida pero sigue marcada como la de hoy", () => {
    const weeks = computeWeekProgress({
      today: "2026-12-17",
      coveredTopicCodes: ["I.1", "I.2", "I.3", "I.4"],
    });

    expect(weeks[0].status).toBe("done");
    expect(weeks[0].isCurrent).toBe(true);
    // Sigue diciendo lo que el plan pide hoy, no el total de la semana.
    expect(weeks[0].expectedTopics).toBe(2.3);
    expect(weeks[1].status).toBe("upcoming");
    expect(weeks[1].completedTopics).toBe(1);
  });

  it("una semana futura con todos sus temas hechos cuenta como cumplida", () => {
    const weeks = computeWeekProgress({
      today: "2026-12-17",
      coveredTopicCodes: ["I.1", "I.2", "I.3", "I.4", "I.5", "I.6", "I.7", "I.8"],
    });

    expect(weeks[1].status).toBe("done");
    expect(weeks[1].isCurrent).toBe(false);
    expect(weeks.filter((week) => week.isCurrent)).toHaveLength(1);
  });

  it("con la primera vuelta terminada, todas las semanas quedan cerradas", () => {
    const weeks = computeWeekProgress({ today: "2027-03-10", coveredTopicCodes: allCodes });

    expect(weeks.every((week) => week.status === "done")).toBe(true);
    expect(weeks.every((week) => week.pendingTopics === 0)).toBe(true);
  });
});

function shift(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
