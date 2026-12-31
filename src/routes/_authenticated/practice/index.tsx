import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { ClipboardCheck, Printer, Shapes, Database, Target, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs, SlideMark } from "@/components/act/ui";
import { attemptsQuery, profileQuery, questionCountsQuery } from "@/lib/queries";
import { formatMinutes, taskMinutes } from "@/lib/roadmap";
import { topicAccuracy } from "@/lib/stats";
import { dueReviews, learnAttempts, planSession, reviewSchedule } from "@/lib/learning";
import { APP_NAME, SUBJECTS, TOPICS, subjectLabel, type Subject } from "@/config/app";
import { DIAGNOSTIC_PER_SECTION, perQuestionSeconds, takesScience } from "@/lib/sections";
import { supabase } from "@/integrations/supabase/client";
import { dropUnfinished, unfinishedSets, type Unfinished } from "@/lib/unfinished";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/practice/")({
  head: () => ({ meta: [{ title: `Practice — ${APP_NAME}` }, { name: "description", content: "Build a focused ACT practice set." }, { property: "og:title", content: `Practice — ${APP_NAME}` }, { property: "og:description", content: "Build a focused ACT practice set." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Practice,
});

const DailyQuestion = lazy(() => import("@/components/act/DailyQuestion").then((m) => ({ default: m.DailyQuestion })));

const DIFFS = ["easy", "medium", "hard", "mixed"] as const;
const COUNTS = [5, 10, 20, 30];
const MODES = [
  { id: "untimed", label: "Untimed", body: "Take your time, see explanations" },
  { id: "timed", label: "Timed", body: "One clock at ACT pace, answers at the end" },
  { id: "missed", label: "Review my mistakes", body: "Questions you got wrong and haven't fixed yet" },
];

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <Panel>
      <h2 className="mb-4 flex items-center gap-3 font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{n}</span>{title}</h2>
      {children}
    </Panel>
  );
}

const SET_NAME: Record<string, string> = { smart: "Today's set", review: "Review", full_test: "Full-length test", missed: "My mistakes", bookmarks: "Bookmarks" };
function setName({ mode, subject, topic }: Unfinished["s"]) {
  if (mode === "diagnostic") return subject === "all" ? "Quick check" : `${subjectLabel(subject as Subject)} diagnostic`;
  return SET_NAME[mode] ?? `${subject === "all" ? "Mixed practice" : subjectLabel(subject as Subject)}${topic === "all" ? "" : `, ${topic}`}`;
}

