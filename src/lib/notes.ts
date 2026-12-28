import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { allRows } from "@/lib/queries";

export const NOTE_MAX = 200;

/** Notes a student left for themselves, by question. Null until migration 0015 is applied, which hides the feature. */
export const notesQuery = (userId: string) =>
  queryOptions({
    queryKey: ["notes", userId],
    queryFn: () =>
      allRows((from, to) => supabase.from("question_notes").select("question_id, note").eq("user_id", userId).order("question_id").range(from, to))
        .then((rows) => new Map(rows.map((r) => [r.question_id, r.note])), () => null),
    staleTime: 5 * 60_000,
  });

/** An empty note deletes it. */
export async function saveNote(userId: string, questionId: string, note: string) {
  const text = note.trim().slice(0, NOTE_MAX);
  const { error } = text
    ? await supabase.from("question_notes").upsert({ user_id: userId, question_id: questionId, note: text, updated_at: new Date().toISOString() })
    : await supabase.from("question_notes").delete().eq("user_id", userId).eq("question_id", questionId);
  return !error;
}
