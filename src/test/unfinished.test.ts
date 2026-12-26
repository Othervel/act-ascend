import { beforeEach, expect, it, vi } from "vitest";
import { dropUnfinished, findUnfinished, saveUnfinished, unfinishedSets, type Unfinished } from "@/lib/unfinished";

const set = (topic: string, at = Date.now()): Unfinished => ({
  s: { subject: "math", topic, difficulty: "mixed", count: 10, mode: "untimed" },
  ids: ["a", "b"], pool: [], i: 1, floor: 0, combo: 0, followUps: 0, sessionId: null, entries: {}, left: {}, answered: 1, at,
});
beforeEach(() => { for (const u of ["u1", "u2"]) for (const x of unfinishedSets(u)) dropUnfinished(u, x.s); });

it("finds a set by its settings, for that student only", () => {
  saveUnfinished("u1", set("Algebra"));
  expect(findUnfinished("u1", set("Algebra").s)?.i).toBe(1);
  expect(findUnfinished("u1", set("Geometry").s)).toBeUndefined();
  expect(unfinishedSets("u2")).toEqual([]);
});
it("replaces the same set, keeps the newest three and forgets old ones", () => {
  saveUnfinished("u1", set("A"));
  saveUnfinished("u1", { ...set("A"), i: 5 });
  expect(unfinishedSets("u1").map((u) => u.i)).toEqual([5]);
  for (const t of ["B", "C", "D"]) saveUnfinished("u1", set(t));
  expect(unfinishedSets("u1").map((u) => u.s.topic)).toEqual(["D", "C", "B"]);
  saveUnfinished("u2", set("Old", Date.now() - 15 * 86_400_000));
  expect(unfinishedSets("u2")).toEqual([]);
});

it("keeps a half-done full test however many drills follow, and however long it waits", () => {
  const full = { ...set("all", Date.now() - 30 * 86_400_000), s: { subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: "full_test" } };
  saveUnfinished("u1", full);
  for (const t of ["A", "B", "C", "D"]) saveUnfinished("u1", set(t));
  expect(unfinishedSets("u1").map((u) => u.s.topic)).toEqual(["D", "C", "B", "all"]);
  expect(findUnfinished("u1", full.s)).toBeDefined();
});
it("forgets today's set and due reviews once the day is over", () => {
  // Saving drops anything out of date, so the clock has to sit on that evening.
  vi.useFakeTimers({ now: new Date(2026, 2, 10, 23, 0) });
  for (const mode of ["smart", "review"]) saveUnfinished("u1", { ...set("all"), s: { ...set("all").s, mode } });
  expect(unfinishedSets("u1", Date.now() + 30 * 60_000)).toHaveLength(2);
  expect(unfinishedSets("u1", Date.now() + 2 * 3_600_000)).toEqual([]);
  vi.useRealTimers();
});
it("keeps a finished or removed set gone when another tab saves it again", () => {
  const a = { ...set("A"), sessionId: "s-a" };
  saveUnfinished("u1", a);
  dropUnfinished("u1", a.s);
  saveUnfinished("u1", { ...a, answered: 2 });
  expect(unfinishedSets("u1")).toEqual([]);
  saveUnfinished("u1", { ...a, sessionId: "s-b" }); // A new set with the same settings is fine.
  expect(unfinishedSets("u1").map((u) => u.sessionId)).toEqual(["s-b"]);
});
