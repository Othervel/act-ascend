import { z } from "zod";
import { TOPICS, subjectLabel, type Subject } from "@/config/app";

const SUBJECT_IDS = Object.keys(TOPICS) as Subject[];

/** One question as admins write it. Shared by the editor form and bulk import so both check the same rules. */
export const QuestionDraft = z
  .object({
    subject: z.enum(SUBJECT_IDS as [Subject, ...Subject[]]),
    topic: z.string().trim().min(1, "Topic is required"),
    difficulty: z.enum(["easy", "medium", "hard"]),
    question_text: z.string().trim().min(1, "Question text is required"),
    choices: z.array(z.string().trim().min(1, "Choices can't be blank")).min(2, "Needs at least 2 choices").max(5, "At most 5 choices"),
    correct_index: z.number().int(),
    explanation: z.string().trim().nullable(),
  })
  .superRefine((q, ctx) => {
    if (!TOPICS[q.subject].includes(q.topic)) ctx.addIssue({ code: "custom", path: ["topic"], message: `"${q.topic}" isn't a topic in ${subjectLabel(q.subject)}. Use one of: ${TOPICS[q.subject].join(", ")}` });
    if (q.correct_index < 0 || q.correct_index >= q.choices.length) ctx.addIssue({ code: "custom", path: ["correct_index"], message: "Correct answer must be one of the choices" });
    // Math is written between $ signs; an odd count leaves broken formatting. \$ is a literal dollar sign.
    const texts: [(string | number)[], string][] = [[["question_text"], q.question_text], [["explanation"], q.explanation ?? ""], ...q.choices.map((c, i): [(string | number)[], string] => [["choices", i], c])];
    for (const [path, text] of texts) {
      if ((text.replace(/\\\$/g, "").match(/\$/g)?.length ?? 0) % 2) ctx.addIssue({ code: "custom", path, message: "Has an unmatched $ (math is written between two $ signs)" });
    }
  });
export type QuestionDraft = z.infer<typeof QuestionDraft>;

export const firstIssue = (e: z.ZodError) => {
  const i = e.issues[0];
  if (!i) return "Invalid question";
  const [field, n] = i.path;
  const name = field === "choices" && typeof n === "number" ? `Choice ${LETTERS[n]}` : FIELD_NAMES[String(field)];
  return name ? `${name}: ${i.message}` : i.message;
};

const LETTERS = "ABCDE";
const FIELD_NAMES: Record<string, string> = { subject: "Subject", topic: "Topic", difficulty: "Difficulty", question_text: "Question", choices: "Choices", correct_index: "Correct answer", explanation: "Explanation" };
export const IMPORT_COLUMNS = ["subject", "topic", "difficulty", "question", "A", "B", "C", "D", "E (optional)", "correct letter", "explanation"];

/** Turns one pasted record (JSON object or spreadsheet row) into a draft shape before validation. */
type RawRecord = { [K in "subject" | "topic" | "difficulty" | "question_text" | "question" | "choices" | "correct_index" | "correct" | "explanation"]?: unknown };
function fromJson(o: RawRecord) {
  const correct = o.correct_index ?? o.correct;
  return {
    subject: String(o.subject ?? "").toLowerCase().trim(),
    topic: o.topic,
    difficulty: String(o.difficulty ?? "").toLowerCase().trim(),
    question_text: o.question_text ?? o.question,
    choices: o.choices,
    correct_index: typeof correct === "string" ? LETTERS.indexOf(correct.trim().toUpperCase()) : correct,
    explanation: typeof o.explanation === "string" && o.explanation.trim() ? o.explanation : null,
  };
}

function fromRow(cells: string[]) {
  const [subject = "", topic = "", difficulty = "", question = "", a = "", b = "", c = "", d = "", e = "", correct = "", explanation = ""] = cells;
  return fromJson({ subject, topic, difficulty, question, choices: [a, b, c, d, e].filter((x) => x.trim()), correct, explanation });
}

/**
 * Accepts either a JSON array of questions or rows copied from a spreadsheet (tab-separated, columns in IMPORT_COLUMNS order).
 * A header row is skipped. Returns the valid drafts and a message for every row that failed, so nothing is saved half-checked.
 */
export function parseImport(text: string): { rows: QuestionDraft[]; errors: string[] } {
  const trimmed = text.trim();
  if (!trimmed) return { rows: [], errors: [] };
  let records: unknown[];
  if (trimmed.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (!Array.isArray(parsed)) return { rows: [], errors: ["JSON must be a list: [ {...}, {...} ]"] };
      records = parsed.map((o) => (o && typeof o === "object" ? fromJson(o as RawRecord) : o));
    } catch (e) {
      return { rows: [], errors: [`JSON couldn't be read: ${(e as Error).message}`] };
    }
  } else {
    const lines = trimmed.split(/\r?\n/).filter((l) => l.trim());
    if (lines[0] && /^subject\t/i.test(lines[0])) lines.shift();
    records = lines.map((l) => fromRow(l.split("\t")));
  }
  const rows: QuestionDraft[] = [];
  const errors: string[] = [];
  records.forEach((r, i) => {
    const res = QuestionDraft.safeParse(r);
    if (res.success) rows.push(res.data);
    else errors.push(`Row ${i + 1}: ${firstIssue(res.error)}`);
  });
  return { rows, errors };
}
