import { afterEach, describe, expect, it } from "vitest";
import { HOME, commit, curvesOf, loadBoards, moveView, neaten, newBoard, redo, saveBoards, straighten, touches, undo, type Stroke } from "@/lib/board";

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

  // A hand's wobble: slow drift plus shake, the same on every run.
  const by = (points: [number, number][], shake = 2) => line(...points.flatMap(([x, y], k) => [x + shake * Math.sin(k * 0.9) + shake * 0.6 * Math.cos(k * 0.31), y + shake * Math.cos(k * 1.3) - shake * 0.6 * Math.sin(k * 0.27), 0.5]));
  const along = (...c: [number, number][]) => c.slice(1).flatMap(([x, y], k): [number, number][] => Array.from({ length: 25 }, (_, t) => [c[k]![0] + ((x - c[k]![0]) * t) / 25, c[k]![1] + ((y - c[k]![1]) * t) / 25]));
  const arc = (rx: number, ry: number, turns = 1, tilt = 0): [number, number][] => Array.from({ length: 90 }, (_, k) => { const a = (k / 89) * turns * 2 * Math.PI, x = rx * Math.cos(a), y = ry * Math.sin(a); return [200 + x * Math.cos(tilt) - y * Math.sin(tilt), 200 + x * Math.sin(tilt) + y * Math.cos(tilt)]; });
  const spots = (s: Stroke | undefined) => [...new Set(Array.from({ length: (s?.p.length ?? 0) / 3 }, (_, k) => `${s!.p[k * 3]},${s!.p[k * 3 + 1]}`))].map((t) => t.split(",").map(Number));

  it("turns rough circles and ovals into true ones, even unfinished or overlapping", () => {
    for (const turns of [0.94, 1, 1.08]) for (const r of [25, 60, 150]) {
      const neat = neaten(by(arc(r, r * 0.93, turns)));
      expect(neat?.shape).toBe("round");
      const from = spots(neat?.stroke).map(([x, y]) => Math.hypot(x! - 200, y! - 200));
      expect(Math.max(...from) - Math.min(...from)).toBeLessThan(r * 0.12);
    }
    for (const tilt of [0, 0.6]) expect(neaten(by(arc(120, 50, 1, tilt)))?.shape).toBe("round");
  });
  it("turns rough boxes into squares and rectangles with square corners", () => {
    const box = spots(neaten(by(along([50, 50], [250, 56], [247, 150], [48, 146], [52, 54])))?.stroke);
    expect(box).toHaveLength(4);
    expect(new Set(box.map((q) => q[0])).size).toBe(2);
    expect(new Set(box.map((q) => q[1])).size).toBe(2);
    const sq = spots(neaten(by(along([50, 50], [150, 52], [148, 145], [51, 148], [50, 55])))?.stroke);
    expect(Math.abs(sq[1]![0]! - sq[0]![0]!) + Math.abs(sq[1]![1]! - sq[0]![1]!)).toBeCloseTo(Math.abs(sq[2]![0]! - sq[1]![0]!) + Math.abs(sq[2]![1]! - sq[1]![1]!), 0);
  });
  it("keeps the corners of triangles, tilted boxes and other shapes, starting anywhere", () => {
    const count = (...c: [number, number][]) => { const n = neaten(by(along(...c))); return n?.shape === "polygon" ? spots(n.stroke).length : n?.shape; };
    expect(count([50, 150], [150, 30], [250, 152], [55, 150])).toBe(3);
    expect(count([150, 150], [250, 150], [50, 30], [50, 150], [145, 150])).toBe(3); // Starts mid-side.
    expect(count([150, 50], [250, 150], [150, 250], [50, 150], [148, 54])).toBe(4);
    expect(count([80, 50], [250, 50], [200, 150], [30, 150], [78, 54])).toBe(4);
    const five = Array.from({ length: 6 }, (_, k): [number, number] => [200 + 110 * Math.sin((k * 2 * Math.PI) / 5), 200 - 110 * Math.cos((k * 2 * Math.PI) / 5)]);
    expect(count(...five)).toBe(5);
    expect(count([50, 50], [120, 50], [120, 180], [250, 180], [250, 250], [50, 250], [50, 54])).toBe(6);
  });
  it("straightens lines and leaves open curves and tiny marks alone", () => {
    const flat = neaten(by(along([20, 100], [260, 104])));
    expect(flat?.shape).toBe("line");
    expect(flat?.stroke.p[1]).toBe(flat?.stroke.p[4]);
    const curve = (f: (x: number) => number) => neaten(by(Array.from({ length: 80 }, (_, k): [number, number] => [40 + k * 3, f(k / 79)])));
    expect(curve((t) => 200 - 640 * t * (1 - t))).toBeNull(); // Parabola.
    expect(curve((t) => 100 + 40 * Math.sin(t * 12))).toBeNull();
    expect(neaten(by(along([10, 10], [18, 14])))).toBeNull();
    expect(neaten(line(5, 5, 0.5))).toBeNull();
  });
});
