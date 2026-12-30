import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { lazy, Suspense, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarDays, ChevronRight, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp, PageTitle, Panel, ProgressRing, SegmentedBar } from "@/components/act/ui";
import { ContourPanel } from "@/components/act/ContourPanel";
import { LEVEL_TONE, WeaknessRadar } from "@/components/act/WeaknessRadar";
import { ReviewForecast } from "@/components/act/ReviewForecast";
import { EstimateTrend } from "@/components/act/EstimateTrend";
import { ScoreGuess } from "@/components/act/ScoreGuess";
import { TypeCard } from "@/components/act/TypeCard";
import { WhyNumber } from "@/components/act/WhyNumber";
import { Badges } from "@/components/act/Badges";
import { SUBJECT_ICON } from "@/components/act/subject-icons";
import { attemptsQuery, finishedTestsQuery, profileQuery, roadmapQuery } from "@/lib/queries";
import { useTalkMe } from "@/lib/talk";
import { badges } from "@/lib/badges";
import { accuracy, currentStreak, daysUntil, lastSevenDays } from "@/lib/stats";
import {
  activeDays, calibration, compositeEstimate, dueReviews, estimateHistory, freshTries, learnAttempts, MASTERY_LABEL, MIN_FOR_ESTIMATE, MISTAKE_TYPES, mistakeProfile,
  planSession, quickCheckNeeds, recentlyMastered, reviewForecast, reviewSchedule, sectionEstimates, studyMinutes, targetDifficulty, topicMastery,
  type LearnAttempt, type SectionEstimate, type SessionPlan, type TopicMastery,
} from "@/lib/learning";
import { APP_NAME, SUBJECTS, subjectLabel } from "@/config/app";
import { cn } from "@/lib/utils";
import { COMPOSITE_SECTIONS, DIAGNOSTIC_PER_SECTION, perQuestionSeconds, takesScience } from "@/lib/sections";
import { currentWeek, startingEstimate, taskDetail, taskSearch, weekDetails } from "@/lib/roadmap";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: `Dashboard — ${APP_NAME}` }, { name: "description", content: "Your ACT progress and goals." }, { property: "og:title", content: `Dashboard — ${APP_NAME}` }, { property: "og:description", content: "Your ACT progress and goals." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Dashboard,
});

// Lazy so KaTeX (via MathText) stays out of the dashboard's first load.
const DailyQuestion = lazy(() => import("@/components/act/DailyQuestion").then((m) => ({ default: m.DailyQuestion })));
const DailyFallback = (
  <section className="rounded-3xl bg-card p-5 sm:p-7">
    <h2 className="display-wide mb-5 text-2xl sm:text-3xl">Daily question</h2>
    <Skeleton className="h-80 rounded-2xl" />
  </section>
);

/** Below this many answers the mastery, review and trend panels have nothing to say yet, so they wait. */
const ENOUGH_FOR_DETAIL = 20;
const QUICK_CHECK = { subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: "diagnostic" } as const;

/** Questions in today's set; the session loader plans with the same count, so the preview matches. */
const SET_SIZE = 10;

type Estimate = { score: number; low: number; high: number };

