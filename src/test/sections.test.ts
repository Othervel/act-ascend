import { describe, expect, it } from "vitest";
import { formatClock, perQuestionSeconds, practicePassages, sectionScores, sectionSeconds, wholePassages } from "@/lib/sections";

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
    expect(sections.map((s) => [s.subject, s.score])).toEqual([["english", 20], ["math", 36]]);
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

const bank = (sizes: number[]) => sizes.flatMap((n, p) => Array.from({ length: n }, (_, k) => ({ id: `${p}-${k}`, passage_id: `p${p}`, position: n - k })));

describe("wholePassages", () => {
  // Passage sizes in the question bank.
  const english = [13, 12, 13, 13, 12, 12, 13, 13, 12, 12, 13, 12, 13, 12];
  const reading = [8, 8, 9, 8, 8, 8, 9, 8, 9, 8, 8, 8, 9, 8, 9, 9, 8, 8];
  const science = [7, 7, 7, 8, 7, 7, 7, 6, 7, 7, 5, 6, 6, 6, 7, 7, 6, 6, 6];
  it("lands on the real section length", () => {
    for (let k = 0; k < 30; k++) {
      expect(wholePassages(bank(english), 50)).toHaveLength(50);
      expect(wholePassages(bank(reading), 36)).toHaveLength(36);
      expect(wholePassages(bank(science), 40)).toHaveLength(40);
    }
  });
  it("takes the closest whole passages, in order, and the shorter set on a tie", () => {
    const out = wholePassages(bank([12, 14]), 5);
    expect(out.map((q) => q.position)).toEqual(Array.from({ length: 12 }, (_, k) => k + 1));
    expect(wholePassages(bank([4, 6]), 5)).toHaveLength(4);
    expect(wholePassages(bank([3, 3]), 50)).toHaveLength(6);
    expect(wholePassages([], 50)).toEqual([]);
  });
  it("takes loose questions one by one", () => {
    const loose = Array.from({ length: 225 }, (_, k) => ({ id: `q${k}`, passage_id: null, position: null }));
    expect(new Set(wholePassages(loose, 45).map((q) => q.id)).size).toBe(45);
  });
});

describe("practicePassages", () => {
  it("gives the number asked for, one passage at a time and in order", () => {
    for (let k = 0; k < 20; k++) {
      expect(practicePassages(bank([12, 13, 12]), 5).map((q) => q.position)).toEqual([1, 2, 3, 4, 5]);
      const twenty = practicePassages(bank([12, 13, 12]), 20);
      expect(twenty).toHaveLength(20);
      expect(twenty.filter((q, n) => q.passage_id !== twenty[n - 1]?.passage_id)).toHaveLength(2);
    }
    expect(practicePassages(bank([3]), 10)).toHaveLength(3);
  });
});
