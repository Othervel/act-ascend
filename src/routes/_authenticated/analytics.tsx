import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BarChart3 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp, EmptyState, PageTitle, Panel, SegmentedBar } from "@/components/act/ui";
import { PillBarChart } from "@/components/act/PillBarChart";
import { DayPartPanel, DifficultyPanel, InsightPanel, PacePanel, StudyCalendar } from "@/components/act/Patterns";
import { attemptsQuery } from "@/lib/queries";
import { accuracy, lastWeeks, topicAccuracy } from "@/lib/stats";
import { APP_NAME, SUBJECTS, TOPICS, subjectLabel } from "@/config/app";
import { sectionScores } from "@/lib/sections";
import { cn } from "@/lib/utils";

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
      const { data, error } = await supabase.from("sessions").select("id, type, finished_at, attempts(correct, questions(subject))").eq("user_id", user.id).in("type", ["diagnostic", "full_test"]).not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(10);
      if (error) throw error;
      return data ?? [];
    },
  });

  if (attemptsQ.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (attemptsQ.isError) return <Panel><p className="text-destructive">Couldn't load your analytics. Refresh to try again.</p></Panel>;

  const all = attemptsQ.data.map((a) => ({ correct: a.correct, created_at: a.created_at, time: a.time_spent_sec, subject: a.questions?.subject ?? null, topic: a.questions?.topic ?? null, difficulty: a.questions?.difficulty ?? null }));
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
      <InsightPanel list={all} />
      <TopicMap stats={topicAccuracy(all)} />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="grid content-start gap-4">
          <DifficultyPanel list={all} />
          <StudyCalendar list={all} />
        </div>
        <PacePanel list={all} />
        <DayPartPanel list={all} />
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
            <ul className="grid gap-1">
              {mostMissed.map((t) => (
                <li key={t.topic}>
                  <Link to="/practice/session" search={{ subject: t.subject, topic: t.topic, difficulty: "mixed", count: 10, mode: "untimed" }} aria-label={`${t.topic}: missed ${t.wrong} of ${t.total}. Practice it`} className="-mx-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
                  <div className="min-w-0"><p className="truncate font-medium">{t.topic}</p><p className="text-xs text-muted-foreground">{subjectLabel(t.subject)}</p></div>
                  <span className="rounded-full tone-weak px-3 py-1 text-sm font-semibold">{t.wrong} of {t.total}</span>
                  </Link>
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
              // Scored from the database-graded answers, never from a score the browser sent.
              const composite = sectionScores(t.attempts.map((a) => ({ correct: a.correct, subject: a.questions?.subject ?? "" }))).composite;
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

const BANDS = [
  { min: 75, label: "Strong", cell: "bg-lime text-accent-foreground" },
  { min: 50, label: "Getting there", cell: "bg-secondary" },
  { min: 0, label: "Needs work", cell: "tone-weak" },
];

/** Every topic on the test, shaded by accuracy, with the number printed so color isn't the only cue. */
function TopicMap({ stats }: { stats: Map<string, { right: number; total: number; pct: number }> }) {
  return (
    <Panel aria-labelledby="topic-map">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="topic-map" className="text-lg font-semibold">Topic map</h2>
        <ul className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {BANDS.map((b) => <li key={b.label} className="flex items-center gap-1.5"><span className={cn("h-3 w-3 rounded-full", b.cell)} />{b.label}{b.min ? ` (${b.min}%+)` : ""}</li>)}
          <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border border-dashed border-muted-foreground" />Not tried</li>
        </ul>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUBJECTS.map((s) => (
          <div key={s.id}>
            <h3 className="mb-2 text-sm font-semibold">{s.label}</h3>
            <ul className="grid gap-1.5">
              {TOPICS[s.id].map((t) => {
                const st = stats.get(t);
                const band = st ? BANDS.find((b) => st.pct >= b.min) : undefined;
                return (
                  <li key={t}>
                    <Link to="/practice/session" search={{ subject: s.id, topic: t, difficulty: "mixed", count: 10, mode: "untimed" }} aria-label={`${t}: ${st ? `${st.pct}% right over ${st.total}` : "not tried"}. Practice it`} className={cn("flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-transform hover:-translate-y-0.5 motion-reduce:transition-none", band ? band.cell : "border border-dashed border-border text-muted-foreground")}>
                      <span className="truncate font-medium">{t}</span>
                      <span className="shrink-0 tabular-nums font-semibold">{st ? `${st.pct}%` : "—"}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
