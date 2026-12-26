import { SUBJECTS, TOPICS, type Subject } from "@/config/app";
import { COMPOSITE_SECTIONS, DIAGNOSTIC_PER_SECTION, perQuestionSeconds, rawToScale } from "@/lib/sections";
import { dayNumber } from "@/lib/stats";

/**
 * The learning model behind practice, review and the dashboard. Everything here is
 * worked out from a student's own answers each time, so there is no extra state to
 * store or keep in sync, and every number shown can be traced back to real attempts.
 */

const DAY = 86_400_000;

/** One answered question. `time` is seconds (0 when unknown); `selected` is null when the clock ran out. */
export type LearnAttempt = {
  question_id: string;
  correct: boolean;
  created_at: string;
  time: number;
  selected?: number | null | undefined;
  subject: string | null;
  topic: string | null;
  difficulty: string | null;
  mode?: string | null | undefined;
  confidence?: number | null | undefined;
  mistake?: string | null | undefined;
};

type AttemptRow = {
  question_id?: string | null;
  correct: boolean;
  created_at: string;
  time_spent_sec?: number | null;
  selected_index?: number | null;
  mode?: string | null;
  confidence?: number | null;
  mistake?: string | null;
  questions?: { subject?: string | null; topic?: string | null; difficulty?: string | null } | null;
};

/** The most time one question can count for. A question left open while the student is away isn't study time. */
export const MAX_QUESTION_SECONDS = 600;

/** Flattens rows from attemptsQuery. */
export function learnAttempts(rows: readonly AttemptRow[]): LearnAttempt[] {
  return rows.flatMap((r) =>
    r.question_id
      ? [{
          question_id: r.question_id,
          correct: r.correct,
          created_at: r.created_at,
          time: Math.min(r.time_spent_sec ?? 0, MAX_QUESTION_SECONDS),
          selected: r.selected_index,
          mode: r.mode,
          confidence: r.confidence,
          mistake: r.mistake,
          subject: r.questions?.subject ?? null,
          topic: r.questions?.topic ?? null,
          difficulty: r.questions?.difficulty ?? null,
        }]
      : [],
  );
}

const at = (a: { created_at: string }) => new Date(a.created_at).getTime();
const newestFirst = <T extends { created_at: string }>(list: readonly T[]) => [...list].sort((a, b) => at(b) - at(a));

/**
 * The answers that say something new about a student: the first try at each question, then a repeat only once a
 * review gap has passed. The gaps grow like the review schedule's and start over after a miss. Oldest first.
 */
export function freshTries(list: readonly LearnAttempt[]): LearnAttempt[] {
  const next = new Map<string, { step: number; due: number }>();
  return [...list].sort((a, b) => at(a) - at(b)).filter((a) => {
    const t = at(a);
    const { step, due } = next.get(a.question_id) ?? { step: 0, due: -Infinity };
    const counts = t >= due;
    const wait = (k: number) => next.set(a.question_id, { step: k, due: addDays(t, REVIEW_INTERVALS[k] ?? 1) });
    if (!a.correct) wait(0);
    else if (counts) wait(a.confidence === 1 ? step : Math.min(step + 1, REVIEW_INTERVALS.length - 1));
    return counts;
  });
}

// ---------------------------------------------------------------- confidence and mistakes

/** How sure a student said they were before submitting. */
export type Confidence = 1 | 2 | 3;
export const CONFIDENCE_LEVELS: readonly { value: Confidence; label: string }[] = [
  { value: 3, label: "Sure" },
  { value: 2, label: "Think so" },
  { value: 1, label: "Guessing" },
];

