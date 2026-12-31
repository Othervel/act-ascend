import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/** Supabase returns at most this many rows per request, whatever `.limit()` asks for. */
const PAGE = 1000;

/** Every row of a query, a page at a time. `page` must sort by something unique so no row is skipped or repeated. */
export async function allRows<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>): Promise<T[]> {
  const out: T[] = [];
  for (;;) {
    const { data, error } = await page(out.length, out.length + PAGE - 1);
    if (error) throw error;
    out.push(...(data ?? []));
    if ((data?.length ?? 0) < PAGE) return out;
  }
}

export const profileQuery = (userId: string) =>
  queryOptions({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

/** Every answer a student has given, newest first. */
export const attemptsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["attempts", userId],
    queryFn: async () => {
      // Read oldest first, so an answer saved while the pages load can't push a row onto the next page twice.
      const [rows, signals] = await Promise.all([
        allRows((from, to) =>
          supabase
            .from("attempts")
            .select("id, question_id, correct, selected_index, time_spent_sec, created_at, mode, session_id, questions(subject, topic, difficulty)")
            .eq("user_id", userId)
            .order("created_at")
            .order("id")
            .range(from, to),
        ),
        // Confidence and mistake tags need migration 0008; until it's applied this read fails and they stay empty.
        allRows((from, to) => supabase.from("attempts").select("id, confidence, mistake").eq("user_id", userId).or("confidence.not.is.null,mistake.not.is.null").order("id").range(from, to)).catch(() => []),
      ]);
      const byId = new Map(signals.map((s) => [s.id, s]));
      // Newest first from here on.
      return rows.reverse().map((a) => ({ ...a, confidence: byId.get(a.id)?.confidence ?? null, mistake: byId.get(a.id)?.mistake ?? null }));
    },
  });

/** The kinds of test ("diagnostic", "full_test") a student has finished at least once. */
export const finishedTestsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["finished-tests", userId],
    staleTime: 0, // A test's finish time is saved after its results show.
    queryFn: async () => {
      const kinds = await Promise.all(["diagnostic", "full_test"].map(async (type) => {
        const { data, error } = await supabase.from("sessions").select("type").eq("user_id", userId).eq("type", type).not("finished_at", "is", null).limit(1);
        if (error) throw error;
        return data ?? [];
      }));
      return new Set(kinds.flat().map((r) => r.type));
    },
  });

export const bookmarkIdsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["bookmark-ids", userId],
    queryFn: async () => {
      const rows = await allRows((from, to) => supabase.from("bookmarks").select("question_id").eq("user_id", userId).order("question_id").range(from, to));
      return new Set(rows.map((b) => b.question_id));
    },
  });

/** Diagnostic and daily questions stay out of everyday practice, so they are still fresh when a student gets to them. */
export const EVERYDAY = "source_tag.is.null,and(source_tag.not.like.diag-*,source_tag.not.like.daily-*)";

/** Question counts by subject, topic and difficulty. `practice` leaves out the questions practice sets skip. */
export const questionCountsQuery = (practice = false) =>
  queryOptions({
    queryKey: ["question-counts", practice],
    queryFn: () =>
      allRows((from, to) => {
        const q = supabase.from("questions").select("subject, topic, difficulty");
        return (practice ? q.or(EVERYDAY) : q).order("id").range(from, to);
      }),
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
export const QUESTION_COLUMNS = "id, subject, topic, difficulty, passage_id, question_text, choices, source_tag, created_at, figure, skill, category, qtype, position, fixed_on";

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
