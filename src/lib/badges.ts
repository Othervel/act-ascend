import { SUBJECTS } from "@/config/app";
import { dailyTotals } from "./daily";
import { dayNumber, personalBests } from "./stats";
import { HELPER_AT } from "./talk";
import { reviewsDone, type LearnAttempt } from "./learning";

/**
 * Badges are worked out from a student's answers each time, so there's nothing extra to store or keep in sync.
 * Each one looks for the best moment in the whole history, never only the latest, so a badge can't be lost later.
 */
export type BadgeId =
  | "first" | "fifty" | "hundred" | "five-hundred" | "streak-3" | "streak-7" | "steady" | "sharpshooter" | "heavy-lifter" | "comeback"
  | "reviewer" | "calibrated" | "well-rounded" | "rising" | "diagnosed" | "test-runner" | "topic-master" | "helper"
  | "thousand" | "streak-30" | DailyBadge;
type DailyBadge = "daily" | "daily-3" | "daily-7" | "daily-30" | "daily-four" | "daily-right" | "daily-english" | "daily-math" | "daily-reading" | "daily-science";
export type Badge = { id: BadgeId; title: string; body: string; earned: boolean; have: number; need: number; daily?: boolean };

/** The unearned badge a student is furthest along on. */
export const closestBadge = (list: readonly Badge[]) => list.filter((b) => !b.earned).sort((a, b) => b.have / b.need - a.have / a.need)[0];

/** The most right answers in any `size` in a row. */
function bestWindow(list: readonly LearnAttempt[], size: number) {
  let right = 0, best = 0;
  list.forEach((a, k) => {
    right += Number(a.correct) - Number(k >= size && list[k - size]?.correct);
    best = Math.max(best, right);
  });
  return best;
}

/** `finished` holds the kinds of test finished at least once, from finishedTestsQuery. Answers alone can't tell a finished test from one left early. */
export function badges(answers: readonly LearnAttempt[], _now = new Date(), helped: number | null = null, finished: ReadonlySet<string> = new Set()): Badge[] {
  const total = answers.length;
  // The longest run, not the current one, so a badge stays earned after a day off.
  const streak = personalBests(answers).streak;
  const d = dailyTotals(answers);
  const dailyStreak = personalBests(answers.filter((a) => a.mode === "daily")).streak;
  const chrono = [...answers].sort((a, b) => a.created_at.localeCompare(b.created_at));
  let run = 0, bestRun = 0;
  for (const a of chrono) { run = a.correct ? run + 1 : 0; bestRun = Math.max(bestRun, run); }
  const byTopic = new Map<string, { n: number; right: number }>();
  const missed = new Set<string>(), fixed = new Set<string>();
  let mastered = false;
  for (const a of chrono) {
    if (!a.correct) missed.add(a.question_id);
    else if (missed.has(a.question_id)) fixed.add(a.question_id);
    if (!a.topic) continue;
    const t = byTopic.get(a.topic) ?? { n: 0, right: 0 };
    t.n++; if (a.correct) t.right++;
    byTopic.set(a.topic, t);
    if (t.n >= 20 && t.right / t.n >= 0.8) mastered = true;
  }
  const days = [...new Set(chrono.map((a) => dayNumber(a.created_at)))];
  const steady = Math.max(0, ...days.map((d, k) => days.slice(Math.max(0, k - 6), k + 1).filter((x) => x > d - 7).length));
  const sureRight = bestWindow(chrono.filter((a) => a.confidence === 3), 20);
  const sections = SUBJECTS.filter((s) => answers.filter((a) => a.subject === s.id).length >= 10).length;
  const rise = total >= 100 ? (bestWindow(chrono.slice(50), 50) - chrono.slice(0, 50).filter((a) => a.correct).length) * 2 : 0;
  const b = (id: BadgeId, title: string, body: string, have: number, need: number): Badge => ({ id, title, body, earned: have >= need, have: Math.max(0, Math.min(have, need)), need });
  return [
    b("first", "First step", "Answer your first question", total, 1),
    b("fifty", "Warmed up", "Answer 50 questions", total, 50),
    b("hundred", "Century", "Answer 100 questions", total, 100),
    b("five-hundred", "Question machine", "Answer 500 questions", total, 500),
    b("thousand", "Four digits", "Answer 1,000 questions", total, 1000),
    b("streak-3", "On fire", "Practice 3 days in a row", streak, 3),
    b("streak-7", "Week warrior", "Practice 7 days in a row", streak, 7),
    b("streak-30", "Iron habit", "Practice 30 days in a row", streak, 30),
    b("steady", "Steady", "Practice on 5 days in one week", steady, 5),
    b("sharpshooter", "Sharpshooter", "Get 10 right in a row", bestRun, 10),
    b("heavy-lifter", "Heavy lifter", "Get 10 hard questions right", answers.filter((a) => a.correct && a.difficulty === "hard").length, 10),
    b("comeback", "Comeback", "Get 10 questions right that you missed before", fixed.size, 10),
    b("reviewer", "Review regular", "Do 25 reviews once they're due", reviewsDone(answers), 25),
    b("calibrated", "Know what you know", "Get 17 of 20 \"Sure\" answers in a row right", sureRight, 17),
    b("well-rounded", "Well rounded", "Answer 10 questions in every section", sections, 4),
    b("rising", "On the rise", "Lift your accuracy 10 points: any 50 answers in a row against your first 50", rise, 10),
    b("diagnosed", "Know your score", "Finish a diagnostic", finished.has("diagnostic") ? 1 : 0, 1),
    b("test-runner", "Test runner", "Finish a full-length practice test", finished.has("full_test") ? 1 : 0, 1),
    b("topic-master", "Topic master", "80%+ on 20 questions in one topic", mastered ? 1 : 0, 1),
    ...(helped === null ? [] : [b("helper", "Helper", `Have ${HELPER_AT} people say you helped them in ACT Talk`, helped, HELPER_AT)]),
    ...[
      b("daily", "First daily", "Answer a daily question", d.count, 1),
      b("daily-3", "Three-peat", "Answer a daily question 3 days in a row", dailyStreak, 3),
      b("daily-7", "Full week", "Answer a daily question 7 days in a row", dailyStreak, 7),
      b("daily-30", "Every day counts", "Answer a daily question 30 days in a row", dailyStreak, 30),
      b("daily-four", "Grand slam", "Do all four sections' dailies in one day", d.sectionsInADay, 4),
      b("daily-right", "Bright start", "Get 25 daily questions right", d.right, 25),
      b("daily-english", "Wordsmith", "Answer 10 English dailies", d.bySubject.english, 10),
      b("daily-math", "Number cruncher", "Answer 10 Math dailies", d.bySubject.math, 10),
      b("daily-reading", "Bookworm", "Answer 10 Reading dailies", d.bySubject.reading, 10),
      b("daily-science", "Lab regular", "Answer 10 Science dailies", d.bySubject.science, 10),
    ].map((x) => ({ ...x, daily: true })),
  ];
}
