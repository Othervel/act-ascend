import { TOPICS, type Subject } from "@/config/app";
import { buildRoadmap, topicSubject, type PlanTask } from "@/lib/roadmap";

/** Longest study guide we read. A term-long schedule is well under this. */
export const GUIDE_MAX = 20_000;
const MAX_TASKS = 300;
const MAX_WEEKS = 52;

/** Words in a study guide that point at each practice topic. */
const WORDS: Record<string, RegExp> = {
  Algebra: /\b(algebra\w*|equations?|inequalit\w+|polynomials?|quadratics?|factoring|slopes?|linear|exponents?)\b/i,
  Functions: /(?<!trig\w* )\bfunctions?\b|\blog(arithm)?s\b|\bparabolas?\b/i,
  Geometry: /(?<!unit )\b(geometry|triangles?|circles?|angles?|perimeter|volume|polygons?|pythagorean|area)\b/i,
  Trigonometry: /\b(trig\w*|sines?|cosines?|soh.?cah.?toa|unit circle)\b/i,
  "Statistics and Probability": /\b(stat(istic)?s|probabilit\w+|medians?|averages?|standard deviation|mean (and|or|&))\b/i,
  "Number and Quantity": /\b(numbers? (and|&) quantity|number theory|fractions?|decimals?|percents?|percentages?|ratios?|proportions?|integers?|matri(x|ces)|vectors?|(complex|imaginary) numbers?|absolute value)\b/i,
  "Grammar and Usage": /\b(grammar|usage|subject.verb|pronouns?|verb tenses?|modifiers?|idioms?|adjectives?|adverbs?)\b/i,
  Punctuation: /\b(punctuation|commas?|semi-?colons?|colons?|apostrophes?|dashes|hyphens?)\b/i,
  "Sentence Structure": /\b(sentence structures?|run.?ons?|fragments?|clauses?|parallel(ism| structure)|conjunctions?)\b/i,
  Organization: /\b(organization|transitions?|topic sentences?|(paragraph|sentence) (order|placement))\b/i,
  "Rhetorical Skills": /\b(rhetoric\w*|word choice|concise(ness)?|concision|redundan\w+|wordiness|tone|style)\b/i,
  "Main Ideas": /\b((main|central|big) ideas?|summar(y|ize|izing)|themes?)\b/i,
  "Supporting Details": /\b(details?|evidence)\b/i,
  Inferences: /\b(infer\w*|impl(y|ied))\b/i,
  "Author's Purpose": /\b(author['’]?s?['’]? (purpose|craft|intent)|point of view)\b/i,
  "Vocabulary in Context": /\b(vocab\w*|words? in context|context clues)\b/i,
  "Data Interpretation": /\bdata (interpretation|representation|analysis)\b|\b(graphs|charts|tables) and (graphs|charts|tables)\b/i,
  "Research Summaries": /\b(research summar\w+|experiments?)\b/i,
  "Conflicting Viewpoints": /\bconflicting view\w*/i,
  "Scientific Reasoning": /\b(scientific (reasoning|method)|hypothes[ie]s)\b/i,
};
const SUBJECT_WORDS: Record<Subject, RegExp> = { english: /\benglish\b/i, math: /\bmath\w*/i, reading: /\breading\b/i, science: /\bscience\b/i };

const FULL_TEST = /\b(full|complete)[- ]?length\b|\b(mock|full) (practice )?(act|tests?|exams?)\b/i;
const PRACTICE_TEST = /\bpractice (act|tests?|exams?)\b/i;
const REVIEW = /\b(mistakes?|missed|wrong answers?|error log)\b|^review$/i;

const topicsIn = (line: string) => Object.keys(WORDS).filter((t) => WORDS[t]?.test(line));
const subjectsIn = (line: string) => (Object.keys(TOPICS) as Subject[]).filter((s) => SUBJECT_WORDS[s].test(line));
const inSubject = (ranked: string[], s: Subject) => ranked.filter((t) => topicSubject(t) === s);
const clip = (s: string) => (s.length > 120 ? `${s.slice(0, 119)}…` : s);

