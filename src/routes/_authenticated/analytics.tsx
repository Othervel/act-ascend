import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BarChart3 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp, EmptyState, PageTitle, Panel, SegmentedBar } from "@/components/act/ui";
import { PillBarChart } from "@/components/act/PillBarChart";
import { attemptsQuery } from "@/lib/queries";
import { accuracy, lastWeeks } from "@/lib/stats";
import { APP_NAME, SUBJECTS, subjectLabel } from "@/config/app";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({ meta: [{ title: `Analytics — ${APP_NAME}` }, { name: "description", content: "Your ACT accuracy, pace and trends." }, { property: "og:title", content: `Analytics — ${APP_NAME}` }, { property: "og:description", content: "Your ACT accuracy, pace and trends." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Analytics,
});

const TEST_LABEL: Record<string, string> = { diagnostic: "Diagnostic", full_test: "Full-length test" };

function Analytics() {
  const { user } = Route.useRouteContext();
  const attemptsQ = useQuery(attemptsQuery(user.id));
  const tests = useQuery({
    queryKey: ["test-sessions", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.from("sessions").select("id, type, finished_at, score_json").eq("user_id", user.id).in("type", ["diagnostic", "full_test"]).not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(10);
      if (error) throw error;
      return data ?? [];
    },
  });

  if (attemptsQ.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (attemptsQ.isError) return <Panel><p className="text-destructive">Couldn't load your analytics. Refresh to try again.</p></Panel>;

  const all = attemptsQ.data.map((a) => ({ correct: a.correct, created_at: a.created_at, time: a.time_spent_sec, subject: a.questions?.subject ?? null, topic: a.questions?.topic ?? null }));
  if (all.length === 0) {
    return (
      <div>
        <PageTitle title="Analytics" icon={BarChart3} />
        <EmptyState icon={BarChart3} title="No answers yet" body="Your accuracy, pace and trends appear here once you've practiced." action={<Button asChild className="rounded-full"><Link to="/practice">Start practicing</Link></Button>} />
      </div>
    );
  }

  const missed = new Map<string, { topic: string; subject: string; wrong: number; total: number }>();
  for (const a of all) {
    if (!a.topic || !a.subject) continue;
    const v = missed.get(a.topic) ?? { topic: a.topic, subject: a.subject, wrong: 0, total: 0 };
    v.total++;
    if (!a.correct) v.wrong++;
    missed.set(a.topic, v);
  }
  const mostMissed = [...missed.values()].filter((v) => v.wrong > 0).sort((x, y) => y.wrong - x.wrong).slice(0, 5);

  return (
    <div className="grid gap-4">
      <PageTitle title="Analytics" icon={BarChart3} subtitle={`${all.length} questions answered · ${accuracy(all)}% overall`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUBJECTS.map((s) => {
          const list = all.filter((a) => a.subject === s.id);
          const timed = list.filter((a) => a.time > 0);
          const avg = timed.length ? Math.round(timed.reduce((sum, a) => sum + a.time, 0) / timed.length) : null;
          return (
            <Panel key={s.id}>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-3xl font-bold"><CountUp value={list.length ? `${accuracy(list)}%` : "—"} /></p>
              <div className="my-3"><SegmentedBar value={accuracy(list)} /></div>
              <p className="text-sm text-muted-foreground">{list.length} answered · {avg === null ? "no pace yet" : `${avg}s per question`}</p>
              <p className="text-xs text-muted-foreground">ACT pace: {Math.round((s.minutes * 60) / s.questions)}s</p>
            </Panel>
          );
        })}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Panel>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Last 8 weeks</h2>
            <span className="text-sm text-muted-foreground">Questions per week · fill = accuracy</span>
          </div>
          <PillBarChart data={lastWeeks(all, 8)} />
        </Panel>
        <Panel>
          <h2 className="mb-4 text-lg font-semibold">Most-missed topics</h2>
          {mostMissed.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nothing missed yet. Nice.</p>
          ) : (
            <ul className="grid gap-3">
              {mostMissed.map((t) => (
                <li key={t.topic} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0"><p className="truncate font-medium">{t.topic}</p><p className="text-xs text-muted-foreground">{subjectLabel(t.subject)}</p></div>
                  <span className="rounded-full bg-destructive/15 px-3 py-1 text-sm font-semibold text-destructive">{t.wrong} of {t.total}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
      <Panel>
        <h2 className="mb-4 text-lg font-semibold">Diagnostics and practice tests</h2>
        {(tests.data ?? []).length === 0 ? (
          <p className="text-sm text-muted-foreground">Finished diagnostics and full-length tests show up here.</p>
        ) : (
          <ul className="divide-y divide-border">
            {(tests.data ?? []).map((t) => {
              const composite = (t.score_json as { composite?: number | null } | null)?.composite;
              return (
                <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                  <span><span className="font-medium">{TEST_LABEL[t.type] ?? t.type}</span> <span className="text-sm text-muted-foreground">· {new Date(t.finished_at ?? "").toLocaleDateString()}</span></span>
                  <span className="rounded-full bg-lime px-3 py-0.5 font-semibold text-accent-foreground">{composite ?? "—"}</span>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}