export type MistakeType = "concept" | "misread" | "calculation" | "careless" | "time";
export const MISTAKE_TYPES: readonly { id: MistakeType; label: string; fix: string }[] = [
  { id: "concept", label: "Didn't know the rule", fix: "Relearn the idea with the lesson, then practice it untimed." },
  { id: "misread", label: "Misread the question", fix: "Say what the question asks in your own words before you look at the choices." },
  { id: "calculation", label: "Calculation slip", fix: "Write every step, and plug your answer back into the question." },
  { id: "careless", label: "Careless pick", fix: "Reread your pick against the question before you submit, even on easy ones." },
  { id: "time", label: "Ran out of time", fix: "Timed sets build pace. Skip a slow question and come back to it." },
];
const MISTAKE_IDS = new Set<string>(MISTAKE_TYPES.map((m) => m.id));
export const isMistakeType = (v: unknown): v is MistakeType => typeof v === "string" && MISTAKE_IDS.has(v);
/** Calculation slips only make sense where there is arithmetic. */
export const mistakeTypesFor = (subject: string) => MISTAKE_TYPES.filter((m) => m.id !== "calculation" || subject === "math" || subject === "science");

/**
 * Why an answer went wrong. The student's own tag wins. Otherwise only two causes are
 * read from the data: no answer before the clock ran out, and an answer given in under
 * a third of ACT pace. Anything else stays unclassified rather than guessed.
 */
export function classifyMistake(a: LearnAttempt): { kind: MistakeType; source: "tag" | "clock" | "pace" } | null {
  if (a.correct) return null;
  if (isMistakeType(a.mistake)) return { kind: a.mistake, source: "tag" };
  if (a.selected === null) return { kind: "time", source: "clock" };
  if (a.subject && a.time > 0 && a.time < perQuestionSeconds(a.subject) / 3) return { kind: "careless", source: "pace" };
  return null;
}

/** The tag to suggest right after a miss: being sure and wrong points at a misunderstood rule. */
export function suggestMistake(a: { selected: number | null; time: number; subject: string; confidence?: number | null | undefined }): MistakeType | null {
  if (a.selected === null) return "time";
  if (a.time > 0 && a.time < perQuestionSeconds(a.subject) / 3) return "careless";
  if (a.confidence === 3) return "concept";
  return null;
}

export type MistakeProfile = { missed: number; classified: number; tagged: number; counts: Record<MistakeType, number>; top: MistakeType | null };

export function mistakeProfile(list: readonly LearnAttempt[]): MistakeProfile {
  const counts: Record<MistakeType, number> = { concept: 0, misread: 0, calculation: 0, careless: 0, time: 0 };
  let missed = 0, classified = 0, tagged = 0;
  for (const a of list) {
    if (a.correct) continue;
    missed++;
    const c = classifyMistake(a);
    if (!c) continue;
    classified++;
    if (c.source === "tag") tagged++;
    counts[c.kind]++;
  }
  const top = MISTAKE_TYPES.map((m) => m.id).reduce<MistakeType | null>((best, id) => (counts[id] > (best ? counts[best] : 0) ? id : best), null);
  return { missed, classified, tagged, counts, top };
}

export type Calibration = {
  levels: { value: Confidence; label: string; answered: number; right: number; pct: number }[];
  rated: number;
  verdict: "calibrated" | "overconfident" | "underconfident" | null;
};

/** Below this many answers at a confidence level, its accuracy is noise. */
export const CALIBRATION_MIN = 8;

/** How well "Sure", "Think so" and "Guessing" line up with being right. */
export function calibration(list: readonly LearnAttempt[]): Calibration {
  const levels = CONFIDENCE_LEVELS.map((l) => {
    const items = list.filter((a) => a.confidence === l.value);
    const right = items.filter((a) => a.correct).length;
    return { ...l, answered: items.length, right, pct: items.length ? Math.round((right / items.length) * 100) : 0 };
  });
  const [sure, , guess] = levels;
  let verdict: Calibration["verdict"] = null;
  if (sure && sure.answered >= CALIBRATION_MIN && sure.pct < 75) verdict = "overconfident";
  else if (guess && guess.answered >= CALIBRATION_MIN && guess.pct >= 60) verdict = "underconfident";
  else if (sure && sure.answered >= CALIBRATION_MIN) verdict = "calibrated";
  return { levels, rated: levels.reduce((n, l) => n + l.answered, 0), verdict };
}

