import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ArrowRight, BarChart3, BookOpen, Bookmark, CalendarDays, CheckCircle2, ClipboardCheck, Flame, Map as MapIcon, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs, ProgressRing, SegmentedBar, StatCard, CountUp } from "@/components/act/ui";
import { PillBarChart } from "@/components/act/PillBarChart";
import { attemptsQuery, profileQuery } from "@/lib/queries";
import { accuracy, currentStreak, daysUntil, estimateComposite, lastSevenDays } from "@/lib/stats";
import { APP_NAME, SUBJECTS, subjectLabel, type Subject } from "@/config/app";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: `Dashboard — ${APP_NAME}` }, { name: "description", content: "Your ACT progress and goals." }, { property: "og:title", content: `Dashboard — ${APP_NAME}` }, { property: "og:description", content: "Your ACT progress and goals." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Dashboard,
});

type Tab = "all" | Subject;

function Dashboard() {
  const { user } = Route.useRouteContext();
  const profile = useQuery(profileQuery(user.id));
  const attemptsQ = useQuery(attemptsQuery(user.id));
  const [tab, setTab] = useState<Tab>("all");

  const all = useMemo(
    () => (attemptsQ.data ?? []).map((a) => ({ correct: a.correct, created_at: a.created_at, subject: a.questions?.subject ?? null, topic: a.questions?.topic ?? null })),
    [attemptsQ.data],
  );
  const list = tab === "all" ? all : all.filter((a) => a.subject === tab);
  const acc = accuracy(list);
  const streak = currentStreak(all.map((a) => a.created_at));
  const composite = estimateComposite(all);
  const week = lastSevenDays(list);
  const todayCount = week[6]?.count ?? 0;
  const goal = profile.data?.daily_goal ?? 20;
  const days = daysUntil(profile.data?.test_date);
  const hasData = all.length > 0;

  const topics = useMemo(() => {
    const m = new Map<string, { subject: string; topic: string; total: number; right: number }>();
    for (const a of list) {
      if (!a.topic || !a.subject) continue;
      const k = a.subject + a.topic;
      const v = m.get(k) ?? { subject: a.subject, topic: a.topic, total: 0, right: 0 };
      v.total++;
      if (a.correct) v.right++;
      m.set(k, v);
    }
    return [...m.values()].map((v) => ({ ...v, acc: Math.round((v.right / v.total) * 100) })).sort((x, y) => x.acc - y.acc);
  }, [list]);
  const weakest = topics[0];

  const firstName = profile.data?.name?.split(" ")[0];

  return (
    <div>
      <PageTitle title="Your Progress and Goals" icon={TrendingUp} subtitle={`${firstName ? `Welcome back, ${firstName}. ` : ""}Let's keep climbing.`} />
      <div className="mb-6"><PillTabs label="Filter by section" value={tab} onChange={setTab} options={[{ value: "all", label: "All" }, ...SUBJECTS.map((s) => ({ value: s.id, label: s.label }))]} /></div>

      {attemptsQ.isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-40 rounded-3xl" />)}</div>
      ) : attemptsQ.isError ? (
        <Panel><p className="text-destructive">Couldn't load your progress. Refresh to try again.</p></Panel>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Questions done" value={list.length} icon={ClipboardCheck}>
              <p className="text-sm text-muted-foreground">{todayCount} today</p>
            </StatCard>
            <StatCard label="Overall accuracy" value={`${acc}%`} icon={Target}>
              <SegmentedBar value={acc} />
            </StatCard>
            <StatCard label="Current streak" value={`${streak} ${streak === 1 ? "day" : "days"}`} icon={Flame}>
              <p className="text-sm text-muted-foreground">{streak > 0 ? "Keep it going!" : "Answer a question to start"}</p>
            </StatCard>
            <StatCard highlight label="Est. composite" value={composite ?? "—"} badge={profile.data?.target_score ? `Goal ${profile.data.target_score}` : undefined} icon={TrendingUp}>
              <p className="text-sm">{composite ? "Based on your accuracy so far" : "Answer 10+ questions for an estimate"}</p>
            </StatCard>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <Panel>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Weekly activity</h2>
                <span className="text-sm text-muted-foreground">Questions per day</span>
              </div>
              <PillBarChart data={week} />
            </Panel>
            <div className="grid grid-cols-1 gap-4">
              <Panel className="flex items-center gap-5">
                <ProgressRing value={Math.round(Math.min(100, (todayCount / goal) * 100))} label="Daily goal" />
                <div>
                  <h2 className="font-semibold">Daily goal</h2>
                  <p className="text-sm text-muted-foreground">{todayCount} of {goal} questions today</p>
                </div>
              </Panel>
              <Panel className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary"><CalendarDays className="h-5 w-5" /></span>
                <div>
                  <p className="text-3xl font-bold"><CountUp value={days === null ? "—" : days < 0 ? "Done" : days} /></p>
                  <p className="text-sm text-muted-foreground">{days === null ? "Set your test date in Settings" : days < 0 ? "Your test date has passed" : "days until test day"}</p>
                </div>
              </Panel>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <Panel>
              <h2 className="mb-4 text-lg font-semibold">Accuracy by topic</h2>
              {topics.length === 0 ? (
                <EmptyState icon={BarChart3} title="No answers yet" body="Take your diagnostic and your strengths and weak spots will show up here." action={<Button asChild className="rounded-full"><Link to="/practice">Start practicing</Link></Button>} />
              ) : (
                <ul className="grid gap-3">
                  {topics.slice(0, 8).map((t) => (
                    <li key={t.subject + t.topic} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{t.topic}</p>
                        <p className="text-xs text-muted-foreground">{subjectLabel(t.subject)} · {t.total} answered</p>
                      </div>
                      <span className={cn("rounded-full px-3 py-1 text-sm font-semibold", t.acc >= 75 ? "bg-lime text-accent-foreground" : t.acc >= 50 ? "bg-secondary" : "bg-destructive/15 text-destructive")}>{t.acc}%</span>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
            <div className="rounded-3xl bg-lime p-6 text-accent-foreground">
              <p className="text-sm font-medium">Recommended next practice</p>
              <h2 className="mt-2 text-2xl font-bold">{weakest ? weakest.topic : hasData ? "Mixed review" : "Take your diagnostic"}</h2>
              <p className="mt-2 text-sm">{weakest ? `Your accuracy here is ${weakest.acc}%. A focused set will help most.` : "Find out where you stand across all four sections."}</p>
              <Button asChild className="mt-5 rounded-full">
                {weakest ? (
                  <Link to="/practice/session" search={{ subject: weakest.subject, topic: weakest.topic, difficulty: "mixed", count: 10, mode: "untimed" }}>Start practice <ArrowRight /></Link>
                ) : (
                  <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: hasData ? "untimed" : "diagnostic" }}>{hasData ? "Start practice" : "Start diagnostic"} <ArrowRight /></Link>
                )}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { to: "/tools" as const, icon: BookOpen, title: "Study tools", body: "Formula sheet, grammar rules, flashcards" },
              { to: "/roadmap" as const, icon: MapIcon, title: "Roadmap", body: "Your week-by-week plan" },
              { to: "/bookmarks" as const, icon: Bookmark, title: "Bookmarks", body: "Questions you saved" },
            ].map((c) => (
              <Link key={c.title} to={c.to} className="group flex items-center gap-4 lift rounded-3xl bg-card p-5 hover:bg-secondary">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><c.icon className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1"><p className="font-semibold">{c.title}</p><p className="truncate text-sm text-muted-foreground">{c.body}</p></div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>

          <Panel>
            <h2 className="mb-4 text-lg font-semibold">Recent activity</h2>
            {all.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nothing yet — your answers will appear here.</p>
            ) : (
              <ul className="divide-y divide-border">
                {all.slice(0, 6).map((a, i) => (
                  <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3">
                    <CheckCircle2 className={cn("h-5 w-5", a.correct ? "text-success" : "text-muted-foreground/40")} />
                    <span className="truncate">{a.topic ?? "Question"} <span className="text-muted-foreground">· {subjectLabel(a.subject ?? "")}</span></span>
                    <span className="text-sm text-muted-foreground">{new Date(a.created_at).toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      )}
    </div>
  );
}
