import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TrapAutopsy } from "@/components/practice/TrapAutopsy";
import { PACKS, packQuestions } from "@/content/packs";
import { comeBack, dueCards, markCard } from "@/lib/cards";
import { wrongReasons } from "@/lib/explain";
import { addChanges, changeAdvice, changesOf, twoScores, whyNumber } from "@/lib/insights";
import type { LearnAttempt } from "@/lib/learning";
import { moveRounds } from "@/lib/moves";
import { replayOrder } from "@/lib/replay";
import { speakable } from "@/lib/speak";

afterEach(cleanup);

describe("trap autopsy", () => {
  it("finds a reason for all three wrong choices of every question in the bank", () => {
    for (const p of PACKS) for (const q of packQuestions(p)) {
      const got = wrongReasons(q.explanation).map((r) => "ABCD"[r.choice]);
      expect(got, `${p.id} ${q.key}`).toEqual(["A", "B", "C", "D"].filter((l) => l !== q.answer));
    }
  });
  it("walks through the wrong choices and says when a match is off", () => {
    render(<TrapAutopsy choices={["1", "2", "3"]} letters={["F", "G", "H"]} explanation={"1. Add.\n2. Check.\nAnswer: {B} 2\nWhy the others are wrong:\n{A}: Forgot to carry.\n{C}: Added twice."} />);
    fireEvent.click(screen.getByRole("button", { name: /Trap autopsy/ }));
    fireEvent.click(screen.getByText("Added twice."));
    expect(screen.getByRole("status").textContent).toContain("Not that one");
    fireEvent.click(screen.getByText("Forgot to carry."));
    fireEvent.click(screen.getByRole("button", { name: "Added twice." }));
    expect(screen.getByRole("status").textContent).toContain("All matched");
  });
});

describe("changed answers", () => {
  it("counts switches only", () => {
    expect(changesOf([{ first: 0, selected: 1, correct_index: 1 }, { first: 1, selected: 0, correct_index: 1 }, { first: 2, selected: 3, correct_index: 1 }, { first: 1, selected: 1, correct_index: 1 }, { first: null, selected: null, correct_index: 1 }])).toEqual({ helped: 1, hurt: 1, same: 1 });
    expect(changesOf([{ first: 1, selected: 1, correct_index: 1 }])).toBeNull();
    expect(addChanges([{ helped: 1, hurt: 0, same: 2 }, { helped: 1, hurt: 3, same: 0 }])).toEqual({ helped: 2, hurt: 3, same: 2 });
    expect(changeAdvice({ helped: 6, hurt: 2, same: 0 })).toContain("helps you");
    expect(changeAdvice({ helped: 2, hurt: 6, same: 0 })).toContain("costs you");
    expect(changeAdvice({ helped: 1, hurt: 0, same: 0 })).toContain("shows up after");
  });
});

it("scores a test on the clock and off it", () => {
  const results = [{ id: "a", subject: "math", correct: true, selected: 1 }, { id: "b", subject: "math", correct: false, selected: null }, { id: "c", subject: "math", correct: true, selected: 0 }];
  const both = twoScores(results, new Map([["b", 2], ["c", 3]]), new Map([["a", 1], ["b", 2], ["c", 0]]));
  expect([both.timed.right, both.untimed.right, both.tried]).toEqual([2, 2, 2]);
  expect(twoScores(results, new Map([["b", 2]]), new Map([["b", 2]])).untimed.right).toBe(3);
  expect(results[1]!.correct).toBe(false);
});

it("explains what moved the composite this week", () => {
  const now = Date.parse("2027-01-20T12:00:00Z");
  const rows: LearnAttempt[] = [];
  const add = (days: number, subject: string, topic: string, correct: boolean, n: number) => { for (let k = 0; k < n; k++) rows.push({ question_id: `${subject}${topic}${days}${k}`, correct, created_at: new Date(now - days * 86_400_000 - k * 1000).toISOString(), time: 30, subject, topic, difficulty: "medium" }); };
  for (const s of ["english", "math", "reading"]) { add(20, s, "Old", true, 3); add(20, s, "Old2", false, 3); }
  add(2, "math", "Algebra", true, 6);
  add(1, "english", "Punctuation", false, 3);
  const why = whyNumber(rows, now)!;
  const math = why.sections.find((s) => s.label === "Math")!;
  expect(math.now).toBeGreaterThan(math.before!);
  expect([math.answered, math.right]).toEqual([6, 6]);
  expect(why.up).toEqual(["Algebra"]);
  expect(why.down).toEqual(["Punctuation"]);
  expect(why.added).toBe(9);
  expect(whyNumber(rows.filter((r) => r.subject === "math"), now)).toBeNull();
});

it("never offers two moves from the same topic, and asks each kind once", () => {
  const list = PACKS.filter((p) => p.subject === "math" || p.subject === "english").flatMap((p) => packQuestions(p).map((q) => ({ id: p.id + q.key, subject: p.subject, topic: q.topic, skill: q.skill })));
  for (const subject of ["math", "english"]) {
    const mine = list.filter((q) => q.subject === subject);
    const topicsOf = (s: string) => new Set(mine.filter((q) => q.skill === s).map((q) => q.topic));
    const rounds = moveRounds(mine, 10);
    expect(rounds).toHaveLength(10);
    expect(new Set(rounds.map((r) => r.answer)).size).toBe(10);
    for (const r of rounds) {
      expect(new Set(r.options).size).toBe(4);
      for (const o of r.options) if (o !== r.answer) for (const t of topicsOf(o)) expect(topicsOf(r.answer).has(t)).toBe(false);
    }
  }
});

it("brings missed flashcards back sooner", () => {
  const now = 1_000_000_000_000, day = 86_400_000;
  let log = markCard({}, "b", false, now);
  log = markCard(log, "a", true, now);
  expect(dueCards(["a", "b", "c"], log, now)).toEqual(["b", "c"]);
  expect(dueCards(["a", "b", "c"], log, now + day)).toEqual(["b", "a", "c"]);
  expect(markCard(log, "a", true, now)["a"]).toEqual({ box: 2, due: now + 3 * day });
  expect(comeBack(["a", "b", "c", "d", "e"])).toEqual(["b", "c", "d", "a", "e"]);
  expect(comeBack(["a"])).toEqual(["a"]);
});

it("replays a test in the order it was asked", () => {
  const qs = [{ id: "m1", subject: "math" }, { id: "e2", subject: "english" }, { id: "e1", subject: "english" }];
  const as = [{ question_id: "e1", selected_index: 0, time_spent_sec: 9, created_at: "2" }, { question_id: "e2", selected_index: null, time_spent_sec: 0, created_at: "1" }, { question_id: "m1", selected_index: 1, time_spent_sec: 5, created_at: "3" }];
  expect(replayOrder(qs, as, ["e1", "e2", "m1"]).map((x) => [x.q.id, x.number, x.selected])).toEqual([["e1", 1, 0], ["e2", 2, null], ["m1", 1, 1]]);
  expect(replayOrder(qs, as).map((x) => x.q.id)).toEqual(["e2", "e1", "m1"]);
});

it("reads math in words", () => {
  expect(speakable("[4] What is $\\frac{3}{4}x^2 - \\sqrt{16}$?")).toBe("What is 3 over 4 x squared minus the square root of 16 ?");
  expect(speakable("It costs \\$5 and $x \\leq 2$")).toBe("It costs dollars 5 and x is less than or equal to 2");
  for (const p of PACKS) for (const q of packQuestions(p)) expect(speakable(`${q.question} ${q.choices.join(" ")}`), q.key).not.toMatch(/[\\{}^$]/);
});
