import { describe, expect, it } from "vitest";
import { badges } from "@/lib/badges";

const now = new Date("2026-03-10T12:00:00");
const at = (day: number, k = 0) => new Date(2026, 2, day, 9, 0, k).toISOString();
const earned = (list: ReturnType<typeof badges>) => list.filter((b) => b.earned).map((b) => b.id);

describe("badges", () => {
  it("earns nothing with no answers", () => {
    expect(earned(badges([], now))).toEqual([]);
  });

  it("counts streaks, best run, modes and mastery", () => {
    const answers = [
      ...Array.from({ length: 12 }, (_, k) => ({ correct: true, created_at: at(10, k), mode: "untimed", topic: "Algebra" })),
      { correct: false, created_at: at(9), mode: "diagnostic", topic: "Algebra" },
      { correct: true, created_at: at(8), mode: "daily", topic: "Geometry" },
    ];
    const list = badges(answers, now);
    expect(earned(list)).toEqual(["first", "streak-3", "sharpshooter", "diagnosed", "daily"]);
    expect(list.find((b) => b.id === "fifty")).toMatchObject({ have: 14, need: 50, earned: false });
    expect(list.find((b) => b.id === "streak-7")?.have).toBe(3);
  });

  it("needs 20 answers at 80% for topic master", () => {
    const answers = Array.from({ length: 20 }, (_, k) => ({ correct: k < 16, created_at: at(10, k), topic: "Punctuation" }));
    expect(earned(badges(answers, now))).toContain("topic-master");
    expect(earned(badges(answers.slice(0, 19), now))).not.toContain("topic-master");
  });
});

describe("question of the day", () => {
  it("picks the same in-range row for a date and moves on the next day", async () => {
    const { dayIndex } = await import("@/lib/stats");
    expect(dayIndex("2026-03-10", 50)).toBe(dayIndex("2026-03-10", 50));
    expect(dayIndex("2026-03-10", 50)).not.toBe(dayIndex("2026-03-11", 50));
    for (const d of ["2026-01-01", "2026-12-31"]) expect(dayIndex(d, 7)).toBeLessThan(7);
    expect(dayIndex("2026-01-01", 0)).toBe(0);
  });
});
