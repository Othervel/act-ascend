import { SUBJECTS, TOPICS, subjectLabel, type Subject } from "@/config/app";
import { MATH_FORMULAS } from "@/config/formulas";
import { GRAMMAR_RULES } from "@/config/grammar";
import { COMPOSITE_SECTIONS, takesScience } from "./sections";
import { compositeEstimate, sectionEstimates, type LearnAttempt } from "./learning";
import { dayNumber, daysUntil } from "./stats";

export type PlanTask = { week: number; title: string; topic: string | null; type: "practice" | "review" | "full_test" | "own" };

const ALL_TOPICS = (Object.keys(TOPICS) as Subject[]).flatMap((subject) => TOPICS[subject].map((topic) => ({ subject, topic })));

export const topicSubject = (topic: string) => ALL_TOPICS.find((t) => t.topic === topic)?.subject;

/** Weeks until the test, 1–12; 4 when there's no future test date. */
export function planWeeks(testDate: string | null | undefined, now = new Date()) {
  const days = daysUntil(testDate, now);
  return days === null || days <= 0 ? 4 : Math.min(12, Math.max(1, Math.ceil(days / 7)));
}

/**
 * Weakest topics first: lowest accuracy (untried counts as 50%), nudged up when its section feels weak.
 * Science is left out unless the student takes it, and ties rotate through the sections, English first.
 */
export function rankTopics(attempts: { topic?: string | null; correct: boolean }[], weakSections: string[]) {
  const score = (t: { subject: Subject; topic: string }) => {
    const r = attempts.filter((a) => a.topic === t.topic);
    const acc = r.length ? r.filter((a) => a.correct).length / r.length : 0.5;
    return acc - (weakSections.includes(t.subject) ? 0.15 : 0) + TOPICS[t.subject].indexOf(t.topic) / 1000 + ["english", "math", "reading", "science"].indexOf(t.subject) / 10000;
  };
  return ALL_TOPICS.filter((t) => COMPOSITE_SECTIONS.includes(t.subject) || takesScience(weakSections)).sort((a, b) => score(a) - score(b)).map((t) => t.topic);
}

/** Marks a timed task by its title, the only free text a saved task has. taskSearch looks for the word "timed". */
const TIMED = "Timed: ";

const sectionOf = (topic: string | null | undefined) => SUBJECTS.find((s) => s.id === topic);

/** `perWeek` (normally two) weakest-topic sets, a timed set and a review each week; full tests at the midpoint (6+ weeks) and the week before the last, leaving time to review them. */
export function buildRoadmap(weeks: number, topics: string[], perWeek = 2): PlanTask[] {
  const tasks: PlanTask[] = [];
  const midpoint = weeks >= 6 ? Math.ceil(weeks / 2) : null;
  for (let week = 1; week <= weeks; week++) {
    if (week === Math.max(1, weeks - 1) || week === midpoint) tasks.push({ week, title: "Full-length practice test", topic: null, type: "full_test" });
    // The last week is for review, unless a study guide has to fit into a single week.
    if (week !== weeks || (weeks === 1 && perWeek > 2)) {
      for (let k = 0; k < Math.min(perWeek, Math.max(topics.length, 1)); k++) {
        const topic = topics[(perWeek * (week - 1) + k) % topics.length];
        if (topic) tasks.push({ week, title: `Practice ${topic} (10 questions)`, topic, type: "practice" });
      }
    }
    // The timed set returns to a topic from the week before, so it's also spaced review.
    const timed = topics[(perWeek * Math.max(0, week - 2)) % topics.length];
    if (timed) tasks.push({ week, title: `${TIMED}${timed} (10 questions)`, topic: timed, type: "practice" });
    tasks.push({ week, title: "Review missed questions", topic: null, type: "review" });
  }
  return tasks;
}

/** Road layout for the roadmap: stops zig-zag down a 400-wide canvas, `gap` apart, joined by smooth S-curves. */
export const ROAD_W = 400;
export function roadStops(count: number, gap = 150, top = 70) {
  return Array.from({ length: count }, (_, k) => ({ x: k % 2 === 0 ? 110 : 290, y: top + k * gap }));
}
export function roadPath(stops: { x: number; y: number }[]) {
  const [first, ...rest] = stops;
  if (!first) return "";
  let d = `M ${first.x} ${first.y}`;
  let prev = first;
  for (const p of rest) {
    const mid = (p.y - prev.y) / 2;
    d += ` C ${prev.x} ${prev.y + mid}, ${p.x} ${p.y - mid}, ${p.x} ${p.y}`;
    prev = p;
  }
  return d;
}

