import { describe, expect, it } from "vitest";
import { formatClock, perQuestionSeconds, sectionScores, sectionSeconds } from "@/lib/sections";

describe("sections", () => {
  it("paces questions like the real ACT", () => {
    expect(perQuestionSeconds("english")).toBe(42);
    expect(perQuestionSeconds("math")).toBe(67);
    expect(sectionSeconds("math")).toBe(3000);
  });
  it("scores each section and averages a composite", () => {
    const r = [
      ...Array(4).fill({ subject: "math", correct: true }),
      { subject: "english", correct: false },
      { subject: "english", correct: true },
    ];
    const { sections, composite } = sectionScores(r);
    expect(sections.map((s) => [s.subject, s.score])).toEqual([["english", 19], ["math", 36]]);
    expect(composite).toBe(28);
    expect(sectionScores([]).composite).toBeNull();
  });
  it("leaves Science out of the composite, like the 2025 ACT", () => {
    const r = [{ subject: "english", correct: true }, { subject: "science", correct: false }];
    expect(sectionScores(r).composite).toBe(36);
    expect(sectionScores(r).sections.map((s) => s.subject)).toEqual(["english", "science"]);
    expect(sectionScores([{ subject: "science", correct: true }]).composite).toBeNull();
  });
  it("formats a countdown", () => {
    expect(formatClock(65)).toBe("1:05");
    expect(formatClock(0)).toBe("0:00");
  });
});
