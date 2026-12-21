import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const profileQuery = (userId: string) =>
  queryOptions({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const attemptsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["attempts", userId],
    queryFn: async () => {
      const [{ data, error }, signals] = await Promise.all([
        supabase
          .from("attempts")
          .select("id, question_id, correct, selected_index, time_spent_sec, created_at, mode, questions(subject, topic, difficulty)")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(1000),
        // Confidence and mistake tags need migration 0008; until it's applied this read fails and they stay empty.
        supabase.from("attempts").select("id, confidence, mistake").eq("user_id", userId).or("confidence.not.is.null,mistake.not.is.null").order("created_at", { ascending: false }).limit(1000),
      ]);
      if (error) throw error;
      const byId = new Map((signals.error ? [] : (signals.data ?? [])).map((s) => [s.id, s]));
      return (data ?? []).map((a) => ({ ...a, confidence: byId.get(a.id)?.confidence ?? null, mistake: byId.get(a.id)?.mistake ?? null }));
    },
  });

/** Every answer ever given. attemptsQuery stops at the latest 1,000. The key sits under "attempts" so it refreshes with them. */
export const answerCountQuery = (userId: string) =>
  queryOptions({
    queryKey: ["attempts", userId, "count"],
    queryFn: async () => {
      const { count, error } = await supabase.from("attempts").select("id", { count: "exact", head: true }).eq("user_id", userId);
      if (error) throw error;
      return count ?? 0;
    },
  });

export const bookmarkIdsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["bookmark-ids", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("bookmarks").select("question_id").eq("user_id", userId);
      if (error) throw error;
      return new Set((data ?? []).map((b) => b.question_id));
    },
  });

/** Question counts by subject, topic and difficulty. `practice` leaves out diagnostic questions, which practice sets skip. */
export const questionCountsQuery = (practice = false) =>
  queryOptions({
    queryKey: ["question-counts", practice],
    queryFn: async () => {
      let q = supabase.from("questions").select("subject, topic, difficulty");
      if (practice) q = q.or("source_tag.is.null,source_tag.not.like.diag-*");
      const { data, error } = await q.limit(2000);
      if (error) throw error;
      return data ?? [];
    },
  });

export const isAdminQuery = (userId: string) =>
  queryOptions({
    queryKey: ["is-admin", userId],
    queryFn: async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
      return Boolean(data);
    },
  });

export const roadmapQuery = (userId: string) =>
  queryOptions({
    queryKey: ["roadmap", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("roadmap_tasks").select("*").eq("user_id", userId).order("week").order("created_at").order("id");
      if (error) throw error;
      return data ?? [];
    },
  });
