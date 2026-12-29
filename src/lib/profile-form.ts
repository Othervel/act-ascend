import { z } from "zod";
import type { Tables } from "@/integrations/supabase/types";
import { localDay } from "@/lib/daily";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your first name").max(60, "Keep your name under 60 characters"),
  test_date: z.string().min(1, "Pick your test date"),
  target_score: z.coerce.number("Target must be 1–36").int("Use a whole number for your target, like 30").min(1, "Target must be 1–36").max(36, "Target must be 1–36"),
  daily_goal: z.coerce.number("Pick how many questions a day").int("Use a whole number of questions a day").min(5, "At least 5 a day").max(200, "200 max"),
});
export type ProfileValues = z.infer<typeof schema>;
export type ProfileDefaults = { name: string; test_date: string; target_score: string; daily_goal: string; weak_sections: string[] };

/** What the goals form starts from: the saved profile, or the usual goals for a new student. */
export const profileDefaults = (p?: Tables<"profiles"> | null): ProfileDefaults => ({
  name: p?.name ?? "", test_date: p?.test_date ?? "", target_score: String(p?.target_score ?? 30), daily_goal: String(p?.daily_goal ?? 20), weak_sections: p?.weak_sections ?? [],
});

/** The values to save, or the first thing to fix. `savedDate` may be in the past: the rest of the form can still change after the test. */
export function checkProfile(form: Record<keyof ProfileValues, string>, savedDate: string, today = localDay()): { values: ProfileValues } | { problem: string } {
  const r = schema.safeParse(form);
  if (!r.success) return { problem: r.error.issues[0]?.message ?? "Check the form" };
  if (r.data.test_date !== savedDate && r.data.test_date < today) return { problem: "That test date has passed. Pick your next one" };
  if (r.data.test_date > "2035-12-31") return { problem: "Pick a test date before 2036" };
  return { values: r.data };
}
