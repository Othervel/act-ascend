import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { ArrowRight, Check, Shapes, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { APP_NAME } from "@/config/app";
import { figureSize } from "@/config/figure-sizes";
import { focusOnMount } from "@/hooks/focus";
import { moveRounds } from "@/lib/moves";
import { sentenceAround } from "@/lib/passage";
import { allRows, EVERYDAY } from "@/lib/queries";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const ROUNDS = 10;
const DESCRIPTION = "Don't solve it. Just say what kind of problem it is.";
type Section = "math" | "english";

export const Route = createFileRoute("/_authenticated/moves")({
  head: () => ({ meta: [{ title: `Name That Move — ${APP_NAME}` }, { name: "description", content: DESCRIPTION }] }),
  component: Moves,
});

function Moves() {
  const [section, setSection] = useState<Section>("math");
  const [game, setGame] = useState(0);
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle title="Name That Move" icon={Shapes} subtitle={DESCRIPTION} />
      <div className="mb-4"><PillTabs label="Section" value={section} onChange={setSection} options={[{ value: "math", label: "Math" }, { value: "english", label: "English" }]} /></div>
      <Game key={`${section}:${game}`} section={section} onAgain={() => setGame(game + 1)} />
    </div>
  );
}

function Game({ section, onAgain }: { section: Section; onAgain: () => void }) {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const start = useRef(Date.now());
  const [seconds, setSeconds] = useState(0);
  const rows = useQuery({
    queryKey: ["moves", section],
    staleTime: Infinity,
    queryFn: () => allRows((from, to) => supabase.from("questions").select("id, subject, topic, skill, question_text, figure, passages(body)").eq("subject", section).or(EVERYDAY).order("id").range(from, to)),
  });
  // Drawn once per game, when the questions arrive.
  const deal = useRef<ReturnType<typeof rounds> | null>(null);
  if (rows.data && !deal.current) { deal.current = rounds(rows.data); start.current = Date.now(); }
  if (rows.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (rows.isError) return <Panel className="grid justify-items-start gap-3"><p>Couldn't load the questions.</p><Button variant="secondary" className="rounded-full" onClick={() => void rows.refetch()}>Try again</Button></Panel>;
  const list = deal.current ?? [];
  if (list.length === 0) return <EmptyState icon={Shapes} title="Not enough questions yet" body="Try the other section." />;
  const r = list[at];
  if (!r)
    return (
      <Panel className="text-center">
        <h2 ref={focusOnMount} tabIndex={-1} className="display-wide text-4xl outline-none">{right} of {list.length}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">In {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}. {right >= list.length * 0.8 ? "You know how to start. That's half of every problem." : "Knowing the kind of problem tells you the first step. Another round will help."}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2"><Button className="rounded-full" onClick={onAgain}>Play again</Button><Button asChild variant="outline" className="rounded-full"><Link to="/practice">Back to Practice</Link></Button></div>
      </Panel>
    );
  const s = r.sentence;
  function choose(o: string) {
    if (pick !== null) return;
    setPick(o);
    if (o === r!.answer) { setRight(right + 1); play("correct"); } else play("wrong");
  }
  function next() {
    if (at + 1 >= list.length) setSeconds(Math.round((Date.now() - start.current) / 1000));
    setAt(at + 1);
    setPick(null);
  }
  return (
    <Panel key={r.q.id} ref={focusOnMount} tabIndex={-1} aria-label={`Round ${at + 1}`} className="outline-none">
      <p className="text-sm text-muted-foreground tabular-nums">{at + 1} of {list.length}, {right} right</p>
      {r.q.figure && <img src={r.q.figure} {...figureSize(r.q.figure)} alt="Figure for this question" className="mx-auto my-4 max-h-64 w-full max-w-sm object-contain dark:invert" />}
      {s && <p className="mt-3 text-lg">{s.before}<span className="font-semibold underline decoration-lime-strong decoration-[3px] underline-offset-4">{s.text}</span>{s.after}</p>}
      {!s && <MathText text={r.q.question_text.replace(/^\[\d+\]\s*/, "")} className="mt-3 block text-lg font-medium" />}
      <h2 className="mt-6 text-sm font-semibold">What is this testing?</h2>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {r.options.map((o) => {
          const yes = pick !== null && o === r.answer, no = pick === o && !yes;
          return <li key={o}><button type="button" disabled={pick !== null} onClick={() => choose(o)} className={cn("flex min-h-12 w-full items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left font-medium", yes ? "bg-lime text-accent-foreground" : no ? "bg-destructive/15" : "bg-secondary", pick === null && "hover:bg-border")}>{o}{yes && <Check aria-label="Right answer" className="h-5 w-5 shrink-0" />}{no && <X aria-label="Your answer" className="h-5 w-5 shrink-0" />}</button></li>;
        })}
      </ul>
      {pick !== null && <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p role="status" className="text-sm">{pick === r.answer ? "Right." : `It's ${r.answer}.`} <span className="text-muted-foreground">{r.q.topic}</span></p><Button ref={focusOnMount} className="rounded-full" onClick={next}>{at + 1 >= list.length ? "See how you did" : "Next"}<ArrowRight /></Button></div>}
    </Panel>
  );
}

type Row = { id: string; subject: string; topic: string; skill: string | null; question_text: string; figure: string | null; passages: { body: string } | null };
function rounds(rows: Row[]) {
  // An English question needs its underlined words to make sense on its own.
  const withSentence = rows.map((q) => ({ ...q, sentence: q.passages ? sentenceAround(q.passages.body, Number(/^\[(\d+)\]/.exec(q.question_text)?.[1] ?? NaN)) : null }));
  const usable = withSentence.filter((q) => q.subject !== "english" || q.sentence?.text);
  return moveRounds(usable, ROUNDS).map((m) => ({ ...m, sentence: m.q.sentence }));
}
