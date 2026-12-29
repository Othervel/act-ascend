import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, ChevronRight, Compass, ListOrdered, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CountUp, Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { CATEGORIES } from "@/content/packs/types";
import { choiceLetters, subjectLabel, type Subject } from "@/config/app";
import { focusOnMount } from "@/hooks/focus";
import { figureSize } from "@/config/figure-sizes";
import { diagnosticBreakdown, type Group } from "@/lib/diagnostic";
import { scaleScore } from "@/lib/sections";
import { withLetters } from "@/lib/explain";
import { cn } from "@/lib/utils";

export type ReportQuestion = {
  id: string; subject: string; topic: string; difficulty: string; question_text: string; choices: unknown; correct_index: number;
  explanation: string | null; skill: string | null; category: string | null; qtype: string | null; figure: string | null;
};
export type ReportAnswer = { id: string; selected: number | null; correct: boolean };

const tone = (pct: number) => (pct >= 80 ? "bg-lime-strong" : pct >= 50 ? "bg-amber-400" : "bg-destructive");
const SCORE_COPY: [number, string][] = [[30, "Excellent work. Polish the few skills below to push higher."], [24, "Solid base. The skills below are where your next points are."], [18, "Good start. Focus on the weakest skills first for the fastest gains."], [0, "Every point from here is a win. Start with the first skill below."]];

function Bar({ g, label = g.key }: { g: Group; label?: string }) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3 text-sm"><span className="font-medium">{label}</span><span className="tabular-nums text-muted-foreground">{g.correct}/{g.total}<span className="ml-2 font-semibold text-foreground">{g.pct}%</span></span></div>
      <div className="mt-1.5 h-2.5 rounded-full bg-secondary"><div className={cn("animate-grow-x h-2.5 origin-left rounded-full", tone(g.pct))} style={{ width: `${Math.max(g.pct, 2)}%` }} /></div>
    </li>
  );
}