/** What one line of a guide asks for. A line we have no practice for stays as the student's own task to tick off. */
function tasksIn(line: string, ranked: string[]): Omit<PlanTask, "week">[] {
  const topics = topicsIn(line);
  const subjects = subjectsIn(line);
  if (FULL_TEST.test(line) || (PRACTICE_TEST.test(line) && !topics.length && !subjects.length)) return [{ title: line, topic: null, type: "full_test" }];
  if (topics.length === 1) return [{ title: line, topic: topics[0] ?? null, type: "practice" }];
  if (topics.length) return topics.map((topic) => ({ title: `Practice ${topic} (10 questions)`, topic, type: "practice" }));
  if (REVIEW.test(line)) return [{ title: line, topic: null, type: "review" }];
  // Only a section named: aim it at the student's weakest topic there.
  if (subjects.length === 1) return inSubject(ranked, subjects[0] as Subject).slice(0, 1).map((topic) => ({ title: line, topic, type: "practice" }));
  if (subjects.length) return subjects.flatMap((s) => inSubject(ranked, s).slice(0, 1)).map((topic) => ({ title: `Practice ${topic} (10 questions)`, topic, type: "practice" }));
  return [{ title: line, topic: null, type: "own" }];
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY = "(?:sun|mon|tues?|wed(?:nes)?|thu(?:rs?)?|fri|sat(?:ur)?)(?:days?)?";
/** "Monday:", "Mon/Wed -", "Monday to Friday:", or a full day name with no punctuation. "SAT math" isn't a day. */
const DAY_LINE = new RegExp(`^(${DAY}(?:\\s*(?:,|/|&|and|to|through|-|–)\\s*(?:and\\s+)?${DAY})*)\\s*(?:[:.)\\-–—]\\s*|$)(.*)$`, "i");
const FULL_DAY_LINE = /^((?:sun|mon|tues|wednes|thurs|fri|satur)days?)\s+(.+)$/i;
const WEEK_LINE = /^weeks?\s*#?\s*(\d{1,2})(?:\s*(?:-|–|to|and|&)\s*(?:week\s*)?(\d{1,2}))?\b\s*(?:\([^)]*\))?\s*[:.)\-–—]?\s*(.*)$/i;
const NTH_DAY_LINE = /^day\s*#?\s*(\d{1,3})\b\s*[:.)\-–—]?\s*(.*)$/i;
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DATE_LINE = new RegExp(`^(?:${DAY},?\\s+)?(?:(${MONTHS.join("|")})[a-z]*\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s+\\d{4})?\\s*[:.)\\-–—]?\\s*|(\\d{1,2})/(\\d{1,2})(?:/\\d{2,4})?\\s*(?:[:)\\-–—]\\s*|$))(.*)$`, "i");

const dayIndex = (s: string) => DAYS.findIndex((d) => d.toLowerCase().startsWith(s.slice(0, 3).toLowerCase()));

function daysIn(list: string): number[] {
  const names = [...list.matchAll(new RegExp(`\\b${DAY}\\b`, "gi"))].map((m) => dayIndex(m[0]));
  const [from, to] = names;
  if (names.length !== 2 || from === undefined || to === undefined || !/\bto\b|through|-|–/i.test(list)) return names;
  return Array.from({ length: ((to - from + 7) % 7) + 1 }, (_, k) => (from + k) % 7);
}

/** The next time this month and day comes round. One from the last two months counts as already gone. */
function dateOf(month: number, day: number, now: Date) {
  const d = new Date(now.getFullYear(), month, day);
  if (d.getMonth() !== month || d.getDate() !== day) return null;
  const away = (d.getTime() - now.getTime()) / 86_400_000;
  if (away < -60) d.setFullYear(d.getFullYear() + 1);
  else if (away > 305) d.setFullYear(d.getFullYear() - 1);
  return d;
}

export type GuidePlan = {
  tasks: PlanTask[];
  /** "schedule": the guide said when to do things and the plan follows it. "topics": it only said what to study, so we spread it out. */
  kind: "schedule" | "topics" | "none";
  weeks: number;
  /** Dated lines that have already gone by. */
  past: number;
  /** Lines of a topic list that named nothing we have practice for. */
  unmatched: number;
};

/**
 * Turns a study guide or a plan the student wrote into roadmap tasks.
 * `weeks` is how long they have; `ranked` is every topic, weakest first, for lines that only name a section.
 */
export function planFromGuide(text: string, { weeks, ranked, now = new Date() }: { weeks: number; ranked: string[]; now?: Date }): GuidePlan {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lines = text.slice(0, GUIDE_MAX).split(/\r?\n/).map((l) => l.replace(/^[\s\-–—*•·▪◦●○☐□✓>#]+/, "").replace(/^\[[ x]?\]\s*/i, "").replace(/^\d{1,2}[.)]\s+/, "").replace(/\*\*|__/g, "").trim()).filter((l) => /[a-z]/i.test(l) || DATE_LINE.test(l));

  const tasks: PlanTask[] = [];
  let at: number[] = []; // The weeks the current heading covers.
  let prefixes = [""];
  let numbered = false, weekly = false, past = 0, gone = false, lastDay = -1;
  const loose: string[] = [];

  for (const line of lines) {
    let rest = line;
    const week = WEEK_LINE.exec(line);
    const nth = NTH_DAY_LINE.exec(line);
    const date = DATE_LINE.exec(line);
    const day = DAY_LINE.exec(line) ?? FULL_DAY_LINE.exec(line);
    const on = date && dateOf(date[1] ? MONTHS.indexOf(date[1].toLowerCase()) : Number(date[3]) - 1, Number(date[2] ?? date[4]), today);
    if (week) {
      const from = Math.min(MAX_WEEKS, Math.max(1, Number(week[1])));
      const to = Math.min(MAX_WEEKS, Math.max(from, Number(week[2] ?? from)));
      at = Array.from({ length: to - from + 1 }, (_, k) => from + k);
      prefixes = [""];
      numbered = true;
      gone = false;
      rest = week[3] ?? "";
    } else if (nth) {
      const n = Math.max(1, Number(nth[1]));
      if (!numbered) at = [Math.min(MAX_WEEKS, Math.ceil(n / 7))];
      prefixes = [`Day ${n}: `];
      gone = false;
      rest = nth[2] ?? "";
    } else if (on) {
      // Rounded because a clock change makes one of the days 23 or 25 hours.
      const away = Math.round((on.getTime() - today.getTime()) / 86_400_000);
      gone = away < 0;
      at = [Math.min(MAX_WEEKS, Math.max(1, Math.floor(away / 7) + 1))];
      prefixes = [`${on.toLocaleDateString("en-US", { month: "short", day: "numeric" })}: `];
      rest = date?.[5] ?? "";
    } else if (day) {
      const days = daysIn(day[1] ?? "");
      const first = ((days[0] ?? 0) + 6) % 7; // Monday first, so a drop means a new week began.
      if (!numbered) {
        weekly = true;
        at = [first < lastDay ? Math.min(MAX_WEEKS, (at[0] ?? 1) + 1) : (at[0] ?? 1)];
        lastDay = first;
      }
      prefixes = days.map((d) => `${DAYS[d]}: `);
      gone = false;
      rest = day[2] ?? "";
    }
    if (!/[a-z]/i.test(rest)) continue;
    if (!at.length) { loose.push(rest); continue; }
    if (gone) { past++; continue; }
    for (const w of at) for (const p of prefixes) for (const t of tasksIn(rest, ranked)) tasks.push({ ...t, week: w, title: clip(p + t.title) });
  }

  if (tasks.length || past) {
    // One week of days with no week numbers is a weekly routine: repeat it until the test.
    const routine = weekly && !numbered && tasks.length > 0 && tasks.every((t) => t.week === 1);
    const all = routine ? Array.from({ length: weeks }, (_, k) => tasks.map((t) => ({ ...t, week: k + 1 }))).flat() : tasks;
    const seen = new Set<string>();
    const kept = all.filter((t) => { const k = `${t.week}|${t.title}`; return !seen.has(k) && seen.add(k); }).slice(0, MAX_TASKS);
    const last = Math.max(0, ...kept.map((t) => t.week));
    // Every week ends by going over what was missed, unless the guide already says so.
    const plan = Array.from({ length: last }, (_, k) => k + 1).flatMap((w): PlanTask[] => {
      const own = kept.filter((t) => t.week === w);
      return own.some((t) => t.type === "review") ? own : [...own, { week: w, title: "Review missed questions", topic: null, type: "review" }];
    });
    return { tasks: plan, kind: plan.length ? "schedule" : "none", weeks: last, past, unmatched: 0 };
  }

  // No dates or weeks: a list of what to study. Keep its order and fit all of it in before the final week.
  const named = [...new Set(loose.flatMap(topicsIn))];
  const topics = named.length ? named : [...new Set(loose.flatMap(subjectsIn))].flatMap((s) => inSubject(ranked, s));
  if (!topics.length) return { tasks: [], kind: "none", weeks: 0, past: 0, unmatched: loose.length };
  const unmatched = loose.filter((l) => !topicsIn(l).length && !subjectsIn(l).length).length;
  return { tasks: buildRoadmap(weeks, topics, Math.max(2, Math.ceil(topics.length / Math.max(1, weeks - 1)))), kind: "topics", weeks, past: 0, unmatched };
}