function Dashboard() {
  const { user } = Route.useRouteContext();
  const profile = useQuery(profileQuery(user.id));
  const attemptsQ = useQuery(attemptsQuery(user.id));
  const talk = useTalkMe();
  const finished = useQuery(finishedTestsQuery(user.id));
  const roadmap = useQuery(roadmapQuery(user.id));
  const learn = useMemo(() => learnAttempts(attemptsQ.data ?? []), [attemptsQ.data]);
  const m = useMemo(() => {
    const sections = sectionEstimates(learn);
    const schedule = reviewSchedule(learn, profile.data?.test_date);
    const mastery = topicMastery(learn);
    const fresh = freshTries(learn);
    const timed = learn.slice(0, 50).filter((a) => a.time > 0);
    return {
      sections,
      composite: compositeEstimate(sections),
      counts: Object.fromEntries(SUBJECTS.map((s) => [s.id, fresh.filter((a) => a.subject === s.id).length])),
      schedule,
      due: dueReviews(schedule).length,
      forecast: reviewForecast(schedule, 7),
      mastery,
      weak: mastery.filter((t) => t.answered >= 3 && t.level !== "mastered").sort((a, b) => a.score - b.score),
      mastered: recentlyMastered(learn),
      plan: planSession(learn, { count: SET_SIZE, subject: "all", testDate: profile.data?.test_date, science: takesScience(profile.data?.weak_sections) }),
      history: estimateHistory(learn, 8),
      pace: timed.length >= 5 ? timed.reduce((n, a) => n + a.time, 0) / timed.length : null,
      tip: coachingTip(learn),
      week: lastSevenDays(learn),
    };
  }, [learn, profile.data]);

  const goal = profile.data?.daily_goal ?? 20;
  const target = profile.data?.target_score ?? null;
  const todayCount = m.week[6]?.count ?? 0;
  const hasData = learn.length > 0;
  const detailed = learn.length >= ENOUGH_FOR_DETAIL;
  const daily = <Suspense fallback={DailyFallback}><DailyQuestion userId={user.id} /></Suspense>;
  const firstName = profile.data?.name?.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const left = goal - todayCount;

  return (
    <div>
      <PageTitle title={`${greeting}${firstName ? `, ${firstName}` : ""}`} icon={TrendingUp} subtitle={!attemptsQ.isPending && !hasData ? "One short check, then your plan is ready." : left <= 0 ? "Daily goal done. Anything more is a bonus." : `${left} question${left === 1 ? "" : "s"} to hit today's goal.`} />

      {attemptsQ.isPending ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <Skeleton className="h-96 rounded-3xl" />
          <Skeleton className="h-96 rounded-3xl" />
          <Skeleton className="h-80 rounded-3xl" />
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      ) : attemptsQ.isError ? (
        <Panel className="grid justify-items-start gap-3">
          <p>Couldn't load your progress.</p>
          <Button variant="secondary" className="rounded-full" onClick={() => void attemptsQ.refetch()}>Try again</Button>
        </Panel>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {hasData ? (
            <>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <ScoreHero learn={learn} science={takesScience(profile.data?.weak_sections)} sections={m.sections} composite={m.composite} counts={m.counts} needs={quickCheckNeeds(learn, takesScience(profile.data?.weak_sections))} target={target} days={daysUntil(profile.data?.test_date)} />
                <TodaySet plan={m.plan} due={m.due} pace={m.pace} tip={m.tip} lead={m.composite !== null} />
              </div>
              <ScoreGuess userId={user.id} testDate={profile.data?.test_date ?? null} estimate={m.composite} />
              {daily}
              <TypeCard learn={learn} />
              {!detailed && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                  <WeekPanel learn={learn} week={m.week} goal={goal} />
                  <div className="grid content-start gap-4">
                    <ThisWeek science={takesScience(profile.data?.weak_sections)} tasks={roadmap.data} attempts={learn} goal={target} />
                    <p className="px-2 text-sm text-muted-foreground">Topic mastery, reviews and your score trend show up here after {ENOUGH_FOR_DETAIL} answers. You have {learn.length}.</p>
                  </div>
                </div>
              )}
              {detailed && <><div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <WeekPanel learn={learn} week={m.week} goal={goal} />
                <Panel aria-labelledby="radar-title" className="max-md:hidden">
                  <h2 id="radar-title" className="text-lg font-semibold">Topic mastery</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Recent answers count most and hard questions count more. The dashed ring marks the score mastery needs.</p>
                  <div className="mt-4"><WeaknessRadar mastery={m.mastery} initial={m.weak[0]?.subject ?? "english"} /></div>
                </Panel>
              </div>

              <div className="grid grid-cols-1 gap-4 max-md:hidden lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <TopicsPanel weak={m.weak.slice(0, 4)} mastered={m.mastered} mastery={m.mastery} />
                <Panel aria-labelledby="reviews-title">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 id="reviews-title" className="text-lg font-semibold">Reviews</h2>
                    <Link to="/review" className="text-sm font-medium underline-offset-4 hover:underline">Open Review</Link>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{m.due === 0 ? "Nothing due today." : `${m.due} due today.`} {m.schedule.length} questions in review in all.</p>
                  <div className="mt-4"><ReviewForecast forecast={m.forecast} /></div>
                </Panel>
              </div>

              <div className="max-md:hidden"><ThisWeek science={takesScience(profile.data?.weak_sections)} tasks={roadmap.data} attempts={learn} goal={target} /></div>

              <Panel aria-labelledby="trend-title" className="max-md:hidden">
                  <h2 id="trend-title" className="text-lg font-semibold">Your estimate over time</h2>
                  <p className="mt-1 mb-4 text-sm text-muted-foreground">Where your practice estimate stood at the end of each of the last 8 weeks. The band is the likely range.</p>
                  <EstimateTrend history={m.history} goal={target} />
              </Panel></>}

              <MoreOnPhone due={m.due} />
              <div className="max-md:hidden"><Badges list={badges(learn, new Date(), talk?.helped ?? null, finished.data)} /></div>
            </>
          ) : (
            <>
              <StartHere days={daysUntil(profile.data?.test_date)} planned={Boolean(roadmap.data?.length)} />
              {daily}
              {roadmap.data?.length ? <ThisWeek science={takesScience(profile.data?.weak_sections)} tasks={roadmap.data} attempts={learn} goal={target} /> : null}
            </>
          )}
        </div>
      )}
    </div>
  );
}

