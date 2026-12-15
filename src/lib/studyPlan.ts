export type StudyPlanWeek = {
  dates: string;
  topics: string;
  practice: "normal" | "holiday";
};

export const FIRST_PASS_WEEKS: readonly StudyPlanWeek[] = [
  { dates: "15–20 dic", topics: "I.1–I.3", practice: "normal" },
  { dates: "21–27 dic", topics: "I.4–I.7", practice: "normal" },
  { dates: "28 dic–3 ene", topics: "I.8–I.10", practice: "holiday" },
  { dates: "4–10 ene", topics: "II.1–II.5", practice: "normal" },
  { dates: "11–17 ene", topics: "II.6–II.10", practice: "normal" },
  { dates: "18–24 ene", topics: "II.11–II.15", practice: "normal" },
  { dates: "25–31 ene", topics: "II.16–II.17 + III.1–III.4", practice: "normal" },
  { dates: "1–7 feb", topics: "III.5–III.9", practice: "normal" },
  { dates: "8–14 feb", topics: "III.10–III.14", practice: "normal" },
  { dates: "15–21 feb", topics: "III.15 + IV.1–IV.4", practice: "normal" },
  { dates: "22–28 feb", topics: "IV.5–IV.10", practice: "normal" },
  { dates: "1–7 mar", topics: "IV.11–IV.16", practice: "normal" },
] as const;

export const SECOND_PASS_WEEKS = [
  { dates: "8–14 mar", topics: "Bloque I" },
  { dates: "15–21 mar", topics: "Bloque II" },
  { dates: "22–28 mar", topics: "Bloque III" },
  { dates: "29 mar–4 abr", topics: "Bloque IV" },
] as const;

export const PLAN_MILESTONES = [
  { date: "3 ene", completed: 10 },
  { date: "31 ene", completed: 31 },
  { date: "28 feb", completed: 52 },
  { date: "7 mar", completed: 58 },
] as const;
