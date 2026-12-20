import { currentStreak } from "./stats";

/** Badges are worked out from a student's answers each time, so there's nothing extra to store or keep in sync. */
export type BadgeId = "first" | "fifty" | "hundred" | "five-hundred" | "streak-3" | "streak-7" | "sharpshooter" | "diagnosed" | "test-runner" | "topic-master" | "daily";
export type Badge = { id: BadgeId; title: string; body: string; earned: boolean; have: number; need: number };
type Answer = { correct: boolean; created_at: string; mode?: string | null | undefined; topic?: string | null };

export function badges(answers: Answer[], now = new Date()): Badge[] {
  const total = answers.length;
  const streak = currentStreak(answers.map((a) => a.created_at), now);
  const chrono = [...answers].sort((a, b) => a.created_at.localeCompare(b.created_at));
  let run = 0, bestRun = 0;
  for (const a of chrono) { run = a.correct ? run + 1 : 0; bestRun = Math.max(bestRun, run); }
  const byTopic = new Map<string, { n: number; right: number }>();
  for (const a of answers) {
    if (!a.topic) continue;
    const t = byTopic.get(a.topic) ?? { n: 0, right: 0 };
    t.n++; if (a.correct) t.right++;
    byTopic.set(a.topic, t);
  }
  const mastered = [...byTopic.values()].some((t) => t.n >= 20 && t.right / t.n >= 0.8);
  const has = (mode: string) => answers.some((a) => a.mode === mode);
  const b = (id: BadgeId, title: string, body: string, have: number, need: number): Badge => ({ id, title, body, earned: have >= need, have: Math.min(have, need), need });
  return [
    b("first", "First step", "Answer your first question", total, 1),
    b("fifty", "Warmed up", "Answer 50 questions", total, 50),
    b("hundred", "Century", "Answer 100 questions", total, 100),
    b("five-hundred", "Question machine", "Answer 500 questions", total, 500),
    b("streak-3", "On fire", "Practice 3 days in a row", streak, 3),
    b("streak-7", "Week warrior", "Practice 7 days in a row", streak, 7),
    b("sharpshooter", "Sharpshooter", "Get 10 right in a row", bestRun, 10),
    b("diagnosed", "Know your score", "Finish a diagnostic", has("diagnostic") ? 1 : 0, 1),
    b("test-runner", "Test runner", "Take a full-length practice test", has("full_test") ? 1 : 0, 1),
    b("topic-master", "Topic master", "80%+ on 20 questions in one topic", mastered ? 1 : 0, 1),
    b("daily", "Daily habit", "Answer a question of the day", has("daily") ? 1 : 0, 1),
  ];
}
