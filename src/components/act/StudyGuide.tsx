import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDeferredValue, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { ClipboardList } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { subjectLabel } from "@/config/app";
import { savePlan } from "@/lib/build-plan";
import { GUIDE_MAX, planFromGuide } from "@/lib/guide";
import { attemptsQuery, profileQuery } from "@/lib/queries";
import { planWeeks, rankTopics } from "@/lib/roadmap";
import { takesScience } from "@/lib/sections";
import { play } from "@/lib/sfx";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

/** Being tested: only accounts given `study_guide: true` in app_metadata see it. Students can't set that themselves. README says how. */
export const hasStudyGuide = (user: Pick<User, "app_metadata">) => user.app_metadata?.["study_guide"] === true;

export function StudyGuide({ user, replacing }: { user: User; replacing: boolean }) {
  const [open, setOpen] = useState(false);
  if (!hasStudyGuide(user)) return null;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline" className="justify-self-start rounded-full"><ClipboardList />Use my study guide</Button></DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <GuideForm userId={user.id} replacing={replacing} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

const EXAMPLE = "Week 1: commas and semicolons\nWeek 2: algebra, geometry\n\nor\n\nMonday: math\nWednesday: reading\nSaturday: full practice test";

function GuideForm({ userId, replacing, onSaved }: { userId: string; replacing: boolean; onSaved: () => void }) {
  const qc = useQueryClient();
  const key = `act-ascend:study-guide:v1:${userId}`;
  const [text, setText] = useState(() => readWelcomePreference(key) ?? "");
  const guide = useDeferredValue(text);
  const profile = useQuery(profileQuery(userId)).data;
  const attempts = useQuery(attemptsQuery(userId)).data;
  const weeks = planWeeks(profile?.test_date);
  const plan = useMemo(() => {
    const answers = (attempts ?? []).map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct }));
    // Science is always ranked here: a guide that asks for it means the student takes it.
    return planFromGuide(guide, { weeks, ranked: rankTopics(answers, [...new Set([...(profile?.weak_sections ?? []), "science"])]), science: takesScience(profile?.weak_sections) });
  }, [guide, weeks, attempts, profile]);

  const save = useMutation({
    mutationFn: () => savePlan(qc, userId, plan.tasks),
    onSuccess: () => { writeWelcomePreference(key, text); play("chime"); toast.success("Your plan is ready."); onSaved(); },
    onError: () => toast.error("Couldn't build your plan. Please try again."),
  });

  const perWeek = Math.round(plan.tasks.length / Math.max(1, plan.weeks));
  const notes = [
    plan.kind === "schedule" && "We kept your schedule and added a weekly review where it had none.",
    plan.kind === "topics" && `We spread these topics over ${weeks} ${weeks === 1 ? "week" : "weeks"}, with reviews and full tests.`,
    perWeek > 8 && `That's about ${perWeek} tasks a week.${profile?.test_date ? "" : " Add your test date in Settings to spread them out."}`,
    plan.skippedScience && "Science is marked optional, so we left it out. Taking it? Pick Science in Settings, then come back.",
    plan.past > 0 && `${plan.past} ${plan.past === 1 ? "line is" : "lines are"} dated before today, so we left ${plan.past === 1 ? "it" : "them"} out.`,
    plan.unmatched > 0 && `${plan.unmatched} ${plan.unmatched === 1 ? "line didn't" : "lines didn't"} name a topic we have practice for.`,
    profile?.test_date && plan.kind === "schedule" && plan.weeks > weeks && `This runs ${plan.weeks} weeks, but your test is in ${weeks}. Shorten it, or check your test date in Settings.`,
  ].filter((n): n is string => typeof n === "string" && n !== "");

  return (
    <form className="grid grid-cols-1 gap-4" onSubmit={(e) => { e.preventDefault(); if (!replacing || window.confirm("Replace your current plan? Ticked-off tasks will be cleared.")) save.mutate(); }}>
      <DialogHeader className="text-left">
        <DialogTitle>Use my study guide</DialogTitle>
        <DialogDescription>Paste a guide from a teacher or a website, or type your own plan. We'll build your roadmap around it.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="study-guide">Study guide or plan</Label>
        <Textarea id="study-guide" value={text} onChange={(e) => setText(e.target.value)} maxLength={GUIDE_MAX} rows={8} placeholder={EXAMPLE} className="rounded-2xl" />
      </div>
      <div aria-live="polite" className="text-sm text-muted-foreground">
        {plan.kind === "none" && guide.trim() !== "" && (plan.past ? "Everything in this guide is dated before today." : "We couldn't find any ACT topics yet. Name what to study, like commas, algebra or main ideas.")}
        {plan.kind !== "none" && notes.map((n) => <p key={n} className="mb-1">{n}</p>)}
      </div>
      {plan.kind !== "none" && (
        <section aria-label="Plan preview" className="grid max-h-64 gap-3 overflow-y-auto rounded-2xl bg-secondary p-4" tabIndex={0}>
          {[...new Set(plan.tasks.map((t) => t.week))].map((w) => (
            <div key={w}>
              <h3 className="text-sm font-semibold">Week {w}</h3>
              <ul className="mt-1 grid gap-1 text-sm">
                {plan.tasks.filter((t) => t.week === w).map((t, k) => (
                  <li key={k} className="flex justify-between gap-3">
                    <span className="min-w-0 break-words">{t.title}</span>
                    <span className="shrink-0 text-muted-foreground">{t.type === "own" ? "To tick off" : t.type === "full_test" ? "Full test" : t.type === "review" ? "Review" : t.topic && !t.title.startsWith(t.topic) ? subjectLabel(t.topic) : null}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}
      <Button type="submit" size="lg" className="rounded-full" disabled={plan.kind === "none" || guide !== text || save.isPending || !attempts || profile === undefined}>{save.isPending ? "Building…" : "Build my plan"}</Button>
    </form>
  );
}