export function DiagnosticReport({ subject, questions, answers }: { subject: Subject; questions: ReportQuestion[]; answers: ReportAnswer[] }) {
  const byId = new Map(answers.map((a) => [a.id, a]));
  const rows = questions.map((q, n) => {
    const a = byId.get(q.id);
    return { q, n, selected: a?.selected ?? null, correct: a?.correct ?? false, choices: Array.isArray(q.choices) ? (q.choices as unknown[]).map(String) : [] };
  });
  const b = diagnosticBreakdown(rows.map((r) => ({ ...r.q, selected: r.selected, correct: r.correct })), CATEGORIES[subject]);
  const score = scaleScore(b.correct, b.total || 1);
  const [open, setOpen] = useState<number | null>(null);
  const [key, setKey] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState<string | null>(null);
  const cur = open === null ? undefined : rows[open];
  const letters = (n: number, count: number) => choiceLetters(subject, n + 1, count);
  const R = 62, C = 2 * Math.PI * R;

  return (
    <div className="grid gap-4">
      <Panel className="text-center">
        <h1 ref={focusOnMount} tabIndex={-1} className="text-sm font-semibold uppercase tracking-wide text-muted-foreground outline-none">{subjectLabel(subject)} diagnostic</h1>
        <div className="relative mx-auto mt-4 h-40 w-40">
          <svg viewBox="0 0 150 150" className="h-40 w-40" role="img" aria-label={`Estimated ACT ${subjectLabel(subject)} score ${score} out of 36`}>
            <circle cx="75" cy="75" r={R} strokeWidth="12" fill="none" className="stroke-secondary" />
            <circle cx="75" cy="75" r={R} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / 36)} transform="rotate(-90 75 75)" style={{ "--ring-c": C } as React.CSSProperties} className="animate-ring stroke-lime-strong" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-5xl font-extrabold tabular-nums"><CountUp value={score} /></span><span className="text-xs text-muted-foreground">ACT score</span></div>
        </div>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">{SCORE_COPY.find(([min]) => score >= min)?.[1]}</p>
        <dl className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-2">
          {[["Raw score", `${b.correct}/${b.total}`], ["Accuracy", `${b.accuracy}%`], ["Blank", String(b.blank)]].map(([l, v]) => (
            <div key={l} className="rounded-2xl bg-secondary px-2 py-3"><dd className="text-xl font-bold tabular-nums">{v}</dd><dt className="text-xs text-muted-foreground">{l}</dt></div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">This diagnostic's own score, from your accuracy. Your dashboard estimate uses all your answers, so it can differ. Not an official ACT score.</p>
      </Panel>

      {b.studyNext.length > 0 && (
        <Panel>
          <h2 className="flex items-center gap-2 text-lg font-semibold"><Compass className="h-5 w-5" />What to study next</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {b.studyNext.map((s) => {
              const topic = rows.find((r) => (r.q.skill ?? r.q.topic) === s.key)?.q.topic ?? "all";
              return (
                <li key={s.key}>
                  <Link to="/practice/session" search={{ subject, topic, difficulty: "mixed", count: 10, mode: "untimed" }} className="lift flex h-full items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
                    <span className="min-w-0"><span className="block font-medium">{s.key}</span><span className="text-xs text-muted-foreground">{s.correct}/{s.total} right, practice {topic}</span></span>
                    <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <h2 className="text-lg font-semibold">Performance by difficulty</h2>
          <ul className="mt-4 grid gap-4">{b.difficulty.map((g) => <Bar key={g.key} g={g} />)}</ul>
        </Panel>
        <Panel>
          <h2 className="text-lg font-semibold">ACT's official categories</h2>
          <ul className="mt-4 grid gap-4">{b.categories.map((g) => <Bar key={g.key} g={g} />)}</ul>
        </Panel>
      </div>

      {b.qtypes.length > 1 && (
        <Panel>
          <h2 className="text-lg font-semibold">Performance by {subject === "math" ? "problem type" : "passage type"}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {b.qtypes.map((g) => (
              <li key={g.key} className="rounded-2xl bg-secondary p-4">
                <p className="text-sm font-medium">{g.key}</p>
                <p className="mt-1 text-3xl font-bold tabular-nums"><CountUp value={`${g.pct}%`} /></p>
                <p className="text-xs text-muted-foreground">{g.correct} of {g.total} right</p>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel>
        <h2 className="text-lg font-semibold">Detailed analysis</h2>
        <p className="mt-1 text-sm text-muted-foreground">Every skill tested, weakest first. Open one to see its questions.</p>
        <ul className="mt-4 grid gap-2">
          {b.skills.map((s) => {
            const isOpen = skillsOpen === s.key;
            const qs = rows.filter((r) => (r.q.skill ?? r.q.topic) === s.key);
            return (
              <li key={s.key} className="rounded-2xl bg-secondary">
                <button type="button" aria-expanded={isOpen} onClick={() => setSkillsOpen(isOpen ? null : s.key)} className="grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-4 py-3 text-left">
                  <span className="min-w-0"><span className="block truncate font-medium">{s.key}</span><span className="mt-1 block h-1.5 rounded-full bg-card"><span className={cn("block h-1.5 rounded-full", tone(s.pct))} style={{ width: `${Math.max(s.pct, 3)}%` }} /></span></span>
                  <span className="text-sm tabular-nums">{s.correct}/{s.total}</span>
                  <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                </button>
                {isOpen && (
                  <div className="flex flex-wrap gap-2 px-4 pb-3">
                    {qs.map((r) => <button key={r.q.id} type="button" onClick={() => setOpen(r.n)} className="rounded-full bg-card px-3 py-1 text-sm">Question {r.n + 1} {r.correct ? "✓" : r.selected === null ? "–" : "✗"}</button>)}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel>
        <h2 className="flex items-center gap-2 text-lg font-semibold"><ListOrdered className="h-5 w-5" />Question-by-question review</h2>
        <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span><span className="mr-1 inline-block h-3 w-3 rounded bg-lime-strong align-middle" />Correct</span>
          <span><span className="mr-1 inline-block h-3 w-3 rounded bg-destructive align-middle" />Wrong</span>
          <span><span className="mr-1 inline-block h-3 w-3 rounded bg-muted-foreground/30 align-middle" />Blank</span>
        </p>
        <ol className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2">
          {rows.map((r) => (
            <li key={r.q.id}>
              <button type="button" onClick={() => setOpen(r.n)} aria-label={`Question ${r.n + 1}: ${r.correct ? "correct" : r.selected === null ? "blank" : "wrong"}`}
                className={cn("h-11 w-full rounded-xl text-sm font-bold tabular-nums transition-transform hover:scale-105", r.correct ? "bg-lime-strong text-accent-foreground" : r.selected === null ? "bg-muted-foreground/25" : "bg-destructive text-destructive-foreground")}>
                {r.n + 1}
              </button>
            </li>
          ))}
        </ol>
        <Button variant="secondary" className="mt-4 rounded-full" aria-expanded={key} onClick={() => setKey((v) => !v)}>{key ? "Hide answer key" : "Show full answer key"}</Button>
        {key && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted-foreground"><tr><th className="py-2 pr-3 font-medium">#</th><th className="py-2 pr-3 font-medium">Yours</th><th className="py-2 pr-3 font-medium">Correct</th><th className="py-2 font-medium">Skill</th></tr></thead>
              <tbody>
                {rows.map((r) => {
                  const l = letters(r.n, r.choices.length);
                  return (
                    <tr key={r.q.id} className="border-t border-border">
                      <td className="py-2 pr-3 tabular-nums">{r.n + 1}</td>
                      <td className={cn("py-2 pr-3 font-semibold", r.correct ? "text-foreground" : "text-destructive")}>{r.selected === null ? "—" : l[r.selected]}</td>
                      <td className="py-2 pr-3 font-semibold">{l[r.q.correct_index]}</td>
                      <td className="py-2 text-muted-foreground">{r.q.skill ?? r.q.topic}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Dialog open={!!cur} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {cur && (
            <>
              <DialogHeader>
                <DialogTitle>Question {cur.n + 1}</DialogTitle>
                <DialogDescription>{cur.q.skill ?? cur.q.topic}: {cur.correct ? "You got this right" : cur.selected === null ? "Left blank" : "You missed this one"}</DialogDescription>
              </DialogHeader>
              {cur.q.figure && <img src={cur.q.figure} {...figureSize(cur.q.figure)} alt="" className="mx-auto max-h-64 object-contain dark:invert" />}
              <MathText text={cur.q.question_text} className="font-medium" />
              <ul className="grid gap-2">
                {cur.choices.map((c, k) => {
                  const right = k === cur.q.correct_index, mine = k === cur.selected;
                  return (
                    <li key={k} className={cn("flex items-center gap-3 rounded-2xl px-4 py-2.5", right ? "bg-lime text-accent-foreground" : mine ? "bg-destructive/15" : "bg-secondary")}>
                      <span className="font-bold">{letters(cur.n, cur.choices.length)[k]}</span><MathText text={c} />
                      {right && <Check aria-label="Correct answer" className="ml-auto h-4 w-4 shrink-0" />}
                      {mine && !right && <X aria-label="Your answer" className="ml-auto h-4 w-4 shrink-0 text-destructive" />}
                    </li>
                  );
                })}
              </ul>
              {cur.q.explanation && <div className="rounded-2xl bg-secondary p-4 text-sm"><p className="mb-1 font-semibold">Explanation</p><Explanation text={withLetters(cur.q.explanation, letters(cur.n, cur.choices.length))} /></div>}
              <div className="flex justify-between gap-2">
                <Button variant="ghost" className="rounded-full" disabled={cur.n === 0} onClick={() => setOpen(cur.n - 1)}>Previous</Button>
                <Button variant="ghost" className="rounded-full" disabled={cur.n === rows.length - 1} onClick={() => setOpen(cur.n + 1)}>Next</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
