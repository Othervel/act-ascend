import { useEffect, useReducer, useRef, useState } from "react";
import { Eraser, Highlighter, LocateFixed, Maximize2, Minimize2, PenLine, Redo2, Slash, Trash2, Undo2 } from "lucide-react";
import { figureSize } from "@/config/figure-sizes";
import { HOME, INKS, commit, curvesOf, moveView, neaten, redo, straighten, touches, undo, type Board, type Ink, type Stroke } from "@/lib/board";
import { cn } from "@/lib/utils";

const TOOLS = [
  { id: "pen", label: "Pen", icon: PenLine },
  { id: "highlighter", label: "Highlighter", icon: Highlighter },
  { id: "line", label: "Straight line", icon: Slash },
  { id: "eraser", label: "Eraser", icon: Eraser },
] as const;
type Tool = (typeof TOOLS)[number]["id"];
/** Light theme, dark theme. */
const COLORS: Record<Ink, [string, string]> = { ink: ["#171717", "#f5f5f5"], blue: ["#1d4ed8", "#7cb0ff"], red: ["#dc2626", "#ff8a8a"], green: ["#15803d", "#6ee7a0"] };
const INK_LABEL: Record<Ink, string> = { ink: "Black", blue: "Blue", red: "Red", green: "Green" };
const ERASER = 10;
const DOTS = 24;
/** Hold the pen this still for this long at the end of a shape to neaten it. */
const HOLD_MS = 500, HOLD_PX = 5;
/** The tool and color carry over from one question to the next. */
const last: { tool: Tool; ink: Ink } = { tool: "pen", ink: "ink" };

const dark = () => document.documentElement.classList.contains("dark");
const drawn = new WeakMap<Stroke, { width: number; path: Path2D }[]>();
const pathsOf = (s: Stroke) => curvesOf(s).map((c) => ({ width: c.width, path: new Path2D(c.d) }));

function paint(c: CanvasRenderingContext2D, s: Stroke, night: boolean, paths = pathsOf(s)) {
  c.strokeStyle = COLORS[s.ink][night ? 1 : 0];
  c.globalAlpha = s.kind === "highlighter" ? 0.3 : 1;
  c.lineCap = c.lineJoin = "round";
  for (const { width, path } of paths) { c.lineWidth = width; c.stroke(path); }
  c.globalAlpha = 1;
}

/**
 * Scratch paper to write on with a finger, a mouse or a stylus. Two fingers move and zoom it.
 * Once a stylus has been used, a resting palm no longer draws.
 */
