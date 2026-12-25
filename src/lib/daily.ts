import { SUBJECTS, type Subject } from "@/config/app";
import type { LearnAttempt } from "./learning";
import { currentStreak, dayIndex } from "./stats";

export const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type DailyRow = { id: string; source_tag: string | null; position: number | null };

/**
 * Today's question for one subject: the daily bank in order, then practice questions, always one the student hasn't
 * answered. Once they have answered everything, the day picks one to see again.
 */
export function pickDaily<T extends DailyRow>(rows: readonly T[], answered: ReadonlySet<string>, day: string): T | null {
  const daily = (r: T) => r.source_tag?.startsWith("daily-") ?? false;
  const list = [...rows].sort((a, b) => Number(daily(b)) - Number(daily(a)) || (daily(a) ? (a.position ?? 0) - (b.position ?? 0) : a.id.localeCompare(b.id)));
  return list.find((r) => !answered.has(r.id)) ?? list[dayIndex(day, list.length)] ?? null;
}

/** Which sections' daily questions are done today, the run of days with at least one, and the last seven days. */
export function dailyProgress(list: readonly LearnAttempt[], now = new Date()) {
  const daily = list.filter((a) => a.mode === "daily");
  const on = (day: string) => new Map(daily.filter((a) => localDay(new Date(a.created_at)) === day).map((a) => [a.subject as Subject, a]));
  const week = Array.from({ length: 7 }, (_, k) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + k);
    return { label: d.toLocaleDateString("en-US", { weekday: "short" }), done: on(localDay(d)).size };
  });
  return { today: on(localDay(now)), streak: currentStreak(daily.map((a) => a.created_at), now), week };
}

/** Totals behind the daily badges. */
export function dailyTotals(list: readonly LearnAttempt[]) {
  const daily = list.filter((a) => a.mode === "daily");
  const perDay = new Map<string, Set<string>>();
  for (const a of daily) {
    const day = localDay(new Date(a.created_at));
    perDay.set(day, (perDay.get(day) ?? new Set()).add(a.subject ?? ""));
  }
  return {
    count: daily.length,
    right: daily.filter((a) => a.correct).length,
    sectionsInADay: Math.max(0, ...[...perDay.values()].map((s) => SUBJECTS.filter((x) => s.has(x.id)).length)),
    bySubject: Object.fromEntries(SUBJECTS.map((s) => [s.id, daily.filter((a) => a.subject === s.id).length])) as Record<Subject, number>,
  };
}
