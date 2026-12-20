import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowRight, BookmarkX, ChevronDown, History, PartyPopper } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { PassageView } from "@/components/act/PassageView";
import { APP_NAME, choiceLetters, subjectLabel } from "@/config/app";
import { QUESTION_COLUMNS, answerKeys, attemptsQuery, bookmarkIdsQuery, submitAnswers, type AnswerKey } from "@/lib/queries";
import { dueReviews, learnAttempts, reviewForecast, reviewSchedule, type ReviewItem } from "@/lib/learning";
import { stillMissed } from "@/lib/stats";
import { withLetters } from "@/lib/explain";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const TABS = ["due", "mistakes", "guessed", "hardest", "saved"] as const;
type Tab = (typeof TABS)[number];
const LABEL: Record<Tab, string> = { due: "Due", mistakes: "Mistakes", guessed: "Guessed", hardest: "Hardest", saved: "Saved" };
const BLURB: Record<Tab, string> = {
  due: "Missed and guessed questions come back on a schedule. Answer one right after the gap and the next gap grows.",
  mistakes: "Questions you got wrong the last time you answered them.",
  guessed: "Right answers you marked as a guess. Prove them once more.",
  hardest: "Missed more than once, or missed while you were sure. These are worth slow, careful work.",
  saved: "Questions you bookmarked while practicing.",
};
const EMPTY: Record<Tab, string> = {
  due: "Nothing is due right now. Missed questions return here the day after you miss them.",
  mistakes: "No open mistakes. Every question you missed, you've since gotten right.",
  guessed: "No lucky guesses on record. Rate how sure you are while practicing to fill this list.",
  hardest: "Nothing here yet. Questions missed twice, or missed while you were sure, show up here.",
  saved: "Tap the bookmark on any question to save it here.",
};
const MAX_IDS = 150;
const SELECT = `${QUESTION_COLUMNS}, passages(title, body, figure_url)`;