/** One habit worth changing, read from confidence ratings and mistake tags. Null until the data says something. */
function coachingTip(learn: LearnAttempt[]) {
  const recent = learn.slice(0, 200);
  const cal = calibration(recent);
  const [sure, , guess] = cal.levels;
  if (cal.verdict === "overconfident" && sure) return `Only ${sure.pct}% of your "Sure" answers were right lately. Check the question once more before you call it.`;
  const mp = mistakeProfile(recent);
  const top = MISTAKE_TYPES.find((t) => t.id === mp.top);
  if (top && mp.counts[top.id] >= 3) return `Your most common miss lately: ${top.label.toLowerCase()}. ${top.fix}`;
  if (cal.verdict === "underconfident" && guess) return `${guess.pct}% of your guesses were right. You know more than you think.`;
  return null;
}

function TestDate({ days }: { days: number | null }) {
  const cls = "inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm font-medium";
  if (days === null) return <Link to="/settings" className={cn(cls, "hover:bg-white/20")}><CalendarDays className="h-4 w-4" />Add your test date</Link>;
  return (
    <span className={cls}>
      <CalendarDays className="h-4 w-4" />
      {days < 0 ? "Test date passed" : days === 0 ? "Test day is today" : <><CountUp value={days} /> {days === 1 ? "day" : "days"} to test day</>}
    </span>
  );
}

