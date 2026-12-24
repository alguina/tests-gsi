export type StudyPlanWeek = {
  dates: string;
  topics: string;
  practice: "normal" | "holiday";
  /** Primer día del tramo, en formato ISO (YYYY-MM-DD). */
  startDate: string;
  /** Último día del tramo, en formato ISO (YYYY-MM-DD). */
  endDate: string;
};

/**
 * Primera vuelta: los 58 temas del anexo IX.
 *
 * El primer tramo recoge lo ya visto (I.1–I.3). A partir del 21 de diciembre el
 * plan va a 5 temas por semana hasta el 7 de marzo: 11 semanas y 55 temas.
 */
export const FIRST_PASS_WEEKS: readonly StudyPlanWeek[] = [
  { dates: "15–20 dic", topics: "I.1–I.3", practice: "normal", startDate: "2026-12-15", endDate: "2026-12-20" },
  { dates: "21–27 dic", topics: "I.4–I.8", practice: "normal", startDate: "2026-12-21", endDate: "2026-12-27" },
  { dates: "28 dic–3 ene", topics: "I.9–I.10 + II.1–II.3", practice: "normal", startDate: "2026-12-28", endDate: "2027-01-03" },
  { dates: "4–10 ene", topics: "II.4–II.8", practice: "normal", startDate: "2027-01-04", endDate: "2027-01-10" },
  { dates: "11–17 ene", topics: "II.9–II.13", practice: "normal", startDate: "2027-01-11", endDate: "2027-01-17" },
  { dates: "18–24 ene", topics: "II.14–II.17 + III.1", practice: "normal", startDate: "2027-01-18", endDate: "2027-01-24" },
  { dates: "25–31 ene", topics: "III.2–III.6", practice: "normal", startDate: "2027-01-25", endDate: "2027-01-31" },
  { dates: "1–7 feb", topics: "III.7–III.11", practice: "normal", startDate: "2027-02-01", endDate: "2027-02-07" },
  { dates: "8–14 feb", topics: "III.12–III.15 + IV.1", practice: "normal", startDate: "2027-02-08", endDate: "2027-02-14" },
  { dates: "15–21 feb", topics: "IV.2–IV.6", practice: "normal", startDate: "2027-02-15", endDate: "2027-02-21" },
  { dates: "22–28 feb", topics: "IV.7–IV.11", practice: "normal", startDate: "2027-02-22", endDate: "2027-02-28" },
  { dates: "1–7 mar", topics: "IV.12–IV.16", practice: "normal", startDate: "2027-03-01", endDate: "2027-03-07" },
] as const;

export const SECOND_PASS_WEEKS = [
  { startDate: "2027-03-08", endDate: "2027-03-14", content: "blockI" },
  { startDate: "2027-03-15", endDate: "2027-03-21", content: "blockII" },
  { startDate: "2027-03-22", endDate: "2027-03-28", content: "travel" },
  { startDate: "2027-03-29", endDate: "2027-04-04", content: "blockIII" },
  { startDate: "2027-04-05", endDate: "2027-04-11", content: "blockIV" },
] as const;

export type ExamPhaseWeekContent = "intensive" | "consolidation" | "taper";

/** Fase final provisional: cubre hasta el 31 de mayo mientras se confirma el examen. */
export const EXAM_PHASE_WEEKS = [
  { startDate: "2027-04-12", endDate: "2027-04-18", content: "intensive" },
  { startDate: "2027-04-19", endDate: "2027-04-25", content: "intensive" },
  { startDate: "2027-04-26", endDate: "2027-05-02", content: "intensive" },
  { startDate: "2027-05-03", endDate: "2027-05-09", content: "intensive" },
  { startDate: "2027-05-10", endDate: "2027-05-16", content: "consolidation" },
  { startDate: "2027-05-17", endDate: "2027-05-23", content: "consolidation" },
  { startDate: "2027-05-24", endDate: "2027-05-31", content: "taper" },
] as const;

/**
 * Franja real de estudio: de 8:30 a 12:00, 3,5 h por la mañana.
 *
 * La lectura del tema cabe dentro de la franja; el test del tema y el repaso
 * van en el móvil, en los huecos del día, y no ocupan franja ni suman un
 * bloque largo seguido.
 */
export const DAILY_STUDY_WINDOW = {
  start: "8:30",
  end: "12:00",
  hours: 3.5,
} as const;

/**
 * Días que caen de lunes a viernes pero no son día de plan.
 *
 * Decisión de Álex (24 dic 2026): el 25 de diciembre y el 1 de enero no cuentan
 * como días de estudio. No piden tema y lo que se estudie esos días cuenta como
 * adelanto, nunca como deuda. El resto de festivos no se tocan: el plan sigue
 * contando de lunes a viernes.
 */
export const PLAN_NON_STUDY_DAYS: readonly string[] = ["2026-12-25", "2027-01-01"];

/** Puntos de control: 3 ya hechos y 5 temas por semana hasta cerrar los 58. */
export const PLAN_MILESTONES = [
  { date: "18 dic", completed: 3 },
  { date: "27 dic", completed: 8 },
  { date: "10 ene", completed: 18 },
  { date: "31 ene", completed: 33 },
  { date: "14 feb", completed: 43 },
  { date: "28 feb", completed: 53 },
  { date: "7 mar", completed: 58 },
] as const;
