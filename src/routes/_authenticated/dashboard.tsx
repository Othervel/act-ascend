import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ArrowRight, BarChart3, BookOpen, Bookmark, CalendarDays, CheckCircle2, ClipboardCheck, Clock, Flame, Map as MapIcon, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs, ProgressRing, SegmentedBar, StatCard, CountUp, trackPointer } from "@/components/act/ui";
import { PillBarChart } from "@/components/act/PillBarChart";
import { attemptsQuery, profileQuery, roadmapQuery } from "@/lib/queries";
import { badges } from "@/lib/badges";
import { Badges } from "@/components/act/Badges";
import { DailyQuestion } from "@/components/act/DailyQuestion";
import { accuracy, currentStreak, daysUntil, estimateComposite, lastSevenDays } from "@/lib/stats";
import { APP_NAME, SUBJECTS, subjectLabel, type Subject } from "@/config/app";
import { cn } from "@/lib/utils";
import { ClimbMeter } from "@/components/act/Landing";
import { currentWeek, startingEstimate, taskDetail, taskSearch, weekDetails } from "@/lib/roadmap";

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
    () => (attemptsQ.data ?? []).map((a) => ({ correct: a.correct, created_at: a.created_at, mode: a.mode, subject: a.questions?.subject ?? null, topic: a.questions?.topic ?? null })),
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
  const roadmap = useQuery(roadmapQuery(user.id));
  const nextTask = roadmap.data?.find((t) => !t.completed);
  const roadDone = roadmap.data?.filter((t) => t.completed).length ?? 0;
  const goalPct = Math.round(Math.min(100, (todayCount / goal) * 100));
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div>
      <PageTitle title={`${greeting}${firstName ? `, ${firstName}` : ""}`} icon={TrendingUp} subtitle={todayCount >= goal ? "Daily goal done. Anything more is a bonus!" : `${goal - todayCount} question${goal - todayCount === 1 ? "" : "s"} to hit today's goal.`} />

      {attemptsQ.isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-40 rounded-3xl" />)}</div>
      ) : attemptsQ.isError ? (
        <Panel><p className="text-destructive">Couldn't load your progress. Refresh to try again.</p></Panel>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <section onPointerMove={trackPointer} className="group/up animate-rise relative overflow-hidden rounded-3xl bg-lime p-6 text-accent-foreground sm:p-8">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_280px_at_var(--px,80%)_var(--py,20%),rgb(255_255_255/0.4),transparent)] opacity-0 transition-opacity duration-500 group-hover/up:opacity-100" />
              <span aria-hidden="true" className="animate-float absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/25" />
              <span aria-hidden="true" className="animate-float absolute -bottom-14 right-24 h-28 w-28 rounded-full bg-white/15 [animation-delay:1.2s]" />
              <div className="relative grid grid-cols-1 items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div className="min-w-0">
                  <p className="text-sm font-semibold opacity-70">Up next</p>
                  <h2 className="display-wide mt-3 text-3xl sm:text-[2.6rem]">{weakest ? weakest.topic : hasData ? "Mixed review" : "Take your diagnostic"}</h2>
                  <p className="mt-2 max-w-md">{weakest ? `Your accuracy here is ${weakest.acc}%. A focused set of 10 will help most.` : "15 minutes, all four sections. It shows exactly where to focus."}</p>
                  <Button asChild size="lg" className="mt-5 rounded-full">
                    {weakest ? (
                      <Link to="/practice/session" search={{ subject: weakest.subject, topic: weakest.topic, difficulty: "mixed", count: 10, mode: "untimed" }}>Continue practicing <ArrowRight /></Link>
                    ) : (
                      <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: hasData ? "untimed" : "diagnostic" }}>{hasData ? "Start practice" : "Start diagnostic"} <ArrowRight /></Link>
                    )}
                  </Button>
                  <div className="mt-5 flex flex-wrap gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 font-medium"><CalendarDays className="h-4 w-4" />{days === null ? "No test date set" : days < 0 ? "Test date passed" : <><CountUp value={days} /> days to test day</>}</span>
                    {streak > 0 && <span className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 font-medium"><Flame className="h-4 w-4" />{streak}-day streak</span>}
                    {nextTask && <Link to="/roadmap" className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 font-medium hover:bg-white/70"><MapIcon className="h-4 w-4 shrink-0" /><span className="truncate">Roadmap: {roadDone}/{roadmap.data?.length} done</span></Link>}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1 justify-self-center rounded-3xl bg-white/50 p-4">
                  <ProgressRing value={goalPct} size={112} label="Daily goal" />
                  <p className="text-sm font-semibold">{todayCount} / {goal} today</p>
                </div>
              </div>
            </section>
            <DailyQuestion userId={user.id} />
          </div>

          <Panel>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Your climb</h2>
                <p className="mt-1 text-sm text-muted-foreground">{composite === null ? "Answer 10 questions to place yourself on the 1–36 scale." : profile.data?.target_score ? (composite >= profile.data.target_score ? "You've reached your goal. Set a higher one in Settings." : `${profile.data.target_score - composite} point${profile.data.target_score - composite === 1 ? "" : "s"} to your goal.`) : "Set a target score in Settings to plant your flag."}</p>
              </div>
              <div className="flex items-end gap-6">
                <div><p className="text-sm text-muted-foreground">Estimate</p><p className="display-wide text-4xl tabular-nums">{composite === null ? "—" : <CountUp value={composite} />}</p></div>
                <div><p className="text-sm text-muted-foreground">Goal</p><p className="display-wide text-4xl tabular-nums">{profile.data?.target_score ?? "—"}</p></div>
              </div>
            </div>
            <ClimbMeter score={composite} goal={profile.data?.target_score ?? null} />
          </Panel>

          {/* A new account sees three steps, not a wall of zeros. Stats appear after the first answer. */}
          {!hasData && !roadmap.data?.length ? <GettingStarted /> : <ThisWeek tasks={roadmap.data} attempts={all} goal={profile.data?.target_score ?? null} />}

          {hasData && <>
          <Badges list={badges(all)} />

          <div className="mt-2"><PillTabs label="Filter by section" value={tab} onChange={setTab} options={[{ value: "all", label: "All" }, ...SUBJECTS.map((s) => ({ value: s.id, label: s.label }))]} /></div>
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
            <Panel>
              <h2 className="mb-4 text-lg font-semibold">Accuracy by topic</h2>
              {topics.length === 0 ? (
                <EmptyState icon={BarChart3} title="No answers yet" body="Take your diagnostic and your strengths and weak spots will show up here." action={<Button asChild className="rounded-full"><Link to="/practice">Start practicing</Link></Button>} />
              ) : (
                <ul className="grid gap-1">
                  {topics.slice(0, 8).map((t) => (
                    <li key={t.subject + t.topic}>
                      <Link to="/practice/session" search={{ subject: t.subject, topic: t.topic, difficulty: "mixed", count: 10, mode: "untimed" }} aria-label={`${t.topic}: ${t.acc}% right. Practice it`} className="-mx-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{t.topic}</p>
                        <p className="text-xs text-muted-foreground">{subjectLabel(t.subject)} · {t.total} answered</p>
                      </div>
                      <span className={cn("rounded-full px-3 py-1 text-sm font-semibold", t.acc >= 75 ? "bg-lime text-accent-foreground" : t.acc >= 50 ? "bg-secondary" : "tone-weak")}>{t.acc}%</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>
          </>}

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

          {hasData && <Panel>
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
          </Panel>}
        </div>
      )}
    </div>
  );
}

const START_STEPS = [
  { title: "Take the diagnostic", body: "About 15 minutes across all four sections. It finds your weak spots.", to: "/practice/session" as const, search: { subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: "diagnostic" } as const },
  { title: "Build your roadmap", body: "A week-by-week plan from your test date, target score and results.", to: "/roadmap" as const },
  { title: "Open the study tools", body: "Math formulas, grammar rules, flashcards and short lessons.", to: "/tools" as const },
];

function GettingStarted() {
  return (
    <Panel aria-labelledby="start">
      <h2 id="start" className="display-wide text-2xl sm:text-3xl">Get started in three steps</h2>
      <ol className="relative mt-6 grid gap-3 md:grid-cols-3">
        {START_STEPS.map((st, i) => (
          <li key={st.title}>
            <Link to={st.to} {...("search" in st ? { search: st.search } : {})} className="group flex h-full flex-col rounded-2xl bg-secondary p-5 transition-colors hover:bg-lime hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring">
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-full font-display font-extrabold", i === 0 ? "bg-primary text-primary-foreground" : "bg-card")}>{i + 1}</span>
              <span className="mt-4 font-semibold">{st.title}</span>
              <span className="mt-1 text-sm text-muted-foreground group-hover:text-accent-foreground/75">{st.body}</span>
              <ArrowRight className="mt-4 h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

type RoadTask = { id: string; week: number; title: string; type: string; topic: string | null; completed: boolean; created_at: string };

/** This week's slice of the roadmap, so the plan is one tap away from the dashboard. */
function ThisWeek({ tasks, attempts, goal }: { tasks: RoadTask[] | undefined; attempts: { topic: string | null; correct: boolean; created_at: string }[]; goal: number | null }) {
  if (!tasks) return null;
  if (tasks.length === 0) {
    return (
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Plan your weeks</h2>
          <p className="mt-1 text-sm text-muted-foreground">Build a roadmap and you'll see exactly what to do each week until test day.</p>
        </div>
        <Button asChild className="rounded-full"><Link to="/roadmap">Build my roadmap <ArrowRight /></Link></Button>
      </Panel>
    );
  }
  const week = currentWeek(tasks);
  const startedAt = Math.min(...tasks.map((t) => new Date(t.created_at).getTime()));
  const detail = weekDetails(tasks, startingEstimate(attempts, startedAt), goal).find((d) => d.week === week);
  const items = tasks.filter((t) => t.week === week);
  const next = items.find((t) => !t.completed);
  const info = next ? taskDetail(next, attempts) : null;
  const done = items.filter((t) => t.completed).length;
  return (
    <Panel aria-labelledby="this-week">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Week {week} · {detail?.phase}</p>
          <h2 id="this-week" className="display-wide mt-1 text-2xl">{detail?.theme}</h2>
        </div>
        <Link to="/roadmap" className="inline-flex min-h-11 items-center gap-1 rounded-full bg-secondary px-4 text-sm font-medium hover:bg-secondary/70">Open roadmap <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="mt-4"><SegmentedBar value={items.length ? (done / items.length) * 100 : 0} segments={Math.max(items.length, 1)} label="This week's progress" /></div>
      <p className="mt-2 text-sm text-muted-foreground">{done} of {items.length} done this week{detail?.checkpoint ? ` · aim for ${detail.checkpoint} by the end of it` : ""}</p>
      {next && info ? (
        <div className="mt-4 grid grid-cols-1 items-center gap-3 rounded-2xl bg-secondary p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="font-semibold">{next.title}</p>
            <p className="mt-1 text-sm text-muted-foreground"><Clock className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{info.minutes} min · {info.why}</p>
          </div>
          <Button asChild className="rounded-full">
            <Link to="/practice/session" search={taskSearch(next)}>Start <ArrowRight /></Link>
          </Button>
        </div>
      ) : items.length > 0 ? (
        <p className="mt-4 rounded-2xl bg-lime p-4 font-semibold text-accent-foreground">This week is done. Nice work.</p>
      ) : null}
    </Panel>
  );
}
