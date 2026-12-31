import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { APP_NAME, choiceLetters, subjectLabel } from "@/config/app";
import { attemptsQuery, profileQuery } from "@/lib/queries";
import { dueReviews, groupByPassage, learnAttempts, reviewSchedule } from "@/lib/learning";
import { stillMissed } from "@/lib/stats";
import { byIds } from "@/lib/session-load";
import { parsePassage } from "@/lib/passage";
import { graded, saveRows } from "@/lib/save-queue";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";
import { cn } from "@/lib/utils";

const SIZE = 10;
/** The printed set stays on this device until its answers are entered, so the paper and the screen always match. */
const key = (userId: string) => `act-ascend:paper:v1:${userId}`;
function saved(userId: string): string[] {
  try { const v: unknown = JSON.parse(readWelcomePreference(key(userId)) ?? "[]"); return Array.isArray(v) ? (v as string[]) : []; } catch { return []; }
}

export const Route = createFileRoute("/_authenticated/paper")({
  head: () => ({ meta: [{ title: `Paper pack — ${APP_NAME}` }, { name: "description", content: "Print your reviews and enter the answers later." }] }),
  component: Paper,
});

function Paper() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [score, setScore] = useState<{ right: number; total: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const pack = useQuery({
    queryKey: ["paper", user.id],
    staleTime: Infinity,
    gcTime: 0,
    queryFn: async () => {
      let ids = saved(user.id);
      if (ids.length === 0) {
        const [rows, profile] = await Promise.all([qc.fetchQuery(attemptsQuery(user.id)), qc.fetchQuery(profileQuery(user.id))]);
        const learn = learnAttempts(rows);
        // What's due first, then other open mistakes.
        ids = [...new Set([...dueReviews(reviewSchedule(learn, profile?.test_date)).map((r) => r.question_id), ...stillMissed(learn)])].slice(0, SIZE);
      }
      const order = new Map(ids.map((id, k) => [id, k]));
      const list = groupByPassage((await byIds(ids)).sort((a, b) => order.get(a.id)! - order.get(b.id)!));
      writeWelcomePreference(key(user.id), JSON.stringify(list.map((q) => q.id)));
      return list;
    },
  });
  if (pack.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (pack.isError) return <Panel className="grid justify-items-start gap-3"><p>Couldn't make your paper pack.</p><Button variant="secondary" className="rounded-full" onClick={() => void pack.refetch()}>Try again</Button></Panel>;
  const list = pack.data;
  const lettersFor = (k: number) => choiceLetters(list[k]!.subject, k + 1, (list[k]!.choices as unknown[]).length);

  async function enter() {
    setBusy(true);
    const answered = list.filter((q) => picks[q.id] !== undefined);
    const rows = answered.map((q) => ({ id: crypto.randomUUID(), overwrite: false, answer: { question_id: q.id, selected_index: picks[q.id]!, time_spent_sec: 0, mode: "review", confidence: null, session_id: null } }));
    writeWelcomePreference(key(user.id), "[]"); // The answers are safe on this device from here on, so the same paper can't be entered twice.
    const ok = await saveRows(user.id, rows);
    setBusy(false);
    // Only answers the database has graded count; the rest are checked once they're saved.
    const marked = rows.flatMap((r) => { const g = graded(r.id); return g?.correct != null ? [g.correct] : []; });
    setScore({ right: marked.filter(Boolean).length, total: marked.length });
    if (!ok) toast.info("Kept on this device. They'll save when you're back online.");
  }
  function fresh() {
    writeWelcomePreference(key(user.id), "[]");
    setPicks({}); setScore(null);
    void pack.refetch();
  }

  if (score)
    return (
      <Panel className="text-center">
        <h1 className="display-wide text-3xl sm:text-4xl">{score.total ? `${score.right} of ${score.total} right` : "Answers kept on this device"}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">Your answers are in. Anything you missed comes back tomorrow, with its explanation in Review.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2"><Button asChild className="rounded-full"><Link to="/review" search={{ tab: "mistakes" }}>See my mistakes</Link></Button><Button variant="outline" className="rounded-full" onClick={fresh}>Make another</Button></div>
      </Panel>
    );
  if (list.length === 0) return <div><PageTitle title="Paper pack" /><EmptyState icon={Printer} title="Nothing to print yet" body="Questions you miss end up here, ready to practice on paper." action={<Button asChild className="rounded-full"><Link to="/practice">Practice</Link></Button>} /></div>;

  return (
    <div>
      <div className="print:hidden">
        <PageTitle title="Paper pack" icon={Printer} subtitle="Print your reviews, work them away from the screen, then enter your answers here." />
        <Panel>
          <div className="flex flex-wrap gap-2"><Button size="lg" className="rounded-full" onClick={() => window.print()}><Printer />Print {list.length} question{list.length === 1 ? "" : "s"}</Button><Button size="lg" variant="ghost" className="rounded-full" onClick={fresh}>Pick new ones</Button></div>
          <h2 className="mt-8 text-lg font-semibold">Enter your answers</h2>
          <ol className="mt-3 grid gap-2">
            {list.map((q, k) => (
              <li key={q.id} className="flex flex-wrap items-center gap-2" role="group" aria-label={`Question ${k + 1}`}>
                <span className="w-7 font-semibold tabular-nums">{k + 1}</span>
                {lettersFor(k).map((l, c) => <button key={l} type="button" aria-pressed={picks[q.id] === c} onClick={() => setPicks({ ...picks, [q.id]: c })} className={cn("h-11 w-11 rounded-full font-semibold", picks[q.id] === c ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border")}>{l}</button>)}
              </li>
            ))}
          </ol>
          <Button className="mt-5 rounded-full" disabled={busy || Object.keys(picks).length === 0} onClick={() => void enter()}>Check my answers</Button>
        </Panel>
      </div>

      <article className="paper hidden text-black print:block">
        <h1 className="text-xl font-bold">{APP_NAME}: paper pack</h1>
        <p className="text-sm">Circle one answer each. Then enter them at myactascend.com/paper on the same device.</p>
        {list.map((q, k) => (
          <section key={q.id} className="mt-6">
            {q.passages && q.passage_id !== list[k - 1]?.passage_id && <div className="mb-4 border-y border-black py-3"><PaperPassage {...q.passages} /></div>}
            <div className="break-inside-avoid">
              <p className="text-xs">{subjectLabel(q.subject)}</p>
              <p className="font-semibold">{k + 1}. <MathText text={q.question_text} /></p>
              {q.figure && <img src={q.figure} alt="" className="my-2 max-h-56" />}
              <ul className="mt-2 grid grid-cols-2 gap-1">{(q.choices as unknown[]).map(String).map((c, n) => <li key={n}><b>{lettersFor(k)[n]}.</b> <MathText text={c} /></li>)}</ul>
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}

/** A passage for print: underlined parts carry their question numbers. */
function PaperPassage({ title, body, figure_url }: { title: string; body: string; figure_url: string | null }) {
  return (
    <>
      <h2 className="font-bold">{title}</h2>
      {figure_url && <img src={figure_url} alt="" className="my-2 max-h-72" />}
      {parsePassage(body).map((tokens, p) => <p key={p} className="mt-2">{tokens.map((t, k) => ("marker" in t ? <b key={k}>[{t.marker}]</b> : t.box !== undefined ? <span key={k}><u>{t.text}</u><sub>{t.box}</sub></span> : t.text))}</p>)}
    </>
  );
}