/** The practice estimate on the 1–36 trail: the dot is the estimate, the band its likely range, the flag the goal. */
function ScoreHero({ sections, composite, counts, needs, target, days, science, learn }: { learn: LearnAttempt[]; needs: Record<string, number>; sections: SectionEstimate[]; composite: Estimate | null; counts: Record<string, number>; target: number | null; days: number | null; science: boolean }) {
  const gap = composite && target !== null ? target - composite.score : null;
  const missing = SUBJECTS.filter((s) => (needs[s.id] ?? 0) > 0);
  // Science is in the check for students who take it, but the composite doesn't wait for it.
  const core = missing.filter((s) => COMPOSITE_SECTIONS.includes(s.id));
  const questions = core.reduce((n, s) => n + (needs[s.id] ?? 0), 0);
  const minutes = Math.max(1, Math.round(missing.reduce((n, s) => n + (needs[s.id] ?? 0) * perQuestionSeconds(s.id), 0) / 60));
  // Science is optional, so its tile appears only for students who take it or have practiced it.
  const shown = SUBJECTS.filter((s) => s.id !== "science" || science || (counts[s.id] ?? 0) > 0);
  return (
    <ContourPanel className="animate-rise rounded-3xl bg-[#141414] p-6 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold">Estimated composite</h2>
        <TestDate days={days} />
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-2">
        {composite ? (
          <>
            <p className="display-wide text-7xl leading-[0.85] text-lime tabular-nums sm:text-8xl"><CountUp value={composite.score} /></p>
            <p className="text-lg text-white/75">likely {composite.low}–{composite.high}</p>
            <WhyNumber learn={learn} />
          </>
        ) : (
          <p className="display-wide text-3xl sm:text-5xl">{questions === 1 ? "1 question" : `${questions} questions`} from your score</p>
        )}
      </div>
      <p className="mt-4 max-w-lg text-sm text-white/60">
        {composite
          ? "Worked out from your latest practice answers and how hard they were. It's a practice estimate, not an official ACT score."
          : `One short, untimed check: ${core.map((s) => `${needs[s.id]} ${s.label}`).join(", ")}${missing.length > core.length ? `, plus ${needs["science"]} Science, scored separately` : ""}. You get a practice estimate with a likely range, not an official ACT score.`}
      </p>
      {!composite && (
        <Button asChild size="lg" className="mt-6 h-14 rounded-full bg-lime px-8 text-base text-accent-foreground hover:bg-lime-strong max-sm:w-full">
          <Link to="/practice/session" search={QUICK_CHECK}>Get my composite, about {minutes} min</Link>
        </Button>
      )}
      <ScoreTrail estimate={composite} goal={target} />
      <p className="text-sm text-white/85">
        {target === null ? (
          <><Link to="/settings" className="font-semibold text-lime underline-offset-4 hover:underline">Set a target score</Link> to see how far you have to climb.</>
        ) : gap === null ? (
          `Your goal is ${target}.`
        ) : gap > 0 ? (
          `${gap} point${gap === 1 ? "" : "s"} to your goal of ${target}.`
        ) : (
          `You're at your goal of ${target}. Raise it in Settings when you're ready.`
        )}
      </p>
      <ul className={cn("mt-6 grid gap-2", shown.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4")}>
        {shown.map((s) => {
          const e = sections.find((x) => x.subject === s.id);
          const Icon = SUBJECT_ICON[s.id];
          return (
            <li key={s.id}>
              <Link to="/practice/session" search={{ subject: s.id, topic: "all", difficulty: "mixed", count: 10, mode: "untimed" }} aria-label={`${s.label}: ${e ? `estimate ${e.score}, likely ${e.low} to ${e.high}` : `${Math.min(counts[s.id] ?? 0, MIN_FOR_ESTIMATE)} of ${MIN_FOR_ESTIMATE} answered`}. Practice 10 questions`} className="group block h-full rounded-2xl bg-white/[0.07] px-3 py-3 outline-lime transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-2 motion-reduce:hover:translate-y-0 sm:px-4">
              <p className="flex items-center justify-between gap-1 text-sm text-white/65">{s.label}<Icon aria-hidden="true" className="h-4 w-4 transition-colors group-hover:text-lime" /></p>
              {e ? (
                <>
                  <p className="display-wide mt-1 text-3xl tabular-nums">{e.score}</p>
                  <p className="mt-1 text-xs text-white/55">likely {e.low}–{e.high}</p>
                </>
              ) : (
                <>
                  <span className="mt-3 mb-2 block h-1.5 overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full bg-lime" style={{ width: `${(Math.min(counts[s.id] ?? 0, MIN_FOR_ESTIMATE) / MIN_FOR_ESTIMATE) * 100}%` }} /></span>
                  <p className="text-xs text-white/55">{Math.min(counts[s.id] ?? 0, MIN_FOR_ESTIMATE)} of {MIN_FOR_ESTIMATE} answered</p>
                </>
              )}
              {s.id === "science" && <p className="text-xs text-white/60">Scored separately</p>}
              </Link>
            </li>
          );
        })}
      </ul>
    </ContourPanel>
  );
}

function ScoreTrail({ estimate, goal }: { estimate: Estimate | null; goal: number | null }) {
  const reduce = useReducedMotion() === true;
  const pct = (s: number) => ((s - 1) / 35) * 100;
  const move = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 60, damping: 18, delay: 0.2 } as const);
  return (
    <div className="relative mx-2 mt-14 mb-9 h-2 rounded-full bg-white/15">
      {estimate && (
        <>
          <motion.span className="absolute inset-y-0 left-0 rounded-full bg-white/25" initial={reduce ? false : { width: 0 }} animate={{ width: `${pct(estimate.score)}%` }} transition={move} />
          <motion.span className="absolute -inset-y-1 rounded-full bg-lime/40" initial={reduce ? false : { left: "0%", width: 0 }} animate={{ left: `${pct(estimate.low)}%`, width: `${pct(estimate.high) - pct(estimate.low)}%` }} transition={move} />
        </>
      )}
      {[1, 12, 18, 24, 30, 36].map((t) => (
        <span key={t} className="absolute top-5 -translate-x-1/2 font-display text-xs font-bold tabular-nums text-white/45" style={{ left: `${pct(t)}%` }}>{t}</span>
      ))}
      {goal !== null && (
        <div className="absolute bottom-1 -translate-x-[1px]" style={{ left: `${pct(goal)}%` }}>
          <svg aria-hidden="true" width="34" height="40" viewBox="0 0 34 40" className="overflow-visible"><line x1="1" x2="1" y1="2" y2="40" stroke="currentColor" strokeWidth="2.5" /><path d="M1 2 l28 8 l-28 8 Z" className="fill-lime" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        </div>
      )}
      {estimate && (
        <motion.span className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#141414] bg-lime" initial={reduce ? false : { left: "0%" }} animate={{ left: `${pct(estimate.score)}%` }} transition={move} />
      )}
      <p className="sr-only">{estimate ? `Estimated composite ${estimate.score}, likely between ${estimate.low} and ${estimate.high}, on the 1 to 36 scale.` : "No estimate yet."}{goal !== null ? ` Goal ${goal}.` : ""}</p>
    </div>
  );
}

