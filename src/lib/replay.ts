import { SUBJECTS } from "@/config/app";

type Q = { id: string; subject: string };
type A = { question_id: string; selected_index: number | null; time_spent_sec: number; created_at: string };

/** A finished test's questions as they were asked. Tests from before the order was saved go by section, then by when each was answered. */
export function replayOrder<T extends Q>(questions: readonly T[], answers: readonly A[], order?: readonly string[]) {
  const by = new Map(answers.map((a) => [a.question_id, a]));
  const place = new Map(order?.map((id, k) => [id, k]));
  const section = (q: Q) => SUBJECTS.findIndex((s) => s.id === q.subject);
  const sorted = [...questions].sort((a, b) =>
    place.size ? (place.get(a.id) ?? Infinity) - (place.get(b.id) ?? Infinity) || 0 : section(a) - section(b) || (by.get(a.id)?.created_at ?? "").localeCompare(by.get(b.id)?.created_at ?? ""));
  let n = 0;
  return sorted.map((q, k) => {
    n = sorted[k - 1]?.subject === q.subject ? n + 1 : 1;
    const a = by.get(q.id);
    return { q, number: n, selected: a?.selected_index ?? null, seconds: a?.time_spent_sec ?? 0 };
  });
}
