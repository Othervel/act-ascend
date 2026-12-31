/** The whiteboard's ink: strokes in board coordinates, how they turn into smooth lines, erasing and undo. No canvas or React here. */
export const INKS = ["ink", "blue", "red", "green"] as const;
export type Ink = (typeof INKS)[number];
/** `p` is x, y, pressure for each point, flat so saved boards stay small. */
export type Stroke = { kind: "pen" | "highlighter"; ink: Ink; p: number[] };
export type View = { x: number; y: number; s: number };
/** Strokes are never changed in place, so undo only has to keep the old lists. */
export type Board = { strokes: Stroke[]; past: Stroke[][]; future: Stroke[][]; view: View };

export const HOME: View = { x: 0, y: 0, s: 1 };
export const newBoard = (strokes: Stroke[] = []): Board => ({ strokes, past: [], future: [], view: HOME });

const UNDO = 100;
export function commit(b: Board, strokes: Stroke[]) {
  b.past = [...b.past, b.strokes].slice(-UNDO);
  b.future = [];
  b.strokes = strokes;
}
export function undo(b: Board) {
  const last = b.past.at(-1);
  if (!last) return;
  b.future = [b.strokes, ...b.future];
  b.past = b.past.slice(0, -1);
  b.strokes = last;
}
export function redo(b: Board) {
  const [next, ...rest] = b.future;
  if (!next) return;
  b.past = [...b.past, b.strokes];
  b.future = rest;
  b.strokes = next;
}

const MIN_ZOOM = 0.4, MAX_ZOOM = 5;
/** Zooms by `by` keeping the board under (cx, cy) in place, then slides by (dx, dy). */
export function moveView(v: View, by: number, cx: number, cy: number, dx = 0, dy = 0): View {
  const s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.s * by));
  const k = s / v.s;
  return { s, x: cx - (cx - v.x) * k + dx, y: cy - (cy - v.y) * k + dy };
}

export const widthOf = (kind: Stroke["kind"], pressure: number) => (kind === "highlighter" ? 16 : Math.round((1.2 + pressure * 2.6) * 2) / 2);

export type Curve = { width: number; d: string };
/**
 * A stroke as SVG paths: each point bends the line toward it and the joins sit halfway between points, so there are no corners.
 * Neighbors of one width share a path, which keeps a full board quick to redraw.
 */
export function curvesOf({ kind, p }: Stroke): Curve[] {
  const n = p.length / 3;
  const x = (k: number) => p[k * 3]!, y = (k: number) => p[k * 3 + 1]!;
  const r = (v: number) => Math.round(v * 100) / 100;
  if (n === 0) return [];
  if (n === 1) return [{ width: widthOf(kind, p[2]!), d: `M${r(x(0))} ${r(y(0))}l0.01 0` }];
  const out: Curve[] = [];
  let ax = x(0), ay = y(0);
  for (let k = 0; k < n; k++) {
    const end = k === n - 1;
    const bx = end ? x(k) : (x(k) + x(k + 1)) / 2, by = end ? y(k) : (y(k) + y(k + 1)) / 2;
    const width = widthOf(kind, p[k * 3 + 2]!);
    let run = out.at(-1);
    if (run?.width !== width) out.push((run = { width, d: `M${r(ax)} ${r(ay)}` }));
    run.d += `Q${r(x(k))} ${r(y(k))} ${r(bx)} ${r(by)}`;
    ax = bx; ay = by;
  }
  return out;
}

/** Whether the eraser, dragged from a to b, touches a stroke. Checks segments, so a fast swipe doesn't skip over thin lines. */
export function touches({ kind, p }: Stroke, ax: number, ay: number, bx: number, by: number, radius: number) {
  const reach = radius + widthOf(kind, 0.5) / 2;
  const n = p.length / 3;
  for (let k = 0; k < n; k++) {
    const j = Math.min(k + 1, n - 1);
    if (segments(ax, ay, bx, by, p[k * 3]!, p[k * 3 + 1]!, p[j * 3]!, p[j * 3 + 1]!) <= reach) return true;
  }
  return false;
}
function toSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}
function segments(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number) {
  const side = (px: number, py: number, qx: number, qy: number, rx: number, ry: number) => Math.sign((qx - px) * (ry - py) - (qy - py) * (rx - px));
  if (side(ax, ay, bx, by, cx, cy) * side(ax, ay, bx, by, dx, dy) < 0 && side(cx, cy, dx, dy, ax, ay) * side(cx, cy, dx, dy, bx, by) < 0) return 0;
  return Math.min(toSegment(ax, ay, cx, cy, dx, dy), toSegment(bx, by, cx, cy, dx, dy), toSegment(cx, cy, ax, ay, bx, by), toSegment(dx, dy, ax, ay, bx, by));
}

/** The end of a straight line, made exactly level or upright when it's within about 4 degrees. */
export function straighten(ax: number, ay: number, bx: number, by: number): [number, number] {
  const w = Math.abs(bx - ax), h = Math.abs(by - ay);
  return h < w * 0.07 ? [bx, ay] : w < h * 0.07 ? [ax, by] : [bx, by];
}

