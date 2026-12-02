import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/act/Logo";
import { SUBJECTS, APP_NAME } from "@/config/app";
import { cn } from "@/lib/utils";
import { readWelcomeGoals, writeWelcomePreference, WELCOME_GOALS_KEY } from "@/lib/welcome-preferences";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: `Welcome — ${APP_NAME}` }, { name: "description", content: "Set up your study plan." }, { property: "og:title", content: `Welcome — ${APP_NAME}` }, { property: "og:description", content: "Set up your study plan." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Onboarding,
});

const schema = z.object({
  name: z.string().trim().min(1, "Enter your first name").max(60),
  test_date: z.string().min(1, "Pick your test date"),
  target_score: z.coerce.number().int().min(1, "Target must be 1–36").max(36, "Target must be 1–36"),
  daily_goal: z.coerce.number().int().min(5, "At least 5 a day").max(200, "200 max"),
});

function Onboarding() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState({ name: "", test_date: "", target_score: "30", daily_goal: "20" });
  const [weak, setWeak] = useState<string[]>([]);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    const goals = readWelcomeGoals();
    if (goals) setForm((previous) => ({ ...previous, target_score: String(goals.target_score), test_date: goals.test_date }));
  }, []);

  const save = useMutation({
    mutationFn: async (v: z.infer<typeof schema>) => {
      const { error } = await supabase.from("profiles").upsert({ id: user.id, ...v, weak_sections: weak, onboarded: true });
      if (error) throw error;
    },
    onSuccess: async () => {
      writeWelcomePreference(WELCOME_GOALS_KEY, "null");
      await qc.invalidateQueries({ queryKey: ["profile", user.id] });
      navigate({ to: "/dashboard" });
    },
    onError: () => toast.error("Couldn't save. Please try again."),
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) return setErr(r.error.issues[0]?.message ?? "Check the form");
    setErr(null);
    save.mutate(r.data);
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-xl">
        <Logo />
        <form onSubmit={submit} className="mt-6 grid gap-5 rounded-[2rem] bg-card p-7 sm:p-9" noValidate>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Let's set your goals</h1>
            <p className="mt-1 text-muted-foreground">We'll use this to build your plan. Only what we need.</p>
          </div>
          <div className="grid gap-2"><Label htmlFor="name">First name</Label><Input id="name" className="h-12 rounded-2xl" value={form.name} onChange={set("name")} /></div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="grid gap-2"><Label htmlFor="date">Test date</Label><Input id="date" type="date" className="h-12 rounded-2xl" value={form.test_date} onChange={set("test_date")} /></div>
            <div className="grid gap-2"><Label htmlFor="target">Target score</Label><Input id="target" type="number" min={1} max={36} className="h-12 rounded-2xl" value={form.target_score} onChange={set("target_score")} /></div>
            <div className="grid gap-2"><Label htmlFor="goal">Questions / day</Label><Input id="goal" type="number" min={5} max={200} className="h-12 rounded-2xl" value={form.daily_goal} onChange={set("daily_goal")} /></div>
          </div>
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-sm font-medium">Which sections feel weakest?</legend>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((s) => {
                const on = weak.includes(s.id);
                return (
                  <button type="button" key={s.id} aria-pressed={on} onClick={() => setWeak(on ? weak.filter((w) => w !== s.id) : [...weak, s.id])} className={cn("h-11 rounded-full px-5 text-sm font-medium", on ? "bg-lime text-accent-foreground" : "bg-secondary")}>
                    {s.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
          <Button type="submit" disabled={save.isPending} className="h-12 rounded-full text-base">{save.isPending ? "Saving…" : "Continue to dashboard"}</Button>
        </form>
      </div>
    </div>
  );
}