const REASON = {
  weak: { label: "Focus", tone: "bg-foreground/10" },
  new: { label: "New topic", tone: "border border-dashed border-border" },
  stretch: { label: "Stretch", tone: "bg-lime text-accent-foreground" },
} as const;

function TodaySet({ plan, due, pace, tip, lead }: { lead: boolean; plan: SessionPlan; due: number; pace: number | null; tip: string | null }) {
  const reviews = plan.reviews.length;
  const minutes = pace ? Math.max(1, Math.round((SET_SIZE * pace) / 60)) : null;
  return (
    <Panel className="flex flex-col" aria-labelledby="today-title">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="today-title" className="text-lg font-semibold">Today's set</h2>
        <span className="text-sm text-muted-foreground">{SET_SIZE} questions{minutes ? `, about ${minutes} min` : ""}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Built from your answers: questions due for review first, then the topics that need you most.</p>
      <ul className="mt-4 grid flex-1 auto-rows-fr gap-2">
        {reviews > 0 && (
          <li className="flex items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
            <span className="min-w-0">
              <span className="block font-medium">{reviews} {reviews === 1 ? "review" : "reviews"}</span>
              <span className="block text-xs text-muted-foreground">Questions you missed or guessed before</span>
            </span>
            {due > reviews && <Link to="/review" className="shrink-0 text-xs font-semibold underline-offset-4 hover:underline">{due} due in all</Link>}
          </li>
        )}
        {plan.focus.map((f) => (
          <li key={f.subject + f.topic} className="flex items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
            <span className="min-w-0">
              <span className="block truncate font-medium">{f.topic}</span>
              <span className="block text-xs text-muted-foreground">{subjectLabel(f.subject)}, {f.difficulty} questions</span>
            </span>
            <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold", REASON[f.reason].tone)}>{REASON[f.reason].label}</span>
          </li>
        ))}
      </ul>
      {tip && <p className="mt-4 rounded-2xl bg-lime/20 px-4 py-3 text-sm">{tip}</p>}
      <div className="pt-5">
        <Button asChild size="lg" className={cn("h-14 w-full rounded-full text-base", lead && "bg-lime text-accent-foreground hover:bg-lime-strong")}>
          <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: SET_SIZE, mode: "smart" }}>Start today's set</Link>
        </Button>
      </div>
    </Panel>
  );
}

