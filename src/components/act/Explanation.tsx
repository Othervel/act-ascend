import { Lightbulb } from "lucide-react";
import { MathText } from "@/components/act/MathText";
import { cn } from "@/lib/utils";

/**
 * Renders a worked explanation (see src/content/packs/types.ts for the format):
 * an optional intro, numbered steps ("1. ..."), "Answer: ...", "Why the others are wrong:" with one "X: reason" line per choice,
 * and a closing "Tip: ...". Text without numbered steps (older or admin-written explanations) renders as plain text.
 * Expects choice letters already filled in by withLetters.
 */
export function Explanation({ text, className }: { text: string; className?: string }) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.some((l) => /^\d+\.\s/.test(l))) return <MathText text={text} className={cn("block", className)} />;
  let inOthers = false;
  const out: React.ReactNode[] = [];
  const steps: { n: string; t: string }[] = [];
  const others: { l: string; t: string }[] = [];
  const flush = () => {
    if (steps.length) out.push(
      <ol key={`s${out.length}`} className="space-y-2">
        {steps.splice(0).map((s) => (
          <li key={s.n} className="flex gap-3">
            <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">{s.n}</span>
            <span className="sr-only">Step {s.n}: </span><MathText text={s.t} className="min-w-0" />
          </li>
        ))}
      </ol>,
    );
    if (others.length) out.push(
      <ul key={`o${out.length}`} className="space-y-1.5">
        {others.splice(0).map((o) => (
          <li key={o.l} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs font-bold">{o.l}</span>
            <MathText text={o.t} className="min-w-0" />
          </li>
        ))}
      </ul>,
    );
  };
  for (const line of lines) {
    const step = /^(\d+)\.\s+(.*)$/.exec(line);
    const other = inOthers ? /^([A-K]):\s+(.*)$/.exec(line) : null;
    if (step) { if (others.length) flush(); steps.push({ n: step[1]!, t: step[2]! }); continue; }
    if (other) { others.push({ l: other[1]!, t: other[2]! }); continue; }
    flush();
    if (/^Why the others are wrong:?$/i.test(line)) { inOthers = true; out.push(<p key={`h${out.length}`} className="pt-1 font-semibold">Why the others are wrong</p>); continue; }
    inOthers = false;
    if (line.startsWith("Answer:")) out.push(<p key={`a${out.length}`} className="font-semibold"><MathText text={line} /></p>);
    else if (line.startsWith("Tip:")) out.push(
      <p key={`t${out.length}`} className="flex gap-2 rounded-xl bg-background/70 p-3"><Lightbulb aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /><span className="min-w-0"><span className="sr-only">Tip: </span><MathText text={line.slice(4).trim()} /></span></p>,
    );
    else out.push(<p key={`p${out.length}`}><MathText text={line} /></p>);
  }
  flush();
  return <div className={cn("space-y-3", className)}>{out}</div>;
}
