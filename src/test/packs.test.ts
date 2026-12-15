import { existsSync } from "node:fs";
import katex from "katex";
import { describe, expect, it } from "vitest";
import { TOPICS } from "@/config/app";
import { CATEGORIES, PACKS, packQuestions, packRows } from "@/content/packs";
import { QuestionDraft } from "@/lib/question-import";

// Packs whose explanations use the worked step-by-step format (see PackQuestion.explanation).
const STEPPED = new Set<string>(["diag-math", "diag-english", "diag-reading", "practice-math-1", "practice-math-2", "practice-math-3", "practice-english-1", "practice-english-2", "practice-english-3", "practice-reading-1", "practice-reading-2", "practice-reading-3"]);

const mathParts = (s: string) => s.replace(/\\\$/g, "").match(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g) ?? [];

describe.each(PACKS.map((p) => [p.id, p] as const))("pack %s", (_id, pack) => {
  const qs = packQuestions(pack);

  it("every question passes the admin import rules and uses known topics and categories", () => {
    for (const q of qs) {
      const draft = { subject: pack.subject, topic: q.topic, difficulty: q.difficulty, question_text: q.question, choices: q.choices, correct_index: "ABCD".indexOf(q.answer), explanation: q.explanation };
      const r = QuestionDraft.safeParse(draft);
      expect(r.success, `${q.key}: ${r.error?.issues[0]?.message}`).toBe(true);
      expect(TOPICS[pack.subject], q.key).toContain(q.topic);
      expect(CATEGORIES[pack.subject], q.key).toContain(q.category);
      expect(q.choices, q.key).toHaveLength(4);
      expect(new Set(q.choices).size, `${q.key} has duplicate choices`).toBe(4);
      // Even-numbered questions show F-J, so explanations must name choices as {A}-{D}.
      expect(q.explanation, `${q.key} names a choice letter directly`).not.toMatch(/Choices? [A-D]\b|\([A-D]\)|\b(in|Only) [A-D]\b/);
    }
  });

  it("keys are unique and answers are spread across A-D", () => {
    expect(new Set(qs.map((q) => q.key)).size).toBe(qs.length);
    const counts = Object.fromEntries(["A", "B", "C", "D"].map((l) => [l, qs.filter((q) => q.answer === l).length]));
    for (const n of Object.values(counts)) expect(n, JSON.stringify(counts)).toBeGreaterThanOrEqual(Math.floor(qs.length / 4) - 2);
  });

  it("explanations teach step by step, and their answer and wrong-choice lines match the key", () => {
    if (!STEPPED.has(pack.id)) return;
    for (const q of qs) {
      const lines = q.explanation.split("\n");
      const steps = lines.filter((l) => /^\d+\. /.test(l)).map((l) => Number(l.split(".")[0]));
      expect(steps.length, `${q.key} needs at least two steps`).toBeGreaterThanOrEqual(2);
      expect(steps, `${q.key} steps are numbered 1..n`).toEqual(steps.map((_, i) => i + 1));
      expect(lines.find((l) => l.startsWith("Answer:")), `${q.key} answer line`).toMatch(new RegExp(`^Answer: \\{${q.answer}\\}`));
      const h = lines.indexOf("Why the others are wrong:");
      expect(h, `${q.key} wrong-choice section`).toBeGreaterThan(0);
      const wrong = "ABCD".split("").filter((l) => l !== q.answer);
      expect(lines.slice(h + 1, h + 4).map((l) => l.slice(0, 5)), q.key).toEqual(wrong.map((l) => `{${l}}: `));
      expect(lines.at(-1), `${q.key} ends with a tip`).toMatch(/^Tip: \S/);
    }
  });

  it("all math renders without KaTeX errors", () => {
    for (const q of qs)
      for (const part of mathParts([q.question, ...q.choices, q.explanation].join(" ")))
        expect(() => katex.renderToString(part.replace(/^\$+|\$+$/g, ""), { throwOnError: true }), `${q.key}: ${part}`).not.toThrow();
  });

  it("figures exist", () => {
    for (const f of [...qs.map((q) => q.figure), ...(pack.passages ?? []).map((p) => p.figure)].filter(Boolean)) expect(existsSync(`public/figures/${f}`), f).toBe(true);
  });

  it("English question numbers point at a box in their passage, in order", () => {
    if (pack.subject !== "english") return;
    for (const p of pack.passages ?? []) {
      const marks = [...p.body.matchAll(/\[\[(\d+)(?:\|[^\]]+)?\]\]/g)].map((m) => Number(m[1]));
      const refs = p.questions.map((q) => Number(/^\[(\d+)\] /.exec(q.question)?.[1]));
      expect(marks, p.key).toEqual(refs);
    }
  });

  it("builds stable database rows", async () => {
    const a = await packRows(pack);
    const b = await packRows(pack);
    expect(a.questions.map((q) => q.id)).toEqual(b.questions.map((q) => q.id));
    expect(new Set(a.questions.map((q) => q.id)).size).toBe(qs.length);
    expect(a.questions.map((q) => q.position)).toEqual(qs.map((_, i) => i));
    for (const q of a.questions) expect(q.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});
