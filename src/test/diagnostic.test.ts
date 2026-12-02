import { describe, expect, it } from "vitest";
import { diagnosticBreakdown, type DiagItem } from "@/lib/diagnostic";

const item = (o: Partial<DiagItem>): DiagItem => ({ difficulty: "easy", qtype: "Word Problem", category: "Modeling", skill: "Ratios", topic: "Algebra", selected: 0, correct: true, ...o });

describe("diagnosticBreakdown", () => {
  it("scores groups and lists weakest skills first", () => {
    const b = diagnosticBreakdown(
      [item({}), item({ skill: "Circles", correct: false, difficulty: "hard" }), item({ skill: "Circles", selected: null, correct: false }), item({ skill: "Logs", correct: false, category: "Preparing for Higher Math" })],
      ["Preparing for Higher Math", "Integrating Essential Skills", "Modeling"],
    );
    expect([b.correct, b.total, b.blank, b.accuracy]).toEqual([1, 4, 1, 25]);
    expect(b.difficulty.map((g) => [g.key, g.correct, g.total])).toEqual([["Foundational", 1, 3], ["Advanced", 0, 1]]);
    expect(b.categories.map((g) => g.key)).toEqual(["Preparing for Higher Math", "Modeling"]);
    expect(b.skills.map((s) => s.key)).toEqual(["Circles", "Logs", "Ratios"]);
    expect(b.studyNext.map((s) => s.key)).toEqual(["Circles", "Logs"]);
  });
});