export type Phase = "Foundation" | "Build" | "Test-ready" | "Final week";
export type TaskDetail = { minutes: number; why: string; reviewFirst: { label: string; tool: "math" | "grammar" } | null };
export type WeekDetail = { week: number; phase: Phase; theme: string; checkpoint: number | null; minutes: number };
type TaskLike = { week: number; type: string; topic: string | null };

export const PHASES: { name: Phase; blurb: string }[] = [
  { name: "Foundation", blurb: "Fix your weakest topics first." },
  { name: "Build", blurb: "Widen out and build speed." },
  { name: "Test-ready", blurb: "Full tests under real timing." },
  { name: "Final week", blurb: "Light review, rest, and go." },
];

/** Week 1 and the first quarter are Foundation, to three quarters Build, then Test-ready; the last week is always Final week. */
export function phaseFor(week: number, weeks: number): Phase {
  if (week >= weeks) return "Final week";
  if (week === 1) return "Foundation";
  const f = week / weeks;
  return f <= 0.25 ? "Foundation" : f <= 0.75 ? "Build" : "Test-ready";
}

export const formatMinutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** A practice task whose topic is a whole section ("math") is that section at full length. */
export const taskMinutes = (type: string, science = false, topic: string | null = null) => sectionOf(topic)?.minutes ?? (type === "own" ? 0 : type === "full_test" ? (science ? 165 : 125) : type === "review" ? 20 : 15);

/**
 * Theme, phase, minutes and a score checkpoint stepping evenly from `start` (the estimate when the plan began) up to `goal`.
 * With `now` (this week and today's estimate), a checkpoint still ahead is always above today's estimate, and there are none once the goal is met.
 */
export function weekDetails(tasks: TaskLike[], start: number | null, goal: number | null, science = false, now: { week: number; score: number } | null = null): WeekDetail[] {
  const weeks = [...new Set(tasks.map((t) => t.week))].sort((a, b) => a - b);
  const total = weeks.length;
  return weeks.map((week, i) => {
    const items = tasks.filter((t) => t.week === week);
    const topics = [...new Set(items.filter((t) => t.type === "practice" && t.topic).map((t) => subjectLabel(t.topic as string)))].slice(0, 2);
    const met = start === null || goal === null || (now ? now.score >= goal : start >= goal);
    const step = met ? null : Math.round(start + (Math.max(0, goal - start) * (i + 1)) / total);
    const checkpoint = step === null || goal === null ? null : now && week >= now.week ? Math.min(goal, Math.max(step, now.score + 1)) : Math.min(goal, step);
    return {
      week,
      phase: phaseFor(i + 1, total),
      theme: i === total - 1 && !items.some((t) => t.type === "full_test") ? "Review and rest" : topics.join(" + ") || (items.some((t) => t.type === "own") ? "Your own plan" : items.some((t) => t.type === "full_test") ? "Full test and review" : "Review"),
      checkpoint,
      minutes: items.reduce((n, t) => n + taskMinutes(t.type, science, t.topic), 0),
    };
  });
}

