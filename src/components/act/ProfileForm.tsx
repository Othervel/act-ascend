import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SUBJECTS } from "@/config/app";
import { cn } from "@/lib/utils";

const localToday = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const schema = z.object({
  name: z.string().trim().min(1, "Enter your first name").max(60),
  test_date: z.string().min(1, "Pick your test date").refine((d) => d >= localToday(), "Pick a test date that hasn't passed yet").refine((d) => d <= "2035-12-31", "Pick a test date before 2036"),
  target_score: z.coerce.number().int().min(1, "Target must be 1–36").max(36, "Target must be 1–36"),
  daily_goal: z.coerce.number().int().min(5, "At least 5 a day").max(200, "200 max"),
});

export type ProfileDefaults = { name: string; test_date: string; target_score: string; daily_goal: string; weak_sections: string[] };

/** Goals form shared by onboarding and Settings. Remount with a new `key` to load new defaults. */
export function ProfileForm({ userId, defaults, submitLabel, onSaved }: { userId: string; defaults: ProfileDefaults; submitLabel: string; onSaved: () => void }) {
  const qc = useQueryClient();
  const [form, setForm] = useState({ name: defaults.name, test_date: defaults.test_date, target_score: defaults.target_score, daily_goal: defaults.daily_goal });
  const [weak, setWeak] = useState<string[]>(defaults.weak_sections);
  const [err, setErr] = useState<string | null>(null);

  const save = useMutation({
    mutationFn: async (v: z.infer<typeof schema>) => {
      const { error } = await supabase.from("profiles").upsert({ id: userId, ...v, weak_sections: weak, onboarded: true });
      if (error) throw error;
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["profile", userId] });
      onSaved();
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
    <form onSubmit={submit} className="grid gap-5" noValidate>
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
        <p className="text-sm text-muted-foreground">Science is optional on the ACT and doesn't count toward your Composite. Pick it here if you're taking it, and your plan and full tests will include it.</p>
      </fieldset>
      {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
      <Button type="submit" disabled={save.isPending} className="h-12 rounded-full text-base">{save.isPending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}
