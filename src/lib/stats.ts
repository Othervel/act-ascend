import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

export type AttemptLite = { correct: boolean; created_at: string; subject?: string | null; topic?: string | null };

export function accuracy(list: { correct: boolean }[]) {
  if (list.length === 0) return 0;
  return Math.round((list.filter((a) => a.correct).length / list.length) * 100);
}

const DAY = 86_400_000;

type Stay = { zone: string; from: number };
const ZONES_KEY = "act-ascend:zones:v1";
let stays: Stay[] | null = null;

/**
 * Time zones this device has been in, oldest first, so past answers keep the day they were given on after a trip.
 * shortcut: kept per device, so a new device counts every day in its own zone; save the zone with each answer if that matters.
 */
function zoneStays(): Stay[] {
  if (stays) return stays;
  let log: Stay[] = [];
  try { log = JSON.parse(readWelcomePreference(ZONES_KEY) ?? "[]") as Stay[]; } catch { /* Start a new log. */ }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (log.at(-1)?.zone !== zone) {
    log = [...log, { zone, from: log.length ? Date.now() : 0 }].slice(-20);
    writeWelcomePreference(ZONES_KEY, JSON.stringify(log));
  }
  return (stays = log);
}

const formats = new Map<string, Intl.DateTimeFormat>();

/** The local calendar day of a moment, as whole days since 1970, in the zone the student was in at the time. */
export function dayNumber(when: string | number | Date) {
  const d = new Date(when);
  const log = zoneStays();
  const stay = log.filter((s) => s.from <= d.getTime()).at(-1) ?? log[0];
  if (!stay || stay.zone === log.at(-1)?.zone) return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY;
  let f = formats.get(stay.zone);
  if (!f) formats.set(stay.zone, (f = new Intl.DateTimeFormat("en-CA", { timeZone: stay.zone, year: "numeric", month: "2-digit", day: "2-digit" })));
  return Date.parse(f.format(d)) / DAY;
}
/** Reads a day number back as a date label. */
export const dayLabel = (day: number, format: Intl.DateTimeFormatOptions) => new Date(day * DAY).toLocaleDateString("en-US", { ...format, timeZone: "UTC" });

/** Consecutive days with at least one attempt, ending today or yesterday. */
export function currentStreak(dates: string[], now = new Date()) {
  const days = new Set(dates.map(dayNumber));
  let day = dayNumber(now);
  if (!days.has(day)) day--;
  let streak = 0;
  while (days.has(day--)) streak++;
  return streak;
}

/** Longest streak of days, longest run of right answers and most questions in one day. */
export function personalBests(list: readonly { correct: boolean; created_at: string }[]) {
  const chrono = [...list].sort((a, b) => a.created_at.localeCompare(b.created_at));
  const perDay = new Map<number, number>();
  let run = 0, bestRun = 0, streak = 0, bestStreak = 0;
  for (const a of chrono) {
    run = a.correct ? run + 1 : 0;
    bestRun = Math.max(bestRun, run);
    const k = dayNumber(a.created_at);
    if (!perDay.has(k)) {
      streak = perDay.has(k - 1) ? streak + 1 : 1;
      bestStreak = Math.max(bestStreak, streak);
    }
    perDay.set(k, (perDay.get(k) ?? 0) + 1);
  }
  return { streak: bestStreak, run: bestRun, day: Math.max(0, ...perDay.values()) };
}

export function lastSevenDays(list: AttemptLite[], now = new Date()) {
  return Array.from({ length: 7 }, (_, k) => {
    const day = dayNumber(now) - 6 + k;
    const items = list.filter((a) => dayNumber(a.created_at) === day);
    return { label: dayLabel(day, { weekday: "short" }), count: items.length, accuracy: accuracy(items) };
  });
}

export function daysUntil(date: string | null | undefined, now = new Date()) {
  if (!date) return null;
  const t = new Date(date + "T00:00:00");
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((t.getTime() - today.getTime()) / 86400000);
}

/** The last `weeks` 7-day buckets ending today, oldest first. */
export function lastWeeks(list: AttemptLite[], weeks: number, now = new Date()) {
  // Counted on the calendar, not in hours, so a clock change doesn't move a week's edge.
  const midnight = (days: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1 - days).getTime();
  const out: { label: string; count: number; accuracy: number }[] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const end = midnight(w * 7);
    const startMs = midnight((w + 1) * 7);
    const items = list.filter((a) => {
      const t = new Date(a.created_at).getTime();
      return t >= startMs && t < end;
    });
    out.push({ label: new Date(startMs).toLocaleDateString("en-US", { month: "short", day: "numeric" }), count: items.length, accuracy: accuracy(items) });
  }
  return out;
}

/** Questions whose most recent attempt was wrong, so a mistake drops out of review once it's answered right. */
export function stillMissed(attempts: { question_id: string; correct: boolean; created_at: string }[]) {
  const latest = new Map<string, { correct: boolean; at: number }>();
  for (const a of attempts) {
    const at = new Date(a.created_at).getTime();
    const prev = latest.get(a.question_id);
    if (!prev || at > prev.at) latest.set(a.question_id, { correct: a.correct, at });
  }
  return [...latest].filter(([, v]) => !v.correct).map(([id]) => id);
}

/** Same question for everyone on a given day: a stable hash of the date picks the row. */
export function dayIndex(day: string, count: number) {
  let h = 0;
  for (const c of day) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return count > 0 ? h % count : 0;
}

/** Right, total and percent for each topic; attempts without a topic are skipped. */
export function topicAccuracy(list: { topic?: string | null; correct: boolean }[]) {
  const out = new Map<string, { right: number; total: number; pct: number }>();
  for (const a of list) {
    if (!a.topic) continue;
    const s = out.get(a.topic) ?? { right: 0, total: 0, pct: 0 };
    s.total++;
    if (a.correct) s.right++;
    s.pct = Math.round((s.right / s.total) * 100);
    out.set(a.topic, s);
  }
  return out;
}
