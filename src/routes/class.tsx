import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PillTabs } from "@/components/act/ui";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";
import { figureSize } from "@/config/figure-sizes";
import type { Pack } from "@/content/packs/types";
import { focusOnMount } from "@/hooks/focus";
import { withLetters } from "@/lib/explain";
import { sentenceAround } from "@/lib/passage";
import { breadcrumbs } from "@/lib/seo";
import { formatClock } from "@/lib/sections";
import { cn } from "@/lib/utils";

const TITLE = `Class Mode: one ACT question, the whole class — ${APP_NAME}`;
const DESCRIPTION = "Put one ACT-style question on the board. The class votes, argues, votes again, then sees the answer. No accounts and no student data.";
const LETTERS = ["A", "B", "C", "D"];
const TALK_SECONDS = 120;
const STEPS = ["Vote", "Talk it over", "Vote again", "Answer"];

export const Route = createFileRoute("/class")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }, ...SHARE_IMAGE_META, { "script:ld+json": breadcrumbs([["Class Mode", "/class"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/class` }],
  }),
  component: ClassMode,
});

type Item = { key: string; topic: string; question: string; choices: string[]; answer: number; explanation: string; figure: string | null; sentence: { before: string; text: string; after: string } | null };
/** Questions that make sense on a board by themselves: English ones show just their sentence. */
function items(pack: Pack): Item[] {
  const all = [...(pack.passages ?? []).flatMap((p) => p.questions.map((q) => ({ q, body: p.body }))), ...(pack.questions ?? []).map((q) => ({ q, body: "" }))];
  return all.flatMap(({ q, body }) => {
    const box = Number(/^\[(\d+)\]/.exec(q.question)?.[1] ?? NaN);
    const sentence = body ? sentenceAround(body, box) : null;
    if (pack.subject === "english" && !sentence?.text) return [];
    return [{ key: q.key, topic: q.topic, question: q.question.replace(/^\[\d+\]\s*/, ""), choices: q.choices, answer: LETTERS.indexOf(q.answer), explanation: q.explanation, figure: q.figure ? `/figures/${q.figure}` : null, sentence }];
  });
}
const LOAD = {
  math: () => import("@/content/packs/practice-math-1").then((m) => items(m.practiceMath1)),
  english: () => import("@/content/packs/practice-english-1").then((m) => items(m.practiceEnglish1)),
};

function ClassMode() {
  const [section, setSection] = useState<keyof typeof LOAD>("math");
  const [list, setList] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  useEffect(() => {
    let on = true;
    setList(null); setFailed(false);
    LOAD[section]().then((l) => { if (on) { setList(l); setAt(Math.floor(Math.random() * l.length)); } }, () => { if (on) setFailed(true); });
    return () => { on = false; };
  }, [section]);
  const item = list?.[at];
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-4">
        <h1 className="display-wide text-[2.25rem] sm:text-5xl">Class Mode</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">One question on the board. Everyone votes by raising hands, talks it over, then votes again. Nothing is saved and nobody signs in.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <PillTabs label="Section" value={section} onChange={setSection} options={[{ value: "math", label: "Math" }, { value: "english", label: "English" }]} />
          {list && <label className="flex min-w-0 items-center gap-2 text-sm">Question
            <select value={at} onChange={(e) => setAt(Number(e.target.value))} className="h-11 min-w-0 max-w-full rounded-full border border-border bg-card px-4">{list.map((q, k) => <option key={q.key} value={k}>{k + 1}. {q.topic}</option>)}</select>
          </label>}
          {list && <Button variant="secondary" className="h-11 rounded-full" onClick={() => setAt((at + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length)}><Shuffle />Surprise us</Button>}
        </div>
        {failed ? <p className="mt-8">Couldn't load the questions. Refresh to try again.</p> : item ? <Board key={`${section}:${item.key}`} item={item} /> : <p className="mt-8 text-muted-foreground">Loading questions.</p>}
        <p className="mt-10 text-sm text-muted-foreground">Want students to keep practicing? <Link to="/schools" className="font-medium text-foreground underline underline-offset-4">Get the share kit for your school</Link>. For a quick warm-up, try the <Link to="/trap" className="font-medium text-foreground underline underline-offset-4">Trap of the Day</Link>.</p>
      </div>
      <SiteFooter />
    </main>
  );
}

function Board({ item }: { item: Item }) {
  const [step, setStep] = useState(0);
  const [votes, setVotes] = useState([[0, 0, 0, 0], [0, 0, 0, 0]]);
  const round = step < 2 ? 0 : 1;
  const voting = step === 0 || step === 2;
  const set = (k: number, n: number) => setVotes(votes.map((v, r) => (r === round ? v.map((x, j) => (j === k ? Math.max(0, Math.min(999, n)) : x)) : v)));
  const pct = (r: number, k: number) => { const total = votes[r]!.reduce((a, b) => a + b, 0); return total ? Math.round((votes[r]![k]! / total) * 100) : null; };
  const before = pct(0, item.answer), after = pct(1, item.answer);
  return (
    <section aria-label="Question" className="mt-6 rounded-3xl bg-card p-5 sm:p-10">
      <ol className="flex flex-wrap gap-2 text-sm font-semibold">{STEPS.map((s, k) => <li key={s} aria-current={k === step ? "step" : undefined} className={cn("rounded-full px-4 py-1.5", k === step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground")}>{k + 1}. {s}</li>)}</ol>
      {item.figure && <img src={item.figure} {...figureSize(item.figure)} alt="Figure for this question" className="mx-auto mt-6 max-h-80 w-full max-w-lg object-contain dark:invert" />}
      {item.sentence && <p className="mt-6 text-2xl leading-snug lg:text-4xl">{item.sentence.before}<span className="font-semibold underline decoration-lime-strong decoration-4 underline-offset-8">{item.sentence.text}</span>{item.sentence.after}</p>}
      <MathText text={item.question} className="mt-6 block text-2xl font-semibold leading-snug lg:text-4xl" />
      <ul className="mt-8 grid gap-3">
        {item.choices.map((c, k) => (
          <li key={k} className={cn("grid grid-cols-1 items-center gap-3 rounded-2xl px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto]", step === 3 && k === item.answer ? "bg-lime text-accent-foreground" : "bg-secondary")}>
            <span className="flex min-w-0 gap-4 text-xl lg:text-3xl"><b>{LETTERS[k]}</b><MathText text={c} className="min-w-0" /></span>
            {voting ? (
              <span className="flex items-center gap-1">
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-full" aria-label={`One fewer vote for ${LETTERS[k]}`} onClick={() => set(k, votes[round]![k]! - 1)}><Minus /></Button>
                <input inputMode="numeric" aria-label={`Votes for ${LETTERS[k]}`} value={votes[round]![k]} onFocus={(e) => e.target.select()} onChange={(e) => set(k, Number(e.target.value.replace(/\D/g, "")) || 0)} className="h-11 w-16 rounded-xl border border-border bg-background text-center text-xl font-bold tabular-nums" />
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-full" aria-label={`One more vote for ${LETTERS[k]}`} onClick={() => set(k, votes[round]![k]! + 1)}><Plus /></Button>
              </span>
            ) : pct(0, k) !== null && <span className="text-lg font-semibold tabular-nums">{pct(0, k)}%{step === 3 && pct(1, k) !== null && ` then ${pct(1, k)}%`}</span>}
          </li>
        ))}
      </ul>
      {step === 0 && <p className="mt-5 text-muted-foreground">Count hands for each answer. Don't say which is right.</p>}
      {step === 1 && <Talk />}
      {step === 2 && <p className="mt-5 text-muted-foreground">Vote again. Change your mind if someone convinced you.</p>}
      {step === 3 && (
        <div ref={focusOnMount} tabIndex={-1} className="mt-8 outline-none">
          <h2 className="display-wide text-3xl sm:text-5xl">The answer is {LETTERS[item.answer]}.</h2>
          {before !== null && after !== null && <p className="mt-3 text-xl">{after > before ? `Talking it over took the class from ${before}% right to ${after}%.` : after === before ? `The class stayed at ${after}% right.` : `The class went from ${before}% right to ${after}%. Someone argued well for the wrong answer. What was the argument?`}</p>}
          <Explanation text={withLetters(item.explanation, LETTERS)} className="mt-6 max-w-3xl text-lg" />
        </div>
      )}
      {step < 3 && <div className="mt-8 flex justify-end"><Button size="lg" className="h-14 rounded-full px-8 text-lg" onClick={() => setStep(step + 1)}>{["Now talk it over", "Vote again", "Show the answer"][step]}<ArrowRight /></Button></div>}
    </section>
  );
}

function Talk() {
  const [end] = useState(() => Date.now() + TALK_SECONDS * 1000);
  const [left, setLeft] = useState(TALK_SECONDS);
  useEffect(() => {
    const t = window.setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 250);
    return () => window.clearInterval(t);
  }, [end]);
  return <div className="mt-6 flex flex-wrap items-center gap-5"><p role="timer" aria-live="off" className="display-wide text-6xl tabular-nums">{formatClock(left)}</p><p className="max-w-md text-lg">Find someone who picked a different answer. Convince them.</p></div>;
}
