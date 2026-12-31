import { describe, expect, it } from "vitest";
import { TOPICS } from "@/config/app";
import { hasStudyGuide } from "@/components/act/StudyGuide";
import { planFromGuide } from "@/lib/guide";
import { rankTopics, taskDate, taskSearch } from "@/lib/roadmap";

const now = new Date(2026, 11, 29, 23, 0); // A Tuesday.
const ranked = rankTopics([{ topic: "Geometry", correct: false }], ["science"]);
const plan = (text: string, weeks = 4) => planFromGuide(text, { weeks, ranked, now });
const brief = (text: string, weeks?: number) => plan(text, weeks).tasks.map((t) => [t.week, t.title, t.topic, t.type]);
const on = (t: { week: number; type: string; title: string }, test?: string) => { const d = taskDate(now, t.week, t.type, 0, test, t.title); return `${d.getMonth() + 1}/${d.getDate()}`; };

describe("study guide", () => {
  it("follows week headings, bullets and ranges", () => {
    expect(brief("ACT plan from Ms. Lee\nWeek 1 (Jan 5-9): Commas and semicolons\n- Read chapter 3\n**Week 2-3**\n1. algebra, geometry\n[ ] Review mistakes")).toEqual([
      [1, "Commas and semicolons", "Punctuation", "practice"],
      [1, "Read chapter 3", null, "own"],
      [1, "Review missed questions", null, "review"],
      ...[2, 3].flatMap((w) => [
        [w, "Practice Algebra (10 questions)", "Algebra", "practice"],
        [w, "Practice Geometry (10 questions)", "Geometry", "practice"],
        [w, "Review mistakes", null, "review"],
      ]),
    ]);
  });
  it("repeats a weekly routine until the test, on the days it names", () => {
    const p = plan("Mon/Wed: math\nSaturday - full practice test", 3);
    expect(p.weeks).toBe(3);
    const first = p.tasks.filter((t) => t.week === 1);
    expect(first.map((t) => t.title)).toEqual(["Monday: math", "Wednesday: math", "Saturday: full practice test", "Review missed questions"]);
    expect(first[0]?.topic).toBe("Geometry"); // The weakest math topic.
    expect(first.slice(0, 3).map((t) => on(t))).toEqual(["1/4", "12/30", "1/2"]);
    expect(plan("Monday to Friday: grammar", 1).tasks).toHaveLength(6);
  });
  it("starts a new week when the days start over", () => {
    expect(plan("Monday: commas\nFriday: algebra\nMonday: trig").tasks.filter((t) => t.type === "practice").map((t) => t.week)).toEqual([1, 1, 2]);
  });
  it("reads numbered days and dates, across the new year, and drops dates gone by", () => {
    const days = plan("Day 1: vocab\nDay 9: inferences").tasks.filter((t) => t.type === "practice");
    expect(days.map((t) => [t.week, on(t)])).toEqual([[1, "12/29"], [2, "1/6"]]);
    const dates = plan("Dec 20: commas\nDec 29: fractions\n1/12 - timed algebra");
    expect(dates.past).toBe(1);
    const kept = dates.tasks.filter((t) => t.type === "practice");
    expect(kept.map((t) => [t.week, on(t)])).toEqual([[1, "12/29"], [3, "1/12"]]);
    expect(kept.map((t) => taskSearch(t).mode)).toEqual(["untimed", "timed"]);
    expect(dates.tasks.filter((t) => t.week === 2).map((t) => t.type)).toEqual(["review"]);
    expect(plan("Dec 1: commas").kind).toBe("none");
  });
  it("never puts a guide's task on or after test day", () => {
    expect(on({ week: 1, type: "full_test", title: "Jan 2: mock ACT" }, "2027-01-04")).toBe("1/2");
    expect(on({ week: 2, type: "practice", title: "Monday: math" }, "2027-01-08")).toBe("1/7");
  });
  it("fits every topic of a plain list in, however short the time", () => {
    const list = Object.values(TOPICS).flat().join("\n");
    for (const weeks of [1, 2, 4, 12]) expect(new Set(plan(list, weeks).tasks.map((t) => t.topic).filter(Boolean))).toEqual(new Set(Object.values(TOPICS).flat()));
    const one = plan("Things to know\nCommas", 4);
    expect([one.kind, one.unmatched]).toEqual(["topics", 1]);
    expect(one.tasks.filter((t) => t.week === 1 && t.type === "practice")).toHaveLength(2); // One set and one timed set, not the same set twice.
    expect(new Set(plan("Science").tasks.map((t) => t.topic).filter(Boolean)).size).toBe(4);
  });
  it("keeps a detailed list's own lines, in order, under its section headings", () => {
    const text = "1. ACT Math\n\n* FOIL\n* Slope Calculation\n* Triangle Inequality\n* Equation of a Circle\n* Something Unheard Of\n* Unit Circle\n* Weakest Topics Review\n* Full Timed ACT Math Practice\n\n2. ACT English\n\n* Commas\n* Verb Tense\n* Sequence and Time Transitions\n* Main Purpose\n\n4. ACT Science (Optional)\n\n* Interpreting Bar Graphs";
    const p = plan(text, 2);
    const guide = p.tasks.filter((t) => t.week === 1 && t.type === "practice");
    expect(guide.map((t) => t.title)).toEqual(["Algebra: FOIL, Slope Calculation", "Geometry: Triangle Inequality, Equation of a Circle, Something Unheard Of", "Trigonometry: Unit Circle", "Full Timed ACT Math Practice", "Punctuation: Commas", "Grammar and Usage: Verb Tense", "Organization: Sequence and Time Transitions", "Rhetorical Skills: Main Purpose"]);
    expect(taskSearch(guide[3]!)).toMatchObject({ subject: "math", topic: "all", count: 45, mode: "timed" });
    expect([p.unmatched, p.skippedScience]).toEqual([0, true]);
    const taking = planFromGuide(text, { weeks: 2, ranked, science: true, now });
    expect([taking.skippedScience, taking.tasks.some((t) => t.title === "Data Interpretation: Interpreting Bar Graphs")]).toEqual([false, true]);
  });
  it("finds nothing in text with no ACT topics", () => {
    expect(plan("").kind).toBe("none");
    expect(plan("Buy milk\nCall grandma").kind).toBe("none");
    expect(plan("SAT math is different").kind).toBe("topics"); // "SAT" isn't Saturday.
  });
  it("shows only to accounts switched on for testing", () => {
    expect(hasStudyGuide({ app_metadata: { study_guide: true } })).toBe(true);
    expect(hasStudyGuide({ app_metadata: {} })).toBe(false);
  });
});