// ---------------------------------------------------------------- topic mastery

export type Difficulty = "easy" | "medium" | "hard";
export type MasteryLevel = "new" | "started" | "learning" | "proficient" | "mastered";
export const MASTERY_LABEL: Record<MasteryLevel, string> = { new: "Not started", started: "Just started", learning: "Learning", proficient: "Proficient", mastered: "Mastered" };

export type TopicMastery = {
  subject: Subject;
  topic: string;
  level: MasteryLevel;
  /** 0–100: recent answers count most, hard ones more than easy ones, and thin data is pulled toward 50. */
  score: number;
  /** Fresh tries only (see freshTries), like the score. */
  answered: number;
  right: number;
  lastAt: number | null;
};

const DIFFICULTY_WEIGHT: Record<string, number> = { easy: 0.8, medium: 1, hard: 1.3 };
const RECENCY = 0.92;

function masteryScore(items: readonly LearnAttempt[]) {
  // Starts as one right and one wrong answer, so a single answer can't read as 0% or 100%.
  let right = 1, total = 2;
  items.forEach((a, k) => {
    const w = RECENCY ** k * (DIFFICULTY_WEIGHT[a.difficulty ?? ""] ?? 1);
    total += w;
    if (a.correct) right += w;
  });
  return right / total;
}

/** Answers a topic needs before it's rated at all, and before it can count as mastered. */
export const RATED_AT = 5;
export const MASTERED_ANSWERS = 10;

/** `score` is the rounded one students see, so the level always matches the number beside it. */
function levelFor(score: number, items: readonly LearnAttempt[]): MasteryLevel {
  if (items.length === 0) return "new";
  if (items.length < RATED_AT) return "started";
  const recentRight = items.slice(0, 5).filter((a) => a.correct).length;
  if (items.length >= MASTERED_ANSWERS && score >= 80 && recentRight >= 4) return "mastered";
  if (score >= 60) return "proficient";
  return "learning";
}

/** What's holding a topic back when its score alone doesn't explain the level. */
export function masteryNeeds(t: Pick<TopicMastery, "level" | "score" | "answered">): string | null {
  if (t.level === "started") return `${RATED_AT - t.answered} more to rate it`;
  if (t.level !== "proficient" || t.score < 80) return null;
  return t.answered < MASTERED_ANSWERS ? `${MASTERED_ANSWERS - t.answered} more to master it` : "Needs 4 of your last 5 right";
}

const topicKey = (subject: string, topic: string) => `${subject}|${topic}`;

/** Every topic in TOPICS (plus any other topic a student has answered), in subject order. */
export function topicMastery(list: readonly LearnAttempt[]): TopicMastery[] {
  const groups = new Map<string, LearnAttempt[]>();
  const fresh = new Set(freshTries(list));
  for (const a of newestFirst(list)) {
    if (!a.subject || !a.topic) continue;
    const k = topicKey(a.subject, a.topic);
    groups.set(k, [...(groups.get(k) ?? []), a]);
  }
  const known = SUBJECTS.flatMap((s) => TOPICS[s.id].map((topic) => ({ subject: s.id, topic })));
  const knownKeys = new Set(known.map((t) => topicKey(t.subject, t.topic)));
  const extra = [...groups.keys()].filter((k) => !knownKeys.has(k)).flatMap((k) => {
    const [subject = "", topic = ""] = k.split("|");
    return SUBJECTS.some((s) => s.id === subject) ? [{ subject: subject as Subject, topic }] : [];
  });
  return [...known, ...extra].map(({ subject, topic }) => {
    const all = groups.get(topicKey(subject, topic)) ?? [];
    const items = all.filter((a) => fresh.has(a));
    const score = Math.round(masteryScore(items) * 100);
    const first = all[0];
    return { subject, topic, level: levelFor(score, items), score, answered: items.length, right: items.filter((a) => a.correct).length, lastAt: first ? at(first) : null };
  });
}

