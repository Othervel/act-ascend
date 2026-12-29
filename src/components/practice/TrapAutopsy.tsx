import { useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MathText } from "@/components/act/MathText";
import { withLetters, wrongReasons } from "@/lib/explain";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

/** After a right answer: match each wrong choice to the reason it's wrong. Uses the explanation the question already has. */
export function TrapAutopsy({ choices, letters, explanation }: { choices: string[]; letters: string[]; explanation: string | null }) {
  const wrong = useMemo(() => wrongReasons(explanation).filter((w) => choices[w.choice] !== undefined), [explanation, choices]);
  const reasons = useMemo(() => wrong.map((w) => ({ w, r: Math.random() })).sort((a, b) => a.r - b.r).map((x) => x.w), [wrong]);
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const [misses, setMisses] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  if (wrong.length < 2) return null;
  if (!open) return <Button variant="secondary" className="mt-4 rounded-full" onClick={() => setOpen(true)}><Search />Trap autopsy: why are the others wrong?</Button>;
  const now = wrong[at];
  const left = reasons.filter((r) => wrong.indexOf(r) >= at);
  function match(c: number) {
    if (!now) return;
    if (c === now.choice) { play("correct"); setMisses([]); setAt(at + 1); }
    else { play("wrong"); setMisses([...misses, c]); setSlips(slips + 1); }
  }
  return (
    <section aria-label="Trap autopsy" className="mt-4 rounded-2xl border border-border p-4">
      <h2 className="font-semibold">Trap autopsy</h2>
      <ul className="mt-2 grid gap-1.5 text-sm">
        {wrong.slice(0, at).map((w) => <li key={w.choice} className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /><span className="min-w-0"><span className="font-bold">{letters[w.choice]}: </span><MathText text={withLetters(w.reason, letters)} /></span></li>)}
      </ul>
      {now ? (
        <>
          <p className="mt-3">What's wrong with <span className="font-bold">{letters[now.choice]}</span>: <MathText text={choices[now.choice]!} /></p>
          <ul className="mt-3 grid gap-2">
            {left.map((r) => {
              const no = misses.includes(r.choice);
              // The letter would give the match away, so a reason that names its own choice says "this".
              return <li key={r.choice}><button type="button" disabled={no} onClick={() => match(r.choice)} className={cn("w-full rounded-2xl px-4 py-3 text-left text-sm transition-colors", no ? "bg-destructive/15 opacity-70" : "bg-secondary hover:bg-border")}><MathText text={withLetters(r.reason.replaceAll(`{${"ABCDE"[r.choice]}}`, "this"), letters)} /></button></li>;
            })}
          </ul>
          <p role="status" className="mt-2 text-sm text-muted-foreground">{misses.length > 0 && "Not that one. Try another."}</p>
        </>
      ) : <p role="status" className="mt-3 text-sm font-semibold">{slips === 0 ? "Clean autopsy. These traps won't get you." : "All matched. Look for these traps next time."}</p>}
    </section>
  );
}