export const Route = createFileRoute("/_authenticated/review")({
  validateSearch: (s: Record<string, unknown>): { tab?: Tab } => (TABS.includes(s["tab"] as Tab) ? { tab: s["tab"] as Tab } : {}),
  head: () => ({ meta: [{ title: `Review — ${APP_NAME}` }, { name: "description", content: "Spaced review of the questions you missed, guessed and saved." }, { property: "og:title", content: `Review — ${APP_NAME}` }, { property: "og:description", content: "Spaced review of the questions you missed, guessed and saved." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Review,
});

function Review() {
  const { user } = Route.useRouteContext();
  const { tab = "due" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const attempts = useQuery(attemptsQuery(user.id));
  const saved = useQuery(bookmarkIdsQuery(user.id));
  const learn = learnAttempts(attempts.data ?? []);
  const schedule = reviewSchedule(learn);
  const due = dueReviews(schedule);
  const forecast = reviewForecast(schedule, 7);
  const byId = new Map(schedule.map((r) => [r.question_id, r]));

  const latest = new Map<string, (typeof learn)[number]>();
  for (const a of learn) if (!latest.has(a.question_id)) latest.set(a.question_id, a); // attempts arrive newest first
  const lists: Record<Tab, string[]> = {
    due: due.map((r) => r.question_id),
    mistakes: stillMissed(learn),
    guessed: [...latest.values()].filter((a) => a.correct && a.confidence === 1).map((a) => a.question_id),
    hardest: schedule.filter((r) => r.lapses >= 2 || r.misconception).sort((a, b) => Number(b.misconception) - Number(a.misconception) || b.lapses - a.lapses).map((r) => r.question_id),
    saved: [...(saved.data ?? [])],
  };
  const ids = lists[tab].slice(0, MAX_IDS);
  const questions = useQuery({
    queryKey: ["review-questions", ids],
    enabled: ids.length > 0,
    queryFn: async () => {
      // Keys come only for questions already answered; a saved question that never was gets its key once checked.
      const [{ data, error }, keys] = await Promise.all([supabase.from("questions").select(SELECT).in("id", ids), answerKeys(ids)]);
      if (error) throw error;
      const order = new Map(ids.map((id, k) => [id, k]));
      return (data ?? []).map((q) => ({ ...q, key: keys.get(q.id) ?? null })).sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    },
  });

  const practice: Partial<Record<Tab, string>> = { due: "review", mistakes: "missed", saved: "bookmarks" };
  const mode = practice[tab];
  const loading = attempts.isPending || saved.isPending;

  return (
    <div>
      <PageTitle title="Review" icon={History} subtitle="Every miss comes back until it sticks.">
        {mode && lists[tab].length > 0 && (
          <Button asChild className="rounded-full">
            <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 20, mode }}>{tab === "due" ? "Practice what's due" : "Practice these"}</Link>
          </Button>
        )}
      </PageTitle>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="grid min-w-0 content-start gap-4">
          <PillTabs value={tab} onChange={(t) => void navigate({ search: { tab: t }, replace: true })} label="Review lists" options={TABS.map((t) => ({ value: t, label: loading ? LABEL[t] : `${LABEL[t]} ${lists[t].length}` }))} />
          <p className="text-sm text-muted-foreground">{BLURB[tab]}</p>
          {loading || (ids.length > 0 && questions.isPending) ? (
            <div className="grid gap-3">{[0, 1, 2].map((k) => <Skeleton key={k} className="h-24 rounded-3xl" />)}</div>
          ) : attempts.isError || questions.isError ? (
            <Panel className="grid justify-items-start gap-3">
              <p>Couldn't load your review lists.</p>
              <Button variant="secondary" className="rounded-full" onClick={() => { void attempts.refetch(); void questions.refetch(); }}>Try again</Button>
            </Panel>
          ) : ids.length === 0 ? (
            <EmptyState icon={tab === "saved" ? BookmarkX : PartyPopper} title={tab === "due" ? "All caught up" : "Nothing here"} body={EMPTY[tab]} action={<Button asChild className="rounded-full"><Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: "smart" }}>Start today's set</Link></Button>} />
          ) : (
            <ul className="grid gap-3">
              {(questions.data ?? []).map((q) => <ReviewRow key={q.id} q={q} item={byId.get(q.id)} userId={user.id} saved={tab === "saved"} />)}
            </ul>
          )}
        </div>

        <aside className="grid content-start gap-4">
          <Panel>
            <h2 className="font-semibold">Next 7 days</h2>
            <p className="mt-1 text-sm text-muted-foreground">{due.length === 0 ? "Nothing due today." : `${due.length} due today.`} {schedule.length} in review in all.</p>
            <ol className="mt-4 grid grid-cols-7 items-end gap-1.5" aria-label="Reviews due each day">
              {forecast.map((d, k) => {
                const max = Math.max(1, ...forecast.map((x) => x.count));
                const day = new Date(d.date).toLocaleDateString("en-US", { weekday: "narrow" });
                return (
                  <li key={d.date} className="grid justify-items-center gap-1" aria-label={`${k === 0 ? "Today" : new Date(d.date).toLocaleDateString("en-US", { weekday: "long" })}: ${d.count}`}>
                    <span className="text-xs tabular-nums text-muted-foreground">{d.count || ""}</span>
                    <span className="flex h-20 w-full items-end overflow-hidden rounded-lg bg-secondary">
                      <span className={cn("animate-grow-y w-full origin-bottom rounded-lg", k === 0 ? "bg-lime-strong" : "bg-primary/70 dark:bg-lime/60")} style={{ height: `${(d.count / max) * 100}%` }} />
                    </span>
                    <span className={cn("text-xs", k === 0 ? "font-semibold" : "text-muted-foreground")}>{k === 0 ? "Today" : day}</span>
                  </li>
                );
              })}
            </ol>
          </Panel>
          <Panel>
            <h2 className="font-semibold">How review works</h2>
            <ol className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li>Miss a question, or guess it right, and it comes back the next day.</li>
              <li>Get it right after the gap and it waits longer: 3 days, a week, 16 days, then 35.</li>
              <li>Miss it again and it starts over. Get it right after the longest gap and it's done.</li>
            </ol>
          </Panel>
        </aside>
      </div>
    </div>
  );
}

type Row = { id: string; subject: string; topic: string; difficulty: string; question_text: string; choices: unknown; key: AnswerKey | null; figure: string | null; passage_id: string | null; passages: { title: string; body: string; figure_url: string | null } | null };

function ReviewRow({ q, item, userId, saved }: { q: Row; item: ReviewItem | undefined; userId: string; saved: boolean }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [key, setKey] = useState<AnswerKey | null>(q.key);
  const [showPassage, setShowPassage] = useState(false);
  const choices = Array.isArray(q.choices) ? (q.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(q.subject, 1, choices.length);
  const correct = key !== null && sel === key.correct_index;
  const next = item && item.due > Date.now() ? new Date(item.due).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : null;

  async function check() {
    if (sel === null || busy) return;
    setBusy(true);
    try {
      // The database grades the retry and sends back the key.
      const [row] = await submitAnswers([{ question_id: q.id, selected: sel }], { mode: "review" });
      if (!row || row.correct_index === null) throw new Error("No result");
      setKey({ correct_index: row.correct_index, explanation: row.explanation });
      setChecked(true);
      play(row.correct ? "correct" : "wrong");
      void qc.invalidateQueries({ queryKey: ["attempts", userId] });
    } catch {
      toast.error("Couldn't save your answer.");
    } finally {
      setBusy(false);
    }
  }

  async function unsave() {
    const { error } = await supabase.from("bookmarks").delete().eq("user_id", userId).eq("question_id", q.id);
    if (error) { toast.error("Couldn't remove the bookmark."); return; }
    void qc.invalidateQueries({ queryKey: bookmarkIdsQuery(userId).queryKey });
    void qc.invalidateQueries({ queryKey: ["bookmarks", userId] });
  }

  return (
    <li>
      <Panel className="p-0 sm:p-0">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 p-5 sm:p-6">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="grid min-w-0 gap-1 text-left">
            <span className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
              <span>{subjectLabel(q.subject)}, {q.topic}</span>
              {item?.misconception && <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-destructive">Missed while sure</span>}
              {item && item.lapses >= 2 && <span className="rounded-full bg-secondary px-2 py-0.5">Missed {item.lapses} times</span>}
              {next && <span className="rounded-full bg-secondary px-2 py-0.5">Back on {next}</span>}
            </span>
            <MathText text={q.question_text} className={cn("font-medium", !open && "line-clamp-2")} />
          </button>
          <div className="flex items-center gap-1">
            {saved && <Button variant="ghost" size="icon" aria-label="Remove bookmark" className="rounded-full" onClick={() => void unsave()}><BookmarkX /></Button>}
            <Button variant="ghost" size="icon" aria-label={open ? "Hide question" : "Try this question"} aria-expanded={open} className="rounded-full" onClick={() => setOpen(!open)}>
              <ChevronDown className={cn("transition-transform duration-200", open && "rotate-180")} />
            </Button>
          </div>
        </div>
        {open && (
          <div className="animate-rise grid gap-4 border-t border-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            {q.passages && (
              <div>
                <Button variant="secondary" size="sm" className="rounded-full" aria-expanded={showPassage} onClick={() => setShowPassage(!showPassage)}>{showPassage ? "Hide passage" : `Read the passage: ${q.passages.title}`}</Button>
                {showPassage && <div className="mt-3"><PassageView title={q.passages.title} body={q.passages.body} figure={q.passages.figure_url} active={q.subject === "english" ? Number(/^\[(\d+)\]/.exec(q.question_text)?.[1] ?? NaN) : undefined} /></div>}
              </div>
            )}
            {q.figure && <img src={q.figure} alt="Figure for this question" className="mx-auto max-h-72 w-full max-w-md object-contain dark:invert" />}
            <ul className="grid gap-2">
              {choices.map((c, k) => {
                const right = checked && k === key?.correct_index;
                const wrong = checked && k === sel && !right;
                return (
                  <li key={k}>
                    <button type="button" disabled={checked} aria-pressed={sel === k} onClick={() => setSel(k)} className={cn("flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors", checked ? (right ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : "bg-secondary") : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border", right && "animate-pop", wrong && "animate-shake")}>
                      <span className="font-bold">{letters[k]}</span><MathText text={c} />
                    </button>
                  </li>
                );
              })}
            </ul>
            {checked ? (
              <div className="animate-rise grid gap-2 rounded-2xl bg-secondary p-4">
                <p className="font-semibold">{sel === null ? "Here's the worked answer." : correct ? "Correct. It will come back after a longer gap." : "Not yet. It comes back tomorrow."}</p>
                {key?.explanation && <Explanation text={withLetters(key.explanation, letters)} />}
              </div>
            ) : (
              <div className="flex flex-wrap justify-end gap-2">
                {key && <Button variant="ghost" className="rounded-full" onClick={() => setChecked(true)} disabled={sel !== null}>Show the answer</Button>}
                <Button className="rounded-full" disabled={sel === null || busy} onClick={() => void check()}>{busy ? "Checking…" : <>Check<ArrowRight /></>}</Button>
              </div>
            )}
          </div>
        )}
      </Panel>
    </li>
  );
}