/** Topics mastered now that weren't `days` ago. */
export function recentlyMastered(list: readonly LearnAttempt[], now = Date.now(), days = 14) {
  const cutoff = now - days * DAY;
  const before = new Map(topicMastery(list.filter((a) => at(a) < cutoff)).map((m) => [topicKey(m.subject, m.topic), m.level]));
  return topicMastery(list).filter((m) => m.level === "mastered" && before.get(topicKey(m.subject, m.topic)) !== "mastered");
}

export const targetDifficulty = (score: number): Difficulty => (score < 50 ? "easy" : score < 75 ? "medium" : "hard");

// ---------------------------------------------------------------- score estimate

/** Item difficulty on a logistic ability scale. */
const ITEM_B: Record<string, number> = { easy: -1, medium: 0, hard: 1 };
const PRIOR_VAR = 2.25;
/** Share of easy, medium and hard questions assumed on a real form. */
const FORM_MIX: readonly (readonly [number, number])[] = [[-1, 0.3], [0, 0.4], [1, 0.3]];
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

/** Weighted maximum-a-posteriori ability and its standard error, from right/wrong answers at known difficulties. */
export function ability(items: readonly { correct: boolean; difficulty: string | null; w: number }[]) {
  const b = (d: string | null) => ITEM_B[d ?? ""] ?? 0;
  let theta = 0;
  for (let k = 0; k < 40; k++) {
    let grad = -theta / PRIOR_VAR;
    let hess = -1 / PRIOR_VAR;
    for (const x of items) {
      const p = sigmoid(theta - b(x.difficulty));
      grad += x.w * ((x.correct ? 1 : 0) - p);
      hess -= x.w * p * (1 - p);
    }
    const step = grad / hess;
    theta = Math.max(-6, Math.min(6, theta - step));
    if (Math.abs(step) < 1e-7) break;
  }
  let info = 1 / PRIOR_VAR;
  for (const x of items) {
    const p = sigmoid(theta - b(x.difficulty));
    info += x.w * p * (1 - p);
  }
  return { theta, se: 1 / Math.sqrt(info) };
}

const abilityToScale = (theta: number) => rawToScale(FORM_MIX.reduce((sum, [b, share]) => sum + share * sigmoid(theta - b), 0));

export const MIN_FOR_ESTIMATE = DIAGNOSTIC_PER_SECTION;
const ESTIMATE_WINDOW = 80;

export type SectionEstimate = { subject: Subject; label: string; score: number; low: number; high: number; answered: number };

/**
 * A practice-based estimate per section from the latest fresh tries, weighing how hard each
 * question was, with a range that narrows as answers pile up. Not an official ACT score.
 */
export const sectionEstimates = (list: readonly LearnAttempt[]) => estimatesFrom(freshTries(list));

function estimatesFrom(fresh: readonly LearnAttempt[]): SectionEstimate[] {
  return SUBJECTS.flatMap((s) => {
    const items = newestFirst(fresh.filter((a) => a.subject === s.id)).slice(0, ESTIMATE_WINDOW);
    if (items.length < MIN_FOR_ESTIMATE) return [];
    const { theta, se } = ability(items.map((a, k) => ({ correct: a.correct, difficulty: a.difficulty, w: 0.98 ** k })));
    return [{ subject: s.id, label: s.label, score: abilityToScale(theta), low: abilityToScale(theta - se), high: abilityToScale(theta + se), answered: items.length }];
  });
}

/** English, Math and Reading averaged, like the ACT composite. Null until all three have an estimate. */
export function compositeEstimate(sections: readonly SectionEstimate[]) {
  const core = COMPOSITE_SECTIONS.map((id) => sections.find((s) => s.subject === id));
  if (core.some((s) => !s)) return null;
  const avg = (pick: (s: SectionEstimate) => number) => Math.round(core.reduce((n, s) => n + pick(s!), 0) / core.length);
  return { score: avg((s) => s.score), low: avg((s) => s.low), high: avg((s) => s.high) };
}

/**
 * The number a finished test ended with. A quick check's is the estimate as it stood after its last answer,
 * so every page shows the same one. Longer tests and one-section diagnostics keep their own score.
 */
