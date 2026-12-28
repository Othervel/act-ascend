import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useReducedMotion } from "motion/react";
import { ChevronRight, Clock, History, Map as MapIcon, RotateCcw, Target, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp, Panel, PillTabs, ProgressRing } from "@/components/act/ui";
import { Skeleton } from "@/components/ui/skeleton";
import { QuestionCard, type QuestionRow } from "@/components/practice/QuestionCard";
import { COMPOSITE_SECTIONS, sectionScores } from "@/lib/sections";
import { attemptsQuery } from "@/lib/queries";
import { CONFIDENCE_LEVELS, MISTAKE_TYPES, compositeEstimate, learnAttempts, sectionEstimates, type Confidence, type MistakeType } from "@/lib/learning";
import { changeAdvice, changesQuery, type TwoScores } from "@/lib/insights";
import type { PracticeSearch } from "@/lib/practice-search";
import { subjectLabel } from "@/config/app";
import { focusOnMount } from "@/hooks/focus";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";
import { confetti } from "@/lib/confetti";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

export type Result = { id: string; selected: number | null; subject: string; topic: string; difficulty: string; correct: boolean; seconds: number; confidence: Confidence | null; mistake: MistakeType | null };

/** The roadmap a first quick check builds: "none" when there is no plan yet or building it failed. */
export type PlanState = "none" | "building" | "ready";

const BEST_KEY = (mode: string, subject: string) => `act-ascend:best:${mode}:${subject}:v1`;
const TITLE: Record<string, string> = { diagnostic: "Quick check complete", full_test: "Practice test complete", missed: "Mistakes reviewed", review: "Review complete", smart: "Today's set complete" };

