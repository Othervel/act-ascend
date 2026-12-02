import { describe, expect, it } from "vitest";
import { buildRoadmap, planWeeks, rankTopics, roadPath, roadStops, topicSubject } from "@/lib/roadmap";
import { lastWeeks } from "@/lib/stats";

describe("roadmap", () => {
  it("plans 1–12 weeks from the test date", () => {
    const now = new Date(2026, 10, 1);
    expect(planWeeks("2026-11-20", now)).toBe(3);
    expect(planWeeks("2028-01-01", now)).toBe(12);
    expect(planWeeks(null, now)).toBe(4);
    expect(planWeeks("2026-10-01", now)).toBe(4);
  });
  it("puts the weakest topics first", () => {
    const ranked = rankTopics([{ topic: "Geometry", correct: false }, { topic: "Algebra", correct: true }], []);
    expect(ranked[0]).toBe("Geometry");
    expect(ranked.at(-1)).toBe("Algebra");
    expect(topicSubject("Punctuation")).toBe("english");
  });
  it("rotates topics weekly and ends with a full test", () => {
    const plan = buildRoadmap(6, ["A", "B", "C"]);
    expect(plan.filter((t) => t.week === 1).map((t) => t.topic)).toEqual(["A", "B", null]);
    expect(plan.filter((t) => t.week === 2).map((t) => t.topic)).toEqual(["C", "A", null]);
    expect(plan.filter((t) => t.type === "full_test").map((t) => t.week)).toEqual([3, 6]);
    expect(plan.filter((t) => t.week === 6).map((t) => t.type)).toEqual(["full_test", "review"]);
  });
  it("buckets answers into weeks", () => {
    const now = new Date(2026, 10, 28, 12);
    const at = (d: number) => new Date(2026, 10, d, 9).toISOString();
    const weeks = lastWeeks([{ correct: true, created_at: at(28) }, { correct: false, created_at: at(20) }], 2, now);
    expect(weeks.map((w) => w.count)).toEqual([1, 1]);
    expect(weeks[1]?.accuracy).toBe(100);
  });
});

describe("road layout", () => {
  it("zig-zags stops and joins every one with a curve", () => {
    const stops = roadStops(3);
    expect(stops.map((s) => s.x)).toEqual([110, 290, 110]);
    expect(stops[2]?.y).toBe(370);
    const d = roadPath(stops);
    expect(d.startsWith("M 110 70")).toBe(true);
    expect(d.match(/ C /g)).toHaveLength(2);
    expect(d.endsWith("110 370")).toBe(true);
    expect(roadPath([])).toBe("");
  });
});
