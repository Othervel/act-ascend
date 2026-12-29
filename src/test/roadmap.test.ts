import { describe, expect, it } from "vitest";
import { buildRoadmap, currentWeek, startingEstimate, taskDate, phaseFor, planWeeks, rankTopics, roadPath, roadStops, taskDetail, taskMinutes, topicSubject, weekDetails, taskSearch } from "@/lib/roadmap";
import { compositeEstimate, sectionEstimates, type LearnAttempt } from "@/lib/learning";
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
    expect(ranked).not.toContain("Data Interpretation");
    expect(rankTopics([], []).slice(0, 4).map(topicSubject)).toEqual(["english", "math", "reading", "english"]);
    expect(rankTopics([], ["science"])[0]).toBe("Data Interpretation");
    expect(topicSubject("Punctuation")).toBe("english");
  });
  it("rotates topics weekly and ends with a full test", () => {
    const plan = buildRoadmap(6, ["A", "B", "C"]);
    expect(plan.filter((t) => t.week === 1).map((t) => t.topic)).toEqual(["A", "B", "A", null]);
    expect(plan.filter((t) => t.week === 2).map((t) => t.topic)).toEqual(["C", "A", "A", null]);
    expect(plan.filter((t) => t.type === "full_test").map((t) => t.week)).toEqual([3, 5]);
    expect(buildRoadmap(4, ["A"]).filter((t) => t.type === "full_test").map((t) => t.week)).toEqual([3]);
    expect(buildRoadmap(1, ["A"]).filter((t) => t.type === "full_test")).toHaveLength(1);
    expect(plan.filter((t) => t.week === 6).map((t) => t.type)).toEqual(["practice", "review"]);
    expect(plan.filter((t) => taskSearch(t).mode === "timed")).toHaveLength(6);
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

describe("plan details", () => {
  it("names the phase for each week", () => {
    expect(phaseFor(1, 1)).toBe("Final week");
    expect(phaseFor(1, 8)).toBe("Foundation");
    expect(phaseFor(1, 3)).toBe("Foundation");
    expect(phaseFor(4, 8)).toBe("Build");
    expect(phaseFor(7, 8)).toBe("Test-ready");
    expect(phaseFor(8, 8)).toBe("Final week");
  });

  it("estimates minutes per task", () => {
    expect(taskMinutes("practice")).toBe(15);
    expect(taskMinutes("review")).toBe(20);
    expect(taskMinutes("full_test")).toBe(125);
  });

  it("themes weeks and steps checkpoints up to the goal", () => {
    const tasks = buildRoadmap(4, ["Algebra", "Punctuation", "Inferences", "Geometry", "Functions", "Main Ideas"]);
    const weeks = weekDetails(tasks, 20, 28);
    expect(weeks.map((w) => w.week)).toEqual([1, 2, 3, 4]);
    expect(weeks[0]?.theme).toBe("Algebra + Punctuation");
    expect(weeks[3]?.theme).toBe("Review and rest");
    const cps = weeks.map((w) => w.checkpoint ?? 0);
    expect(cps.at(-1)).toBe(28);
    expect(cps.every((c, i) => i === 0 || c >= (cps[i - 1] ?? 0))).toBe(true);
    expect(weeks[0]?.minutes).toBe(65);
    expect(weekDetails(tasks, null, 28)[0]?.checkpoint).toBeNull();
    expect(weekDetails(tasks, 20, null)[0]?.checkpoint).toBeNull();
    expect(weekDetails(tasks, 30, 28)[0]?.checkpoint).toBeNull();
  });

  it("explains each task", () => {
    const attempts = [...Array(10)].map((_, i) => ({ topic: "Algebra", correct: i < 4 }));
    const t = { week: 1, type: "practice", topic: "Algebra" };
    expect(taskDetail(t, attempts).why).toBe("You got 4 of 10 right on Algebra.");
    expect(taskDetail(t, []).why).toBe("You haven't tried Algebra yet.");
    expect(taskDetail(t, []).reviewFirst).toEqual({ label: "Study the formulas first", tool: "math" });
    expect(taskDetail({ week: 1, type: "practice", topic: "Punctuation" }, []).reviewFirst?.tool).toBe("grammar");
    expect(taskDetail({ week: 1, type: "practice", topic: "constructor" }, []).reviewFirst).toBeNull();
    expect(taskDetail({ week: 1, type: "practice", topic: "Inferences" }, []).reviewFirst).toBeNull();
    expect(taskDetail({ week: 1, type: "full_test", topic: null }, []).minutes).toBe(125);
  });
});

describe("taskDate", () => {
  it("spaces tasks from the plan start and puts full tests on Saturday", () => {
    const start = new Date(2026, 11, 9); // a Wednesday
    expect(taskDate(start, 1, "practice", 0).getDate()).toBe(9);
    expect(taskDate(start, 1, "review", 2).getDate()).toBe(13);
    expect(taskDate(start, 1, "practice", 9).getDate()).toBe(15);
    expect(taskDate(start, 2, "full_test", 0).getDate()).toBe(19);
    // Test on Thu Dec 17: the full test moves to five days before it, and never before the plan starts.
    expect(taskDate(start, 2, "full_test", 0, "2026-12-17").getDate()).toBe(12);
    expect(taskDate(start, 1, "full_test", 0, "2026-12-12").getDate()).toBe(9);
    // Any start day before a Saturday test leaves at least five days after the last full test.
    for (let n = 6; n <= 60; n++) {
      const s = new Date(2027, 1, 13 - n);
      const plan = buildRoadmap(planWeeks("2027-02-13", s), ["A", "B", "C"]);
      for (const t of plan.filter((x) => x.type === "full_test")) {
        expect((new Date(2027, 1, 13).getTime() - taskDate(s, t.week, t.type, 0, "2027-02-13").getTime()) / 86_400_000).toBeGreaterThanOrEqual(5);
      }
    }
    expect(taskDate(start, 1, "practice", 0, "2026-12-17").getDate()).toBe(9);
  });
});

describe("currentWeek", () => {
  it("counts weeks from the first task and caps at the last week", () => {
    const at = "2026-12-01T00:00:00Z";
    const tasks = [{ week: 1, created_at: at }, { week: 3, created_at: at }];
    expect(currentWeek(tasks, Date.parse("2026-12-03T00:00:00Z"))).toBe(1);
    expect(currentWeek(tasks, Date.parse("2026-12-09T00:00:00Z"))).toBe(2);
    expect(currentWeek(tasks, Date.parse("2027-02-01T00:00:00Z"))).toBe(3);
    expect(currentWeek([], Date.now())).toBe(1);
  });
  it("starts a new week at midnight, whatever time the plan was built", () => {
    const tasks = [{ week: 1, created_at: new Date(2026, 11, 1, 17).toISOString() }, { week: 4, created_at: new Date(2026, 11, 1, 17).toISOString() }];
    expect(currentWeek(tasks, new Date(2026, 11, 7, 23, 59).getTime())).toBe(1);
    expect(currentWeek(tasks, new Date(2026, 11, 8, 0, 1).getTime())).toBe(2);
  });
});

describe("startingEstimate", () => {
  const five = (correct: boolean, created_at: string) => ["english", "math", "reading"].flatMap((subject) => Array.from({ length: 5 }, (_, k): LearnAttempt => ({ question_id: `${subject}${k}${created_at}`, correct, created_at, time: 0, subject, topic: "T", difficulty: "medium" })));
  it("is the dashboard's composite, from answers before the plan began", () => {
    const before = five(false, "2026-11-01T00:00:00Z"), after = five(true, "2026-12-05T00:00:00Z");
    const at = Date.parse("2026-12-01T00:00:00Z");
    expect(startingEstimate([...before, ...after], at)).toBe(compositeEstimate(sectionEstimates(before))!.score);
    expect(startingEstimate(after, at)).toBe(compositeEstimate(sectionEstimates(after))!.score);
    expect(startingEstimate(after.slice(0, 10), at)).toBeNull();
  });
});

describe("checkpoints", () => {
  const tasks = buildRoadmap(4, ["A", "B"]);
  const aims = (start: number, goal: number, week: number, score: number) => weekDetails(tasks, start, goal, false, { week, score }).map((w) => w.checkpoint);
  it("always aims above today's estimate, up to the goal", () => {
    expect(aims(20, 28, 2, 26)).toEqual([22, 27, 27, 28]);
    expect(aims(20, 28, 1, 20)).toEqual([22, 24, 26, 28]);
    expect(aims(30, 28, 1, 26)).toEqual([28, 28, 28, 28]);
  });
  it("stops once the goal is met", () => {
    expect(aims(20, 28, 2, 28)).toEqual([null, null, null, null]);
  });
});