export function testScore(t: { id: string; type: string; subject: string | null; finished_at: string | null; score_json: unknown }, rows: readonly (AttemptRow & { session_id?: string | null })[]) {
  const saved = t.score_json as { composite?: number | null; sections?: { score: number }[] } | null;
  if (t.subject) return saved?.sections?.[0]?.score ?? null;
  if (t.type !== "diagnostic") return saved?.composite ?? null;
  const own = rows.filter((r) => r.session_id === t.id).map((r) => Date.parse(r.created_at));
  const end = own.length ? Math.max(...own) : Date.parse(t.finished_at ?? "");
  return compositeEstimate(sectionEstimates(learnAttempts(rows.filter((r) => Date.parse(r.created_at) <= end))))?.score ?? null;
}

/**
 * How many questions the quick check asks per section. A student who has started but has no composite yet
 * gets only what's missing for one; everyone else gets the full check.
 */
export function quickCheckNeeds(list: readonly LearnAttempt[], science: boolean): Record<Subject, number> {
  const fresh = freshTries(list);
  const missing = (id: string) => Math.max(0, MIN_FOR_ESTIMATE - fresh.filter((a) => a.subject === id).length);
  const topUp = list.length > 0 && COMPOSITE_SECTIONS.some((id) => missing(id) > 0);
  return Object.fromEntries(SUBJECTS.map((s) => [s.id, !topUp ? MIN_FOR_ESTIMATE : COMPOSITE_SECTIONS.includes(s.id) || science ? missing(s.id) : 0])) as Record<Subject, number>;
}

/** Estimates as they stood at the end of each of the last `weeks` weeks, oldest first. */
export function estimateHistory(list: readonly LearnAttempt[], weeks = 8, now = Date.now()) {
  const end = addDays(now, 1);
  const fresh = freshTries(list);
  return Array.from({ length: weeks }, (_, k) => {
    const cutoff = addDays(end, -(weeks - 1 - k) * 7);
    const sections = estimatesFrom(fresh.filter((a) => at(a) < cutoff));
    return { end: cutoff - 1, sections, composite: compositeEstimate(sections) };
  });
}

// ---------------------------------------------------------------- spaced review

/** Days until the next review for each box. A right answer moves a question up a box; a miss sends it back to the first. */
export const REVIEW_INTERVALS = [1, 3, 7, 16, 35] as const;

/** Days before the test when every question still in review comes back. */
const LAST_LOOK_DAYS = 5;

export type ReviewItem = {
  question_id: string;
  subject: string | null;
  topic: string | null;
  box: number;
  /** Local midnight of the day the question is next due. */
  due: number;
  lapses: number;
  /** Missed while marked Sure: a misunderstanding, so it goes to the front of the queue. */
  misconception: boolean;
  lastAt: number;
};

function startOfDay(t: number) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function addDays(t: number, days: number) {
  const d = new Date(startOfDay(t));
  d.setDate(d.getDate() + days);
  return d.getTime();
}

/**
 * Leitner boxes rebuilt from history. Only questions a student missed or guessed enter
 * review; a question answered right from the last box graduates. Answering again before
 * the due day doesn't move a question up, because review only works once time has passed.
 */
export function reviewSchedule(list: readonly LearnAttempt[], testDate?: string | null, now = Date.now()): ReviewItem[] {
  const { items } = replayReviews(list);
  const test = testDate ? new Date(testDate + "T00:00:00").getTime() : NaN;
  if (!(test > now)) return items;
  // A review due after the test helps nobody: give each question one last look in the final days.
  const lastLook = addDays(test, -LAST_LOOK_DAYS);
  return items.map((r) => (r.due > lastLook && r.lastAt < lastLook ? { ...r, due: lastLook } : r));
}

/** Reviews answered on or after the day they were due, right or wrong. */
export function reviewsDone(list: readonly LearnAttempt[]) {
  return replayReviews(list).done;
}