// ---- neat shapes

type Pt = readonly [number, number];
const gap = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const mean = (list: readonly number[]) => list.reduce((n, v) => n + v, 0) / list.length;
const awayFrom = (q: Pt, a: Pt, b: Pt) => toSegment(q[0], q[1], a[0], a[1], b[0], b[1]);
/** The turn that brings an angle level or upright when it's nearly there. */
const nearSquare = (angle: number, within: number) => { const r = Math.round(angle / (Math.PI / 2)) * (Math.PI / 2); return Math.abs(angle - r) < within ? r : angle; };

/** Points an equal distance apart, so slow parts of a line don't count for more. */
function evenly(pts: readonly Pt[], count: number): Pt[] {
  const total = pts.slice(1).reduce((n, q, k) => n + gap(pts[k]!, q), 0);
  const step = total / (count - 1);
  const out: Pt[] = [pts[0]!];
  let from = pts[0]!, need = step;
  for (let k = 1; k < pts.length && out.length < count - 1;) {
    const d = gap(from, pts[k]!);
    if (d < need) { need -= d; from = pts[k++]!; continue; }
    const t = need / d;
    from = [from[0] + (pts[k]![0] - from[0]) * t, from[1] + (pts[k]![1] - from[1]) * t];
    out.push(from);
    need = step;
  }
  return [...out, pts.at(-1)!];
}
/** Ramer-Douglas-Peucker: only the points a line can't do without, which are its corners. */
function corners(pts: readonly Pt[], slack: number): Pt[] {
  const a = pts[0]!, b = pts.at(-1)!;
  let far = 0, at = 0;
  pts.forEach((q, k) => { const d = awayFrom(q, a, b); if (d > far) { far = d; at = k; } });
  return far <= slack ? [a, b] : [...corners(pts.slice(0, at + 1), slack).slice(0, -1), ...corners(pts.slice(at), slack)];
}

function ellipse(loop: readonly Pt[]) {
  const mx = mean(loop.map((q) => q[0])), my = mean(loop.map((q) => q[1]));
  const xx = mean(loop.map((q) => (q[0] - mx) ** 2)), yy = mean(loop.map((q) => (q[1] - my) ** 2)), xy = mean(loop.map((q) => (q[0] - mx) * (q[1] - my)));
  const turn = nearSquare(Math.atan2(2 * xy, xx - yy) / 2, 0.2);
  const cos = Math.cos(turn), sin = Math.sin(turn);
  const u = loop.map((q) => (q[0] - mx) * cos + (q[1] - my) * sin), v = loop.map((q) => (q[1] - my) * cos - (q[0] - mx) * sin);
  const mid = (l: number[]) => (Math.max(...l) + Math.min(...l)) / 2, half = (l: number[]) => (Math.max(...l) - Math.min(...l)) / 2;
  const cu = mid(u), cv = mid(v);
  let a = half(u), b = half(v);
  if (Math.min(a, b) / Math.max(a, b) > 0.82) a = b = (a + b) / 2; // Meant as a circle.
  const off = mean(u.map((x, k) => Math.abs(Math.hypot((x - cu) / a, (v[k]! - cv) / b) - 1))) * ((a + b) / 2);
  const pts = Array.from({ length: 65 }, (_, k): Pt => {
    const x = cu + a * Math.cos((k / 32) * Math.PI), y = cv + b * Math.sin((k / 32) * Math.PI);
    return [mx + x * cos - y * sin, my + x * sin + y * cos];
  });
  return { off, pts };
}

