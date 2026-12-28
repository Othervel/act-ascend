import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { PassageView } from "@/components/act/PassageView";
import type { QuestionRow } from "@/components/practice/QuestionCard";
import { choiceLetters, subjectLabel } from "@/config/app";
import { figureSize } from "@/config/figure-sizes";
import { focusOnMount } from "@/hooks/focus";
import { cn } from "@/lib/utils";

export type Redo = { q: QuestionRow; number: number; first: number | null };

/** The blank and flagged questions again with no clock, before the score shows. */
export function SecondPass({ items, onDone }: { items: Redo[]; onDone: (picks: Map<string, number | null> | null) => void }) {
  const [at, setAt] = useState(-1);
  const [picks, setPicks] = useState(() => new Map(items.map((x) => [x.q.id, x.first])));
  const blanks = items.filter((x) => x.first === null).length;
  const flagged = items.length - blanks;
  if (at < 0)
    return (
      <Panel className="text-center">
        <h1 ref={focusOnMount} tabIndex={-1} className="display-wide text-3xl outline-none sm:text-4xl">Before you see your score</h1>
        <p className="mx-auto mt-4 max-w-md">Try {[blanks && `the ${blanks === 1 ? "one" : blanks} you left blank`, flagged && `the ${flagged === 1 ? "one" : flagged} you flagged`].filter(Boolean).join(" and ")} again with no clock. You'll get two scores: what you got in time, and what you know without the timer.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button size="lg" className="rounded-full" onClick={() => setAt(0)}>Try {items.length === 1 ? "it" : `all ${items.length}`} untimed</Button>
          <Button size="lg" variant="outline" className="rounded-full" onClick={() => onDone(null)}>Just show my score</Button>
        </div>
      </Panel>
    );
  const { q, number, first } = items[at]!;
  const choices = Array.isArray(q.choices) ? (q.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(q.subject, number, choices.length);
  const sel = picks.get(q.id) ?? null;
  const box = q.subject === "english" ? Number(/^\[(\d+)\]/.exec(q.question_text)?.[1] ?? NaN) : NaN;
  const last = at + 1 >= items.length;
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-semibold">No clock: {at + 1} of {items.length}</h1>
        <Button variant="ghost" className="rounded-full" onClick={() => onDone(picks)}>Stop here and score</Button>
      </div>
      <div className={cn("grid grid-cols-1 gap-4", q.passages && "lg:grid-cols-2")}>
        {q.passages && <PassageView key={q.passage_id} title={q.passages.title} body={q.passages.body} figure={q.passages.figure_url} active={Number.isNaN(box) ? undefined : box} />}
        <Panel key={q.id} ref={focusOnMount} tabIndex={-1} aria-label={`${subjectLabel(q.subject)} question ${number}`} className="min-w-0 outline-none">
          <p className="text-sm text-muted-foreground">{subjectLabel(q.subject)} question {number}. {first === null ? "You left it blank." : `You picked ${letters[first]} on the clock. Keep it or change it.`}</p>
          {q.figure && <img src={q.figure} {...figureSize(q.figure)} alt="Figure for this question" className="mx-auto my-4 max-h-80 w-full max-w-md object-contain dark:invert" />}
          <MathText text={q.question_text} className="mt-3 block text-lg font-medium" />
          <ul className="mt-5 grid gap-2">
            {choices.map((c, k) => <li key={k}><button type="button" aria-pressed={sel === k} onClick={() => setPicks(new Map(picks).set(q.id, k))} className={cn("flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors", sel === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border")}><span className="font-bold">{letters[k]}</span><MathText text={c} /></button></li>)}
          </ul>
          <div className="mt-5 flex justify-between gap-2">
            <Button variant="ghost" className="rounded-full" disabled={at === 0} onClick={() => setAt(at - 1)}>Back</Button>
            <Button className="rounded-full" onClick={() => (last ? onDone(picks) : setAt(at + 1))}>{last ? "See both scores" : <>{sel === null ? "Still not sure" : "Next"}<ArrowRight /></>}</Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
