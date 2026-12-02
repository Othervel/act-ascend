import { TOPICS, type Subject } from "@/config/app";
import { daysUntil } from "./stats";

export type PlanTask = { week: number; title: string; topic: string | null; type: "practice" | "review" | "full_test" };

const ALL_TOPICS = (Object.keys(TOPICS) as Subject[]).flatMap((subject) => TOPICS[subject].map((topic) => ({ subject, topic })));

export const topicSubject = (topic: string) => ALL_TOPICS.find((t) => t.topic === topic)?.subject;

/** Weeks until the test, 1–12; 4 when there's no future test date. */
export function planWeeks(testDate: string | null | undefined, now = new Date()) {
  const days = daysUntil(testDate, now);
  return days === null || days <= 0 ? 4 : Math.min(12, Math.max(1, Math.ceil(days / 7)));
}

/** Weakest topics first: lowest accuracy (untried counts as 50%), nudged up when its section feels weak. */
export function rankTopics(attempts: { topic?: string | null; correct: boolean }[], weakSections: string[]) {
  const score = (t: { subject: string; topic: string }) => {
    const r = attempts.filter((a) => a.topic === t.topic);
    const acc = r.length ? r.filter((a) => a.correct).length / r.length : 0.5;
    return acc - (weakSections.includes(t.subject) ? 0.15 : 0);
  };
  return [...ALL_TOPICS].sort((a, b) => score(a) - score(b)).map((t) => t.topic);
}

/** Two weakest-topic sets and a review each week; full tests at the midpoint (6+ weeks) and in the final week. */
export function buildRoadmap(weeks: number, topics: string[]): PlanTask[] {
  const tasks: PlanTask[] = [];
  const midpoint = weeks >= 6 ? Math.ceil(weeks / 2) : null;
  for (let week = 1; week <= weeks; week++) {
    if (week === weeks || week === midpoint) tasks.push({ week, title: "Full-length practice test", topic: null, type: "full_test" });
    if (week !== weeks) {
      for (const k of [0, 1]) {
        const topic = topics[(2 * (week - 1) + k) % topics.length];
        if (topic) tasks.push({ week, title: `Practice ${topic} (10 questions)`, topic, type: "practice" });
      }
    }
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
