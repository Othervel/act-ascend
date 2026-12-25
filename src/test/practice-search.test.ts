import { describe, expect, it } from "vitest";
import { parsePracticeSearch } from "@/lib/practice-search";

describe("parsePracticeSearch", () => {
  it("keeps valid links", () => {
    expect(parsePracticeSearch({ subject: "reading", topic: "Main Idea", difficulty: "hard", count: 20, mode: "timed" })).toEqual({ subject: "reading", topic: "Main Idea", difficulty: "hard", count: 20, mode: "timed" });
    for (const mode of ["smart", "review"]) expect(parsePracticeSearch({ mode }).mode).toBe(mode);
  });
  it("falls back to defaults for anything unknown", () => {
    expect(parsePracticeSearch({ subject: "../../etc", topic: "x".repeat(81), difficulty: "impossible", count: 99999, mode: "haxx" })).toEqual({ subject: "math", topic: "all", difficulty: "mixed", count: 50, mode: "untimed" });
    expect(parsePracticeSearch({ count: -3 }).count).toBe(10);
  });
});