function replayReviews(list: readonly LearnAttempt[]) {
  const byQuestion = new Map<string, LearnAttempt[]>();
  for (const a of list) byQuestion.set(a.question_id, [...(byQuestion.get(a.question_id) ?? []), a]);
  const out: ReviewItem[] = [];
  let done = 0;
  for (const [question_id, items] of byQuestion) {
    items.sort((a, b) => at(a) - at(b));
    let box = 0, due = 0, lapses = 0, misconception = false;
    for (const a of items) {
      const t = at(a);
      const guessed = a.confidence === 1;
      if (box >= 1 && box <= REVIEW_INTERVALS.length && t >= due) done++;
      if (!a.correct) {
        box = 1;
        lapses++;
        misconception = a.confidence === 3;
        due = addDays(t, REVIEW_INTERVALS[0]);
      } else if (box === 0) {
        if (guessed) { box = 1; due = addDays(t, REVIEW_INTERVALS[0]); }
      } else if (box > REVIEW_INTERVALS.length || t < due) {
        // Graduated, or answered early: the schedule stands.
      } else if (guessed) {
        due = addDays(t, REVIEW_INTERVALS[box - 1] ?? 1);
      } else {
        box++;
        misconception = false;
        due = box > REVIEW_INTERVALS.length ? Infinity : addDays(t, REVIEW_INTERVALS[box - 1] ?? 1);
      }
    }
    const last = items[items.length - 1];
    if (box >= 1 && box <= REVIEW_INTERVALS.length && last) out.push({ question_id, subject: last.subject, topic: last.topic, box, due, lapses, misconception, lastAt: at(last) });
  }
  return { items: out, done };
}

/** Due now, misunderstandings first, then the most-missed, then the longest overdue. */
export function dueReviews(schedule: readonly ReviewItem[], now = Date.now()) {
  return schedule
    .filter((r) => r.due <= now)
    .sort((a, b) => Number(b.misconception) - Number(a.misconception) || b.lapses - a.lapses || a.due - b.due);
}

/** Reviews falling due on each of the next `days` days; today's count includes anything overdue. */
export function reviewForecast(schedule: readonly ReviewItem[], days = 7, now = Date.now()) {
  return Array.from({ length: days }, (_, k) => {
    const start = k === 0 ? -Infinity : addDays(now, k);
    const end = addDays(now, k + 1);
    return { date: addDays(now, k), count: schedule.filter((r) => r.due >= start && r.due < end).length };
  });
}

// ---------------------------------------------------------------- session planning

export type FocusTopic = { subject: Subject; topic: string; difficulty: Difficulty; reason: "weak" | "new" | "stretch"; score: number };
export type SessionPlan = { reviews: ReviewItem[]; focus: FocusTopic[] };

/**
 * Today's set: due reviews take up to 40% of it, and the rest goes to the weakest topics
 * started so far (then untouched ones), at a difficulty matched to each topic's mastery.
 * With every section in scope, topics are spread across sections before doubling up, and
 * new Science topics wait unless the student takes Science (it isn't in the Composite).
 */
export function planSession(list: readonly LearnAttempt[], opts: { count: number; subject: Subject | "all"; now?: number; science?: boolean; testDate?: string | null | undefined }): SessionPlan {
  const now = opts.now ?? Date.now();
  const inScope = (s: string | null) => opts.subject === "all" || s === opts.subject;
  const reviews = dueReviews(reviewSchedule(list, opts.testDate, now), now).filter((r) => inScope(r.subject)).slice(0, Math.ceil(opts.count * 0.4));
  const mastery = topicMastery(list).filter((m) => inScope(m.subject) && (opts.subject !== "all" || opts.science || COMPOSITE_SECTIONS.includes(m.subject)));
  const rank = (m: TopicMastery) => (m.level === "new" ? 1 : m.level === "mastered" ? 2 : 0);
  const ordered = [...mastery].sort((a, b) => rank(a) - rank(b) || a.score - b.score);
  const picks: TopicMastery[] = [];
  const bySubject = new Set<string>();
  for (const m of ordered) {
    if (picks.length >= 3) break;
    if (opts.subject === "all" && bySubject.has(m.subject) && ordered.some((o) => !bySubject.has(o.subject) && rank(o) <= rank(m))) continue;
    picks.push(m);
    bySubject.add(m.subject);
  }
  for (const m of ordered) if (picks.length < 3 && !picks.includes(m)) picks.push(m);
  return {
    reviews,
    focus: picks.map((m) => ({
      subject: m.subject,
      topic: m.topic,
      score: m.score,
      reason: m.level === "new" ? "new" : m.level === "mastered" ? "stretch" : "weak",
      difficulty: m.level === "mastered" ? "hard" : targetDifficulty(m.score),
    })),
  };
}

