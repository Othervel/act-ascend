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
      const { data, error } = await supabase
        .from("attempts")
        .select("id, correct, time_spent_sec, created_at, mode, questions(subject, topic)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return data ?? [];
    },
  });

export const questionCountsQuery = () =>
  queryOptions({
    queryKey: ["question-counts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("questions").select("subject, topic, difficulty").limit(1000);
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
      const { data, error } = await supabase.from("roadmap_tasks").select("*").eq("user_id", userId).order("week").order("created_at");
      if (error) throw error;
      return data ?? [];
    },
  });
