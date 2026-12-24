import { FIRST_PASS_WEEKS, PLAN_NON_STUDY_DAYS, type StudyPlanWeek } from "@/lib/studyPlan";

/**
 * Compara el avance real con el que marca el calendario de estudio.
 *
 * Todo sale de `FIRST_PASS_WEEKS`: las fechas ISO de cada tramo y los temas que
 * reparte. Si el plan cambia, el indicador cambia con él sin tocar este archivo.
 */

const MS_PER_DAY = 86_400_000;
const RANGE_PATTERN = /^([IVX]+)\.(\d+)\s*[–—-]\s*(?:([IVX]+)\.)?(\d+)$/;
const SINGLE_PATTERN = /^([IVX]+)\.(\d+)$/;

/**
 * Días de plan de margen antes de considerar que va adelantado o atrasado.
 * Se cuentan de lunes a viernes: el fin de semana no suma ni resta.
 */
export const ON_TRACK_TOLERANCE_DAYS = 2;

export type PlanWeekSchedule = {
  index: number;
  week: StudyPlanWeek;
  topics: string[];
  /** Posición (1-based) del primer tema del tramo dentro de la primera vuelta. */
  firstTopicIndex: number;
  lastTopicIndex: number;
};

export type PlanTrackStatus = "before-start" | "on-track" | "ahead" | "behind" | "completed";

export type PlanTrack = {
  status: PlanTrackStatus;
  today: string;
  planStartDate: string;
  planEndDate: string;
  totalTopics: number;
  expectedTopics: number;
  actualTopics: number;
  topicDifference: number;
  expectedDateForActual: string;
  /** Días entre hoy y la fecha en la que el plan esperaba el avance actual. Positivo = atrasado. */
  dayDifference: number;
  expectedFraction: number;
  actualFraction: number;
};

/** "I.1–I.3" → ["I.1","I.2","I.3"]; "III.15 + IV.1–IV.4" → cinco temas. */
export function parseTopicCodes(topics: string): string[] {
  const codes: string[] = [];

  for (const rawPart of topics.split("+")) {
    const part = rawPart.trim();
    if (!part) continue;

    const range = RANGE_PATTERN.exec(part);
    if (range) {
      const [, startBlock, startNumber, endBlock, endNumber] = range;
      if (endBlock && endBlock !== startBlock) continue;
      const from = Number(startNumber);
      const to = Number(endNumber);
      for (let number = from; number <= to; number += 1) {
        codes.push(`${startBlock}.${number}`);
      }
      continue;
    }

    const single = SINGLE_PATTERN.exec(part);
    if (single) codes.push(`${single[1]}.${Number(single[2])}`);
  }

  return codes;
}

export function buildFirstPassSchedule(weeks: readonly StudyPlanWeek[] = FIRST_PASS_WEEKS): PlanWeekSchedule[] {
  let running = 0;

  return weeks.map((week, index) => {
    const topics = parseTopicCodes(week.topics);
    const firstTopicIndex = running + 1;
    running += topics.length;
    return { index, week, topics, firstTopicIndex, lastTopicIndex: running };
  });
}

export function planTotalTopics(schedule: PlanWeekSchedule[] = buildFirstPassSchedule()): number {
  return schedule.reduce((total, item) => total + item.topics.length, 0);
}

