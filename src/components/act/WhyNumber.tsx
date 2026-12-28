import { useMemo } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { whyNumber } from "@/lib/insights";
import type { LearnAttempt } from "@/lib/learning";

const signed = (n: number) => (n > 0 ? `up ${n}` : n < 0 ? `down ${-n}` : "no change");

/** Opens from the composite: what moved it in the last week. */
export function WhyNumber({ learn }: { learn: LearnAttempt[] }) {
  const why = useMemo(() => whyNumber(learn), [learn]);
  if (!why) return null;
  return (
    <Dialog>
      <DialogTrigger asChild><button type="button" className="min-h-11 rounded-full bg-white/10 px-4 text-sm font-semibold transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-lime">Why this number?</button></DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Why {why.now}?</DialogTitle>
          <DialogDescription>{why.before === null ? "This is your first full estimate, so there's nothing to compare it with yet." : `A week ago it was ${why.before}: ${signed(why.now - why.before)}.`} {why.added === 0 ? "You haven't answered anything new since." : `${why.added} new answer${why.added === 1 ? "" : "s"} counted this week.`}</DialogDescription>
        </DialogHeader>
        <ul className="grid gap-2">
          {why.sections.map((s) => (
            <li key={s.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
              <span><span className="font-medium">{s.label}</span><span className="block text-xs text-muted-foreground">{s.answered ? `${s.right} of ${s.answered} right this week` : "Nothing new this week"}{!s.counts && ". Not in the composite"}</span></span>
              <span className="text-right tabular-nums"><b>{s.now}</b><span className="block text-xs text-muted-foreground">{s.before === null ? "new" : signed(s.now - s.before)}</span></span>
            </li>
          ))}
        </ul>
        {why.up.length > 0 && <p className="text-sm"><b>Pulling it up:</b> {why.up.join(", ")}</p>}
        {why.down.length > 0 && <p className="text-sm"><b>Pulling it down:</b> {why.down.join(", ")}</p>}
        <p className="text-xs text-muted-foreground">The composite is the average of English, Math and Reading. New answers count more than old ones, and hard questions count more than easy ones. Repeats only count after a review gap.</p>
      </DialogContent>
    </Dialog>
  );
}