export function SessionResults({ userId, search, results, questions, plan, both, onRestart }: { both?: TwoScores | null; userId: string; search: PracticeSearch; results: Result[]; questions: QuestionRow[]; plan: PlanState; onRestart: () => void }) {
  const { mode } = search;
  const right = results.filter((r) => r.correct).length;
  const pct = results.length ? Math.round((right / results.length) * 100) : 0;
  const timed = results.filter((r) => r.seconds > 0);
  const avg = timed.length ? Math.round(timed.reduce((n, r) => n + r.seconds, 0) / timed.length) : null;
  const missedTopics = [...new Set(results.filter((r) => !r.correct).map((r) => r.topic))];
  const taken = sectionScores(results);
  // The quick check shows the same estimate as the dashboard, from every answer so far. `plan` leaves "building" once those are saved and reloaded.
  const attempts = useQuery({ ...attemptsQuery(userId), enabled: mode === "diagnostic" });
  const estimates = mode === "diagnostic" ? sectionEstimates(learnAttempts(attempts.data ?? [])) : null;
  const estimate = estimates && compositeEstimate(estimates);
  const composite = estimates ? (estimate?.score ?? null) : taken.composite;
  const sections = taken.sections.map((x) => ({ ...x, score: estimates ? estimates.find((y) => y.subject === x.subject)?.score : x.score }));
  const sectioned = mode === "diagnostic" || mode === "full_test";
  const comingBack = results.filter((r) => !r.correct || r.confidence === 1).length;
  const rated = CONFIDENCE_LEVELS.map((l) => {
    const items = results.filter((r) => r.confidence === l.value);
    return { ...l, total: items.length, right: items.filter((r) => r.correct).length };
  }).filter((l) => l.total > 0);
  const tags = MISTAKE_TYPES.map((m) => ({ ...m, n: results.filter((r) => !r.correct && r.mistake === m.id).length })).filter((m) => m.n > 0).sort((a, b) => b.n - a.n);
  const reduced = useReducedMotion() === true;
  const [best, setBest] = useState<"new" | number | null>(null);

  // Personal best is per device and per kind of set; sets under 5 questions don't count.
  useEffect(() => {
    if (results.length < 5) return;
    const key = BEST_KEY(mode, search.subject);
    const prev = Number(readWelcomePreference(key) ?? -1);
    if (pct > prev) {
      writeWelcomePreference(key, String(pct));
      setBest(prev >= 0 ? "new" : null);
      if (prev >= 0 || pct >= 80) { play("fanfare"); confetti({ count: 180 }); }
    } else {
      setBest(prev);
      play(pct >= 70 ? "chime" : "pop");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- celebrate once when the set ends
  }, []);

  return (
    <div className="grid gap-4">
      <Panel className="text-center">
        {best === "new" && <p className="animate-pop-in mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1.5 text-sm font-bold text-accent-foreground"><Trophy className="h-4 w-4" />New personal best</p>}
        <h1 ref={focusOnMount} tabIndex={-1} className="display-wide text-3xl outline-none sm:text-4xl">{TITLE[mode] ?? "Set complete"}</h1>
        <div className="mt-6 flex justify-center"><ProgressRing value={pct} size={160} label="Accuracy" /></div>
        <p className="mt-2 text-muted-foreground">{right} of {results.length} correct</p>
        <p className="mx-auto mt-1 max-w-sm font-medium">{pct >= 85 ? "Excellent. Try a harder set next." : pct >= 65 ? "Solid work. Review the misses to lock it in." : pct >= 40 ? "Good practice. The misses show what to study next." : "Tough set. Read the explanations, then try again."}</p>
        <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
          <Stat icon={Target} label="Accuracy" value={`${pct}%`} />
          <Stat icon={Clock} label="Avg per question" value={avg === null ? "None" : `${avg}s`} />
          <Stat icon={Trophy} label="Best" value={best === "new" ? `${pct}%` : typeof best === "number" ? `${best}%` : `${pct}%`} />
        </div>
        {mode === "diagnostic" && plan === "building" ? <Skeleton className="mx-auto mt-6 h-40 max-w-md rounded-2xl" /> : sectioned && composite !== null && (
          <>
            <p className="mt-6 text-sm font-medium text-muted-foreground">Estimated composite</p>
            <p className="display-wide text-6xl tabular-nums"><CountUp value={reduced ? String(composite) : composite} /></p>
            {estimate && <p className="mt-1 text-muted-foreground">likely {estimate.low} to {estimate.high}</p>}
            <ul className="mx-auto mt-6 grid max-w-md gap-2 text-left">
              {sections.map((x) => (
                <li key={x.subject} className="animate-rise grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
                  <span className="font-medium">{x.label}{!COMPOSITE_SECTIONS.includes(x.subject) && <span className="block text-xs font-normal text-muted-foreground">Scored separately</span>}</span>
                  <span className="text-sm text-muted-foreground">{x.correct}/{x.total}</span>
                  {x.score !== undefined && <span className="rounded-full bg-lime px-3 py-0.5 font-semibold text-accent-foreground">{x.score}</span>}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-3 max-w-md text-xs text-muted-foreground">{estimates ? "An estimate from your answers so far. It gets sharper as you practice, and it isn't an official ACT score." : "An estimate from this set, not an official ACT score."} The composite averages English, Math and Reading, like the real ACT.</p>
          </>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {mode === "diagnostic" && (plan === "building" ? <Button className="rounded-full" disabled><MapIcon />Building your plan…</Button> : <Button asChild className="rounded-full"><Link to="/roadmap"><MapIcon />{plan === "ready" ? "See my plan" : "Build my roadmap"}</Link></Button>)}
          {!sectioned && <Button className="rounded-full" onClick={onRestart}><RotateCcw />Another set like this</Button>}
          {right < results.length && mode !== "full_test" && mode !== "missed" && <Button asChild variant="secondary" className="rounded-full"><Link to="/practice/session" search={{ ...search, mode: "missed", topic: "all", difficulty: "mixed" }}>Retry my mistakes</Link></Button>}
          <Button asChild variant="outline" className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>
        </div>
      </Panel>

      {both && <TwoScorePanel both={both} />}
      <ChangesPanel userId={userId} />

      {/* Other sets show each answer as the student goes. */}
      {(sectioned || mode === "timed") && <AnswerList userId={userId} questions={questions} results={results} />}

      {(comingBack > 0 || rated.length > 0 || tags.length > 0) && !sectioned && (
        <div className="grid gap-4 md:grid-cols-2">
          {comingBack > 0 && (
            <Panel>
              <h2 className="flex items-center gap-2 text-lg font-semibold"><History className="h-5 w-5" />Coming back for review</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {comingBack} {comingBack === 1 ? "question" : "questions"} you missed or guessed will come back tomorrow. Each time you get one right after a gap, the next gap grows: 3 days, a week, then longer. That spacing is what makes it stick.
              </p>
              <Button asChild variant="secondary" size="sm" className="mt-4 rounded-full"><Link to="/review">Open the Review Center</Link></Button>
            </Panel>
          )}
          {rated.length > 0 && (
            <Panel>
              <h2 className="text-lg font-semibold">How sure you were</h2>
              <ul className="mt-3 grid gap-2">
                {rated.map((l) => (
                  <li key={l.value} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-secondary px-4 py-2.5 text-sm">
                    <span className="font-medium">{l.label}</span>
                    <span className="tabular-nums text-muted-foreground">{l.right} of {l.total} right</span>
                  </li>
                ))}
              </ul>
              {tags.length > 0 && (
                <p className="mt-3 text-sm text-muted-foreground">
                  You tagged {tags.map((t) => `${t.n} as ${t.label.toLowerCase()}`).join(", ")}. {tags[0]!.fix}
                </p>
              )}
            </Panel>
          )}
        </div>
      )}

      {missedTopics.length > 0 && !sectioned && (
        <Panel>
          <h2 className="text-lg font-semibold">Topics to work on</h2>
          <p className="mt-1 text-sm text-muted-foreground">You missed questions in these. Each starts a set of 10 on that topic.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {missedTopics.map((t) => {
              const subject = results.find((r) => r.topic === t)?.subject ?? "all";
              const n = results.filter((r) => r.topic === t && !r.correct).length;
              return (
                <li key={t}>
                  <Link to="/practice/session" search={{ subject, topic: t, difficulty: "mixed", count: 10, mode: "untimed" }} className="lift flex items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
                    <span className="min-w-0"><span className="block truncate font-medium">{t}</span><span className="text-xs text-muted-foreground">{subjectLabel(subject)}, {n} missed</span></span>
                    <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
    </div>
  );
}

/** What the clock cost: the score in time, and the score with the untimed second tries. */
export function TwoScorePanel({ both }: { both: TwoScores }) {
  const { timed, untimed, total } = both;
  const gained = untimed.right - timed.right;
  const scaled = timed.composite !== null && untimed.composite !== null;
  return (
    <Panel aria-labelledby="two-scores">
      <h2 id="two-scores" className="text-lg font-semibold">Your two scores</h2>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-center">
        {[{ t: "On the clock", s: timed, on: false }, { t: "Without the clock", s: untimed, on: true }].map((x) => (
          <div key={x.t} className={cn("rounded-2xl px-3 py-5", x.on ? "bg-lime text-accent-foreground" : "bg-secondary")}>
            <dt className="text-sm">{x.t}</dt>
            <dd className="display-wide mt-1 text-5xl tabular-nums">{scaled ? x.s.composite : x.s.right}</dd>
            <dd className="mt-1 text-sm">{x.s.right} of {total} right</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4">{gained > 0 ? `Time cost you ${gained} question${gained === 1 ? "" : "s"} you know how to do. Work on pace: skip slow ones sooner and come back.` : gained < 0 ? "Your first tries beat your second ones. Trust them unless you find a real mistake." : "More time didn't change your score, so the clock isn't the problem. Work on the topics you missed."}</p>
      <p className="mt-2 text-xs text-muted-foreground">Practice estimates, not official ACT scores. Only the timed score counts toward your progress.</p>
    </Panel>
  );
}

/** Whether changing answers helps this student, over every set so far. */
export function ChangesPanel({ userId }: { userId: string }) {
  const c = useQuery(changesQuery(userId)).data;
  if (!c || c.helped + c.hurt + c.same === 0) return null;
  return (
    <Panel aria-labelledby="changes">
      <h2 id="changes" className="text-lg font-semibold">Should you change your answer?</h2>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[["Wrong to right", c.helped], ["Right to wrong", c.hurt], ["Wrong to wrong", c.same]].map(([t, n]) => <div key={t} className="rounded-2xl bg-secondary px-2 py-3"><dd className="text-2xl font-bold tabular-nums">{n}</dd><dt className="text-xs text-muted-foreground">{t}</dt></div>)}
      </dl>
      <p className="mt-3 text-sm">{changeAdvice(c)}</p>
    </Panel>
  );
}

/** Every test question with the student's pick, the right answer and the explanation. One section at a time, and each question's details only once opened, so a full test stays light. */
function AnswerList({ userId, questions, results }: { userId: string; questions: QuestionRow[]; results: Result[] }) {
  const picked = new Map(results.map((r) => [r.id, r.selected]));
  let number = 0;
  // Numbered like the test itself, where each section starts again at 1.
  const rows = questions.map((q, k) => {
    number = questions[k - 1]?.subject === q.subject ? number + 1 : 1;
    return { q, taken: { number, selected: picked.get(q.id) ?? null } };
  });
  const subjects = [...new Set(questions.map((q) => q.subject))];
  const [subject, setSubject] = useState(subjects[0] ?? "");
  return (
    <section aria-labelledby="answers-title" className="grid gap-3">
      <div className="px-2">
        <h2 id="answers-title" className="text-lg font-semibold">Your answers</h2>
        <p className="mt-1 text-sm text-muted-foreground">Open a question to see the right answer and why.</p>
      </div>
      {subjects.length > 1 && <PillTabs value={subject} onChange={setSubject} label="Section" options={subjects.map((s) => ({ value: s, label: subjectLabel(s) }))} />}
      <ol className="grid gap-3">
        {rows.filter((r) => r.q.subject === subject).map((r) => <QuestionCard key={r.q.id} q={r.q} taken={r.taken} userId={userId} />)}
      </ol>
    </section>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Target; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary px-2 py-3">
      <Icon className="mx-auto h-4 w-4 text-muted-foreground" />
      <p className="mt-1 text-xl font-bold tabular-nums"><CountUp value={value} /></p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
