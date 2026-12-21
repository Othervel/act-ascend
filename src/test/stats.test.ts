import { describe, it, expect } from "vitest";
import { accuracy, currentStreak, estimateComposite, daysUntil, personalBests, stillMissed, topicAccuracy } from "@/lib/stats";
import { choiceLetters } from "@/config/app";

describe("stats", () => {
  it("accuracy rounds percent", () => {
    expect(accuracy([{ correct: true }, { correct: false }, { correct: true }])).toBe(67);
    expect(accuracy([])).toBe(0);
  });
  it("streak counts consecutive days ending today", () => {
    const now = new Date(2026, 10, 28, 12);
    const d = (n: number) => new Date(2026, 10, 28 - n, 10).toISOString();
    expect(currentStreak([d(0), d(1), d(2), d(4)], now)).toBe(3);
    expect(currentStreak([d(1), d(2)], now)).toBe(2);
    expect(currentStreak([d(3)], now)).toBe(0);
  });
  it("personal bests find the longest streak, run and day in any order", () => {
    const a = (day: number, hour: number, correct: boolean) => ({ correct, created_at: new Date(2026, 9, 30 + day, hour).toISOString() });
    // Oct 30, 31 and Nov 1 are three days in a row across a month end; Nov 5 stands alone.
    const list = [a(6, 9, true), a(2, 9, true), a(0, 9, true), a(1, 9, false), a(1, 10, true), a(1, 11, true)];
    expect(personalBests(list)).toEqual({ streak: 3, run: 4, day: 3 });
    expect(personalBests([])).toEqual({ streak: 0, run: 0, day: 0 });
  });
  it("composite needs 10 attempts and stays in 1-36", () => {
    expect(estimateComposite(Array(9).fill({ correct: true }))).toBeNull();
    expect(estimateComposite(Array(10).fill({ correct: true }))).toBe(36);
    expect(estimateComposite(Array(10).fill({ correct: false }))).toBe(1);
  });
  it("days until test date", () => {
    expect(daysUntil("2026-12-05", new Date(2026, 10, 28))).toBe(7);
  });
  it("math lettering alternates A-E / F-K", () => {
    expect(choiceLetters("math", 1, 5)).toEqual(["A", "B", "C", "D", "E"]);
    expect(choiceLetters("math", 2, 5)).toEqual(["F", "G", "H", "J", "K"]);
    expect(choiceLetters("english", 2, 4)).toEqual(["F", "G", "H", "J"]);
  });
});

describe("stillMissed", () => {
  it("keeps only questions whose latest attempt was wrong, in any input order", () => {
    const rows = [
      { question_id: "fixed", correct: true, created_at: "2026-01-02" },
      { question_id: "fixed", correct: false, created_at: "2026-01-01" },
      { question_id: "relapsed", correct: true, created_at: "2026-01-01" },
      { question_id: "relapsed", correct: false, created_at: "2026-01-03" },
      { question_id: "never", correct: false, created_at: "2026-01-01" },
    ];
    expect(stillMissed(rows).sort()).toEqual(["never", "relapsed"]);
  });
});

describe("topicAccuracy", () => {
  it("groups attempts by topic", () => {
    const m = topicAccuracy([{ topic: "Algebra", correct: true }, { topic: "Algebra", correct: false }, { topic: null, correct: true }]);
    expect(m.get("Algebra")).toEqual({ right: 1, total: 2, pct: 50 });
    expect(m.size).toBe(1);
  });
});
