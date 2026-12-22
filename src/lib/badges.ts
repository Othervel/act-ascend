import { SUBJECTS } from "@/config/app";
import { currentStreak } from "./stats";
import { HELPER_AT } from "./talk";
import { activeDays, reviewsDone, type LearnAttempt } from "./learning";

/** Badges are worked out from a student's answers each time, so there's nothing extra to store or keep in sync. */
export type BadgeId =
  | "first" | "fifty" | "hundred" | "five-hundred" | "streak-3" | "streak-7" | "steady" | "sharpshooter" | "heavy-lifter" | "comeback"
  | "reviewer" | "calibrated" | "well-rounded" | "rising" | "diagnosed" | "test-runner" | "topic-master" | "daily" | "helper";
export type Badge = { id: BadgeId; title: string; body: string; earned: boolean; have: number; need: number };

const pct = (list: readonly LearnAttempt[]) => (list.length ? (list.filter((a) => a.correct).length / list.length) * 100 : 0);

export function badges(answers: readonly LearnAttempt[], now = new Date(), helped: number | null = null): Badge[] {
  const total = answers.length;
  const streak = currentStreak(answers.map((a) => a.created_at), now);
  const chrono = [...answers].sort((a, b) => a.created_at.localeCompare(b.created_at));
  let run = 0, bestRun = 0;
  for (const a of chrono) { run = a.correct ? run + 1 : 0; bestRun = Math.max(bestRun, run); }
  const byTopic = new Map<string, { n: number; right: number }>();
  const byQuestion = new Map<string, boolean[]>();
  for (const a of chrono) {
    byQuestion.set(a.question_id, [...(byQuestion.get(a.question_id) ?? []), a.correct]);
    if (!a.topic) continue;
    const t = byTopic.get(a.topic) ?? { n: 0, right: 0 };
    t.n++; if (a.correct) t.right++;
    byTopic.set(a.topic, t);
  }
  const mastered = [...byTopic.values()].some((t) => t.n >= 20 && t.right / t.n >= 0.8);
  // Missed at some point and right on the latest try.
  const fixed = [...byQuestion.values()].filter((r) => r.includes(false) && r[r.length - 1]).length;
  const sureRight = chrono.filter((a) => a.confidence === 3).slice(-20).filter((a) => a.correct).length;
  const sections = SUBJECTS.filter((s) => answers.filter((a) => a.subject === s.id).length >= 10).length;
  const rise = total >= 100 ? Math.round(pct(chrono.slice(-50)) - pct(chrono.slice(0, 50))) : 0;
  const has = (mode: string) => answers.some((a) => a.mode === mode);
  const b = (id: BadgeId, title: string, body: string, have: number, need: number): Badge => ({ id, title, body, earned: have >= need, have: Math.max(0, Math.min(have, need)), need });
  return [
    b("first", "First step", "Answer your first question", total, 1),
    b("fifty", "Warmed up", "Answer 50 questions", total, 50),
    b("hundred", "Century", "Answer 100 questions", total, 100),
    b("five-hundred", "Question machine", "Answer 500 questions", total, 500),
    b("streak-3", "On fire", "Practice 3 days in a row", streak, 3),
    b("streak-7", "Week warrior", "Practice 7 days in a row", streak, 7),
    b("steady", "Steady", "Practice on 5 of the last 7 days", activeDays(answers, 7, now.getTime()), 5),
    b("sharpshooter", "Sharpshooter", "Get 10 right in a row", bestRun, 10),
    b("heavy-lifter", "Heavy lifter", "Get 10 hard questions right", answers.filter((a) => a.correct && a.difficulty === "hard").length, 10),
    b("comeback", "Comeback", "Get 10 questions right that you missed before", fixed, 10),
    b("reviewer", "Review regular", "Do 25 reviews once they're due", reviewsDone(answers), 25),
    b("calibrated", "Know what you know", "Get 17 of your last 20 \"Sure\" answers right", sureRight, 17),
    b("well-rounded", "Well rounded", "Answer 10 questions in every section", sections, 4),
    b("rising", "On the rise", "Lift your accuracy 10 points: your last 50 answers against your first 50", rise, 10),
    b("diagnosed", "Know your score", "Finish a diagnostic", has("diagnostic") ? 1 : 0, 1),
    b("test-runner", "Test runner", "Take a full-length practice test", has("full_test") ? 1 : 0, 1),
    b("topic-master", "Topic master", "80%+ on 20 questions in one topic", mastered ? 1 : 0, 1),
    b("daily", "Daily habit", "Answer a question of the day", has("daily") ? 1 : 0, 1),
    ...(helped === null ? [] : [b("helper", "Helper", `Have ${HELPER_AT} people say you helped them in ACT Talk`, helped, HELPER_AT)]),
  ];
}