function toDayNumber(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Math.round(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

function toIsoDate(dayNumber: number): string {
  return new Date(dayNumber * MS_PER_DAY).toISOString().slice(0, 10);
}

/** Festivos que no son día de plan, como números de día (ver `PLAN_NON_STUDY_DAYS`). */
const NON_STUDY_DAYS = new Set(PLAN_NON_STUDY_DAYS);

function isWeekday(dayNumber: number): boolean {
  const weekday = new Date(dayNumber * MS_PER_DAY).getUTCDay();
  return weekday >= 1 && weekday <= 5;
}

/**
 * ¿Cuenta este día para el plan? De lunes a viernes sí, salvo los festivos de
 * `PLAN_NON_STUDY_DAYS`: ni el fin de semana ni esos festivos piden tema, y por
 * eso no dejan deuda.
 */
function isStudyDay(dayNumber: number): boolean {
  return isWeekday(dayNumber) && !NON_STUDY_DAYS.has(toIsoDate(dayNumber));
}

/** Días de plan entre dos fechas, ambas incluidas: los que piden tema. */
function countStudyDays(fromDay: number, toDay: number): number {
  let count = 0;
  for (let day = fromDay; day <= toDay; day += 1) {
    if (isStudyDay(day)) count += 1;
  }
  return count;
}

/**
 * Días de lunes a viernes entre dos fechas, festivos incluidos. Es el ancho del
 * tramo para repartir sus temas: un festivo no pide tema, así que no adelanta el
 * reparto ni estira el tramo, y lo que le tocaba cae en los días que quedan.
 */
function countWeekdays(fromDay: number, toDay: number): number {
  let count = 0;
  for (let day = fromDay; day <= toDay; day += 1) {
    if (isWeekday(day)) count += 1;
  }
  return count;
}

/**
 * Distancia en días de plan: cuántos días de lunes a viernes hay de una fecha a
 * otra. Positivo si `to` es posterior. Así un fin de semana no convierte dos
 * días de trabajo en cuatro de retraso.
 */
function studyDayDistance(fromIso: string, toIso: string): number {
  const from = toDayNumber(fromIso);
  const to = toDayNumber(toIso);
  if (to === from) return 0;
  if (to > from) return countStudyDays(from + 1, to);
  return -countStudyDays(to + 1, from);
}

/** Fecha de hoy (YYYY-MM-DD) en el reloj del navegador. */
export function localIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Temas que el plan da por hechos al final del día indicado. Dentro del tramo
 * en curso avanza por días de plan, así que el objetivo de hoy no salta de golpe
 * y el fin de semana no pide nada. Un festivo de `PLAN_NON_STUDY_DAYS` tampoco
 * pide tema: ese día el objetivo se queda donde estaba y lo que le tocaba cae en
 * los días que quedan del plan, sin mover el final del tramo.
 */
export function expectedTopicsByDate(
  isoDate: string,
  schedule: PlanWeekSchedule[] = buildFirstPassSchedule(),
): number {
  if (!schedule.length) return 0;

  const today = toDayNumber(isoDate);
  const planStart = toDayNumber(schedule[0].week.startDate);
  const planEnd = toDayNumber(schedule[schedule.length - 1].week.endDate);
  if (today <= planStart) return 0;
  if (today > planEnd) return planTotalTopics(schedule);

  let done = 0;
  for (const item of schedule) {
    const start = toDayNumber(item.week.startDate);
    const end = toDayNumber(item.week.endDate);
    if (today > end) {
      done += item.topics.length;
      continue;
    }
    const cappedToday = Math.min(today, end);
    const weekdays = countWeekdays(start, end);
    // Un tramo sin días de lunes a viernes (no ocurre hoy) se reparte por días
    // naturales para no dividir entre cero.
    const span = weekdays > 0 ? weekdays : end - start + 1;
    const elapsed = weekdays > 0 ? countStudyDays(start, cappedToday) : cappedToday - start + 1;
    return done + (item.topics.length * elapsed) / span;
  }

  return done;
}

/** Primer día en el que el plan esperaba ya ese número de temas. */
export function planDateForTopics(
  count: number,
  schedule: PlanWeekSchedule[] = buildFirstPassSchedule(),
): string {
  if (!schedule.length) return "";
  const planStart = toDayNumber(schedule[0].week.startDate);
  const planEnd = toDayNumber(schedule[schedule.length - 1].week.endDate);
  const total = planTotalTopics(schedule);

  if (count <= 0) return schedule[0].week.startDate;
  if (count >= total) return schedule[schedule.length - 1].week.endDate;

  for (let day = planStart; day <= planEnd; day += 1) {
    const isoDate = toIsoDate(day);
    if (expectedTopicsByDate(isoDate, schedule) >= count) return isoDate;
  }

  return schedule[schedule.length - 1].week.endDate;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function computePlanTrack({
  today,
  coveredTopicCodes,
  schedule = buildFirstPassSchedule(),
}: {
  today: string;
  coveredTopicCodes: readonly string[];
  schedule?: PlanWeekSchedule[];
}): PlanTrack {
  const totalTopics = planTotalTopics(schedule);
  const planStartDate = schedule[0]?.week.startDate ?? today;
  const planEndDate = schedule[schedule.length - 1]?.week.endDate ?? today;
  const planned = new Set(schedule.flatMap((item) => item.topics));
  const covered = new Set(coveredTopicCodes.filter((code) => planned.has(code)));

  const actualTopics = covered.size;
  const expectedTopics = Math.min(totalTopics, expectedTopicsByDate(today, schedule));
  const expectedDateForActual = planDateForTopics(actualTopics, schedule);
  const dayDifference = studyDayDistance(expectedDateForActual, today);
  const todayDay = toDayNumber(today);

  let status: PlanTrackStatus;
  if (actualTopics >= totalTopics) status = "completed";
  else if (todayDay < toDayNumber(planStartDate)) status = "before-start";
  else if (dayDifference > ON_TRACK_TOLERANCE_DAYS) status = "behind";
  else if (dayDifference < -ON_TRACK_TOLERANCE_DAYS) status = "ahead";
  else status = "on-track";

  return {
    status,
    today,
    planStartDate,
    planEndDate,
    totalTopics,
    expectedTopics: round1(expectedTopics),
    actualTopics,
    topicDifference: round1(actualTopics - expectedTopics),
    expectedDateForActual,
    dayDifference,
    expectedFraction: totalTopics ? clamp01(expectedTopics / totalTopics) : 0,
    actualFraction: totalTopics ? clamp01(actualTopics / totalTopics) : 0,
  };
}

export type PlanWeekStatus = "upcoming" | "current" | "done" | "missed";

export type PlanWeekProgress = PlanWeekSchedule & {
  status: PlanWeekStatus;
  /** Hoy cae dentro de este tramo, sea cual sea el estado del avance. */
  isCurrent: boolean;
  /** Temas de esta semana ya marcados como completados. */
  completedTopics: number;
  /** Temas de la semana que el plan da por hechos hoy (la semana entera si ya pasó). */
  expectedTopics: number;
  /** Temas que se repasan en D+7: los de la semana anterior. */
  reviewD7Topics: string[];
  /** Temas que se repasan en D+30: los de cuatro semanas antes. */
  reviewD30Topics: string[];
  /** Temas de la semana que aún no están completados. */
  pendingTopics: number;
};

/**
 * Avance semana a semana del calendario: qué pedía el plan en cada tramo y qué
 * hay hecho de verdad. La semana en curso se compara con el objetivo de hoy,
 * interpolado por días, no con el total de la semana.
 */
export function computeWeekProgress({
  today,
  coveredTopicCodes,
  schedule = buildFirstPassSchedule(),
}: {
  today: string;
  coveredTopicCodes: readonly string[];
  schedule?: PlanWeekSchedule[];
}): PlanWeekProgress[] {
  const todayDay = toDayNumber(today);
  const covered = new Set(coveredTopicCodes);

  return schedule.map((item, index) => {
    const start = toDayNumber(item.week.startDate);
    const end = toDayNumber(item.week.endDate);
    const total = item.topics.length;
    const completedTopics = item.topics.filter((code) => covered.has(code)).length;

    const isCurrent = todayDay >= start && todayDay <= end;
    // Una semana con todos sus temas hechos está cumplida aunque el calendario
    // no haya llegado a ella: si va por delante, se ve.
    const status: PlanWeekStatus =
      completedTopics >= total
        ? "done"
        : todayDay > end
          ? "missed"
          : isCurrent
            ? "current"
            : "upcoming";

    // Lo que el plan pide en este tramo a día de hoy, sea cual sea el estado: en
    // la semana en curso va por días, en las pasadas es la semana entera y en las
    // futuras todavía no pide nada.
    const expectedTopics = isCurrent
      ? round1(
          Math.min(
            total,
            Math.max(0, expectedTopicsByDate(today, schedule) - (item.firstTopicIndex - 1)),
          ),
        )
      : todayDay > end
        ? total
        : 0;

    return {
      ...item,
      status,
      isCurrent,
      completedTopics,
      expectedTopics,
      reviewD7Topics: schedule[index - 1]?.topics ?? [],
      // Index 5 is the fifth planned week (index 1 is week 1 because index 0
      // is the pre-plan baseline). Do not treat that baseline as week -3.
      reviewD30Topics: index >= 5 ? schedule[index - 4]?.topics ?? [] : [],
      pendingTopics: Math.max(0, total - completedTopics),
    };
  });
}

/**
 * Muestra rangos solo si todos los códigos son consecutivos dentro del mismo
 * bloque. Las semanas que cruzan bloques se enumeran para no sugerir un rango
 * continuo que mezcle numeraciones distintas.
 */
export function formatReviewTopicCodes(codes: readonly string[]): string {
  if (codes.length === 0) return "—";

  const parsed = codes.map((code) => {
    const match = SINGLE_PATTERN.exec(code);
    return match ? { block: match[1], number: Number(match[2]) } : null;
  });
  const first = parsed[0];
  if (!first || codes.length === 1) return codes.join(", ");

  const consecutiveSameBlock = parsed.every(
    (topic, index) => topic?.block === first.block && topic.number === first.number + index,
  );
  if (!consecutiveSameBlock) return codes.join(", ");

  const last = parsed[parsed.length - 1]!;
  return `${first.block}.${first.number}–${last.block}.${last.number}`;
}
