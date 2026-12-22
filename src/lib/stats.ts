export type AttemptLite = { correct: boolean; created_at: string; subject?: string | null; topic?: string | null };

export function accuracy(list: { correct: boolean }[]) {
  if (list.length === 0) return 0;
  return Math.round((list.filter((a) => a.correct).length / list.length) * 100);
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Consecutive days with at least one attempt, ending today or yesterday. */
export function currentStreak(dates: string[], now = new Date()) {
  const days = new Set(dates.map((d) => dayKey(new Date(d))));
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Longest streak of days, longest run of right answers and most questions in one day. */
export function personalBests(list: readonly { correct: boolean; created_at: string }[]) {
  const chrono = [...list].sort((a, b) => a.created_at.localeCompare(b.created_at));
  const perDay = new Map<string, number>();
  let run = 0, bestRun = 0, streak = 0, bestStreak = 0;
  for (const a of chrono) {
    run = a.correct ? run + 1 : 0;
    bestRun = Math.max(bestRun, run);
    const d = new Date(a.created_at);
    const k = dayKey(d);
    if (!perDay.has(k)) {
      const before = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
      streak = perDay.has(dayKey(before)) ? streak + 1 : 1;
      bestStreak = Math.max(bestStreak, streak);
    }
    perDay.set(k, (perDay.get(k) ?? 0) + 1);
  }
  return { streak: bestStreak, run: bestRun, day: Math.max(0, ...perDay.values()) };
}

/** Rough composite estimate from accuracy: 1 + 35 * accuracy. Null with too little data. */
export function estimateComposite(list: { correct: boolean }[]) {
  if (list.length < 10) return null;
  return Math.max(1, Math.min(36, Math.round(1 + 35 * (accuracy(list) / 100))));
}

export function lastSevenDays(list: AttemptLite[], now = new Date()) {
  const out: { label: string; count: number; accuracy: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const k = dayKey(d);
    const items = list.filter((a) => dayKey(new Date(a.created_at)) === k);
    out.push({ label: d.toLocaleDateString("en-US", { weekday: "short" }), count: items.length, accuracy: accuracy(items) });
  }
  return out;
}

export function daysUntil(date: string | null | undefined, now = new Date()) {
  if (!date) return null;
  const t = new Date(date + "T00:00:00");
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((t.getTime() - today.getTime()) / 86400000);
}

/** The last `weeks` 7-day buckets ending today, oldest first. */
export function lastWeeks(list: AttemptLite[], weeks: number, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
  const out: { label: string; count: number; accuracy: number }[] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const end = today - w * 7 * 86400000;
    const startMs = end - 7 * 86400000;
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
