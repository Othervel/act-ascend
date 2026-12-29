import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookmarkX, History, PartyPopper } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs } from "@/components/act/ui";
import { APP_NAME } from "@/config/app";
import { attemptsQuery, bookmarkIdsQuery, profileQuery } from "@/lib/queries";
import { QUESTION_SELECT, QuestionCard } from "@/components/practice/QuestionCard";
import { answerKeys } from "@/lib/queries";
import { ReviewForecast } from "@/components/act/ReviewForecast";
import { dueReviews, learnAttempts, reviewForecast, reviewSchedule } from "@/lib/learning";
import { stillMissed } from "@/lib/stats";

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
  const profile = useQuery(profileQuery(user.id));
  const saved = useQuery(bookmarkIdsQuery(user.id));
  const learn = learnAttempts(attempts.data ?? []);
  const schedule = reviewSchedule(learn, profile.data?.test_date);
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
      const { data, error } = await supabase.from("questions").select(QUESTION_SELECT).in("id", ids);
      if (error) throw error;
      const keys = await answerKeys(ids);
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
            <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 20, mode }}>{tab === "due" ? "Practice what's due" : tab === "mistakes" && lists[tab].length > 20 ? "Practice the newest 20" : "Practice these"}</Link>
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
              {(questions.data ?? []).map((q) => <QuestionCard key={q.id} q={q} item={byId.get(q.id)} userId={user.id} saved={tab === "saved"} />)}
            </ul>
          )}
        </div>

        <aside className="grid content-start gap-4">
          <Panel>
            <h2 className="font-semibold">Next 7 days</h2>
            <p className="mt-1 text-sm text-muted-foreground">{due.length === 0 ? "Nothing due today." : `${due.length} due today.`} {schedule.length} in review in all.</p>
            <div className="mt-4"><ReviewForecast forecast={forecast} /></div>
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
