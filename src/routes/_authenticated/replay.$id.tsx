import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel } from "@/components/act/ui";
import { QuestionCard } from "@/components/practice/QuestionCard";
import { APP_NAME, subjectLabel } from "@/config/app";
import { perQuestionSeconds } from "@/lib/sections";
import { byIds } from "@/lib/session-load";
import { answerKeys } from "@/lib/queries";
import { replayOrder } from "@/lib/replay";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/replay/$id")({
  head: () => ({ meta: [{ title: `Test replay — ${APP_NAME}` }, { name: "description", content: "Go through a finished test one question at a time." }] }),
  component: function ReplayPage() {
    const { id } = Route.useParams();
    return <Replay key={id} id={id} />;
  },
});

function Replay({ id }: { id: string }) {
  const { user } = Route.useRouteContext();
  const [at, setAt] = useState(0);
  const q = useQuery({
    queryKey: ["replay", user.id, id],
    queryFn: async () => {
      const [session, answers] = await Promise.all([
        supabase.from("sessions").select("finished_at, score_json").eq("user_id", user.id).eq("id", id).maybeSingle(),
        supabase.from("attempts").select("question_id, selected_index, time_spent_sec, created_at").eq("user_id", user.id).eq("session_id", id),
      ]);
      if (session.error) throw session.error;
      if (answers.error) throw answers.error;
      const ids = answers.data.map((a) => a.question_id);
      const [rows, keys] = await Promise.all([byIds(ids), answerKeys(ids)]);
      const questions = rows.map((x) => ({ ...x, key: keys.get(x.id) ?? null }));
      return replayOrder(questions, answers.data, (session.data?.score_json as { order?: string[] } | null)?.order);
    },
  });
  const back = <Link to="/analytics" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Analytics</Link>;
  if (q.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (q.isError) return <Panel className="grid justify-items-start gap-3"><p>Couldn't load this test.</p><Button variant="secondary" className="rounded-full" onClick={() => void q.refetch()}>Try again</Button></Panel>;
  const now = q.data[at];
  if (!now) return <div>{back}<EmptyState title="Nothing to replay" body="This test has no saved answers." icon={ArrowLeft} /></div>;
  const pace = perQuestionSeconds(now.q.subject);
  return (
    <div className="mx-auto max-w-3xl">
      {back}
      <PageTitle title="Test replay" subtitle="Lime is right, red is wrong, dashed is blank." />
      <ol className="mb-4 flex flex-wrap gap-1.5" aria-label="Questions">
        {q.data.map((x, k) => {
          const state = x.selected === null ? "blank" : x.selected === x.q.key?.correct_index ? "right" : "wrong";
          return (
            <li key={x.q.id} className={cn(k > 0 && x.number === 1 && "ml-3")}>
              <button type="button" onClick={() => setAt(k)} aria-current={k === at ? "step" : undefined} aria-label={`${subjectLabel(x.q.subject)} question ${x.number}, ${state}`} className={cn("h-9 min-w-9 rounded-lg px-1 text-xs font-semibold tabular-nums pointer-coarse:h-11 pointer-coarse:min-w-11", state === "right" ? "bg-lime text-accent-foreground" : state === "wrong" ? "tone-weak" : "border border-dashed border-border", k === at && "ring-2 ring-primary")}>{x.number}</button>
            </li>
          );
        })}
      </ol>
      <p className="mb-3 text-sm text-muted-foreground">{subjectLabel(now.q.subject)}. {now.seconds > 0 ? `You spent ${now.seconds} seconds. ACT pace is ${pace}.` : "No time recorded."}</p>
      <ul><QuestionCard key={now.q.id} q={now.q} taken={{ number: now.number, selected: now.selected }} userId={user.id} startOpen /></ul>
      <div className="mt-4 flex justify-between gap-2">
        <Button variant="secondary" className="rounded-full" disabled={at === 0} onClick={() => setAt(at - 1)}><ArrowLeft />Back</Button>
        <Button className="rounded-full" disabled={at + 1 >= q.data.length} onClick={() => setAt(at + 1)}>Next<ArrowRight /></Button>
      </div>
    </div>
  );
}
