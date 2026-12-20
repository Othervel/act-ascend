import { Link } from "@tanstack/react-router";
import { CircleAlert, TrendingUp } from "lucide-react";
import { Panel, SegmentedBar } from "@/components/act/ui";
import { activityDays, byDayPart, byDifficulty, insights, MIN_SAMPLE, paceSplit, type Bucket, type PatternAttempt } from "@/lib/patterns";
import { cn } from "@/lib/utils";

/** Notes written from the student's own answers, worst news first. Dark ink panel so it reads as the page's headline. */
export function InsightPanel({ list }: { list: PatternAttempt[] }) {
  const notes = insights(list);
  return (
    <section aria-labelledby="insights" className="animate-rise rounded-3xl bg-[#141414] p-5 text-[#f5f5f2] sm:p-6 dark:ring-1 dark:ring-white/10">
      <h2 id="insights" className="text-lg font-semibold">What your answers say</h2>
      {notes.length === 0 ? (
        <p className="mt-2 max-w-prose text-sm text-white/70">
          {list.length < 40
            ? "Notes about your pace, difficulty and study times show up once you've answered a few more questions in each area."
            : "No strong patterns right now. Your accuracy is steady across pace, difficulty and time of day."}
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {notes.map((n) => {
            const Icon = n.tone === "good" ? TrendingUp : CircleAlert;
            return (
              <li key={n.id} className="flex gap-3 rounded-2xl bg-white/5 p-4">
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full", n.tone === "good" ? "bg-lime text-[#141414]" : "bg-white/10 text-lime")}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed">{n.text}</p>
                  {n.practice && (
                    <Link
                      to="/practice/session"
                      search={{ subject: n.practice.subject, topic: "all", difficulty: "mixed", count: 10, mode: n.practice.mode ?? "untimed" }}
                      className="mt-2 inline-flex min-h-8 items-center rounded-full bg-lime px-3 text-sm font-semibold text-[#141414] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime motion-reduce:hover:translate-y-0"
                    >
                      {n.practice.mode === "timed" ? "Start a timed set" : "Practice this section"}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function BucketRows({ rows }: { rows: Bucket[] }) {
  return (
    <ul className="grid gap-3">
      {rows.map((b) => (
        <li key={b.key}>
          <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
            <span className="font-medium">{b.label}</span>
            <span className="tabular-nums text-muted-foreground">
              {b.total ? <><span className="font-semibold text-foreground">{b.pct}%</span>, {b.right} of {b.total}</> : "No answers yet"}
            </span>
          </div>
          <SegmentedBar value={b.total ? b.pct : 0} label={`${b.label}: ${b.total ? `${b.pct}% right` : "no answers"}`} />
        </li>
      ))}
    </ul>
  );
}

const thin = (rows: Bucket[]) => rows.every((b) => b.total < MIN_SAMPLE);

export function DifficultyPanel({ list }: { list: PatternAttempt[] }) {
  const rows = byDifficulty(list);
  return (
    <Panel aria-labelledby="by-difficulty">
      <h2 id="by-difficulty" className="text-lg font-semibold">By difficulty</h2>
      <p className="mb-4 text-sm text-muted-foreground">Missing easy ones usually means rushing, not a gap.</p>
      <BucketRows rows={rows} />
      {thin(rows) && <p className="mt-3 text-xs text-muted-foreground">Answer at least {MIN_SAMPLE} in a level for a reliable number.</p>}
    </Panel>
  );
}

export function DayPartPanel({ list }: { list: PatternAttempt[] }) {
  const rows = byDayPart(list);
  return (
    <Panel aria-labelledby="by-time">
      <h2 id="by-time" className="text-lg font-semibold">When you study best</h2>
      <p className="mb-4 text-sm text-muted-foreground">Accuracy by the time of day you answered.</p>
      <BucketRows rows={rows} />
      {thin(rows) && <p className="mt-3 text-xs text-muted-foreground">Answer at least {MIN_SAMPLE} at a time of day for a reliable number.</p>}
    </Panel>
  );
}

export function PacePanel({ list }: { list: PatternAttempt[] }) {
  const rows = paceSplit(list);
  return (
    <Panel aria-labelledby="by-pace">
      <h2 id="by-pace" className="text-lg font-semibold">Pace and accuracy</h2>
      <p className="mb-4 text-sm text-muted-foreground">Answers at ACT pace or faster, against slower ones.</p>
      <ul className="grid gap-4">
        {rows.map((p) => (
          <li key={p.subject}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
              <span className="font-medium">{p.label}</span>
              <span className="text-muted-foreground tabular-nums">{p.avg === null ? "No timed answers" : `${p.avg}s average, ACT pace ${p.pace}s`}</span>
            </div>
            {p.avg !== null && (
              <dl className="grid grid-cols-2 gap-2 text-sm">
                {[p.onPace, p.slower].map((b) => (
                  <div key={b.key} className="rounded-xl bg-secondary px-3 py-2">
                    <dt className="text-xs text-muted-foreground">{b.label}</dt>
                    <dd className="font-semibold tabular-nums">{b.total ? `${b.pct}%` : "—"} <span className="text-xs font-normal text-muted-foreground">of {b.total}</span></dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

const shade = (n: number) => (n === 0 ? "bg-secondary" : n < 5 ? "bg-lime" : n < 15 ? "bg-lime-strong" : "bg-foreground");

/** Twelve weeks of practice days, Sunday at the top of each column. */
export function StudyCalendar({ list }: { list: { created_at: string }[] }) {
  const days = activityDays(list);
  const active = days.filter((d) => d.count > 0).length;
  const total = days.reduce((n, d) => n + d.count, 0);
  return (
    <Panel aria-labelledby="calendar">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="calendar" className="text-lg font-semibold">Practice days</h2>
        <span className="text-sm text-muted-foreground">{active} of the last {days.length} days</span>
      </div>
      <div className="overflow-x-auto pb-1">
        <div role="img" aria-label={`You practiced on ${active} of the last ${days.length} days.`} className="grid w-max grid-flow-col grid-rows-7 gap-1">
          {days.map((d) => (
            <span
              key={d.date.toISOString()}
              title={`${d.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}: ${d.count} answered`}
              className={cn("h-3.5 w-3.5 rounded-[4px] sm:h-4 sm:w-4", shade(d.count))}
            />
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground" aria-hidden>
        Less {[0, 1, 5, 15].map((n) => <span key={n} className={cn("h-3 w-3 rounded-[3px]", shade(n))} />)} More
      </div>
    </Panel>
  );
}
