import { QUICK, TYPES, type ActType } from "@/content/act-types";
import { freshTries, type LearnAttempt } from "@/lib/learning";
import { perQuestionSeconds } from "@/lib/sections";

/** Answers needed before practice says anything about a student's type, and how many of the newest ones count. */
export const TYPE_MIN = 20;
const RECENT = 200;
/** `why` is what gave them away: real numbers from their own answers. */
export type TypeResult = { type: ActType; why: string[] };

/** Fast or slow, missing easy ones or hard ones, losing more in numbers or words. */
const CODES: Record<string, ActType> = { "fast easy numbers": "ZOOM", "fast easy words": "SKIM", "fast hard numbers": "CCCC", "fast hard words": "VIBE", "slow easy numbers": "OOPS", "slow easy words": "HMMM", "slow hard numbers": "TICK", "slow hard words": "WAIT" };
const code = (fast: boolean, easy: boolean, numbers: boolean) => CODES[`${fast ? "fast" : "slow"} ${easy ? "easy" : "hard"} ${numbers ? "numbers" : "words"}`]!;
const isNumbers = (subject: string | null) => subject === "math" || subject === "science";
const pct = (n: number, of: number) => Math.round((n / of) * 100);
const missed = (list: readonly { correct: boolean }[]) => (list.length ? list.filter((a) => !a.correct).length / list.length : 0);

/** The two-minute version: what they picked and how long each one took. */
export function quickType(answers: readonly { pick: number; seconds: number }[]): TypeResult {
  const list = QUICK.map((q, k) => ({ ...q, correct: answers[k]?.pick === q.answer, seconds: Math.min(answers[k]?.seconds ?? q.par, q.par * 4), numbers: isNumbers(q.subject) }));
  const wrong = list.filter((q) => !q.correct);
  const time = (l: typeof list) => l.reduce((n, q) => n + q.seconds, 0) / l.reduce((n, q) => n + q.par, 0);
  const average = Math.max(1, Math.round(list.reduce((n, q) => n + q.seconds, 0) / list.length));
  const pace = `You took about ${average} second${average === 1 ? "" : "s"} a question.`;
  if (!wrong.length) return { type: "BOSS", why: [pace, "You got all 8 right, traps and all."] };
  const easy = wrong.filter((q) => !q.hard).length, inNumbers = wrong.filter((q) => q.numbers).length, inWords = wrong.length - inNumbers;
  // A tie goes to the side that took longer.
  const numbers = inNumbers === inWords ? time(list.filter((q) => q.numbers)) >= time(list.filter((q) => !q.numbers)) : inNumbers > inWords;
  return {
    type: code(time(list) < 1, easy >= wrong.length - easy, numbers),
    why: [pace, `You missed ${easy} of the 4 easy ones and ${wrong.length - easy} of the 4 hard ones.`, inNumbers === inWords ? "You lost the same number of points in math and in words." : `You lost more points in ${numbers ? "math" : "English and reading"}.`],
  };
}

/** The real one, from how a student has actually been practicing. */
export function practiceType(all: readonly LearnAttempt[]): TypeResult {
  const list = freshTries(all).filter((a) => a.subject && a.selected !== null).slice(-RECENT);
  if (list.length < TYPE_MIN) {
    const left = TYPE_MIN - list.length;
    return { type: "GONE", why: [`You've answered ${list.length} question${list.length === 1 ? "" : "s"} so far. ${left} more and we'll know your real type.`] };
  }
  const right = list.filter((a) => a.correct).length;
  // Time used against the time the test gives for the same questions. One left open for ages counts as four times its pace.
  const timed = list.filter((a) => a.time > 0).map((a) => ({ pace: perQuestionSeconds(a.subject!), time: a.time }));
  const speed = timed.length ? timed.reduce((n, a) => n + Math.min(a.time, a.pace * 4), 0) / timed.reduce((n, a) => n + a.pace, 0) : 1;
  const pace = `You use about ${Math.round(speed * 100)}% of the time the real test gives you.`;
  if (list.length >= 40 && right / list.length >= 0.9) return { type: "BOSS", why: [pace, `You've gotten ${pct(right, list.length)}% right over ${list.length} questions.`] };
  const level = (d: string) => list.filter((a) => a.difficulty === d);
  const easy = level("easy"), hard = level("hard"), numbers = list.filter((a) => isNumbers(a.subject)), words = list.filter((a) => !isNumbers(a.subject));
  const enough = easy.length >= 5 && hard.length >= 5;
  // Missing easy ones nearly as often as hard ones means the points are slipping away, not missing.
  const slips = enough && missed(easy) > 0 && missed(easy) >= missed(hard) * 0.6;
  const both = numbers.length >= 5 && words.length >= 5;
  return {
    type: code(speed < 1, slips, both ? missed(numbers) >= missed(words) : numbers.length > words.length),
    why: [
      pace,
      enough ? `You miss ${Math.round(missed(easy) * 100)}% of easy questions and ${Math.round(missed(hard) * 100)}% of hard ones.` : "You haven't done many easy or hard questions yet, so this could still change.",
      both ? `You get ${100 - Math.round(missed(numbers) * 100)}% right in math and science, ${100 - Math.round(missed(words) * 100)}% in English and reading.` : `Most of your practice so far is in ${numbers.length > words.length ? "math and science" : "English and reading"}.`,
    ],
  };
}

export const needOf = (t: ActType) => TYPES[t].need;