export type PlanQuestion = { id: string; subject: string; topic: string; difficulty: string; passage_id: string | null; position?: number | null; skill?: string | null };

const DIFF_RANK: Record<string, number> = { easy: 0, medium: 1, hard: 2 };
const diffRank = (d: string) => DIFF_RANK[d] ?? 1;

/** Questions of one passage stay together and in order; passages keep the order they first appear in. */
export function groupByPassage<Q extends PlanQuestion>(list: readonly Q[]): Q[] {
  const blocks = new Map<string, Q[]>();
  for (const q of list) {
    const k = q.passage_id ?? `q:${q.id}`;
    blocks.set(k, [...(blocks.get(k) ?? []), q]);
  }
  return [...blocks.values()].flatMap((b) => b.sort((x, y) => (x.position ?? 0) - (y.position ?? 0)));
}

/** Round-robin across groups: a, b, c, a, b, c, ... */
export function interleave<T>(groups: readonly (readonly T[])[]): T[] {
  const out: T[] = [];
  for (let k = 0; groups.some((g) => k < g.length); k++) for (const g of groups) if (k < g.length) out.push(g[k]!);
  return out;
}

/**
 * Turns a plan into an ordered set of `count` questions (a passage block can run a little
 * over) plus a pool of unused questions for follow-ups. Topics are interleaved; questions
 * answered in the last few days (`recent`) are used only when nothing else is left.
 */
export function assembleSession<Q extends PlanQuestion>(plan: SessionPlan, reviewQuestions: readonly Q[], candidates: readonly Q[], count: number, recent: ReadonlySet<string> = new Set(), rand: () => number = Math.random) {
  const order = new Map(plan.reviews.map((r, k) => [r.question_id, k]));
  const reviews = groupByPassage([...reviewQuestions].filter((q) => order.has(q.id)).sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)));
  const used = new Set(reviews.map((q) => q.id));
  const room = Math.max(0, count - reviews.length);
  const topicBlocks: Q[][][] = [];
  plan.focus.forEach((f, k) => {
    const share = Math.floor(room / plan.focus.length) + (k < room % plan.focus.length ? 1 : 0);
    if (share === 0) return;
    const fit = (q: Q) => Math.abs(diffRank(q.difficulty) - diffRank(f.difficulty));
    const pool = candidates
      .filter((q) => q.subject === f.subject && q.topic === f.topic && !used.has(q.id))
      .map((q) => ({ q, key: (recent.has(q.id) ? 10 : 0) + fit(q) + rand() * 0.5 }))
      .sort((a, b) => a.key - b.key)
      .map((x) => x.q);
    const blocks: Q[][] = [];
    let taken = 0;
    if (pool.some((q) => q.passage_id)) {
      // Passage sections: read one passage and answer its questions on this topic, best-fitting passage first.
      const byPassage = new Map<string, Q[]>();
      for (const q of pool) byPassage.set(q.passage_id ?? q.id, [...(byPassage.get(q.passage_id ?? q.id) ?? []), q]);
      const passages = [...byPassage.values()].sort((a, b) => b.length - a.length);
      for (const p of passages) {
        if (taken >= share) break;
        const chunk = p.slice(0, share - taken).sort((x, y) => (x.position ?? 0) - (y.position ?? 0));
        blocks.push(chunk);
        taken += chunk.length;
      }
    } else {
      for (const q of pool.slice(0, share)) blocks.push([q]);
    }
    for (const b of blocks) for (const q of b) used.add(q.id);
    topicBlocks.push(blocks);
  });
  const reviewBlocks = groupBlocks(reviews);
  const questions = interleave([reviewBlocks, ...topicBlocks]).flat();
  return { questions, pool: candidates.filter((q) => !used.has(q.id)) };
}

