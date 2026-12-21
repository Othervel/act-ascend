import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { BookOpen, CalendarDays, Check, Clock, Flag, Map, MapPin, RefreshCw, Target } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { PageTitle, Panel, PillTabs, SegmentedBar } from "@/components/act/ui";
import { attemptsQuery, profileQuery, roadmapQuery } from "@/lib/queries";
import { PHASES, ROAD_W, buildRoadmap, currentWeek, formatMinutes, taskDate, startingEstimate, planWeeks, rankTopics, roadPath, roadStops, taskDetail, taskSearch, weekDetails, type TaskDetail, type WeekDetail } from "@/lib/roadmap";
import { takesScience } from "@/lib/sections";
import { daysUntil } from "@/lib/stats";
import { TEST_DAY } from "@/config/testday";
import { play } from "@/lib/sfx";
import { confetti } from "@/lib/confetti";
import { APP_NAME } from "@/config/app";
import { cn } from "@/lib/utils";
import { LESSONS } from "@/config/lessons";
import { LessonCard } from "@/components/act/LessonCard";

export const Route = createFileRoute("/_authenticated/roadmap")({
  head: () => ({ meta: [{ title: `Roadmap — ${APP_NAME}` }, { name: "description", content: "Your week-by-week ACT study plan." }, { property: "og:title", content: `Roadmap — ${APP_NAME}` }, { property: "og:description", content: "Your week-by-week ACT study plan." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Roadmap,
});

const SEARCH = { topic: "all", difficulty: "mixed", count: 10 };
type Task = Tables<"roadmap_tasks">;
const GAP = 150;

function Roadmap() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const profile = useQuery(profileQuery(user.id));
  const attempts = useQuery(attemptsQuery(user.id));
  const [openWeek, setOpenWeek] = useState<number | null>(null);
  const [view, setView] = useState<"road" | "calendar">("road");
  const key = roadmapQuery(user.id).queryKey;
  const tasks = useQuery(roadmapQuery(user.id));

  const build = useMutation({
    mutationFn: async () => {
      const topics = rankTopics((attempts.data ?? []).map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct })), profile.data?.weak_sections ?? []);
      const plan = buildRoadmap(planWeeks(profile.data?.test_date), topics);
      const del = await supabase.from("roadmap_tasks").delete().eq("user_id", user.id);
      if (del.error) throw del.error;
      // Stagger created_at by a millisecond so the plan keeps its order when read back (rows sort by week, then created_at).
      const at = Date.now();
      const { error } = await supabase.from("roadmap_tasks").insert(plan.map((t, k) => ({ ...t, user_id: user.id, created_at: new Date(at + k).toISOString() })));
      if (error) throw error;
    },
    onSuccess: () => { play("chime"); void qc.invalidateQueries({ queryKey: key }); },
    onError: () => toast.error("Couldn't build your plan. Please try again."),
  });

  // Optimistic so the check, sound and confetti land the instant it's tapped.
  async function toggle(task: Task, completed: boolean) {
    const before = qc.getQueryData<Task[]>(key) ?? [];
    const after = before.map((t) => (t.id === task.id ? { ...t, completed } : t));
    qc.setQueryData(key, after);
    if (completed) {
      const weekDone = after.filter((t) => t.week === task.week).every((t) => t.completed);
      if (after.every((t) => t.completed)) { play("fanfare"); confetti({ count: 220 }); toast.success("You finished your whole roadmap. You're ready!"); }
      else if (weekDone) { play("chime"); confetti(); toast.success(`Week ${task.week} complete!`); }
      else play("pop");
    } else play("tick");
    const { error } = await supabase.from("roadmap_tasks").update({ completed, completed_at: completed ? new Date().toISOString() : null }).eq("id", task.id);
    if (error) { toast.error("Couldn't update the task."); qc.setQueryData(key, before); }
  }

  if (tasks.isPending || profile.isPending || attempts.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (tasks.isError) return <Panel><p className="text-destructive">Couldn't load your plan. Refresh to try again.</p></Panel>;

  const list = tasks.data;
  const weeks = planWeeks(profile.data?.test_date);
  const hasAnswers = (attempts.data?.length ?? 0) > 0;

  if (list.length === 0) {
    return (
      <div>
        <PageTitle title="Roadmap" icon={Map} />
        <Panel className="max-w-2xl overflow-hidden">
          <RoadTeaser />
          <h2 className="mt-4 text-xl font-semibold">Build your {weeks}-week road to test day</h2>
          <p className="mt-2 text-muted-foreground">
            {profile.data?.test_date ? "Weeks run up to your test date. " : "Add your test date in Settings to fit the plan to it. "}
            Each week targets your weakest topics, with a review and full-length practice tests along the way.
          </p>
          {!hasAnswers && <p className="mt-3 text-sm text-muted-foreground">Tip: take the diagnostic first so the plan knows your weak spots.</p>}
          <div className="mt-5 flex flex-wrap gap-2">
            <Button className="rounded-full" disabled={build.isPending} onClick={() => build.mutate()}>{build.isPending ? "Building…" : "Build my plan"}</Button>
            {!hasAnswers && <Button asChild variant="outline" className="rounded-full"><Link to="/practice/session" search={{ ...SEARCH, subject: "all", mode: "diagnostic" }}>Take the diagnostic</Link></Button>}
          </div>
        </Panel>
        <Lessons />
      </div>
    );
  }

  const science = takesScience(profile.data?.weak_sections);
  const startedAt = Math.min(...list.map((t) => new Date(t.created_at).getTime()));
  const weekNumbers = [...new Set(list.map((t) => t.week))];
  const thisWeek = currentWeek(list);
  const doneCount = list.filter((t) => t.completed).length;
  const daysLeft = daysUntil(profile.data?.test_date);
  const flat = (attempts.data ?? []).map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct, created_at: a.created_at }));
  const details = weekDetails(list, startingEstimate(flat, startedAt), profile.data?.target_score ?? null, science);
  const detailOf = (w: number) => details.find((d) => d.week === w);
  const start = new Date(startedAt);
  const dateOf = (t: Task) => taskDate(start, t.week, t.type, list.filter((x) => x.week === t.week && x.type !== "full_test").indexOf(t), profile.data?.test_date);
  const taskInfo = new globalThis.Map(list.map((t) => [t.id, { ...taskDetail(t, flat, science), date: shortDate(dateOf(t)) }]));
  const now = details.find((d) => d.week === thisWeek);
  const nowTasks = list.filter((t) => t.week === thisWeek);
  const minutesLeft = nowTasks.filter((t) => !t.completed).reduce((n, t) => n + (taskInfo.get(t.id)?.minutes ?? 0), 0);
  const weekDone = nowTasks.length > 0 && nowTasks.every((t) => t.completed);
  const open = openWeek === null ? [] : list.filter((t) => t.week === openWeek);
  const openDetail = openWeek === null ? undefined : detailOf(openWeek);
  const finalStretch = now?.phase === "Final week" || (daysLeft !== null && daysLeft >= 0 && daysLeft <= 10);

  return (
    <div>
      <PageTitle title="Roadmap" icon={Map} subtitle={`${doneCount} of ${list.length} tasks done`}>
        <Button variant="outline" className="rounded-full" disabled={build.isPending} onClick={() => window.confirm("Rebuild your plan? Ticked-off tasks will be cleared.") && build.mutate()}>
          <RefreshCw />Rebuild
        </Button>
      </PageTitle>

      <div className="mx-auto mb-4 grid max-w-3xl gap-4">
        <Panel>
          <PhaseStrip current={now?.phase} />
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <Fact icon={MapPin} label={`Week ${thisWeek} focus`} value={now?.theme ?? "—"} />
            <Fact icon={Clock} label="Left this week" value={minutesLeft ? formatMinutes(minutesLeft) : "All done"} />
            <Fact icon={Target} label="Checkpoint" value={now?.checkpoint ? `Aim for ${now.checkpoint} by week's end` : profile.data?.target_score ? "Answer 10+ questions to unlock" : "Set a goal score in Settings"} />
          </div>
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-sm"><span className="font-medium">Overall progress</span><span className="tabular-nums text-muted-foreground">{Math.round((doneCount / list.length) * 100)}%</span></div>
            <SegmentedBar value={(doneCount / list.length) * 100} segments={weekNumbers.length * 3} label="Overall roadmap progress" />
          </div>
        </Panel>
        {weekDone && thisWeek < weekNumbers.length && (
          <Panel className="flex flex-wrap items-center justify-between gap-3 bg-lime text-accent-foreground">
            <div>
              <h2 className="font-semibold">Week {thisWeek} is done.</h2>
              <p className="text-sm">Refresh the plan so the next weeks target what you still miss.</p>
            </div>
            <Button className="rounded-full" disabled={build.isPending} onClick={() => window.confirm("Rebuild the plan from your latest results? Ticked-off tasks will be cleared.") && build.mutate()}>
              <RefreshCw />Refresh with my latest results
            </Button>
          </Panel>
        )}
      </div>

      <div className="mx-auto mb-4 flex max-w-3xl justify-center">
        <PillTabs label="Roadmap view" value={view} onChange={setView} options={[{ value: "road", label: "Road" }, { value: "calendar", label: "Calendar" }]} />
      </div>

      {view === "road" ? (
        <Road
          weeks={weekNumbers.map((w) => { const items = list.filter((t) => t.week === w); return { week: w, done: items.filter((t) => t.completed).length, total: items.length, fullTest: items.some((t) => t.type === "full_test"), detail: detailOf(w) }; })}
          current={thisWeek}
          daysLeft={daysLeft}
          onOpen={(w) => { play("tick"); setOpenWeek(w); }}
        />
      ) : (
        <Calendar weeks={weekNumbers} list={list} details={details} info={taskInfo} dateOf={dateOf} current={thisWeek} onToggle={toggle} />
      )}

      <Drawer open={openWeek !== null} onOpenChange={(o) => !o && setOpenWeek(null)}>
        <DrawerContent className="mx-auto max-w-xl">
          <DrawerHeader className="text-left">
            <DrawerTitle>Week {openWeek}{openWeek === thisWeek && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 align-middle text-xs font-semibold text-accent-foreground">This week</span>}</DrawerTitle>
            <DrawerDescription>
              {openDetail ? `${openDetail.phase}: ${openDetail.theme}. About ${formatMinutes(openDetail.minutes)} in total.` : null} {open.filter((t) => t.completed).length} of {open.length} done.
            </DrawerDescription>
          </DrawerHeader>
          <ul className="grid max-h-[60vh] gap-2 overflow-y-auto px-4 pb-8">
            {open.map((t) => <TaskRow key={t.id} task={t} info={taskInfo.get(t.id)} onToggle={toggle} />)}
          </ul>
        </DrawerContent>
      </Drawer>

      <TestDay prominent={finalStretch} />
      <Lessons />
    </div>
  );
}

