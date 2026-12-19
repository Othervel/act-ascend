import { describe, it, expect } from "vitest";
import { activityDays, byDayPart, byDifficulty, insights, paceSplit, type PatternAttempt } from "@/lib/patterns";

const at = (h: number, day = 10) => new Date(2026, 10, day, h).toISOString();
const a = (o: Partial<PatternAttempt>): PatternAttempt => ({ correct: true, created_at: at(10), time: 0, subject: "math", topic: "Algebra", difficulty: "medium", ...o });
const many = (n: number, o: Partial<PatternAttempt>) => Array.from({ length: n }, () => a(o));

describe("patterns", () => {
  it("splits accuracy by difficulty", () => {
    const r = byDifficulty([a({ difficulty: "easy" }), a({ difficulty: "easy", correct: false }), a({ difficulty: "hard" })]);
    expect(r.map((b) => [b.key, b.total, b.pct])).toEqual([["easy", 2, 50], ["medium", 0, 0], ["hard", 1, 100]]);
  });
  it("puts 1am in late night and 5am in the morning", () => {
    const r = byDayPart([a({ created_at: at(1) }), a({ created_at: at(5) }), a({ created_at: at(23) })]);
    expect(Object.fromEntries(r.map((b) => [b.key, b.total]))).toEqual({ morning: 1, afternoon: 0, evening: 0, night: 2 });
  });
  it("compares on-pace and slower answers, skipping untimed ones", () => {
    const math = paceSplit([a({ time: 30 }), a({ time: 100, correct: false }), a({ time: 0 })]).find((p) => p.subject === "math")!;
    expect(math.pace).toBe(67);
    expect(math.avg).toBe(65);
    expect([math.onPace.total, math.slower.total, math.slower.pct]).toEqual([1, 1, 0]);
  });
  it("activity grid starts on a Sunday and ends today", () => {
    const now = new Date(2026, 10, 28, 15); // a Saturday
    const days = activityDays([{ created_at: now.toISOString() }, { created_at: now.toISOString() }], 84, now);
    expect(days[0]!.date.getDay()).toBe(0);
    expect(days.length % 7).toBe(0);
    expect(days.at(-1)!.count).toBe(2);
  });
  it("flags rushing only with enough answers on both sides", () => {
    const fast = many(8, { time: 10, correct: false });
    const slow = many(8, { time: 60 });
    expect(insights([...fast, ...slow]).map((i) => i.id)).toContain("rush-math");
    expect(insights([...fast.slice(0, 7), ...slow]).map((i) => i.id)).not.toContain("rush-math");
  });
  it("notes recent improvement and stays quiet on small samples", () => {
    const list = [...many(30, {}), ...many(30, { correct: false })];
    expect(insights(list).map((i) => i.id)).toContain("trend-up");
    expect(insights(many(5, { correct: false, difficulty: "easy" }))).toEqual([]);
  });
});
