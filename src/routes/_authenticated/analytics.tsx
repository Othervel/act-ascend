import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BarChart3 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp, EmptyState, PageTitle, Panel, SegmentedBar } from "@/components/act/ui";
import { EstimateTrend } from "@/components/act/EstimateTrend";
import { LEVEL_TONE } from "@/components/act/WeaknessRadar";
import { PillBarChart } from "@/components/act/PillBarChart";
import { DayPartPanel, DifficultyPanel, InsightPanel, PacePanel, StudyCalendar } from "@/components/act/Patterns";
import { attemptsQuery, profileQuery } from "@/lib/queries";
import { accuracy, lastWeeks } from "@/lib/stats";
import { useAskConfidence } from "@/lib/comfort";
import {
  calibration, CALIBRATION_MIN, compositeEstimate, estimateHistory, learnAttempts, MASTERY_LABEL, masteryNeeds, MIN_FOR_ESTIMATE, MISTAKE_TYPES, mistakeProfile, sectionEstimates, targetDifficulty, topicMastery,
  type LearnAttempt, type MasteryLevel, type TopicMastery,
} from "@/lib/learning";
import { APP_NAME, SUBJECTS, subjectLabel } from "@/config/app";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({ meta: [{ title: `Analytics — ${APP_NAME}` }, { name: "description", content: "Your ACT accuracy, pace and trends." }, { property: "og:title", content: `Analytics — ${APP_NAME}` }, { property: "og:description", content: "Your ACT accuracy, pace and trends." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Analytics,
});

function Analytics() {
  const { user } = Route.useRouteContext();
  const attemptsQ = useQuery(attemptsQuery(user.id));
  const profile = useQuery(profileQuery(user.id));
  const tests = useQuery({
    queryKey: ["test-sessions", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.from("sessions").select("id, type, subject, finished_at, score_json").eq("user_id", user.id).in("type", ["diagnostic", "full_test"]).not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(10);
      if (error) throw error;
      return data ?? [];
    },
  });

  if (attemptsQ.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (attemptsQ.isError) return <Panel><p className="text-destructive">Couldn't load your analytics. Refresh to try again.</p></Panel>;

  const learn = learnAttempts(attemptsQ.data);
  const sections = sectionEstimates(learn);
  if (learn.length === 0) {
    return (
      <div>
        <PageTitle title="Analytics" icon={BarChart3} />
        <EmptyState icon={BarChart3} title="No answers yet" body="Your accuracy, pace and trends appear here once you've practiced." action={<Button asChild className="rounded-full"><Link to="/practice">Start practicing</Link></Button>} />
      </div>
    );
  }

  const missed = new Map<string, { topic: string; subject: string; wrong: number; total: number }>();
  for (const a of learn) {
    if (!a.topic || !a.subject) continue;
    const v = missed.get(a.topic) ?? { topic: a.topic, subject: a.subject, wrong: 0, total: 0 };
    v.total++;
    if (!a.correct) v.wrong++;
    missed.set(a.topic, v);
  }
  const mostMissed = [...missed.values()].filter((v) => v.wrong > 0).sort((x, y) => y.wrong - x.wrong).slice(0, 5);

  /** The number the test ended with. A quick check's is the dashboard's estimate as it stood after its last answer; a longer test has its own score. */
  const scoreOf = (t: NonNullable<typeof tests.data>[number]) => {
    const saved = t.score_json as { composite?: number | null; sections?: { score: number }[] } | null;
    if (t.subject) return saved?.sections?.[0]?.score;
    if (t.type !== "diagnostic") return saved?.composite;
    const end = Date.parse(attemptsQ.data.find((a) => a.session_id === t.id)?.created_at ?? t.finished_at ?? "");
    return compositeEstimate(sectionEstimates(learn.filter((a) => Date.parse(a.created_at) <= end)))?.score;
  };

  return (
    <div className="grid gap-4">
      <PageTitle title="Analytics" icon={BarChart3} subtitle={`${learn.length} questions answered, ${accuracy(learn)}% right overall.`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUBJECTS.map((s) => {
          const list = learn.filter((a) => a.subject === s.id);
          const timed = list.filter((a) => a.time > 0);
          const avg = timed.length ? Math.round(timed.reduce((sum, a) => sum + a.time, 0) / timed.length) : null;
          const e = sections.find((x) => x.subject === s.id);
          return (
            <Panel key={s.id}>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-3xl font-bold"><CountUp value={list.length ? `${accuracy(list)}%` : "—"} /></p>
              <div className="my-3"><SegmentedBar value={accuracy(list)} /></div>
              <p className="text-sm text-muted-foreground">{list.length} answered, {avg === null ? "no pace yet" : `${avg}s per question`}</p>
              <p className="text-xs text-muted-foreground">ACT pace: {Math.round((s.minutes * 60) / s.questions)}s</p>
              <p className="mt-3 border-t border-border pt-3 text-sm">{e ? <>Practice estimate <span className="font-semibold tabular-nums">{e.score}</span> <span className="whitespace-nowrap text-muted-foreground">(likely {e.low}–{e.high})</span></> : <span className="text-muted-foreground">Practice estimate after {MIN_FOR_ESTIMATE} different questions</span>}</p>
            </Panel>
          );
        })}
      </div>
      <InsightPanel list={learn} />
      <Panel aria-labelledby="trend-title">
        <h2 id="trend-title" className="text-lg font-semibold">Your estimate over time</h2>
        <p className="mt-1 mb-4 text-sm text-muted-foreground">Practice estimates at the end of each of the last 8 weeks, with their likely range. Not official ACT scores.</p>
        <EstimateTrend history={estimateHistory(learn, 8)} goal={profile.data?.target_score ?? null} />
      </Panel>
      <MasteryMap mastery={topicMastery(learn)} />
      <div className="grid gap-4 lg:grid-cols-2">
        <CalibrationPanel learn={learn} />
        <MistakePanel learn={learn} />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="grid content-start gap-4">
          <DifficultyPanel list={learn} />
          <StudyCalendar list={learn} />
        </div>
        <PacePanel list={learn} />
        <DayPartPanel list={learn} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Panel>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Last 8 weeks</h2>
            <span className="text-sm text-muted-foreground">Questions per week. The fill shows accuracy.</span>
          </div>
          <PillBarChart data={lastWeeks(learn, 8)} />
        </Panel>
        <Panel>
          <h2 className="mb-4 text-lg font-semibold">Most-missed topics</h2>
          {mostMissed.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nothing missed yet. Nice.</p>
          ) : (
            <ul className="grid gap-1">
              {mostMissed.map((t) => (
                <li key={t.topic}>
                  <Link to="/practice/session" search={{ subject: t.subject, topic: t.topic, difficulty: "mixed", count: 10, mode: "untimed" }} aria-label={`${t.topic}: missed ${t.wrong} of ${t.total}. Practice it`} className="-mx-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
                  <div className="min-w-0"><p className="truncate font-medium">{t.topic}</p><p className="text-xs text-muted-foreground">{subjectLabel(t.subject)}</p></div>
                  <span className="rounded-full tone-weak px-3 py-1 text-sm font-semibold">{t.wrong} of {t.total}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
      <Panel>
        <h2 className="mb-4 text-lg font-semibold">Diagnostics and practice tests</h2>
        {(tests.data ?? []).length === 0 ? (
          <p className="text-sm text-muted-foreground">Finished diagnostics and full-length tests show up here.</p>
        ) : (
          <ul className="divide-y divide-border">
            {(tests.data ?? []).map((t) => {
              return (
                <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                  <span><span className="font-medium">{t.subject ? `${subjectLabel(t.subject)} diagnostic` : t.type === "diagnostic" ? "Quick check" : "Full-length test"}</span> <span className="text-sm text-muted-foreground">{new Date(t.finished_at ?? "").toLocaleDateString()}</span></span>
                  <span className="rounded-full bg-lime px-3 py-0.5 font-semibold text-accent-foreground">{scoreOf(t) ?? "—"}</span>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}

const LEVELS: MasteryLevel[] = ["mastered", "proficient", "learning", "started", "new"];

/** Every topic on the test, colored by mastery level, with the score printed so color isn't the only cue. */
function MasteryMap({ mastery }: { mastery: TopicMastery[] }) {
  return (
    <Panel aria-labelledby="mastery-map">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="mastery-map" className="text-lg font-semibold">Mastery map</h2>
          <p className="mt-1 text-sm text-muted-foreground">A topic is rated after 5 answers: 60 or more is Proficient, below that is Learning. Mastered takes 10 answers, a score of 80 and 4 of your last 5 right. Recent and hard questions count more.</p>
        </div>
        <ul className="flex flex-wrap gap-2 text-xs" aria-label="Levels">
          {LEVELS.map((l) => <li key={l} className={cn("rounded-full px-2.5 py-0.5 font-semibold", LEVEL_TONE[l])}>{MASTERY_LABEL[l]}</li>)}
        </ul>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUBJECTS.map((s) => (
          <div key={s.id}>
            <h3 className="mb-2 text-sm font-semibold">{s.label}</h3>
            <ul className="grid gap-1.5">
              {mastery.filter((t) => t.subject === s.id).map((t) => (
                <li key={t.topic}>
                  <Link
                    to="/practice/session"
                    search={{ subject: s.id, topic: t.topic, difficulty: t.level === "new" ? "mixed" : targetDifficulty(t.score), count: 10, mode: "untimed" }}
                    aria-label={`${t.topic}: ${MASTERY_LABEL[t.level]}${t.level === "new" ? "" : `, score ${t.score}, ${t.right} of ${t.answered} right${masteryNeeds(t) ? `, ${masteryNeeds(t)}` : ""}`}. Practice it`}
                    className={cn("flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none", LEVEL_TONE[t.level])}
                  >
                    <span className="min-w-0"><span className="block truncate font-medium">{t.topic}</span>{masteryNeeds(t) && <span className="block text-xs opacity-75">{masteryNeeds(t)}</span>}</span>
                    <span className="shrink-0 font-semibold tabular-nums">{t.level === "new" ? "—" : t.score}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/** How often each confidence level turned out right: metacognition from the student's own ratings. */
function CalibrationPanel({ learn }: { learn: LearnAttempt[] }) {
  const cal = calibration(learn);
  const asking = useAskConfidence();
  const [sure, , guess] = cal.levels;
  const verdict =
    cal.verdict === "overconfident" ? `Only ${sure?.pct}% of your "Sure" answers were right. Before you commit, check what the question actually asks.`
    : cal.verdict === "underconfident" ? `${guess?.pct}% of your guesses were right. Trust your first instinct a little more.`
    : cal.verdict === "calibrated" ? `${sure?.pct}% of your "Sure" answers were right, so your confidence matches your results.`
    : `A verdict shows up after ${CALIBRATION_MIN} answers marked "Sure".`;
  return (
    <Panel aria-labelledby="calibration">
      <h2 id="calibration" className="text-lg font-semibold">How sure vs how right</h2>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">How often you were right at each level of confidence you picked.</p>
      {cal.rated === 0 ? (
        <p className="text-sm text-muted-foreground">
          {asking ? "Pick Sure, Think so or Guessing when you answer in practice and this fills in." : <>Turn on <Link to="/settings" className="font-medium text-foreground underline underline-offset-4">Ask how sure I am</Link> and this fills in as you practice.</>}
        </p>
      ) : (
        <>
          <ul className="grid gap-3">
            {cal.levels.map((l) => (
              <li key={l.value}>
                <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium">{l.label}</span>
                  <span className="tabular-nums text-muted-foreground">{l.answered ? <><span className="font-semibold text-foreground">{l.pct}%</span> right, {l.right} of {l.answered}</> : "Not used yet"}</span>
                </div>
                <SegmentedBar value={l.answered ? l.pct : 0} label={`${l.label}: ${l.answered ? `${l.pct}% right` : "no answers"}`} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">{verdict}</p>
        </>
      )}
    </Panel>
  );
}

/** Misses sorted by cause: the student's own tags first, then what the clock and pace show. */
function MistakePanel({ learn }: { learn: LearnAttempt[] }) {
  const mp = mistakeProfile(learn);
  const max = Math.max(1, ...Object.values(mp.counts));
  const top = MISTAKE_TYPES.find((t) => t.id === mp.top);
  return (
    <Panel aria-labelledby="mistakes">
      <h2 id="mistakes" className="text-lg font-semibold">Why you miss</h2>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">
        {mp.missed === 0
          ? "No misses yet."
          : `${mp.classified} of your ${mp.missed} misses have a reason${mp.classified ? `: ${[mp.tagged ? `${mp.tagged} you tagged` : "", mp.classified > mp.tagged ? `${mp.classified - mp.tagged} read from the clock and your pace` : ""].filter(Boolean).join(", ")}` : ""}.`}
      </p>
      {mp.classified > 0 && (
        <ul className="grid gap-2.5" aria-label="Misses by reason">
          {MISTAKE_TYPES.map((t) => (
            <li key={t.id} className="grid grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)_2rem] items-center gap-3 text-sm">
              <span className="truncate">{t.label}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-secondary"><span className="animate-grow-x block h-full origin-left rounded-full bg-primary dark:bg-lime" style={{ width: `${(mp.counts[t.id] / max) * 100}%` }} /></span>
              <span className="text-right font-semibold tabular-nums">{mp.counts[t.id]}</span>
            </li>
          ))}
        </ul>
      )}
      {top && <p className="mt-4 rounded-2xl bg-secondary px-4 py-3 text-sm"><span className="font-semibold">Most common: {top.label.toLowerCase()}.</span> {top.fix}</p>}
      {mp.missed > mp.classified && <p className="mt-3 text-xs text-muted-foreground">Tag a miss right after you answer in practice to sort the rest.</p>}
    </Panel>
  );
}