function WeekPanel({ learn, week, goal }: { learn: LearnAttempt[]; week: ReturnType<typeof lastSevenDays>; goal: number }) {
  const done = week.reduce((n, d) => n + d.count, 0);
  const target = goal * 7;
  const from = new Date();
  from.setHours(0, 0, 0, 0);
  from.setDate(from.getDate() - 6);
  const start = from.getTime();
  const before = new Date(from).setDate(from.getDate() - 7);
  const time = (a: LearnAttempt) => new Date(a.created_at).getTime();
  const thisWeek = learn.filter((a) => time(a) >= start);
  const lastWeek = learn.filter((a) => time(a) < start && time(a) >= before);
  const minutes = studyMinutes(learn, 7);
  const streak = currentStreak(learn.map((a) => a.created_at));
  const max = Math.max(goal, ...week.map((d) => d.count));
  return (
    <Panel aria-labelledby="week-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="week-title" className="text-lg font-semibold">Last 7 days</h2>
        <Link to="/settings" className="text-sm text-muted-foreground underline-offset-4 hover:underline">Goal: {goal} a day</Link>
      </div>
      <div className="mt-4 flex items-center gap-5">
        <ProgressRing value={Math.round(Math.min(100, (done / target) * 100))} size={104} label="Weekly goal" />
        <div className="min-w-0">
          <p className="display-wide text-3xl tabular-nums"><CountUp value={done} /><span className="text-lg text-muted-foreground"> / {target}</span></p>
          <p className="text-sm text-muted-foreground">{done >= target ? "Weekly goal done." : `${target - done} to go for your weekly goal.`}</p>
        </div>
      </div>
      <ol className="mt-6 grid grid-cols-7 gap-1.5" aria-label="Questions each day">
        {week.map((d, k) => (
          <li key={k} className="grid justify-items-center gap-1" aria-label={`${k === 6 ? "Today" : d.label}: ${d.count} questions${d.count ? `, ${d.accuracy}% right` : ""}`}>
            <span className="relative flex h-20 w-full items-end justify-center">
              <span aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-foreground/25" style={{ bottom: `${(goal / max) * 100}%` }} />
              <span className={cn("animate-grow-y w-full max-w-8 origin-bottom rounded-md", d.count === 0 ? "bg-border" : d.count >= goal ? "bg-lime-strong" : "bg-foreground/80")} style={{ height: d.count ? `${(d.count / max) * 100}%` : "3px" }} />
            </span>
            <span className={cn("text-xs", k === 6 ? "font-semibold" : "text-muted-foreground")}>{k === 6 ? "Today" : d.label}</span>
          </li>
        ))}
      </ol>
      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
        <Stat label="Streak" value={`${streak} ${streak === 1 ? "day" : "days"}`} note={streak === 0 ? "Answer a question to start one" : week[6]?.count ? "You've practiced today" : "Practice today to keep it"} />
        <Stat label="Days practiced" value={`${activeDays(learn, 7)} of 7`} note={`${activeDays(learn, 28)} of the last 28`} />
        <Stat label="Time on questions" value={`${minutes} min`} note={`${studyMinutes(learn, 14) - minutes} min the week before`} />
        <Stat label="Accuracy" value={thisWeek.length ? `${accuracy(thisWeek)}%` : "—"} note={lastWeek.length ? `${accuracy(lastWeek)}% the week before` : "Nothing the week before"} />
      </dl>
    </Panel>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-xl font-semibold tabular-nums">{value}</dd>
      <dd className="text-xs text-muted-foreground">{note}</dd>
    </div>
  );
}

