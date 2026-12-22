import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, type ReactNode } from "react";
import { CalendarDays, Clock, Flame, Pencil, Target, Trophy, UserRound, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp, EmptyState, Panel } from "@/components/act/ui";
import { ContourPanel } from "@/components/act/ContourPanel";
import { LEVEL_TONE } from "@/components/act/WeaknessRadar";
import { Badges } from "@/components/act/Badges";
import { answerCountQuery, attemptsQuery, profileQuery } from "@/lib/queries";
import { badges } from "@/lib/badges";
import { currentStreak, daysUntil, personalBests } from "@/lib/stats";
import { compositeEstimate, learnAttempts, MASTERY_LABEL, sectionEstimates, topicMastery } from "@/lib/learning";
import { formatMinutes } from "@/lib/roadmap";
import { APP_NAME, subjectLabel } from "@/config/app";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: `Profile — ${APP_NAME}` }, { name: "description", content: "Your goals, totals, personal bests and badges." }] }),
  component: ProfilePage,
});

const PILL = "inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm font-medium";

function ProfilePage() {
  const { user } = Route.useRouteContext();
  const profile = useQuery(profileQuery(user.id));
  const attempts = useQuery(attemptsQuery(user.id));
  const count = useQuery(answerCountQuery(user.id));
  const learn = useMemo(() => learnAttempts(attempts.data ?? []), [attempts.data]);
  const m = useMemo(() => ({
    composite: compositeEstimate(sectionEstimates(learn)),
    streak: currentStreak(learn.map((a) => a.created_at)),
    bests: personalBests(learn),
    minutes: Math.round(learn.reduce((n, a) => n + a.time, 0) / 60),
    mastery: topicMastery(learn),
    badges: badges(learn),
  }), [learn]);

  if (profile.isPending || attempts.isPending) return <div className="grid gap-4"><Skeleton className="h-56 rounded-3xl" /><Skeleton className="h-40 rounded-3xl" /><Skeleton className="h-64 rounded-3xl" /></div>;
  if (profile.isError || attempts.isError)
    return (
      <Panel className="grid justify-items-start gap-3">
        <p>Couldn't load your profile.</p>
        <Button variant="secondary" className="rounded-full" onClick={() => { void profile.refetch(); void attempts.refetch(); }}>Try again</Button>
      </Panel>
    );

  const p = profile.data;
  const name = p?.name?.trim() || "Your profile";
  const days = daysUntil(p?.test_date);
  // The answers query stops at the latest 1,000, so the total comes from its own count.
  const total = Math.max(count.data ?? 0, learn.length);
  const best = m.mastery.filter((t) => t.answered >= 5).sort((a, b) => b.score - a.score).slice(0, 5);
  const mastered = m.mastery.filter((t) => t.level === "mastered").length;

  return (
    <div className="grid grid-cols-1 gap-4">
      <ContourPanel className="animate-rise rounded-3xl bg-[#141414] p-6 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <span aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-lime text-accent-foreground">
            {p?.name?.trim() ? <span className="display-wide text-3xl">{p.name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()}</span> : <UserRound className="h-9 w-9" />}
          </span>
          <div className="min-w-0 flex-1 basis-52">
            <h1 className="display-wide text-3xl break-words sm:text-4xl">{name}</h1>
            {p && <p className="mt-2 text-sm text-white/65">Studying here since {new Date(p.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>}
          </div>
          <Button asChild className="rounded-full bg-white text-black hover:bg-white/85"><Link to="/settings"><Pencil />Edit profile</Link></Button>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          <li className={PILL}><Target className="h-4 w-4" />{p?.target_score != null ? `Goal: ${p.target_score}` : "No goal score yet"}</li>
          <li className={PILL}><Trophy className="h-4 w-4" />{m.composite ? `Practice estimate: ${m.composite.score}` : "No estimate yet"}</li>
          <li className={PILL}>
            <CalendarDays className="h-4 w-4" />
            {days === null || !p?.test_date ? "No test date yet" : days < 0 ? "Test date passed" : days === 0 ? "Test day is today" : `${new Date(p.test_date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}, ${days} ${days === 1 ? "day" : "days"} left`}
          </li>
          <li className={PILL}><Clock className="h-4 w-4" />{p?.daily_goal ?? 20} questions a day</li>
          {p && p.weak_sections.length > 0 && <li className={PILL}>Working on {p.weak_sections.map(subjectLabel).join(", ")}</li>}
        </ul>
      </ContourPanel>

      {learn.length === 0 ? (
        <EmptyState
          icon={Flame}
          title="Your story starts with one question"
          body="Your totals, personal bests, best topics and badges show up here as you practice."
          action={<Button asChild className="mt-2 rounded-full"><Link to="/practice">Start practicing</Link></Button>}
        />
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Questions answered" value={total} />
            <Stat label="Time on questions" value={formatMinutes(m.minutes)} note={total > learn.length ? "Last 1,000 answers" : undefined} />
            <Stat label="Current streak" value={`${m.streak} ${m.streak === 1 ? "day" : "days"}`} />
            <Stat label="Topics mastered" value={`${mastered} of ${m.mastery.length}`} />
          </dl>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Panel aria-labelledby="bests-title">
              <h2 id="bests-title" className="text-lg font-semibold">Personal bests</h2>
              {total > learn.length && <p className="mt-1 text-sm text-muted-foreground">From your last 1,000 answers.</p>}
              <ul className="mt-4 grid gap-2">
                <Best icon={Flame} label="Longest streak" value={`${m.bests.streak} ${m.bests.streak === 1 ? "day" : "days"}`} />
                <Best icon={Target} label="Most right in a row" value={m.bests.run} />
                <Best icon={CalendarDays} label="Most questions in a day" value={m.bests.day} />
                <Best icon={Trophy} label="Hard questions right" value={learn.filter((a) => a.correct && a.difficulty === "hard").length} />
              </ul>
            </Panel>
            <Panel aria-labelledby="topics-title">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="topics-title" className="text-lg font-semibold">Best topics</h2>
                <Link to="/analytics" className="text-sm font-medium underline-offset-4 hover:underline">See them all</Link>
              </div>
              {best.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">Answer 5 questions in a topic and it can show up here.</p>
              ) : (
                <ul className="mt-4 grid gap-2">
                  {best.map((t) => (
                    <li key={`${t.subject}|${t.topic}`} className="flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-2">
                      <span className="min-w-0"><span className="block font-medium">{t.topic}</span><span className="block text-xs text-muted-foreground">{subjectLabel(t.subject)}, {t.right} of {t.answered} right</span></span>
                      <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold", LEVEL_TONE[t.level])}>{MASTERY_LABEL[t.level]}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>
          <Badges list={m.badges} />
        </>
      )}
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: ReactNode; note?: string | undefined }) {
  return (
    <div className="animate-rise rounded-3xl bg-card p-5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-2xl font-bold tabular-nums sm:text-3xl lg:text-2xl xl:text-3xl"><CountUp value={value} />{note && <span className="mt-1 block text-xs font-normal text-muted-foreground">{note}</span>}</dd>
    </div>
  );
}

function Best({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: ReactNode }) {
  return (
    <li className="flex min-h-12 items-center gap-3 rounded-2xl bg-secondary px-4 py-2">
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="flex-1">{label}</span>
      <span className="text-lg font-bold tabular-nums">{value}</span>
    </li>
  );
}
