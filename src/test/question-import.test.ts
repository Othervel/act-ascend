import { describe, expect, it } from "vitest";
import { QuestionDraft, parseImport } from "@/lib/question-import";

const good = { subject: "math", topic: "Algebra", difficulty: "easy", question_text: "Solve $2x = 6$.", choices: ["1", "2", "3", "4"], correct_index: 2, explanation: "Divide by 2." };

describe("question import", () => {
  it("accepts a valid draft and rejects a topic from another subject", () => {
    expect(QuestionDraft.safeParse(good).success).toBe(true);
    expect(QuestionDraft.safeParse({ ...good, topic: "Punctuation" }).success).toBe(false);
  });

  it("rejects an unmatched $ and an out-of-range answer", () => {
    expect(QuestionDraft.safeParse({ ...good, question_text: "Costs $5." }).success).toBe(false);
    expect(QuestionDraft.safeParse({ ...good, correct_index: 4 }).success).toBe(false);
  });

  it("reads a JSON list with letter answers", () => {
    const { rows, errors } = parseImport(JSON.stringify([{ ...good, correct_index: undefined, correct: "c", subject: "Math" }]));
    expect(errors).toEqual([]);
    expect(rows[0]?.correct_index).toBe(2);
  });

  it("reads spreadsheet rows, skips the header and reports bad rows by number", () => {
    const text = [
      "subject\ttopic\tdifficulty\tquestion\tA\tB\tC\tD\tE\tcorrect\texplanation",
      "english\tPunctuation\tmedium\tPick one.\tw\tx\ty\tz\t\tB\tBecause.",
      "english\tPunctuation\tmedium\tPick one.\tw\tx\ty\tz\t\tE\t",
    ].join("\n");
    const { rows, errors } = parseImport(text);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ choices: ["w", "x", "y", "z"], correct_index: 1, explanation: "Because." });
    expect(errors).toEqual([expect.stringMatching(/^Row 2: /)]);
  });

  it("explains broken JSON instead of throwing", () => {
    expect(parseImport("[{oops").errors[0]).toMatch(/JSON couldn't be read/);
  });
});

describe("question import messages", () => {
  it("names fields in plain words", async () => {
    const { firstIssue } = await import("@/lib/question-import");
    const r = QuestionDraft.safeParse({ ...good, choices: ["1", "2", "a$b", "4"] });
    expect(r.success || firstIssue(r.error)).toMatch(/^Choice C: Has an unmatched/);
    const t = QuestionDraft.safeParse({ ...good, topic: "Punctuation" });
    expect(t.success || firstIssue(t.error)).toMatch(/^Topic: "Punctuation" isn't a topic in Math/);
  });
});
