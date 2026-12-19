import { accuracy } from "@/lib/stats";
import { SUBJECTS } from "@/config/app";

/** One answered question, as the analytics page sees it. `time` is seconds, 0 when unknown. */
export type PatternAttempt = { correct: boolean; created_at: string; time: number; subject: string | null; topic: string | null; difficulty: string | null };

export type Bucket = { key: string; label: string; right: number; total: number; pct: number };

/** Below this many answers a bucket's percent is noise, so insights ignore it. */
export const MIN_SAMPLE = 8;

function bucket(key: string, label: string, list: { correct: boolean }[]): Bucket {
  return { key, label, right: list.filter((a) => a.correct).length, total: list.length, pct: accuracy(list) };
}

export const DIFFICULTIES = [
  { key: "easy", label: "Easy" },
  { key: "medium", label: "Medium" },
  { key: "hard", label: "Hard" },
] as const;

export function byDifficulty(list: PatternAttempt[]): Bucket[] {
  return DIFFICULTIES.map((d) => bucket(d.key, d.label, list.filter((a) => a.difficulty === d.key)));
}

export const DAY_PARTS = [
  { key: "morning", label: "Morning", from: 5, to: 12 },
  { key: "afternoon", label: "Afternoon", from: 12, to: 17 },
  { key: "evening", label: "Evening", from: 17, to: 22 },
  { key: "night", label: "Late night", from: 22, to: 29 },
] as const;

/** Accuracy by local time of day; late night wraps past midnight to 5am. */
export function byDayPart(list: PatternAttempt[]): Bucket[] {
  return DAY_PARTS.map((p) =>
    bucket(p.key, p.label, list.filter((a) => {
      const h = new Date(a.created_at).getHours();
      const hh = h < 5 ? h + 24 : h;
      return hh >= p.from && hh < p.to;
    })),
  );
}

/** Seconds per question the real ACT allows for a section. */
export const actPace = (subject: string) => {
  const s = SUBJECTS.find((x) => x.id === subject);
  return s ? Math.round((s.minutes * 60) / s.questions) : null;
};

/** Per section: answers at or under ACT pace vs slower ones, plus the average time. Untimed (0s) answers are skipped. */
export function paceSplit(list: PatternAttempt[]) {
  return SUBJECTS.map((s) => {
    const pace = actPace(s.id) ?? 0;
    const timed = list.filter((a) => a.subject === s.id && a.time > 0);
    const avg = timed.length ? Math.round(timed.reduce((n, a) => n + a.time, 0) / timed.length) : null;
    return {
      subject: s.id,
      label: s.label,
      pace,
      avg,
      onPace: bucket("on", "On pace", timed.filter((a) => a.time <= pace)),
      slower: bucket("slow", "Slower", timed.filter((a) => a.time > pace)),
    };
  });
}

/** Answers per local day from the Sunday on or before `days` ago through today, oldest first. */
export function activityDays(list: { created_at: string }[], days = 84, now = new Date()) {
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const counts = new Map<string, number>();
  for (const a of list) {
    const k = key(new Date(a.created_at));
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1));
  start.setDate(start.getDate() - start.getDay());
  const out: { date: Date; count: number }[] = [];
  for (const d = start; d <= now; d.setDate(d.getDate() + 1)) out.push({ date: new Date(d), count: counts.get(key(d)) ?? 0 });
  return out;
}

export type Insight = { id: string; tone: "good" | "warn"; text: string; practice?: { subject: string; difficulty?: string; mode?: "timed" } };

/**
 * Plain-language notes drawn only from the student's own answers. Each rule needs
 * MIN_SAMPLE answers on both sides of a comparison and a gap of 15+ points, so a
 * note never rests on a handful of questions. `list` is newest first.
 */
export function insights(list: PatternAttempt[]): Insight[] {
  const out: Insight[] = [];
  const enough = (b: Bucket) => b.total >= MIN_SAMPLE;

  // Recent form: last 30 vs the 30 before.
  if (list.length >= 60) {
    const now = accuracy(list.slice(0, 30));
    const before = accuracy(list.slice(30, 60));
    if (now - before >= 10) out.push({ id: "trend-up", tone: "good", text: `Your last 30 answers are ${now}% right, up from ${before}% in the 30 before. Keep the routine going.` });
    else if (before - now >= 10) out.push({ id: "trend-down", tone: "warn", text: `Your last 30 answers are ${now}% right, down from ${before}% in the 30 before. A short review of recent mistakes can reset things.` });
  }

  for (const p of paceSplit(list)) {
    // Rushing: answers well under pace go wrong more often.
    const sec = list.filter((a) => a.subject === p.subject && a.time > 0);
    const fastCut = Math.round(p.pace / 2);
    const fast = bucket("fast", "fast", sec.filter((a) => a.time < fastCut));
    const rest = bucket("rest", "rest", sec.filter((a) => a.time >= fastCut));
    if (enough(fast) && enough(rest) && rest.pct - fast.pct >= 15) {
      out.push({ id: `rush-${p.subject}`, tone: "warn", text: `In ${p.label}, answers under ${fastCut}s are right ${fast.pct}% of the time, compared with ${rest.pct}% when you take longer. Slowing down a little is worth points.`, practice: { subject: p.subject } });
    }
    // Too slow overall for test day.
    if (p.avg !== null && sec.length >= MIN_SAMPLE * 2 && p.avg > p.pace * 1.25) {
      out.push({ id: `slow-${p.subject}`, tone: "warn", text: `You average ${p.avg}s per ${p.label} question; the ACT gives you about ${p.pace}s. Timed sets will build speed.`, practice: { subject: p.subject, mode: "timed" } });
    }
  }

  const [easy, , hard] = byDifficulty(list);
  if (easy && enough(easy) && easy.pct < 75) out.push({ id: "easy-misses", tone: "warn", text: `You get ${easy.pct}% of easy questions right. Careless misses on easy questions are the cheapest points to win back.` });
  if (hard && enough(hard) && hard.pct >= 60) out.push({ id: "hard-ready", tone: "good", text: `You get ${hard.pct}% of hard questions right. You're ready for more hard sets.` });

  const parts = byDayPart(list).filter(enough).sort((a, b) => b.pct - a.pct);
  const best = parts[0];
  const worst = parts[parts.length - 1];
  if (best && worst && best !== worst && best.pct - worst.pct >= 15) {
    out.push({ id: "day-part", tone: "good", text: `You do best in the ${best.label.toLowerCase()} (${best.pct}% right) and worst ${worst.key === "night" ? "late at night" : `in the ${worst.label.toLowerCase()}`} (${worst.pct}%). Plan practice tests for your best time.` });
  }

  // Warnings first, then good news; four at most so the list stays readable.
  return [...out.filter((i) => i.tone === "warn"), ...out.filter((i) => i.tone === "good")].slice(0, 4);
}