function TopicRow({ t }: { t: TopicMastery }) {
  return (
    <li>
      <Link to="/practice/session" search={{ subject: t.subject, topic: t.topic, difficulty: targetDifficulty(t.score), count: 10, mode: "untimed" }} aria-label={`${t.topic}, ${subjectLabel(t.subject)}: ${MASTERY_LABEL[t.level]}, ${t.right} of ${t.answered} right. Practice it`} className="-mx-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
        <span className="min-w-0">
          <span className="block truncate font-medium">{t.topic}</span>
          <span className="block text-xs text-muted-foreground">{subjectLabel(t.subject)}, {t.right} of {t.answered} right</span>
        </span>
        <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums", LEVEL_TONE[t.level])}>{MASTERY_LABEL[t.level]} {t.score}</span>
      </Link>
    </li>
  );
}

function TopicsPanel({ weak, mastered, mastery }: { weak: TopicMastery[]; mastered: TopicMastery[]; mastery: TopicMastery[] }) {
  const closest = mastery.filter((t) => t.level === "proficient").sort((a, b) => b.score - a.score)[0];
  return (
    <Panel className="@container">
      <div className="grid grid-cols-1 gap-6 @lg:grid-cols-2">
        <section aria-labelledby="weak-title">
          <h2 id="weak-title" className="text-lg font-semibold">Needs work</h2>
          {weak.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">Answer 3 or more questions in a topic and your shakiest ones show up here.</p>
          ) : (
            <ul className="mt-3 grid gap-1">{weak.map((t) => <TopicRow key={t.subject + t.topic} t={t} />)}</ul>
          )}
        </section>
        <section aria-labelledby="mastered-title">
          <h2 id="mastered-title" className="text-lg font-semibold">Recently mastered</h2>
          {mastered.length > 0 ? (
            <ul className="mt-3 grid gap-1">{mastered.slice(0, 4).map((t) => <TopicRow key={t.subject + t.topic} t={t} />)}</ul>
          ) : (
            <div className="mt-2 grid gap-2 text-sm text-muted-foreground">
              <p>None in the last two weeks. A topic counts as mastered after 10 answers, a mastery score of 80 and 4 of your last 5 right.</p>
              {closest && <p>Closest: <span className="font-medium text-foreground">{closest.topic}</span> at {closest.score}.</p>}
            </div>
          )}
        </section>
      </div>
    </Panel>
  );
}

const CHECK_STEPS = [
  { title: `Answer ${DIAGNOSTIC_PER_SECTION} questions per section`, body: "No timer. About 20 minutes, and you can guess." },
  { title: "See your composite", body: "An estimated score out of 36, one for each section, and the topics to start with." },
  { title: "Get your plan", body: "Your week-by-week roadmap is built from the results." },
];

/** A new student's dashboard leads with one thing to do; everything else is a smaller way around it. */
function StartHere({ days, planned }: { days: number | null; planned: boolean }) {
  return (
    <ContourPanel className="animate-rise rounded-3xl bg-[#141414] p-6 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:p-10">
      <div className="flex justify-end"><TestDate days={days} /></div>
      <h2 className="display-wide mt-2 text-4xl sm:text-5xl">What would you score today?</h2>
      <p className="mt-3 max-w-lg text-white/75">{planned ? "One quick check gives you an estimated composite, so today's set and your review can aim at what you miss." : "One quick check gives you an estimated composite and builds your study plan."}</p>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {CHECK_STEPS.slice(0, planned ? 2 : 3).map((st, i) => (
          <li key={st.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 font-display text-sm font-extrabold">{i + 1}</span>
            <span><span className="block font-semibold">{st.title}</span><span className="mt-0.5 block text-sm text-white/65">{st.body}</span></span>
          </li>
        ))}
      </ol>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button asChild size="lg" className="h-14 rounded-full bg-lime px-8 text-base text-accent-foreground hover:bg-lime-strong max-sm:w-full">
          <Link to="/practice/session" search={QUICK_CHECK}>Get my composite</Link>
        </Button>
        <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: SET_SIZE, mode: "smart" }} className="inline-flex min-h-11 items-center text-sm font-medium text-white/80 underline-offset-4 hover:underline">Skip it and practice {SET_SIZE} questions</Link>
      </div>
    </ContourPanel>
  );
}