type WeekInfo = { week: number; done: number; total: number; fullTest: boolean; detail: WeekDetail | undefined };

function Road({ weeks, current, daysLeft, onOpen }: { weeks: WeekInfo[]; current: number; daysLeft: number | null; onOpen: (w: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() === true;
  const stops = roadStops(weeks.length + 1, GAP);
  const height = (stops.at(-1)?.y ?? 0) + 90;
  const road = roadPath(stops);
  const lastDone = weeks.reduce((n, w, k) => (w.done === w.total && n === k - 1 ? k : n), -1);
  const lit = roadPath(stops.slice(0, lastDone + 2));
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.9"] });
  const drawn = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-xl" style={{ aspectRatio: `${ROAD_W} / ${height}` }}>
      <svg viewBox={`0 0 ${ROAD_W} ${height}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d={road} fill="none" strokeWidth="44" strokeLinecap="round" className="stroke-secondary" />
        <motion.path d={road} fill="none" strokeWidth="44" strokeLinecap="round" className="stroke-card dark:stroke-[#2a2a2a]" style={{ pathLength: reduced ? 1 : drawn }} />
        {lit && lastDone >= 0 && <motion.path d={lit} fill="none" strokeWidth="44" strokeLinecap="round" className="stroke-lime" initial={{ pathLength: reduced ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />}
        <motion.path d={road} fill="none" strokeWidth="3" strokeDasharray="14 14" strokeLinecap="round" className="stroke-muted-foreground/40" style={{ opacity: reduced ? 1 : drawn }} />
      </svg>
      {weeks.map((w, k) => {
        const s = stops[k];
        if (!s) return null;
        const done = w.done === w.total;
        const here = w.week === current && !done;
        const left = s.x < ROAD_W / 2;
        return (
          <div key={w.week} className="absolute h-0 w-0" style={{ left: pct(s.x, ROAD_W), top: pct(s.y, height) }}>
            {here && (
              <span className="absolute bottom-10 left-0 -translate-x-1/2 animate-bounce whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg motion-reduce:animate-none dark:bg-white dark:text-black">
                <MapPin className="mr-1 inline h-3 w-3" />You are here
              </span>
            )}
            <button
              type="button"
              onClick={() => onOpen(w.week)}
              aria-label={`Week ${w.week}, ${w.detail?.theme ?? ""}: ${w.done} of ${w.total} tasks done${w.fullTest ? ", includes a full test" : ""}${here ? ", this week" : ""}`}
              className={cn(
                "absolute left-0 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-lg font-bold shadow-md transition-transform hover:scale-110 active:scale-95 motion-reduce:transition-none",
                done ? "bg-lime text-accent-foreground" : here ? "bg-primary text-primary-foreground ring-4 ring-lime dark:bg-white dark:text-black" : "bg-card ring-2 ring-border",
              )}
            >
              {here && <span className="absolute inset-0 animate-ping rounded-full bg-lime/40 motion-reduce:hidden" />}
              {done ? <Check className="h-7 w-7 animate-pop" /> : w.week}
            </button>
            <button
              type="button"
              onClick={() => onOpen(w.week)}
              tabIndex={-1}
              aria-hidden="true"
              className={cn("absolute top-0 w-36 -translate-y-1/2 rounded-2xl bg-card/90 px-3 py-2 text-left shadow-sm backdrop-blur sm:w-48", left ? "left-10" : "right-10 text-right")}
            >
              <span className="block text-[11px] font-semibold text-muted-foreground">Week {w.week}, {w.detail?.phase}</span>
              <span className="line-clamp-2 block text-sm font-semibold leading-snug">{w.detail?.theme ?? `Week ${w.week}`}</span>
              <span className="block text-xs text-muted-foreground">{done ? "Complete" : `${w.done} of ${w.total} done`}</span>
              {w.fullTest && <span className="mt-1 inline-block rounded-full bg-lime px-2 py-px text-[11px] font-semibold text-accent-foreground">Full test</span>}
            </button>
          </div>
        );
      })}
      {(() => {
        const s = stops.at(-1);
        if (!s) return null;
        const left = s.x < ROAD_W / 2;
        return (
          <div className="absolute h-0 w-0" style={{ left: pct(s.x, ROAD_W), top: pct(s.y, height) }}>
            <span className="absolute left-0 top-0 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-lg [background-image:repeating-conic-gradient(rgb(255_255_255/0.12)_0_25%,transparent_0_50%)] [background-size:16px_16px]">
              <Flag className="h-8 w-8" />
            </span>
            <span className={cn("absolute top-0 w-36 -translate-y-1/2 rounded-2xl bg-lime px-3 py-2 text-accent-foreground shadow-sm sm:w-44", left ? "left-12" : "right-12 text-right")}>
              <span className="block text-sm font-bold">Test day</span>
              <span className="block text-xs">{daysLeft === null ? "Add your date in Settings" : daysLeft > 0 ? `${daysLeft} day${daysLeft === 1 ? "" : "s"} to go` : daysLeft === 0 ? "It's today. Good luck!" : "Done. Nice work!"}</span>
            </span>
          </div>
        );
      })()}
    </div>
  );
}

/** A small looping road for the empty state, so students see what they're building. */
function RoadTeaser() {
  const d = "M 30 80 C 90 10, 150 10, 190 60 S 300 110, 350 60 S 420 20, 440 40";
  return (
    <svg viewBox="0 0 470 120" className="h-28 w-full" aria-hidden="true">
      <path d={d} fill="none" strokeWidth="22" strokeLinecap="round" className="stroke-secondary" />
      <path d={d} fill="none" strokeWidth="2" strokeDasharray="8 8" className="road-dash stroke-muted-foreground/50" />
      {[[30, 80], [190, 60], [350, 60]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="12" className={k === 0 ? "fill-lime" : "fill-card stroke-border"} strokeWidth="3" />)}
      <g transform="translate(428 14)" className="fill-primary"><rect width="4" height="30" /><path d="M4 0 h20 l-6 7 l6 7 h-20 z" /></g>
    </svg>
  );
}

function Lessons() {
  if (LESSONS.length === 0) return null;
  return (
    <Panel className="mx-auto mt-6 max-w-xl">
      <h2 className="mb-3 text-lg font-semibold">Lessons</h2>
      <div className="grid gap-2">{LESSONS.filter((l) => !l.topic).map((l) => <LessonCard key={l.youtubeId} lesson={l} compact />)}</div>
    </Panel>
  );
}

type TaskInfo = TaskDetail & { date: string };
const shortDate = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

function PhaseStrip({ current }: { current: string | undefined }) {
  const at = PHASES.findIndex((p) => p.name === current);
  return (
    <ol className="grid grid-cols-4 gap-1.5" aria-label="Plan phases">
      {PHASES.map((p, k) => (
        <li key={p.name} aria-current={k === at ? "step" : undefined} className="min-w-0">
          <span className={cn("block h-2 rounded-full", k < at ? "bg-primary dark:bg-lime" : k === at ? "bg-lime" : "bg-secondary")} />
          <span className={cn("mt-2 block truncate text-xs font-semibold sm:text-sm", k === at ? "text-foreground" : "text-muted-foreground")}>{p.name}</span>
          <span className="hidden text-xs text-muted-foreground sm:block">{p.blurb}</span>
        </li>
      ))}
    </ol>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary"><Icon className="h-4 w-4" /></span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold leading-snug">{value}</p>
      </div>
    </div>
  );
}

function TaskRow({ task: t, info, onToggle }: { task: Task; info: TaskInfo | undefined; onToggle: (t: Task, v: boolean) => void }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-2xl bg-secondary px-4 py-3">
      <Checkbox id={t.id} checked={t.completed} onCheckedChange={(v) => onToggle(t, v === true)} className={cn("mt-0.5 h-6 w-6 rounded-full transition-transform", t.completed && "animate-pop")} />
      <div className="min-w-0">
        <label htmlFor={t.id} className={cn("block text-sm font-medium transition-colors", t.completed && "text-muted-foreground line-through")}>{t.title}</label>
        {info && (
          <p className="mt-1 text-xs text-muted-foreground">
            {info.date}, about {formatMinutes(info.minutes)}. {info.why}
            {info.reviewFirst && <> <Link to="/tools" search={{ tool: info.reviewFirst.tool, ...(t.topic ? { topic: t.topic } : {}) }} className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-2"><BookOpen className="h-3 w-3" />{info.reviewFirst.label}</Link></>}
          </p>
        )}
      </div>
      <Button asChild size="sm" variant={t.completed ? "ghost" : "default"} className="rounded-full">
        <Link to="/practice/session" search={taskSearch(t)} aria-label={`Start: ${t.title}`}>Start</Link>
      </Button>
    </li>
  );
}

function Calendar({ weeks, list, details, info, dateOf, current, onToggle }: { weeks: number[]; list: Task[]; details: WeekDetail[]; info: globalThis.Map<string, TaskInfo>; dateOf: (t: Task) => Date; current: number; onToggle: (t: Task, v: boolean) => void }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-4">
      {weeks.map((w) => {
        const d = details.find((x) => x.week === w);
        const items = list.filter((t) => t.week === w).sort((a, b) => dateOf(a).getTime() - dateOf(b).getTime());
        return (
          <Panel key={w} aria-labelledby={`cal-${w}`} className={cn(w === current && "ring-2 ring-lime")}>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`cal-${w}`} className="text-lg font-semibold">
                <CalendarDays className="mr-2 inline h-4 w-4 align-[-2px]" />Week {w}: {d?.theme}
              </h2>
              <span className="text-sm text-muted-foreground">{d?.phase}{d?.checkpoint ? `, aim for ${d.checkpoint}` : ""}</span>
            </div>
            <ul className="grid gap-2">
              {items.map((t) => <TaskRow key={t.id} task={t} info={info.get(t.id)} onToggle={onToggle} />)}
            </ul>
          </Panel>
        );
      })}
    </div>
  );
}

function TestDay({ prominent }: { prominent: boolean }) {
  return (
    <Panel className={cn("mx-auto mt-6 max-w-3xl", prominent && "ring-2 ring-lime")} aria-labelledby="test-day">
      <h2 id="test-day" className="flex items-center gap-2 text-lg font-semibold"><Flag className="h-5 w-5" />Test-day checklist</h2>
      <p className="mt-1 text-sm text-muted-foreground">{prominent ? "It's nearly time. Go through this before test day." : "For your final week. Rules can change, so check act.org before you go."}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {TEST_DAY.map((g) => (
          <div key={g.title}>
            <h3 className="mb-2 text-sm font-semibold">{g.title}</h3>
            <ul className="grid gap-1.5 text-sm text-muted-foreground">
              {g.items.map((it) => <li key={it} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
