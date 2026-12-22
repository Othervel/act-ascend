import { beforeEach, expect, it } from "vitest";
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
