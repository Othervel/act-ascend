import type { Subject } from "@/config/app";

/** Official ACT reporting categories, used by the diagnostic score report. */
export const CATEGORIES: Record<Subject, readonly string[]> = {
  math: ["Preparing for Higher Math", "Integrating Essential Skills", "Modeling"],
  english: ["Production of Writing", "Knowledge of Language", "Conventions of Standard English"],
  reading: ["Key Ideas and Details", "Craft and Structure", "Integration of Knowledge and Ideas"],
  science: ["Interpretation of Data", "Scientific Investigation", "Evaluation of Models, Inferences and Experimental Results"],
};

export type PackQuestion = {
  /** Stable within the pack: the database id is derived from it, so editing a question keeps students' history. */
  key: string;
  topic: string;
  skill: string;
  category: string;
  /** Math: Direct Calculation, Figure Interpretation or Word Problem. English/Reading/Science: the passage type. */
  qtype: string;
  difficulty: "easy" | "medium" | "hard";
  /** English questions start with "[n] " to point at numbered box n in the passage. */
  question: string;
  choices: string[];
  answer: "A" | "B" | "C" | "D";
  /**
   * A worked explanation that teaches, one item per line (rendered by components/act/Explanation.tsx):
   *   optional one-line intro (what the question is really asking, or the rule in play)
   *   1. step   2. step   ... (at least two, numbered from 1)
   *   Answer: {X} ...   (X is the answer letter)
   *   Why the others are wrong:
   *   {L}: reason   (one line per wrong choice, in A-D order)
   *   Tip: the strategy or rule to remember next time
   * Name choices only as {A}-{D}: even-numbered questions show F-J.
   */
  explanation: string;
  /** Picture under public/figures, e.g. "math/diag-07.svg". */
  figure?: string;
};

export type PackPassage = {
  key: string;
  title: string;
  /** Paragraphs separated by blank lines. English marks underlined parts as [[n|text]] and bare positions as [[n]]. */
  body: string;
  figure?: string;
  questions: PackQuestion[];
};

export type Pack = {
  /** Also the questions' source_tag. Diagnostics are "diag-<subject>". */
  id: string;
  title: string;
  subject: Subject;
  description: string;
  passages?: PackPassage[];
  questions?: PackQuestion[];
};

/** Every question in a pack, in test order, with its passage key. */
export function packQuestions(pack: Pack): (PackQuestion & { passage?: string })[] {
  return [...(pack.passages ?? []).flatMap((p) => p.questions.map((q) => ({ ...q, passage: p.key }))), ...(pack.questions ?? [])];
}
