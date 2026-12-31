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
