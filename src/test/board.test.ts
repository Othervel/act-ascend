import { afterEach, describe, expect, it } from "vitest";
import { HOME, commit, curvesOf, loadBoards, moveView, newBoard, redo, saveBoards, straighten, touches, undo, type Stroke } from "@/lib/board";

const line = (...p: number[]): Stroke => ({ kind: "pen", ink: "ink", p });

describe("whiteboard", () => {
  afterEach(() => localStorage.clear());

  it("undoes and redoes, and drops redo after new ink", () => {
    const b = newBoard();
    const one = line(0, 0, 0.5), two = line(5, 5, 0.5);
    commit(b, [one]);
    commit(b, [one, two]);
    undo(b);
    expect(b.strokes).toEqual([one]);
    redo(b);
    expect(b.strokes).toEqual([one, two]);
    commit(b, []); // Clearing comes back too.
    undo(b);
    expect(b.strokes).toHaveLength(2);
    undo(b); undo(b); undo(b);
    expect(b.strokes).toEqual([]);
    commit(b, [two]);
    expect(b.future).toEqual([]);
  });
  it("draws one path per width, from the first point to the last", () => {
    expect(curvesOf(line(1, 2, 0.5))).toHaveLength(1);
    const even = curvesOf(line(0, 0, 0.5, 10, 0, 0.5, 20, 10, 0.5));
    expect(even).toHaveLength(1);
    expect(even[0]?.d).toMatch(/^M0 0.* 20 10$/);
    const pressed = curvesOf(line(0, 0, 0.1, 10, 0, 1, 20, 10, 1));
    expect(pressed.map((c) => c.width)).toEqual([1.5, 4]);
    expect(pressed[1]?.d).toMatch(/^M5 0/); // Picks up where the thinner part stopped.
  });
  it("erases what a fast swipe crosses and nothing else", () => {
    const s = line(50, 0, 0.5, 50, 100, 0.5);
    expect(touches(s, 0, 50, 200, 50, 5)).toBe(true);
    expect(touches(s, 0, 50, 30, 50, 5)).toBe(false);
    expect(touches(line(10, 10, 0.5), 12, 10, 12, 10, 5)).toBe(true); // A dot.
  });
  it("zooms around the fingers and stops at its limits", () => {
    const v = moveView(HOME, 2, 100, 50);
    expect([(100 - v.x) / v.s, (50 - v.y) / v.s]).toEqual([100, 50]);
    expect(moveView(HOME, 100, 0, 0).s).toBe(5);
    expect(moveView(HOME, 1, 0, 0, 7, -3)).toEqual({ s: 1, x: 7, y: -3 });
  });
  it("levels nearly straight lines only", () => {
    expect(straighten(0, 0, 100, 4)).toEqual([100, 0]);
    expect(straighten(0, 0, 3, 100)).toEqual([0, 100]);
    expect(straighten(0, 0, 100, 40)).toEqual([100, 40]);
  });
  it("keeps the work for the same set and student only", () => {
    const b = newBoard();
    commit(b, [line(1, 1, 0.5)]);
    saveBoards("u1", "set1", new Map([["q1", b], ["q2", newBoard()]]));
    expect([...loadBoards("u1", "set1").keys()]).toEqual(["q1"]);
    expect(loadBoards("u1", "set1").get("q1")?.strokes).toEqual(b.strokes);
    expect(loadBoards("u1", "set2").size).toBe(0);
    expect(loadBoards("u2", "set1").size).toBe(0);
    localStorage.setItem("act-ascend:boards:v1:u1", "{broken");
    expect(loadBoards("u1", "set1").size).toBe(0);
  });
});
