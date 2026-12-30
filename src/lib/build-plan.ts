import type { QueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { attemptsQuery, profileQuery, roadmapQuery } from "@/lib/queries";
import { buildRoadmap, planWeeks, rankTopics, type PlanTask } from "@/lib/roadmap";

/** Replaces the student's roadmap with one built from their test date, chosen sections and latest answers. */
export async function buildPlan(qc: QueryClient, userId: string) {
  const [profile, attempts] = await Promise.all([qc.fetchQuery(profileQuery(userId)), qc.fetchQuery(attemptsQuery(userId))]);
  const topics = rankTopics(attempts.map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct })), profile?.weak_sections ?? []);
  await savePlan(qc, userId, buildRoadmap(planWeeks(profile?.test_date), topics));
}

/** Replaces the student's roadmap with `plan`. */
export async function savePlan(qc: QueryClient, userId: string, plan: PlanTask[]) {
  const del = await supabase.from("roadmap_tasks").delete().eq("user_id", userId);
  if (del.error) throw del.error;
  // Stagger created_at by a millisecond so the plan keeps its order when read back (rows sort by week, then created_at).
  const at = Date.now();
  const { error } = await supabase.from("roadmap_tasks").insert(plan.map((t, k) => ({ ...t, user_id: userId, created_at: new Date(at + k).toISOString() })));
  if (error) throw error;
  await qc.invalidateQueries({ queryKey: roadmapQuery(userId).queryKey });
}
