import type { QueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { QUESTION_COLUMNS, allRows, attemptsQuery, bookmarkIdsQuery, EVERYDAY, profileQuery } from "@/lib/queries";
import { assembleSession, dueReviews, groupByPassage, learnAttempts, quickCheckNeeds, planSession, reviewSchedule } from "@/lib/learning";
import { COMPOSITE_SECTIONS, practicePassages, takesScience, wholePassages } from "@/lib/sections";
import { stillMissed } from "@/lib/stats";
import { SUBJECTS, type Subject } from "@/config/app";
import { dropUnfinished, findUnfinished, type Unfinished } from "@/lib/unfinished";
import type { PracticeSearch } from "@/lib/practice-search";

const SELECT = `${QUESTION_COLUMNS}, passages(title, body, figure_url)`;
const PASSAGE_SUBJECTS = new Set(["english", "reading", "science"]);
const RECENT_DAYS = 3;
const shuffle = <T,>(list: readonly T[]) => [...list].sort(() => Math.random() - 0.5);

const questionRows = () => supabase.from("questions").select(SELECT);
export type SessionQuestion = NonNullable<Awaited<ReturnType<typeof questionRows>>["data"]>[number];
export type LoadedSession = { questions: SessionQuestion[]; pool: SessionQuestion[]; resume?: Unfinished };

export async function byIds(ids: readonly string[]) {
  // The ids travel in the URL, so a long list goes out in chunks.
  const chunks = Array.from({ length: Math.ceil(ids.length / 100) }, (_, k) => ids.slice(k * 100, (k + 1) * 100));
  const parts = await Promise.all(chunks.map(async (chunk) => {
    const { data, error } = await questionRows().in("id", chunk);
    if (error) throw error;
    return data ?? [];
  }));
  return parts.flat();
}

/** An unfinished set with the same settings picks up where it stopped. Otherwise smart and review sets come from the student's own history; the rest follow the search. `pool` feeds follow-up questions. */
export async function loadSession(s: PracticeSearch, userId: string, qc: QueryClient): Promise<LoadedSession> {
  const resume = findUnfinished(userId, s);
  if (resume) {
    const rows = new Map((await byIds([...resume.ids, ...resume.pool])).map((q) => [q.id, q]));
    const pick = (ids: string[]) => ids.flatMap((id) => rows.get(id) ?? []);
    const questions = pick(resume.ids);
    if (questions.length === resume.ids.length) return { questions, pool: pick(resume.pool), resume };
    dropUnfinished(userId, s); // A question was removed since, so the saved place no longer fits.
  }
  if (s.mode === "smart" || s.mode === "review") {
    const [rows, profile] = await Promise.all([qc.fetchQuery(attemptsQuery(userId)), qc.fetchQuery(profileQuery(userId))]);
    const learn = learnAttempts(rows);
    const testDate = profile?.test_date;
    const subject = SUBJECTS.some((x) => x.id === s.subject) ? (s.subject as Subject) : "all";
    if (s.mode === "review") {
      const due = dueReviews(reviewSchedule(learn, testDate)).filter((r) => subject === "all" || r.subject === subject).slice(0, s.count);
      const order = new Map(due.map((r, k) => [r.question_id, k]));
      const rows = await byIds(due.map((r) => r.question_id));
      return { questions: groupByPassage(rows.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))), pool: [] };
    }
    const plan = planSession(learn, { count: s.count, subject, testDate, science: takesScience(profile?.weak_sections) });
    const since = Date.now() - RECENT_DAYS * 86_400_000;
    const recent = new Set(learn.filter((a) => new Date(a.created_at).getTime() >= since).map((a) => a.question_id));
    const topics = [...new Set(plan.focus.map((f) => f.topic))];
    const [reviews, candidates] = await Promise.all([
      byIds(plan.reviews.map((r) => r.question_id)),
      topics.length
        ? allRows((from, to) => questionRows().in("topic", topics).or(EVERYDAY).order("id").range(from, to))
        : Promise.resolve([]),
    ]);
    return assembleSession(plan, reviews, candidates, s.count, recent);
  }
  if (s.mode === "diagnostic" && s.subject !== "all") {
    const { data, error } = await questionRows().eq("source_tag", `diag-${s.subject}`).order("position");
    if (error) throw error;
    return { questions: data ?? [], pool: [] };
  }
  if (s.mode === "diagnostic" || s.mode === "full_test") {
    const [rows, profile] = await Promise.all([s.mode === "full_test" ? [] : qc.fetchQuery(attemptsQuery(userId)), qc.fetchQuery(profileQuery(userId))]);
    const science = takesScience(profile?.weak_sections);
    const learn = learnAttempts(rows);
    const needs = quickCheckNeeds(learn, science);
    const seen = new Set(learn.map((a) => a.question_id));
    const sets = await Promise.all(
      SUBJECTS.filter((sub) => (s.mode === "full_test" ? science || COMPOSITE_SECTIONS.includes(sub.id) : needs[sub.id] > 0)).map(async (sub) => {
        const data = await allRows((from, to) => questionRows().eq("subject", sub.id).or(EVERYDAY).order("id").range(from, to));
        if (s.mode === "full_test") return wholePassages(data, sub.questions);
        // The quick all-section check takes a few loose questions per section; whole passages would make it long.
        return shuffle(data).sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id))).slice(0, needs[sub.id]).sort((a, b) => (a.passage_id ?? "").localeCompare(b.passage_id ?? "") || (a.position ?? 0) - (b.position ?? 0));
      }),
    );
    return { questions: sets.flat(), pool: [] };
  }
  // shortcut: loads every matching question so sets can use any of them; pick ids on the server once a section passes about 1,000.
  const filtered = () => {
    let query = questionRows();
    if (s.subject !== "all") query = query.eq("subject", s.subject);
    if (s.topic !== "all") query = query.eq("topic", s.topic);
    if (s.difficulty !== "mixed") query = query.eq("difficulty", s.difficulty);
    return query;
  };
  if (s.mode === "missed" || s.mode === "bookmarks") {
    const ids =
      s.mode === "missed"
        ? stillMissed(await allRows((from, to) => supabase.from("attempts").select("question_id, correct, created_at").eq("user_id", userId).order("created_at", { ascending: false }).order("id").range(from, to)))
        : [...(await qc.fetchQuery(bookmarkIdsQuery(userId)))];
    const order = new Map(ids.map((id, k) => [id, k]));
    // A review of mistakes takes as many as the student picked, newest first. Bookmarks never leave the list, so they all come.
    const max = s.mode === "missed" ? s.count : 300;
    const rows = (await byIds(ids)).sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)).filter((q) => (s.subject === "all" || q.subject === s.subject) && (s.topic === "all" || q.topic === s.topic) && (s.difficulty === "mixed" || q.difficulty === s.difficulty)).slice(0, max);
    return { questions: groupByPassage(rows), pool: [] };
  }
  const all = await allRows((from, to) => filtered().or(EVERYDAY).order("id").range(from, to));
  const questions = PASSAGE_SUBJECTS.has(s.subject) ? practicePassages(all, s.count) : shuffle(all).slice(0, s.count);
  const used = new Set(questions.map((q) => q.id));
  return { questions, pool: all.filter((q) => !used.has(q.id)) };
}
