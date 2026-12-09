import { describe, expect, it } from "vitest";
import { periodTrend } from "@/lib/trend";

describe("periodTrend", () => {
  it("compares the last 7 days with the 7 before", () => {
    const days = [...Array(7).fill(10), ...Array(7).fill(15)];
    expect(periodTrend(days)).toEqual({ current: 105, previous: 70, pct: 50 });
  });
  it("reports a drop as a negative percent", () => {
    expect(periodTrend([...Array(7).fill(4), ...Array(7).fill(3)]).pct).toBe(-25);
  });
  it("has no percent when the earlier week was empty", () => {
    expect(periodTrend([0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0]).pct).toBeNull();
    expect(periodTrend([]).pct).toBeNull();
  });
});