/** Phones keep the score, today's set and the week; these lead to the pages that hold the rest. */
function MoreOnPhone({ due }: { due: number }) {
  const items = [
    { to: "/analytics", title: "Topic mastery and score trend", body: "In Analytics" },
    { to: "/review", title: due === 0 ? "Nothing due for review" : `${due} due for review`, body: "In Review" },
    { to: "/roadmap", title: "This week's tasks", body: "In Roadmap" },
    { to: "/profile", title: "Badges and personal bests", body: "In your profile" },
  ] as const;
  return (
    <nav aria-label="More progress" className="rounded-3xl bg-card p-2 md:hidden">
      <ul>
        {items.map((x) => (
          <li key={x.to}>
            <Link to={x.to} className="flex min-h-14 items-center justify-between gap-3 rounded-2xl px-4 py-2 transition-colors hover:bg-secondary">
              <span className="min-w-0"><span className="block truncate font-medium">{x.title}</span><span className="block text-xs text-muted-foreground">{x.body}</span></span>
              <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

type RoadTask = { id: string; week: number; title: string; type: string; topic: string | null; completed: boolean; created_at: string };

/** This week's slice of the roadmap, so the plan is one tap away from the dashboard. */
function ThisWeek({ tasks, attempts, goal, science }: { tasks: RoadTask[] | undefined; attempts: LearnAttempt[]; goal: number | null; science: boolean }) {
  if (!tasks) return null;
  if (tasks.length === 0) {
    return (
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Plan your weeks</h2>
          <p className="mt-1 text-sm text-muted-foreground">Build a roadmap and you'll see exactly what to do each week until test day.</p>
        </div>
        <Button asChild className="rounded-full"><Link to="/roadmap">Build my roadmap</Link></Button>
      </Panel>
    );
  }
  const week = currentWeek(tasks);
  const startedAt = Math.min(...tasks.map((t) => new Date(t.created_at).getTime()));
  const estimate = compositeEstimate(sectionEstimates(attempts))?.score ?? null;
  const detail = weekDetails(tasks, startingEstimate(attempts, startedAt), goal, science, estimate === null ? null : { week, score: estimate }).find((d) => d.week === week);
  const items = tasks.filter((t) => t.week === week);
  const next = items.find((t) => !t.completed);
  const info = next ? taskDetail(next, attempts, science) : null;
  const done = items.filter((t) => t.completed).length;
  return (
    <Panel aria-labelledby="this-week">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Roadmap, week {week}{detail?.phase ? `: ${detail.phase}` : ""}</p>
          <h2 id="this-week" className="display-wide mt-1 text-2xl">{detail?.theme}</h2>
        </div>
        <Link to="/roadmap" className="inline-flex min-h-11 items-center rounded-full bg-secondary px-4 text-sm font-medium hover:bg-secondary/70">Open roadmap</Link>
      </div>
      <div className="mt-4"><SegmentedBar value={items.length ? (done / items.length) * 100 : 0} segments={Math.max(items.length, 1)} label="This week's progress" /></div>
      <p className="mt-2 text-sm text-muted-foreground">{done} of {items.length} done this week.{detail?.checkpoint ? ` Aim for ${detail.checkpoint} by the end of it.` : ""}</p>
      {next && info ? (
        <div className="mt-4 grid grid-cols-1 items-center gap-3 rounded-2xl bg-secondary p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="font-semibold">{next.title}</p>
            <p className="mt-1 text-sm text-muted-foreground"><Clock className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{info.minutes > 0 && `${info.minutes} min. `}{info.why}</p>
          </div>
          <Button asChild className="rounded-full">
            {next.type === "own" ? <Link to="/roadmap">Tick it off</Link> : <Link to="/practice/session" search={taskSearch(next)}>Start</Link>}
          </Button>
        </div>
      ) : items.length > 0 ? (
        <p className="mt-4 rounded-2xl bg-lime p-4 font-semibold text-accent-foreground">This week is done. Nice work.</p>
      ) : null}
    </Panel>
  );
}
