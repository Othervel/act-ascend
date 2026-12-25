import { describe, expect, it } from "vitest";
import { DAILY_TIPS } from "@/config/daily-tips";
import { dailyProgress, dailyTotals, pickDaily } from "@/lib/daily";
import { compositeEstimate, quickCheckNeeds, sectionEstimates, type LearnAttempt } from "@/lib/learning";

const now = new Date(2026, 2, 10, 12);
let seq = 0;
const ans = (subject: string, day: number, mode = "daily", correct = true): LearnAttempt => ({ question_id: `q${seq++}`, correct, created_at: new Date(2026, 2, day, 9, 0, seq).toISOString(), time: 0, subject, topic: "T", difficulty: "medium", mode });

describe("pickDaily", () => {
  const rows = [{ id: "z", source_tag: "daily-math", position: 0 }, { id: "a", source_tag: "practice-math-1", position: 0 }, { id: "b", source_tag: null, position: null }, { id: "y", source_tag: "daily-math", position: 1 }];
  it("goes through the daily bank in order, then practice questions, skipping answered ones", () => {
    const order: string[] = [];
    for (let k = 0; k < 4; k++) order.push(pickDaily(rows, new Set(order), "2026-03-10")!.id);
    expect(order).toEqual(["z", "y", "a", "b"]);
  });
  it("repeats one when everything is answered, and is empty with no questions", () => {
    expect(pickDaily(rows, new Set(["a", "b", "y", "z"]), "2026-03-10")).not.toBeNull();
    expect(pickDaily([], new Set(), "2026-03-10")).toBeNull();
  });
});

describe("daily progress", () => {
  it("tracks today's sections, the streak and the week, and ignores other practice", () => {
    const p = dailyProgress([ans("english", 10), ans("math", 10, "daily", false), ans("math", 9), ans("math", 8), ans("reading", 6), ans("science", 10, "untimed")], now);
    expect([...p.today.keys()]).toEqual(["english", "math"]);
    expect(p.today.get("math")?.correct).toBe(false);
    expect(p.streak).toBe(3);
    expect(p.week.map((d) => d.done)).toEqual([0, 0, 1, 0, 1, 1, 2]);
  });
  it("counts the most sections in one day", () => {
    const list = ["english", "math", "reading", "science"].map((s) => ans(s, 5)).concat(ans("math", 6));
    expect(dailyTotals(list)).toMatchObject({ count: 5, right: 5, sectionsInADay: 4, bySubject: { math: 2, english: 1 } });
    expect(dailyTotals([]).sectionsInADay).toBe(0);
  });
});

describe("quick check", () => {
  const take = (needs: Record<string, number>) => Object.entries(needs).flatMap(([s, n]) => Array.from({ length: n }, (_, k) => ans(s, 10, "diagnostic", k % 2 === 0)));
  it("always ends with a composite, from nothing or from a partial start", () => {
    for (const start of [[], [ans("math", 9)], take({ english: 5, math: 3 }), take({ science: 8 })]) {
      expect(compositeEstimate(sectionEstimates(start))).toBeNull();
      expect(compositeEstimate(sectionEstimates([...start, ...take(quickCheckNeeds(start, false))]))).not.toBeNull();
    }
  });
  it("asks a started student only for what's missing, with Science only if they take it", () => {
    const start = take({ english: 4, reading: 9 });
    expect(quickCheckNeeds(start, false)).toEqual({ english: 1, math: 5, reading: 0, science: 0 });
    expect(quickCheckNeeds(start, true).science).toBe(5);
    expect(quickCheckNeeds(take({ english: 5, math: 5, reading: 5 }), false)).toEqual({ english: 5, math: 5, reading: 5, science: 5 });
  });
});

it("has a week of tips for every section", () => {
  for (const tips of Object.values(DAILY_TIPS)) expect(new Set(tips).size).toBe(7);
});