/** Sets left partway through on this device. */
function Unfinished({ userId }: { userId: string }) {
  const [sets, setSets] = useState<Unfinished[]>([]);
  useEffect(() => setSets(unfinishedSets(userId)), [userId]);
  if (sets.length === 0) return null;
  return (
    <section aria-labelledby="unfinished" className="mb-4 rounded-3xl bg-card p-6">
      <h2 id="unfinished" className="font-semibold">Pick up where you left off</h2>
      <ul className="mt-3 grid gap-2">
        {sets.map((u) => (
          <li key={JSON.stringify(u.s)} className="flex flex-wrap items-center gap-2 rounded-2xl bg-secondary px-4 py-3">
            <div className="mr-auto min-w-0 max-sm:w-full">
              <p className="font-medium">{setName(u.s)}</p>
              <p className="text-sm text-muted-foreground">{u.answered} of {u.ids.length} answered{Object.keys(u.left).length > 0 && ", clock paused"}</p>
            </div>
            <Button variant="ghost" className="rounded-full max-sm:order-last" aria-label={`Remove ${setName(u.s)}`} onClick={() => { dropUnfinished(userId, u.s); setSets(unfinishedSets(userId)); }}>Remove</Button>
            <Button asChild className="rounded-full"><Link to="/practice/session" search={u.s} aria-label={`Continue ${setName(u.s)}`}>Continue</Link></Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Practice() {
  const { user } = Route.useRouteContext();
  const counts = useQuery(questionCountsQuery(true));
  const attempts = useQuery(attemptsQuery(user.id));
  // Section diagnostics are whatever diag-<subject> questions are loaded; packs (with their answers) stay on the server.
  const diag = useQuery({
    queryKey: ["diagnostic-counts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("questions").select("source_tag").like("source_tag", "diag-%");
      if (error) throw error;
      const n = new Map<string, number>();
      for (const r of data ?? []) n.set(r.source_tag ?? "", (n.get(r.source_tag ?? "") ?? 0) + 1);
      return n;
    },
  });
  const profile = useQuery(profileQuery(user.id));
  const science = takesScience(profile.data?.weak_sections);
  const mine = topicAccuracy((attempts.data ?? []).map((a) => ({ topic: a.questions?.topic ?? null, correct: a.correct })));
  const today = useMemo(() => {
    const learn = learnAttempts(attempts.data ?? []);
    const plan = planSession(learn, { count: 10, subject: "all", testDate: profile.data?.test_date, science });
    const parts = [...(plan.reviews.length ? [`${plan.reviews.length} review${plan.reviews.length === 1 ? "" : "s"}`] : []), ...plan.focus.map((f) => f.topic)];
    return { parts, due: dueReviews(reviewSchedule(learn, profile.data?.test_date)).length };
  }, [attempts.data, profile.data, science]);
  const [subject, setSubject] = useState<Subject>("math");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState<string>("mixed");
  const [count, setCount] = useState(10);
  const [mode, setMode] = useState("untimed");

  const rows = counts.data ?? [];
  const inSubject = rows.filter((r) => r.subject === subject);
  const tried = TOPICS[subject].map((t) => ({ t, s: mine.get(t) })).filter((x) => x.s && x.s.total >= 3);
  // Only call a topic "weakest" when there's something to compare and it's actually shaky.
  const low = tried.sort((a, b) => (a.s?.pct ?? 0) - (b.s?.pct ?? 0))[0];
  const weakest = tried.length >= 2 && (low?.s?.pct ?? 100) < 75 ? low?.t : undefined;
  const available = inSubject.filter((r) => (topic === "all" || r.topic === topic) && (difficulty === "mixed" || r.difficulty === difficulty)).length;

  return (
    <div>
      <PageTitle title="Practice Center" icon={Target} subtitle="Do your daily, start today's set, or build your own below." />
      <Unfinished userId={user.id} />
      <div className="mb-4 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section aria-labelledby="today-set" className="animate-rise flex flex-col gap-5 rounded-3xl bg-[#141414] p-6 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 id="today-set" className="display-wide text-2xl">Today's set</h2>
            <p className="mt-2 text-sm text-white/70">{attempts.isPending ? "Picking your questions." : `10 questions picked for you: ${today.parts.join(", ")}.`}</p>
          </div>
          <Button asChild size="lg" className="shrink-0 rounded-full bg-lime text-[#141414] hover:bg-white">
            <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: "smart" }}>Start today's set</Link>
          </Button>
        </section>
        <section aria-labelledby="review-due" className="animate-rise flex flex-col justify-between gap-4 rounded-3xl bg-card p-6">
          <div>
            <h2 id="review-due" className="font-semibold">Review</h2>
            <p className="mt-1 text-sm text-muted-foreground">{attempts.isPending ? "Checking what's due." : today.due ? `${today.due} question${today.due === 1 ? "" : "s"} due today, from misses and lucky guesses.` : "Nothing due today. Misses and lucky guesses come back here."}</p>
          </div>
          <Button asChild variant="secondary" className="self-start rounded-full"><Link to="/review">{today.due ? "Open Review" : "See what's coming"}</Link></Button>
        </section>
      </div>
      <div className="mb-4"><Suspense fallback={<Skeleton className="h-96 rounded-3xl" />}><DailyQuestion userId={user.id} /></Suspense></div>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {[
          { mode: "diagnostic", icon: ClipboardCheck, title: "Quick check", body: `Get your estimated composite. Up to ${DIAGNOSTIC_PER_SECTION} questions a section, untimed.` },
          { mode: "full_test", icon: Timer, title: "Full-length test", body: `${science ? "All four sections" : "English, Math and Reading"}, timed like the real ACT (${formatMinutes(taskMinutes("full_test", science))}).${science ? "" : " Taking Science? Pick it in Settings."}` },
        ].map((t) => (
          <Link key={t.mode} to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: t.mode }} className="group flex items-center gap-4 lift rounded-3xl bg-card p-5 hover:bg-secondary">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-accent-foreground"><t.icon className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="font-semibold">{t.title}</p><p className="text-sm text-muted-foreground">{t.body}</p></div>
          </Link>
        ))}
      </div>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {([{ to: "/moves", icon: Shapes, title: "Name That Move", body: "Don't solve it. Just say what kind of problem it is. About 2 minutes." }, { to: "/paper", icon: Printer, title: "Paper pack", body: "Print your reviews and enter the answers later." }] as const).map((t) => (
          <Link key={t.to} to={t.to} className="lift flex items-center gap-4 rounded-3xl bg-card p-5 hover:bg-secondary">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-accent-foreground"><t.icon className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="font-semibold">{t.title}</p><p className="text-sm text-muted-foreground">{t.body}</p></div>
          </Link>
        ))}
      </div>
      <section aria-labelledby="diag-title" className="mb-6 rounded-3xl bg-card p-5">
        <h2 id="diag-title" className="flex items-center gap-2 font-semibold"><ClipboardCheck className="h-5 w-5" />Section diagnostics</h2>
        <p className="mt-1 text-sm text-muted-foreground">A fixed, timed test for one section with a full score report: difficulty, problem types, ACT categories and every skill.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {SUBJECTS.map((sub) => {
            const n = diag.data?.get(`diag-${sub.id}`) ?? 0;
            if (n === 0) return null;
            return (
              <li key={sub.id}>
                <Link to="/practice/session" search={{ subject: sub.id, topic: "all", difficulty: "mixed", count: n, mode: "diagnostic" }} className="lift flex h-full flex-col rounded-2xl bg-secondary px-4 py-3 hover:bg-lime hover:text-accent-foreground">
                  <span className="font-semibold">{sub.label}</span>
                  <span className="text-xs opacity-75">{n} questions, about {Math.round((n * perQuestionSeconds(sub.id)) / 60)} min</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <div className="mb-6"><PillTabs label="Section" value={subject} onChange={(v) => { setSubject(v); setTopic("all"); }} options={SUBJECTS.map((s) => ({ value: s.id, label: s.label }))} /></div>

      {counts.isPending ? (
        <Skeleton className="h-96 rounded-3xl" />
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid grid-cols-1 gap-4">
            <Step n={1} title="Topic">
              <ul className="grid gap-2 sm:grid-cols-2">
                {["all", ...TOPICS[subject]].map((t) => {
                  const n = t === "all" ? inSubject.length : inSubject.filter((r) => r.topic === t).length;
                  const stat = t === "all" ? undefined : mine.get(t);
                  return (
                    <li key={t}>
                      <button aria-pressed={topic === t} onClick={() => setTopic(t)} className={cn("grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl px-4 py-3 text-left transition-colors", topic === t ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border")}>
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{t === "all" ? "All topics" : t}</span>
                          <span className={cn("block text-xs", topic === t ? "opacity-80" : "text-muted-foreground")}>
                            {t === "all" ? "A mix from the whole section" : stat ? `${stat.pct}% right over ${stat.total} answered` : "Not tried yet"}
                            {t === weakest && <span className="ml-1.5 rounded-full tone-weak px-1.5 py-px font-semibold">Weakest</span>}
                          </span>
                        </span>
                        <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", topic === t ? "bg-lime text-accent-foreground" : "bg-card")} aria-label={`${n} questions`}>{n}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Step>
            <Step n={2} title="Difficulty">
              <div className="flex flex-wrap gap-2">{DIFFS.map((d) => <button key={d} aria-pressed={difficulty === d} onClick={() => setDifficulty(d)} className={cn("relative isolate h-11 rounded-full px-5 text-sm font-medium capitalize", difficulty === d ? "text-primary-foreground" : "bg-secondary")}>{difficulty === d && <SlideMark group="practice-difficulty" className="bg-primary" />}{d}</button>)}</div>
            </Step>
          </div>
          <div className="grid content-start gap-4">
            <Step n={3} title="Number of questions">
              {subject !== "math" && <p className="mb-3 text-sm text-muted-foreground">{SUBJECTS.find((x) => x.id === subject)?.label} keeps each passage's questions together, so a set can run longer than the number you pick.</p>}
              <div className="flex flex-wrap gap-2">{COUNTS.map((c) => <button key={c} aria-pressed={count === c} onClick={() => setCount(c)} className={cn("relative isolate h-11 w-14 rounded-full text-sm font-semibold", count === c ? "text-primary-foreground" : "bg-secondary")}>{count === c && <SlideMark group="practice-count" className="bg-primary" />}{c}</button>)}</div>
            </Step>
            <Step n={4} title="Mode">
              <div className="grid gap-2">{MODES.map((m) => <button key={m.id} aria-pressed={mode === m.id} onClick={() => setMode(m.id)} className={cn("relative isolate rounded-2xl px-4 py-3 text-left", mode === m.id ? "text-accent-foreground" : "bg-secondary")}>{mode === m.id && <SlideMark group="practice-mode" className="bg-lime" />}<p className="font-semibold">{m.label}</p><p className="text-sm opacity-75">{m.body}</p></button>)}</div>
            </Step>
            {available === 0 && mode !== "missed" ? (
              <EmptyState icon={Database} title="No questions yet" body="The question bank is still being built. Check back soon." />
            ) : (
              <Button asChild size="lg" className="h-14 rounded-full text-base">
                <Link to="/practice/session" search={{ subject, topic, difficulty, count, mode }}>
                  Start {mode === "missed" ? "review" : subject === "math" ? `${Math.min(count, available)} questions` : `${Math.min(count, available)}+ questions`}
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