export function taskDetail(task: TaskLike, attempts: { topic?: string | null; correct: boolean }[], science = false): TaskDetail {
  const minutes = taskMinutes(task.type, science, task.topic);
  const section = sectionOf(task.topic);
  if (section) return { minutes, why: `The whole ${section.label} section on the clock.`, reviewFirst: null };
  if (task.type === "full_test") return { minutes, why: `A timed run of English, Math${science ? ", Reading and Science" : " and Reading"} to check your score.`, reviewFirst: null };
  if (task.type === "own") return { minutes, why: "From your study guide. Tick it off when it's done.", reviewFirst: null };
  if (task.type !== "practice" || !task.topic) return { minutes, why: "Redo what you missed so the same mistakes don't come back.", reviewFirst: null };
  const tried = attempts.filter((a) => a.topic === task.topic);
  const right = tried.filter((a) => a.correct).length;
  const why = tried.length ? `You got ${right} of ${tried.length} right on ${task.topic}.` : `You haven't tried ${task.topic} yet.`;
  const reviewFirst = Object.hasOwn(MATH_FORMULAS, task.topic) ? { label: "Study the formulas first", tool: "math" as const } : Object.hasOwn(GRAMMAR_RULES, task.topic) ? { label: "Review the rules first", tool: "grammar" as const } : null;
  return { minutes, why, reviewFirst };
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** The day a study guide gave a task, read from the front of its title ("Monday: …", "Day 9: …", "Jan 5: …"). */
function guideDay(title: string, weekStart: Date, start: Date) {
  const plus = (days: number) => new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + days);
  const label = /^([A-Z][a-z]+)(?: (\d{1,3}))?: /.exec(title);
  if (!label) return null;
  const [, word = "", n] = label;
  if (n === undefined) return WEEKDAYS.includes(word) ? plus((WEEKDAYS.indexOf(word) - weekStart.getDay() + 7) % 7) : null;
  if (word === "Day") return plus((Number(n) - 1) % 7);
  const d = new Date(`${word} ${n}, ${start.getFullYear()}`);
  if (Number.isNaN(d.getTime())) return null;
  if (d < new Date(start.getFullYear(), start.getMonth(), start.getDate())) d.setFullYear(d.getFullYear() + 1);
  return d;
}

/**
 * Suggested date for a task. A day named by the student's study guide wins. Week 1 starts the day the plan was built. Other tasks go two days apart in the
 * order they were planned (`index` counts the week's tasks that aren't full tests, `count` is how many; over four, they share the seven days); full tests go on that week's Saturday,
 * at least five days before the real test so there is time to review and rest.
 */
export function taskDate(start: Date, week: number, type: string, index: number, testDate?: string | null, title = "", count = 4) {
  let d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + (week - 1) * 7);
  const given = guideDay(title, d, start);
  if (given) d = given;
  else if (type === "full_test") d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
  else d.setDate(d.getDate() + (count > 4 ? Math.min(Math.floor((index * 7) / count), 6) : Math.min(index * 2, 6)));
  if (testDate) {
    const t = new Date(testDate + "T00:00:00");
    const before = (days: number) => new Date(t.getFullYear(), t.getMonth(), t.getDate() - days);
    const first = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const last = before(type === "full_test" && !given ? 5 : 1);
    if (d > last && before(1) >= first) return last >= first ? last : first;
  }
  return d;
}

/** Composite estimate from answers made before the plan was built, so checkpoints don't drift; falls back to today's estimate. */
export function startingEstimate(attempts: readonly LearnAttempt[], planStartedAt: number) {
  const composite = (list: readonly LearnAttempt[]) => compositeEstimate(sectionEstimates(list))?.score ?? null;
  return composite(attempts.filter((a) => new Date(a.created_at).getTime() < planStartedAt)) ?? composite(attempts);
}

/** Plan week we're in now, counted in calendar days from the plan's first task and capped at the last week. */
export function currentWeek(tasks: { week: number; created_at: string }[], now = Date.now()) {
  if (tasks.length === 0) return 1;
  const startedAt = Math.min(...tasks.map((t) => new Date(t.created_at).getTime()));
  const last = Math.max(...tasks.map((t) => t.week));
  return Math.max(1, Math.min(Math.floor((dayNumber(now) - dayNumber(startedAt)) / 7) + 1, last));
}

/** Practice-session search params that start a roadmap task. */
export function taskSearch(t: { type: string; topic: string | null; title?: string }) {
  const base = { topic: "all", difficulty: "mixed", count: 10 };
  const section = sectionOf(t.topic);
  if (section) return { ...base, subject: section.id, count: section.questions, mode: "timed" };
  return t.type === "practice" && t.topic
    ? { ...base, subject: topicSubject(t.topic) ?? "all", topic: t.topic, mode: /\btimed\b/i.test(t.title ?? "") ? "timed" : "untimed" }
    : { ...base, subject: "all", mode: t.type === "full_test" ? "full_test" : "missed" };
}
