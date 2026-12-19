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
        .select("id, correct, time_spent_sec, created_at, mode, questions(subject, topic, difficulty)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return data ?? [];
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

/** Every question column a student may read. correct_index and explanation come from submitAnswers or answerKeys. */
export const QUESTION_COLUMNS = "id, subject, topic, difficulty, passage_id, question_text, choices, source_tag, created_at, figure, skill, category, qtype, position";

export type AnswerKey = { correct_index: number; explanation: string | null };

/** Saves answers; the database grades them and returns each question's key. `selected: null` is a skip. */
export async function submitAnswers(answers: { question_id: string; selected: number | null }[], opts: { mode: string; session?: string | null; seconds?: number }) {
  const { data, error } = await supabase.rpc("submit_answers", { answers, p_mode: opts.mode, p_seconds: opts.seconds ?? 0, ...(opts.session ? { p_session: opts.session } : {}) });
  if (error) throw error;
  return data ?? [];
}

/** Keys for questions the student has answered (admins: any question). Unanswered questions are left out. */
export async function answerKeys(ids: string[]) {
  const keys = new Map<string, AnswerKey>();
  if (ids.length === 0) return keys;
  const { data, error } = await supabase.rpc("question_keys", { ids });
  if (error) throw error;
  for (const k of data ?? []) keys.set(k.id, { correct_index: k.correct_index, explanation: k.explanation });
  return keys;
}
