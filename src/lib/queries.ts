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

/** Every question column a student may read. correct_index and explanation come from submitAnswers or answerKeys. */
export const QUESTION_COLUMNS = "id, subject, topic, difficulty, passage_id, question_text, choices, source_tag, created_at, figure, skill, category, qtype, position";

export type AnswerKey = { correct_index: number; explanation: string | null };

export type Answer = { question_id: string; selected: number | null; seconds?: number; confidence?: number | null };

/** Saves answers; the database grades them and returns each attempt with its key (tests get no key until answerKeys). `selected: null` is a skip. */
export async function submitAnswers(answers: Answer[], opts: { mode: string; session?: string | null }) {
  const { data, error } = await supabase.rpc("submit_answers", { answers, p_mode: opts.mode, ...(opts.session ? { p_session: opts.session } : {}) });
  if (error) throw error;
  return data ?? [];
}

/** Changes a saved test answer; the database regrades it. Only test answers can change. */
export async function changeTestAnswer(attemptId: string, selected: number, seconds: number) {
  const { error } = await supabase.rpc("change_test_answer", { p_attempt: attemptId, p_selected: selected, p_seconds: seconds });
  if (error) throw error;
}

/** The student's own tag for why an answer was wrong, or null to clear it. */
export async function tagMistake(attemptId: string, mistake: string | null) {
  const { error } = await supabase.rpc("tag_mistake", { p_attempt: attemptId, p_mistake: mistake });
  if (error) throw error;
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
