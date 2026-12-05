import { getTask } from "@/content";
import { localDay } from "@/lib/format";
import type { Attempt } from "@/lib/types";

export const HEAT_WEEKS = 26;
export const HEAT_MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"] as const;

export type HeatLevel = 0 | 1 | 2 | 3 | 4;

export type DayActivity = {
  minutes: number;
  attempts: number;
};

export type HeatCell = {
  key: string;
  minutes: number;
  attempts: number;
  level: HeatLevel;
  future: boolean;
  label: string;
};

function atNoon(date: Date) {
  const copy = new Date(date);
  copy.setHours(12, 0, 0, 0);
  return copy;
}

function addDays(date: Date, days: number) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function minutesForAttempt(attempt: Attempt) {
  const planned = getTask(attempt.result?.taskId ?? "")?.minutes ?? 0;
  if (planned > 0) return planned;
  const duration = attempt.result?.durationSec ?? 0;
  if (duration > 0) return Math.max(1, Math.round(duration / 60));
  return 0;
}

export function activityByDay(attempts: Attempt[]) {
  const map = new Map<string, DayActivity>();
  for (const attempt of attempts) {
    const key = localDay(new Date(attempt.createdAt));
    const current = map.get(key) ?? { minutes: 0, attempts: 0 };
    current.attempts += 1;
    current.minutes += minutesForAttempt(attempt);
    map.set(key, current);
  }
  return map;
}

export function activityLevel(minutes: number, attempts = 0): HeatLevel {
  if (minutes <= 0) {
    if (attempts <= 0) return 0;
    if (attempts === 1) return 1;
    if (attempts === 2) return 2;
    if (attempts === 3) return 3;
    return 4;
  }
  if (minutes < 15) return 1;
  if (minutes < 30) return 2;
  if (minutes < 60) return 3;
  return 4;
}

export function activityLabel(date: Date, activity: DayActivity) {
  const when = `${date.getDate()}. ${HEAT_MONTHS[date.getMonth()]}.`;
  if (activity.minutes > 0) return `${when}: ${activity.minutes} Min.`;
  if (activity.attempts === 1) return `${when}: 1 Übung`;
  if (activity.attempts > 1) return `${when}: ${activity.attempts} Übungen`;
  return `${when}: 0 Min.`;
}

function hashDay(key: string) {
  let hash = 2166136261;
  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function sampleMinutes(key: string, date: Date) {
  const hash = hashDay(key);
  const roll = hash % 100;
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  if (weekend && roll < 58) return 0;
  if (roll < 24) return 0;
  if (roll < 46) return 8 + (hash % 6);
  if (roll < 68) return 16 + (hash % 12);
  if (roll < 86) return 32 + (hash % 22);
  return 62 + (hash % 40);
}

export function heatmapColumns(today = new Date(), weeks = HEAT_WEEKS) {
  const end = atNoon(today);
  const mondayOffset = end.getDay() === 0 ? -6 : 1 - end.getDay();
  const thisMonday = addDays(end, mondayOffset);
  const firstMonday = addDays(thisMonday, -(weeks - 1) * 7);
  return Array.from({ length: weeks }, (_, week) => Array.from({ length: 7 }, (_, day) => addDays(firstMonday, week * 7 + day)));
}

export function monthLabelsFor(columns: Date[][]) {
  const raw = columns.map((column, index) => {
    const firstOfMonth = column.find((date) => date.getDate() === 1);
    if (firstOfMonth) return HEAT_MONTHS[firstOfMonth.getMonth()];
    if (index === 0) return HEAT_MONTHS[column[0].getMonth()];
    return null;
  });
  let previous = -99;
  return raw.map((label, index) => {
    if (!label) return null;
    if (index !== 0 && index - previous < 3) return null;
    previous = index;
    return label;
  });
}

export function buildHeatmap(input: { attempts: Attempt[]; sample: boolean; today?: Date }) {
  const today = input.today ?? new Date();
  const todayKey = localDay(today);
  const columns = heatmapColumns(today);
  const real = input.sample ? null : activityByDay(input.attempts);
  const cells = columns.map((column) =>
    column.map((date) => {
      const key = localDay(date);
      const future = key > todayKey;
      const activity: DayActivity = future
        ? { minutes: 0, attempts: 0 }
        : input.sample
          ? { minutes: sampleMinutes(key, date), attempts: 0 }
          : (real?.get(key) ?? { minutes: 0, attempts: 0 });
      return {
        key,
        minutes: activity.minutes,
        attempts: activity.attempts,
        level: future ? 0 : activityLevel(activity.minutes, activity.attempts),
        future,
        label: activityLabel(date, activity),
      } satisfies HeatCell;
    }),
  );
  const past = cells.flat().filter((cell) => !cell.future);
  return {
    cells,
    monthLabels: monthLabelsFor(columns),
    activeDays: past.filter((cell) => cell.minutes > 0 || cell.attempts > 0).length,
    totalMinutes: past.reduce((sum, cell) => sum + cell.minutes, 0),
  };
}
