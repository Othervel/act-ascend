import { describe, expect, it } from "vitest";
import { badges } from "@/lib/badges";
import type { LearnAttempt } from "@/lib/learning";

const now = new Date("2026-03-10T12:00:00");
const at = (day: number, k = 0) => new Date(2026, 2, day, 9, 0, k).toISOString();
const earned = (list: ReturnType<typeof badges>) => list.filter((b) => b.earned).map((b) => b.id);
let seq = 0;
const ans = (o: Partial<LearnAttempt> & Pick<LearnAttempt, "correct" | "created_at">): LearnAttempt => ({ question_id: `q${seq++}`, time: 0, subject: null, topic: null, difficulty: null, ...o });

describe("badges", () => {
  it("earns nothing with no answers", () => {
    expect(earned(badges([], now))).toEqual([]);
  });

  it("counts streaks, best run, modes and mastery", () => {
    const answers = [
      ...Array.from({ length: 12 }, (_, k) => ans({ correct: true, created_at: at(10, k), mode: "untimed", topic: "Algebra" })),
      ans({ correct: false, created_at: at(9), mode: "diagnostic", topic: "Algebra" }),
      ans({ correct: true, created_at: at(8), mode: "daily", topic: "Geometry" }),
    ];
    const list = badges(answers, now);
    expect(earned(list)).toEqual(["first", "streak-3", "sharpshooter", "daily"]);
    expect(list.find((b) => b.id === "fifty")).toMatchObject({ have: 14, need: 50, earned: false });
    expect(list.find((b) => b.id === "streak-7")?.have).toBe(3);
  });

  it("gives the test badges for a finished test, not for answers alone", () => {
    const some = [ans({ correct: false, created_at: at(9), mode: "diagnostic" }), ans({ correct: false, created_at: at(9), mode: "full_test" })];
    expect(earned(badges(some, now))).toEqual(["first"]);
    expect(earned(badges(some, now, null, new Set(["diagnostic", "full_test"])))).toEqual(["first", "diagnosed", "test-runner"]);
  });

  it("needs 20 answers at 80% for topic master", () => {
    const answers = Array.from({ length: 20 }, (_, k) => ans({ correct: k < 16, created_at: at(10, k), topic: "Punctuation" }));
    expect(earned(badges(answers, now))).toContain("topic-master");
    expect(earned(badges(answers.slice(0, 19), now))).not.toContain("topic-master");
  });
});

it("offers the Helper badge only while ACT Talk is on", () => {
  expect(badges([], now).some((b) => b.id === "helper")).toBe(false);
  expect(badges([], now, 9).find((b) => b.id === "helper")).toMatchObject({ earned: false, have: 9 });
  expect(badges([], now, 10).find((b) => b.id === "helper")?.earned).toBe(true);
});

describe("learning badges", () => {
  it("counts comebacks, hard questions, sure answers, sections, steady days and reviews", () => {
    const comeback = Array.from({ length: 10 }, (_, k) => [
      ans({ question_id: `c${k}`, correct: false, created_at: at(1, k) }),
      ans({ question_id: `c${k}`, correct: true, created_at: at(3, k), difficulty: "hard", confidence: 3 }),
    ]).flat();
    const list = badges([...comeback, ...[4, 6, 7, 8, 9].map((d) => ans({ correct: true, created_at: at(d), subject: "math" }))], now);
    const get = (id: string) => list.find((b) => b.id === id);
    expect(earned(list)).toEqual(expect.arrayContaining(["comeback", "heavy-lifter", "steady"]));
    expect(get("calibrated")).toMatchObject({ have: 10, earned: false });
    // Each fixed question was due two days after the miss and answered then: an on-time review.
    expect(get("reviewer")).toMatchObject({ have: 10, need: 25 });
    expect(get("well-rounded")).toMatchObject({ have: 0, need: 4 });
  });

  it("needs 17 of the last 20 Sure answers and a 10-point rise over 100 answers", () => {
    const sure = Array.from({ length: 20 }, (_, k) => ans({ correct: k >= 3, created_at: at(5, k), confidence: 3 }));
    expect(earned(badges(sure, now))).toContain("calibrated");
    const climb = Array.from({ length: 100 }, (_, k) => ans({ correct: k < 50 ? k % 2 === 0 : k % 10 !== 0, created_at: at(2 + Math.floor(k / 20), k) }));
    expect(badges(climb, now).find((b) => b.id === "rising")).toMatchObject({ have: 10, earned: true });
    expect(badges(climb.slice(0, 99), now).find((b) => b.id === "rising")).toMatchObject({ have: 0, earned: false });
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

describe("daily badges", () => {
  const daily = (day: number, subject: string) => ans({ correct: true, created_at: at(day), mode: "daily", subject });
  it("counts days in a row, sections in a day and dailies per section", () => {
    const list = badges([1, 2, 3].map((d) => daily(d, "math")).concat(["english", "reading", "science"].map((s) => daily(3, s))), now);
    expect(earned(list.filter((b) => b.daily))).toEqual(["daily", "daily-3", "daily-four"]);
    expect(list.find((b) => b.id === "daily-math")).toMatchObject({ have: 3, need: 10 });
  });
  it("keeps a streak badge after the streak ends", () => {
    expect(earned(badges([1, 2, 3].map((d) => daily(d, "math")), new Date("2026-04-20T12:00:00")))).toContain("streak-3");
  });
});

it("never takes back a badge", () => {
  const good = [
    ...Array.from({ length: 50 }, (_, k) => ans({ correct: k % 2 === 0, created_at: at(1, k) })),
    ...Array.from({ length: 50 }, (_, k) => ans({ question_id: `x${k % 25}`, correct: k >= 5, created_at: at(2 + Math.floor(k / 10), k), topic: "Algebra", confidence: 3 })),
  ];
  const before = earned(badges(good, now));
  expect(before).toEqual(expect.arrayContaining(["steady", "calibrated", "rising", "topic-master"]));
  // Months later: a long run of misses, on the same questions too.
  const bad = Array.from({ length: 60 }, (_, k) => ans({ question_id: `x${k % 25}`, correct: false, created_at: new Date(2026, 7, 1, 9, k).toISOString(), topic: "Algebra", confidence: 3 }));
  expect(earned(badges([...good, ...bad], new Date(2026, 8, 1)))).toEqual(expect.arrayContaining(before));
});