function groupBlocks<Q extends PlanQuestion>(list: readonly Q[]): Q[][] {
  const out: Q[][] = [];
  for (const q of list) {
    const last = out[out.length - 1];
    if (last && q.passage_id && last[0]?.passage_id === q.passage_id) last.push(q);
    else out.push([q]);
  }
  return out;
}

// ---------------------------------------------------------------- in-session adaptation

/** Follow-ups need no new passage to read: math questions, or English, where each question is about one marked spot. */
const quickToAnswer = (q: PlanQuestion) => !q.passage_id || q.subject === "english";

/** After a miss: an unused question on the same skill (or topic) that is no harder. */
export function followUpFor<Q extends PlanQuestion>(missed: Q, pool: readonly Q[], used: ReadonlySet<string>): Q | null {
  const sameSkill = (q: Q) => Boolean(missed.skill) && q.skill === missed.skill;
  const options = pool.filter((q) => !used.has(q.id) && q.subject === missed.subject && q.topic === missed.topic && quickToAnswer(q) && diffRank(q.difficulty) <= diffRank(missed.difficulty));
  options.sort((a, b) => Number(sameSkill(b)) - Number(sameSkill(a)) || diffRank(b.difficulty) - diffRank(a.difficulty));
  return options[0] ?? null;
}

/** Puts a follow-up about three questions later, never inside a passage block. */
export function insertFollowUp<Q extends PlanQuestion>(list: readonly Q[], i: number, q: Q): Q[] {
  const cur = list[i];
  let k = i + 3;
  if (cur?.passage_id) {
    k = i + 1;
    while (list[k] && list[k]!.passage_id === cur.passage_id) k++;
  }
  k = Math.min(k, list.length);
  while (k < list.length && list[k]!.passage_id && list[k]!.passage_id === list[k - 1]?.passage_id) k++;
  return [...list.slice(0, k), q, ...list.slice(k)];
}

/**
 * After three right in a row on a topic, the next standalone question on that topic is
 * swapped for a harder unused one. Returns null when there is nothing to change.
 */
export function stepUp<Q extends PlanQuestion>(list: readonly Q[], i: number, pool: readonly Q[], used: ReadonlySet<string>, recent: readonly { topic: string; correct: boolean }[]): Q[] | null {
  const cur = list[i];
  if (!cur) return null;
  const streak = recent.filter((r) => r.topic === cur.topic).slice(-3);
  if (streak.length < 3 || streak.some((r) => !r.correct)) return null;
  const j = list.findIndex((q, k) => k > i && q.topic === cur.topic && !q.passage_id);
  const next = list[j];
  if (!next || diffRank(next.difficulty) >= 2) return null;
  const harder = pool.find((q) => !used.has(q.id) && q.subject === next.subject && q.topic === next.topic && !q.passage_id && diffRank(q.difficulty) > diffRank(next.difficulty));
  if (!harder) return null;
  return list.map((q, k) => (k === j ? harder : q));
}

// ---------------------------------------------------------------- habits

/** Distinct local days with practice among the last `days`, today included. */
export function activeDays(list: readonly { created_at: string }[], days = 7, now = Date.now()) {
  const from = addDays(now, -(days - 1));
  return new Set(list.filter((a) => at(a) >= from).map((a) => dayNumber(a.created_at))).size;
}

/** Minutes spent on questions over the last `days` days, from recorded time per question. */
export function studyMinutes(list: readonly { created_at: string; time: number }[], days = 7, now = Date.now()) {
  const from = addDays(now, -(days - 1));
  return Math.round(list.filter((a) => at(a) >= from).reduce((n, a) => n + a.time, 0) / 60);
}
