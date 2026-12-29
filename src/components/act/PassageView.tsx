import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Eraser, Highlighter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/act/ui";
import { figureSize } from "@/config/figure-sizes";
import { addRange, parsePassage, pieces, type Range } from "@/lib/passage";
import { cn } from "@/lib/utils";

type Pending = [para: number, start: number, end: number][];

/** Character offset of (node, offset) inside a paragraph, counting only real text (box numbers are CSS, so they don't count). */
function offsetIn(para: Element, node: Node, offset: number) {
  const r = document.createRange();
  r.selectNodeContents(para);
  r.setEnd(node, offset);
  return r.toString().length;
}

/**
 * A passage with numbered paragraphs, ACT English underlined boxes (the active one lit up) and a highlighter.
 * Highlights last while the passage is on screen and clear when the student moves on.
 * shortcut: passage text renders as plain text (no $math$); switch to MathText pieces if a science passage needs formulas.
 */
export function PassageView({ title, body, figure, active }: { title: string; body: string; figure?: string | null; active?: number | undefined }) {
  const paras = useMemo(() => parsePassage(body), [body]);
  const [marks, setMarks] = useState<Record<number, Range[]>>({});
  const [pending, setPending] = useState<Pending>([]);
  const root = useRef<HTMLDivElement>(null);

  // Remember the selection as it changes: on phones, tapping the button can clear it first.
  useEffect(() => {
    const onChange = () => {
      const sel = document.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0 || !root.current) return;
      const range = sel.getRangeAt(0);
      const paraOf = (n: Node) => (n instanceof Element ? n : n.parentElement)?.closest<HTMLElement>("[data-para]");
      const a = paraOf(range.startContainer), b = paraOf(range.endContainer);
      if (!a || !b || !root.current.contains(a) || !root.current.contains(b)) return;
      const ia = Number(a.dataset["para"]), ib = Number(b.dataset["para"]);
      const els = [...root.current.querySelectorAll<HTMLElement>("[data-para]")];
      const out: Pending = [];
      for (let p = ia; p <= ib; p++) {
        const el = els[p];
        if (!el) continue;
        const len = el.textContent?.length ?? 0;
        out.push([p, p === ia ? offsetIn(el, range.startContainer, range.startOffset) : 0, p === ib ? offsetIn(el, range.endContainer, range.endOffset) : len]);
      }
      setPending(out.filter(([, s, e]) => e > s));
    };
    document.addEventListener("selectionchange", onChange);
    return () => document.removeEventListener("selectionchange", onChange);
  }, []);

  useEffect(() => {
    if (active === undefined) return;
    root.current?.querySelector(`[data-box="${active}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active]);

  const highlight = () => {
    setMarks((m) => {
      const next = { ...m };
      for (const [p, s, e] of pending) next[p] = addRange(next[p] ?? [], [s, e]);
      return next;
    });
    setPending([]);
    document.getSelection()?.removeAllRanges();
  };
  const remove = (p: number, k: number) => setMarks((m) => ({ ...m, [p]: (m[p] ?? []).filter((_, j) => j !== k) }));
  const any = Object.values(marks).some((r) => r.length > 0);

  return (
    <Panel tabIndex={0} aria-label={`Passage: ${title}`} className="max-h-[70vh] overflow-auto p-0 outline-ring focus-visible:outline-2 sm:p-0">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-card/95 px-5 pb-3 pt-5 backdrop-blur sm:px-6">
        <h2 className="font-semibold">{title}</h2>
        <div className="flex gap-1">
          <Button size="sm" variant="secondary" className="rounded-full" disabled={pending.length === 0} onMouseDown={(e) => e.preventDefault()} onClick={highlight}><Highlighter />Highlight</Button>
          {any && <Button size="sm" variant="ghost" className="rounded-full" onClick={() => setMarks({})}><Eraser />Clear</Button>}
        </div>
      </div>
      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
      {figure && <img src={figure} {...figureSize(figure)} alt={`Figures and tables for ${title}`} className="mx-auto mb-4 max-h-[34rem] max-w-full object-contain dark:invert" />}
      <div ref={root} className="grid gap-4 leading-relaxed">
        {paras.map((tokens, p) => {
          const ranges = marks[p] ?? [];
          let offset = 0;
          return (
            <div key={p} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2">
              <span aria-hidden className="select-none pt-0.5 text-right text-xs font-semibold text-muted-foreground">{p + 1}</span>
              <p data-para={p}>
                {tokens.map((t, k) => {
                  const start = offset;
                  offset += t.text.length;
                  const n = "marker" in t ? t.marker : t.box;
                  const box = n !== undefined && <span data-box={n} role="img" aria-label={`Question ${n}`} className={cn("mx-0.5 inline-flex h-5 min-w-5 select-none items-center justify-center rounded border px-1 align-text-bottom text-[11px] font-bold leading-none before:content-[attr(data-n)]", n === active ? "border-primary bg-primary text-primary-foreground" : "border-foreground/40")} data-n={n} />;
                  const text = pieces(t.text, start, ranges).map((x, j) =>
                    x.hl < 0 ? <Fragment key={j}>{x.text}</Fragment> : <mark key={j} title="Tap to remove highlight" onClick={() => remove(p, x.hl)} className="cursor-pointer rounded-sm bg-yellow-200 text-foreground dark:bg-yellow-500/40">{x.text}</mark>,
                  );
                  if ("marker" in t) return <Fragment key={k}>{box}</Fragment>;
                  if (t.box === undefined) return <Fragment key={k}>{text}</Fragment>;
                  return <Fragment key={k}>{box}<span className={cn("underline decoration-2 underline-offset-4", t.box === active && "bg-lime text-accent-foreground")}>{text}</span></Fragment>;
                })}
              </p>
            </div>
          );
        })}
      </div>
      </div>
    </Panel>
  );
}
