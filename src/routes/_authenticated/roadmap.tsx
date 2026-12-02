import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Map, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { PageTitle, Panel } from "@/components/act/ui";
import { attemptsQuery, profileQuery } from "@/lib/queries";
import { buildRoadmap, planWeeks, rankTopics, topicSubject } from "@/lib/roadmap";
import { APP_NAME } from "@/config/app";
import { cn } from "@/lib/utils";
import { LESSONS } from "@/config/lessons";
import { LessonCard } from "@/components/act/LessonCard";

export const Route = createFileRoute("/_authenticated/roadmap")({
  head: () => ({ meta: [{ title: `Roadmap — ${APP_NAME}` }, { name: "description", content: "Your week-by-week ACT study plan." }, { property: "og:title", content: `Roadmap — ${APP_NAME}` }, { property: "og:description", content: "Your week-by-week ACT study plan." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Roadmap,
});

const SEARCH = { topic: "all", difficulty: "mixed", count: 10 };

function Roadmap() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const profile = useQuery(profileQuery(user.id));
  const attempts = useQuery(attemptsQuery(user.id));
  const key = ["roadmap", user.id];
  const tasks = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await supabase.from("roadmap_tasks").select("*").eq("user_id", user.id).order("week").order("created_at");
      if (error) throw error;
      return data ?? [];
    },
  });

  const build = useMutation({
    mutationFn: async () => {
      const topics = rankTopics((attempts.data ?? []).map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct })), profile.data?.weak_sections ?? []);
      const plan = buildRoadmap(planWeeks(profile.data?.test_date), topics);
      const del = await supabase.from("roadmap_tasks").delete().eq("user_id", user.id);
      if (del.error) throw del.error;
      const { error } = await supabase.from("roadmap_tasks").insert(plan.map((t) => ({ ...t, user_id: user.id })));
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
    onError: () => toast.error("Couldn't build your plan. Please try again."),
  });

  async function toggle(id: string, completed: boolean) {
    const { error } = await supabase.from("roadmap_tasks").update({ completed, completed_at: completed ? new Date().toISOString() : null }).eq("id", id);
    if (error) {
      toast.error("Couldn't update the task.");
      return;
    }
    await qc.invalidateQueries({ queryKey: key });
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
        <Panel className="max-w-2xl">
          <h2 className="text-xl font-semibold">Build your {weeks}-week plan</h2>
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
  const thisWeek = Math.floor((Date.now() - startedAt) / (7 * 86400000)) + 1;
  const weekNumbers = [...new Set(list.map((t) => t.week))];
  const doneCount = list.filter((t) => t.completed).length;

  return (
    <div>
      <PageTitle title="Roadmap" icon={Map} subtitle={`${doneCount} of ${list.length} tasks done`}>
        <Button variant="outline" className="rounded-full" disabled={build.isPending} onClick={() => window.confirm("Rebuild your plan? Ticked-off tasks will be cleared.") && build.mutate()}>
          <RefreshCw />Rebuild
        </Button>
      </PageTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {weekNumbers.map((week) => (
          <Panel key={week} className={cn(week === thisWeek && "ring-2 ring-lime-strong")}>
            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-lg font-semibold">Week {week}</h2>
              {week === thisWeek && <span className="rounded-full bg-lime px-2 py-0.5 text-xs font-semibold text-accent-foreground">This week</span>}
            </div>
            <ul className="grid gap-2">
              {list.filter((t) => t.week === week).map((t) => (
                <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
                  <Checkbox id={t.id} checked={t.completed} onCheckedChange={(v) => toggle(t.id, v === true)} />
                  <label htmlFor={t.id} className={cn("truncate text-sm font-medium", t.completed && "text-muted-foreground line-through")}>{t.title}</label>
                  <Link
                    to="/practice/session"
                    search={t.type === "practice" && t.topic ? { ...SEARCH, subject: topicSubject(t.topic) ?? "all", topic: t.topic, mode: "untimed" } : { ...SEARCH, subject: "all", mode: t.type === "full_test" ? "full_test" : "missed" }}
                    aria-label={`Start: ${t.title}`}
                    className="rounded-full p-1 text-muted-foreground hover:text-foreground"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
      <Lessons />
    </div>
  );
}

function Lessons() {
  if (LESSONS.length === 0) return null;
  return (
    <Panel className="mt-4 max-w-2xl">
      <h2 className="mb-3 text-lg font-semibold">Lessons</h2>
      <div className="grid gap-2">{LESSONS.map((l) => <LessonCard key={l.youtubeId} lesson={l} compact />)}</div>
    </Panel>
  );
}