export function Whiteboard({ board, figure, full, onFull, className }: { board: Board; figure?: string | null; full: boolean; onFull: (on: boolean) => void; className?: string }) {
  const [tool, setTool] = useState<Tool>(last.tool);
  const [ink, setInk] = useState<Ink>(last.ink);
  const [, render] = useReducer((n: number) => n + 1, 0);
  const area = useRef<HTMLDivElement>(null);
  const base = useRef<HTMLCanvasElement>(null);
  const live = useRef<HTMLCanvasElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const redraw = useRef(() => {});
  const tools = useRef({ tool, ink });
  tools.current = { tool, ink };
  Object.assign(last, tools.current);

  const act = (f: (b: Board) => void) => { f(board); redraw.current(); render(); };

  // The pen talks to the canvas directly. Going through React for every movement would make the ink trail behind.
  useEffect(() => {
    const box = area.current, under = base.current, over = live.current;
    const c = under?.getContext("2d"), top = over?.getContext("2d");
    if (!box || !under || !over || !c || !top) return;
    let dpr = 1, frame = 0;

    const place = (ctx: CanvasRenderingContext2D) => { const { x, y, s } = board.view; ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * x, dpr * y); };
    const wipe = (ctx: CanvasRenderingContext2D) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, under.width, under.height); place(ctx); };
    const drawAll = () => {
      frame = 0;
      const { x, y, s } = board.view;
      const night = dark();
      wipe(c);
      for (const kind of ["highlighter", "pen"] as const) for (const stroke of board.strokes) {
        if (stroke.kind !== kind) continue;
        let paths = drawn.get(stroke);
        if (!paths) drawn.set(stroke, (paths = pathsOf(stroke)));
        paint(c, stroke, night, paths);
      }
      box.style.backgroundPosition = `${x}px ${y}px`;
      box.style.backgroundSize = `${DOTS * s}px ${DOTS * s}px`;
      if (picture.current) picture.current.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    };
    const soon = () => { frame ||= requestAnimationFrame(drawAll); };
    redraw.current = drawAll;

    const fit = () => {
      dpr = Math.min(3, window.devicePixelRatio || 1);
      for (const el of [under, over]) { el.width = Math.round(box.clientWidth * dpr); el.height = Math.round(box.clientHeight * dpr); }
      drawAll();
    };
    const sized = new ResizeObserver(fit);
    sized.observe(box);
    const themed = new MutationObserver(drawAll);
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const at = (e: { clientX: number; clientY: number }) => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const toBoard = (q: { x: number; y: number }) => ({ x: (q.x - board.view.x) / board.view.s, y: (q.y - board.view.y) / board.view.s });
    const round = (v: number) => Math.round(v * 10) / 10;

    const fingers = new Map<number, { x: number; y: number }>();
    let stroke: Stroke | null = null;
    let before: Stroke[] | null = null; // What was on the board when the eraser went down.
    let spot = { x: 0, y: 0 };
    let drawing: number | null = null;
    let stylus = false, straight = false, moving = false;
    let rough: Stroke | null = null; // The hand-drawn version of a shape that was neatened.
    let hold = 0;
    let rest = { x: 0, y: 0 };

    const showLive = () => { wipe(top); if (stroke) paint(top, stroke, dark()); };
    const settle = () => {
      const neat = stroke && !straight ? neaten(stroke) : null;
      if (!neat) return;
      rough = stroke;
      stroke = neat.stroke;
      straight = neat.shape === "line"; // A line's end still follows the pen.
      showLive();
    };
    const watch = (e: PointerEvent) => { rest = at(e); clearTimeout(hold); hold = window.setTimeout(settle, HOLD_MS); };
    const drop = () => {
      clearTimeout(hold);
      rough = null;
      if (before) { board.strokes = before; before = null; soon(); }
      stroke = null; drawing = null; showLive();
    };
    const erase = (to: { x: number; y: number }) => {
      const kept = board.strokes.filter((s) => !touches(s, spot.x, spot.y, to.x, to.y, ERASER / board.view.s));
      if (kept.length !== board.strokes.length) { board.strokes = kept; soon(); }
      spot = to;
    };
    const pressure = (e: PointerEvent) => (e.pointerType === "pen" && e.pressure > 0 ? e.pressure : 0.5);

    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.pointerType === "touch") {
        if (stylus && drawing !== null) return; // A palm, while the stylus writes.
        fingers.set(e.pointerId, at(e));
        if (fingers.size === 2) { drop(); moving = true; }
        if (stylus || moving) { over.setPointerCapture(e.pointerId); return; }
      } else if (e.pointerType === "pen") {
        stylus = true;
        fingers.clear(); moving = false;
        if (drawing !== null) drop(); // The palm landed first and had begun a line.
      }
      if (drawing !== null) return;
      e.preventDefault();
      over.setPointerCapture(e.pointerId);
      drawing = e.pointerId;
      const q = toBoard(at(e));
      const { tool: t, ink: i } = tools.current;
      if (t === "eraser" || (e.buttons & 32) !== 0) { before = board.strokes; spot = q; erase(q); return; } // 32: a stylus turned to its eraser end.
      straight = t === "line";
      stroke = { kind: t === "highlighter" ? "highlighter" : "pen", ink: i, p: [round(q.x), round(q.y), pressure(e)] };
      if (!straight) watch(e);
      showLive();
    };

    const move = (e: PointerEvent) => {
      if (fingers.has(e.pointerId) && moving) {
        const [a0, b0] = [...fingers.values()];
        fingers.set(e.pointerId, at(e));
        const [a, b] = [...fingers.values()];
        if (!a0 || !b0 || !a || !b) return;
        const from = { x: (a0.x + b0.x) / 2, y: (a0.y + b0.y) / 2 };
        board.view = moveView(board.view, Math.hypot(a.x - b.x, a.y - b.y) / (Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1), from.x, from.y, (a.x + b.x) / 2 - from.x, (a.y + b.y) / 2 - from.y);
        soon();
        return;
      }
      if (e.pointerId !== drawing) return;
      if (before) { erase(toBoard(at(e))); return; }
      if (!stroke || (rough && !straight)) return;
      const p = stroke.p;
      if (!straight && Math.hypot(at(e).x - rest.x, at(e).y - rest.y) > HOLD_PX) watch(e);
      if (straight) {
        const q = toBoard(at(e));
        const [x, y] = straighten(p[0]!, p[1]!, q.x, q.y);
        stroke.p = [p[0]!, p[1]!, 0.5, round(x), round(y), 0.5];
      } else {
        // Screens report the pen more often than they repaint, and those in-between points are what make curves round.
        const all = e.getCoalescedEvents?.() ?? [];
        for (const each of all.length ? all : [e]) {
          const q = toBoard(at(each));
          const x0 = p[p.length - 3]!, y0 = p[p.length - 2]!, w0 = p[p.length - 1]!;
          if (Math.hypot(q.x - x0, q.y - y0) * board.view.s < 1) continue;
          // Eased a little toward the hand, which takes out the shake.
          p.push(round(x0 + (q.x - x0) * 0.65), round(y0 + (q.y - y0) * 0.65), Math.round((w0 + (pressure(each) - w0) * 0.4) * 100) / 100);
        }
      }
      showLive();
    };

    const up = (e: PointerEvent) => {
      if (fingers.delete(e.pointerId) && moving) {
        if (fingers.size === 0) moving = false; // The finger left behind doesn't start a line.
        render();
        return;
      }
      if (e.pointerId !== drawing) return;
      if (e.type === "pointercancel") { drop(); return; }
      drawing = null;
      clearTimeout(hold);
      if (before) {
        const kept = board.strokes, had = before;
        before = null;
        board.strokes = had;
        if (kept.length !== had.length) commit(board, kept);
      } else if (stroke) {
        const q = toBoard(at(e));
        const p = stroke.p;
        if (!straight && !rough && p.length > 3) p.push(round(q.x), round(q.y), p[p.length - 1]!); // Finish exactly where the pen lifted.
        const others = board.strokes;
        if (rough) commit(board, [...others, rough]); // So one undo brings back the hand-drawn version.
        commit(board, [...others, stroke]);
        stroke = rough = null;
      }
      drawAll(); // Before the live line goes, so it never blinks.
      showLive();
      render();
    };

    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !full) return; // Beside the question, scrolling still scrolls the page.
      e.preventDefault();
      const q = at(e);
      board.view = e.ctrlKey ? moveView(board.view, Math.exp(-e.deltaY / 200), q.x, q.y) : moveView(board.view, 1, 0, 0, -e.deltaX, -e.deltaY);
      soon();
      render();
    };
    const still = (e: Event) => e.preventDefault(); // Stops iPhone text selection and the magnifier while writing.

    over.addEventListener("pointerdown", down);
    over.addEventListener("pointermove", move);
    over.addEventListener("pointerup", up);
    over.addEventListener("pointercancel", up);
    over.addEventListener("wheel", wheel, { passive: false });
    over.addEventListener("touchstart", still, { passive: false });
    fit();
    return () => {
      drop();
      cancelAnimationFrame(frame);
      sized.disconnect();
      themed.disconnect();
      over.removeEventListener("pointerdown", down);
      over.removeEventListener("pointermove", move);
      over.removeEventListener("pointerup", up);
      over.removeEventListener("pointercancel", up);
      over.removeEventListener("wheel", wheel);
      over.removeEventListener("touchstart", still);
      redraw.current = () => {};
    };
  }, [board, full]);

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.key.toLowerCase() !== "z" || (e.target as HTMLElement | null)?.closest("input, textarea")) return;
      e.preventDefault();
      (e.shiftKey ? redo : undo)(board);
      redraw.current();
      render();
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [board]);

  const icon = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-35 pointer-coarse:h-11 pointer-coarse:w-11";
  const away = board.view.x !== HOME.x || board.view.y !== HOME.y || board.view.s !== HOME.s;
  return (
    <div role="group" aria-label="Whiteboard" className={cn("flex min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-card", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-1 border-b border-border p-1">
        <div className="flex items-center" role="group" aria-label="Tools">
          {TOOLS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-label={label} title={label} aria-pressed={tool === id} onClick={() => setTool(id)} className={cn(icon, tool === id ? "bg-primary text-primary-foreground" : "hover:bg-secondary")}><Icon className="h-5 w-5" /></button>
          ))}
        </div>
        <div className="flex items-center max-sm:order-last" role="group" aria-label="Color">
          {INKS.map((c) => (
            <button key={c} type="button" aria-label={INK_LABEL[c]} title={INK_LABEL[c]} aria-pressed={ink === c} onClick={() => { setInk(c); if (tool === "eraser") setTool("pen"); }} className="flex h-10 w-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring pointer-coarse:h-11">
              <span className={cn("block h-5 w-5 rounded-full transition-transform dark:hidden", ink === c && "scale-110 ring-2 ring-ring ring-offset-2 ring-offset-card")} style={{ background: COLORS[c][0] }} />
              <span className={cn("hidden h-5 w-5 rounded-full transition-transform dark:block", ink === c && "scale-110 ring-2 ring-ring ring-offset-2 ring-offset-card")} style={{ background: COLORS[c][1] }} />
            </button>
          ))}
        </div>
        <div className="flex items-center">
          <button type="button" aria-label="Undo" title="Undo" disabled={!board.past.length} onClick={() => act(undo)} className={cn(icon, "hover:bg-secondary")}><Undo2 className="h-5 w-5" /></button>
          <button type="button" aria-label="Redo" title="Redo" disabled={!board.future.length} onClick={() => act(redo)} className={cn(icon, "hover:bg-secondary")}><Redo2 className="h-5 w-5" /></button>
          <button type="button" aria-label="Clear the board" title="Clear (undo brings it back)" disabled={!board.strokes.length} onClick={() => act((b) => commit(b, []))} className={cn(icon, "hover:bg-secondary")}><Trash2 className="h-5 w-5" /></button>
          <button type="button" aria-label={full ? "Leave full screen" : "Full screen"} title={full ? "Leave full screen" : "Full screen"} onClick={() => onFull(!full)} className={cn(icon, "hover:bg-secondary max-sm:hidden")}>{full ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}</button>
        </div>
      </div>
      <div ref={area} className="relative min-h-0 flex-1 select-none overflow-hidden [-webkit-touch-callout:none] [background-image:radial-gradient(circle,var(--border)_1.2px,transparent_1.3px)]">
        {figure && <img ref={picture} src={figure} {...figureSize(figure)} alt="Figure for this question" draggable={false} className="pointer-events-none absolute left-3 top-3 h-auto max-h-64 w-auto max-w-[min(20rem,90%)] origin-[-0.75rem_-0.75rem] object-contain opacity-80 dark:invert" />}
        <canvas ref={base} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        <canvas ref={live} role="img" aria-label="Drawing area. Write with a finger, mouse or stylus; two fingers move and zoom." className={cn("absolute inset-0 h-full w-full touch-none", tool === "eraser" ? "cursor-cell" : "cursor-crosshair")} />
        {!board.strokes.length && <p className="pointer-events-none absolute inset-x-3 bottom-3 text-center text-xs text-muted-foreground">Draw a shape and hold still to make it neat.</p>}
        {away && <button type="button" onClick={() => act((b) => { b.view = HOME; })} className="absolute bottom-2 right-2 inline-flex h-10 items-center gap-1.5 rounded-full bg-secondary px-3 text-sm font-medium shadow-sm"><LocateFixed className="h-4 w-4" />Recenter</button>}
      </div>
    </div>
  );
}
