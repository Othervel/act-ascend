import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, Flag, Map, MapPin, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { PageTitle, Panel, SegmentedBar } from "@/components/act/ui";
import { attemptsQuery, profileQuery, roadmapQuery } from "@/lib/queries";
import { ROAD_W, buildRoadmap, planWeeks, rankTopics, roadPath, roadStops, topicSubject } from "@/lib/roadmap";
import { daysUntil } from "@/lib/stats";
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

const taskSearch = (t: Task) =>
  t.type === "practice" && t.topic ? { ...SEARCH, subject: topicSubject(t.topic) ?? "all", topic: t.topic, mode: "untimed" } : { ...SEARCH, subject: "all", mode: t.type === "full_test" ? "full_test" : "missed" };

function Roadmap() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const profile = useQuery(profileQuery(user.id));
  const attempts = useQuery(attemptsQuery(user.id));
  const [openWeek, setOpenWeek] = useState<number | null>(null);
  const key = roadmapQuery(user.id).queryKey;
  const tasks = useQuery(roadmapQuery(user.id));

  const build = useMutation({
    mutationFn: async () => {
      const topics = rankTopics((attempts.data ?? []).map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct })), profile.data?.weak_sections ?? []);
      const plan = buildRoadmap(planWeeks(profile.data?.test_date), topics);
      const del = await supabase.from("roadmap_tasks").delete().eq("user_id", user.id);
      if (del.error) throw del.error;
      const { error } = await supabase.from("roadmap_tasks").insert(plan.map((t) => ({ ...t, user_id: user.id })));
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

  const startedAt = Math.min(...list.map((t) => new Date(t.created_at).getTime()));
  const weekNumbers = [...new Set(list.map((t) => t.week))];
  const thisWeek = Math.min(Math.floor((Date.now() - startedAt) / (7 * 86400000)) + 1, weekNumbers.length);
  const doneCount = list.filter((t) => t.completed).length;
  const daysLeft = daysUntil(profile.data?.test_date);
  const open = openWeek === null ? [] : list.filter((t) => t.week === openWeek);

  return (
    <div>
      <PageTitle title="Roadmap" icon={Map} subtitle={`${doneCount} of ${list.length} tasks done`}>
        <Button variant="outline" className="rounded-full" disabled={build.isPending} onClick={() => window.confirm("Rebuild your plan? Ticked-off tasks will be cleared.") && build.mutate()}>
          <RefreshCw />Rebuild
        </Button>
      </PageTitle>
      <Panel className="mx-auto mb-4 max-w-xl">
        <div className="mb-2 flex items-center justify-between text-sm"><span className="font-medium">Overall progress</span><span className="tabular-nums text-muted-foreground">{Math.round((doneCount / list.length) * 100)}%</span></div>
        <SegmentedBar value={(doneCount / list.length) * 100} segments={weekNumbers.length * 3} />
      </Panel>
      <Road
        weeks={weekNumbers.map((w) => { const items = list.filter((t) => t.week === w); return { week: w, done: items.filter((t) => t.completed).length, total: items.length }; })}
        current={thisWeek}
        daysLeft={daysLeft}
        onOpen={(w) => { play("tick"); setOpenWeek(w); }}
      />
      <Drawer open={openWeek !== null} onOpenChange={(o) => !o && setOpenWeek(null)}>
        <DrawerContent className="mx-auto max-w-xl">
          <DrawerHeader className="text-left">
            <DrawerTitle>Week {openWeek}{openWeek === thisWeek && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 align-middle text-xs font-semibold text-accent-foreground">This week</span>}</DrawerTitle>
            <DrawerDescription>{open.filter((t) => t.completed).length} of {open.length} done. Tick tasks off as you go, or tap Start to jump in.</DrawerDescription>
          </DrawerHeader>
          <ul className="grid gap-2 px-4 pb-8">
            {open.map((t) => (
              <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
                <Checkbox id={t.id} checked={t.completed} onCheckedChange={(v) => toggle(t, v === true)} className={cn("h-6 w-6 rounded-full transition-transform", t.completed && "animate-pop")} />
                <label htmlFor={t.id} className={cn("text-sm font-medium transition-colors", t.completed && "text-muted-foreground line-through")}>{t.title}</label>
                <Button asChild size="sm" variant={t.completed ? "ghost" : "default"} className="rounded-full">
                  <Link to="/practice/session" search={taskSearch(t)} aria-label={`Start: ${t.title}`}>Start<ArrowRight /></Link>
                </Button>
              </li>
            ))}
          </ul>
        </DrawerContent>
      </Drawer>
      <Lessons />
    </div>
  );
}

type WeekInfo = { week: number; done: number; total: number };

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
        <motion.path d={road} fill="none" strokeWidth="3" strokeDasharray="14 14" strokeLinecap="round" className="stroke-muted-foreground/40" style={{ pathLength: reduced ? 1 : drawn }} />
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
              <span className="absolute bottom-10 left-0 -translate-x-1/2 animate-bounce whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg motion-reduce:animate-none">
                <MapPin className="mr-1 inline h-3 w-3" />You are here
              </span>
            )}
            <button
              type="button"
              onClick={() => onOpen(w.week)}
              aria-label={`Week ${w.week}: ${w.done} of ${w.total} tasks done${here ? ", this week" : ""}`}
              className={cn(
                "absolute left-0 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-lg font-bold shadow-md transition-transform hover:scale-110 active:scale-95 motion-reduce:transition-none",
                done ? "bg-lime text-accent-foreground" : here ? "bg-primary text-primary-foreground ring-4 ring-lime" : "bg-card ring-2 ring-border",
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
              className={cn("absolute top-0 w-32 -translate-y-1/2 rounded-2xl bg-card/90 px-3 py-2 text-left shadow-sm backdrop-blur sm:w-40", left ? "left-10" : "right-10 text-right")}
            >
              <span className="block text-sm font-semibold">Week {w.week}</span>
              <span className="block text-xs text-muted-foreground">{done ? "Complete" : `${w.done} of ${w.total} done`}</span>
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
      <div className="grid gap-2">{LESSONS.map((l) => <LessonCard key={l.youtubeId} lesson={l} compact />)}</div>
    </Panel>
  );
}