function polygon(loop: readonly Pt[], size: number) {
  // Starting at the point farthest out means starting on a corner.
  const c: Pt = [mean(loop.map((q) => q[0])), mean(loop.map((q) => q[1]))];
  const at = loop.reduce((best, q, k) => (gap(q, c) > gap(loop[best]!, c) ? k : best), 0);
  const round = [...loop.slice(at), ...loop.slice(0, at)];
  let v = corners([...round, round[0]!], size * 0.055).slice(0, -1);
  v = v.filter((q, k) => gap(q, v[(k + 1) % v.length]!) > size * 0.08);
  const angle = (k: number) => { const q = v[k]!, a = v.at(k - 1)!, b = v[(k + 1) % v.length]!; return Math.acos(Math.max(-1, Math.min(1, ((a[0] - q[0]) * (b[0] - q[0]) + (a[1] - q[1]) * (b[1] - q[1])) / (gap(a, q) * gap(b, q) || 1)))); };
  v = v.filter((_, k) => angle(k) < 2.7); // About 155 degrees: a wobble, not a corner.
  if (v.length < 3) return null;
  const off = mean(loop.map((q) => Math.min(...v.map((a, k) => awayFrom(q, a, v[(k + 1) % v.length]!)))));
  if (v.length === 4 && v.every((_, k) => Math.abs(angle(k) - Math.PI / 2) < 0.35)) {
    const side = (k: number) => gap(v[k]!, v[(k + 1) % 4]!);
    let w = (side(0) + side(2)) / 2, h = (side(1) + side(3)) / 2;
    if (Math.min(w, h) / Math.max(w, h) > 0.88) w = h = (w + h) / 2; // Meant as a square.
    // Opposite sides averaged, so one crooked side doesn't tilt the whole thing.
    const turn = nearSquare(Math.atan2(v[1]![1] - v[0]![1] + v[2]![1] - v[3]![1], v[1]![0] - v[0]![0] + v[2]![0] - v[3]![0]), 0.16);
    const across = Math.sign((v[1]![0] - v[0]![0]) * (v[2]![1] - v[1]![1]) - (v[1]![1] - v[0]![1]) * (v[2]![0] - v[1]![0]));
    const m: Pt = [mean(v.map((q) => q[0])), mean(v.map((q) => q[1]))];
    const cos = Math.cos(turn), sin = Math.sin(turn);
    v = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]): Pt => { const x = (i * w) / 2, y = (j * across * h) / 2; return [m[0] + x * cos - y * sin, m[1] + x * sin + y * cos]; });
  } else {
    const flat = v.map((q) => [...q] as [number, number]);
    flat.forEach((q, k) => {
      const n = flat[(k + 1) % flat.length]!;
      const [x, y] = straighten(q[0], q[1], n[0], n[1]);
      if (y !== n[1]) q[1] = n[1] = (q[1] + n[1]) / 2;
      else if (x !== n[0]) q[0] = n[0] = (q[0] + n[0]) / 2;
    });
    v = flat;
  }
  return { off, corners: v.length, pts: [...v, v[0]!].flatMap((q): Pt[] => [q, q]) }; // Each corner twice keeps curvesOf from rounding it.
}

/**
 * The neat version of a hand-drawn line, circle, oval, triangle, rectangle or other closed shape.
 * Null when it isn't clearly one of those, so writing and open curves such as parabolas are left alone.
 */
export function neaten(s: Stroke): { shape: "line" | "round" | "polygon"; stroke: Stroke } | null {
  const raw = Array.from({ length: s.p.length / 3 }, (_, k): Pt => [s.p[k * 3]!, s.p[k * 3 + 1]!]);
  const press = mean(raw.map((_, k) => s.p[k * 3 + 2]!));
  const size = raw.length < 3 ? 0 : Math.hypot(Math.max(...raw.map((q) => q[0])) - Math.min(...raw.map((q) => q[0])), Math.max(...raw.map((q) => q[1])) - Math.min(...raw.map((q) => q[1])));
  if (size < 24) return null;
  const made = (shape: "line" | "round" | "polygon", pts: readonly Pt[]) => ({ shape, stroke: { ...s, p: pts.flatMap(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10, press]) } });
  const pts = evenly(raw, 96);
  const a = pts[0]!, b = pts.at(-1)!;
  if (gap(a, b) > size * 0.9 && Math.max(...pts.map((q) => awayFrom(q, a, b))) < size * 0.06) return made("line", [a, straighten(a[0], a[1], b[0], b[1])]);

  // The ends rarely meet: cut where the start and finish come closest, which drops any overlap.
  let i = 0, j = pts.length - 1;
  for (let x = 0; x < 20; x++) for (let y = pts.length - 20; y < pts.length; y++) if (gap(pts[x]!, pts[y]!) < gap(pts[i]!, pts[j]!)) { i = x; j = y; }
  if (gap(pts[i]!, pts[j]!) > size * 0.2) return null;
  const loop = evenly([...pts.slice(i, j + 1), pts[i]!], 97).slice(0, -1);
  const oval = ellipse(loop), poly = polygon(loop, size);
  // Enough corners would trace a circle too, so shapes with many have to fit far better than the oval does.
  if (poly && poly.off < size * 0.03 && poly.off < oval.off * (poly.corners <= 4 ? 0.8 : 0.4)) return made("polygon", poly.pts);
  return oval.off < size * 0.05 ? made("round", oval.pts) : null;
}

// ---- kept on this device, for the set being worked on

const key = (userId: string) => `act-ascend:boards:v1:${userId}`;
export function loadBoards(userId: string, sessionId: string): Map<string, Board> {
  try {
    const saved = JSON.parse(localStorage.getItem(key(userId)) ?? "null") as { set: string; boards: Record<string, Stroke[]> } | null;
    if (saved?.set === sessionId) return new Map(Object.entries(saved.boards).map(([id, strokes]) => [id, newBoard(strokes)]));
  } catch { /* No storage, or nothing readable in it: start blank. */ }
  return new Map();
}
export function saveBoards(userId: string, sessionId: string, boards: ReadonlyMap<string, Board>) {
  const drawn = [...boards].filter(([, b]) => b.strokes.length || b.past.length);
  if (!drawn.length) return; // An untouched set doesn't replace the last one's work.
  try { localStorage.setItem(key(userId), JSON.stringify({ set: sessionId, boards: Object.fromEntries(drawn.map(([id, b]) => [id, b.strokes])) })); } catch { /* Full or blocked: the work still lasts while the page is open. */ }
}
