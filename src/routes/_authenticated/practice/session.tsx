import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Bookmark, Check, Clock, Database, Flag, Flame, Keyboard, Map as MapIcon, PartyPopper, RotateCcw, Target, Timer, Trophy, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp, EmptyState, Panel, ProgressRing } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { LessonCard } from "@/components/act/LessonCard";
import { lessonFor } from "@/config/lessons";
import { useDesmosCalculator } from "@/components/act/DesmosCalculator";
import { parsePracticeSearch, type PracticeSearch } from "@/lib/practice-search";
import { COMPOSITE_SECTIONS, DIAGNOSTIC_PER_SECTION, formatClock, perQuestionSeconds, sectionScores, sectionSeconds, wholePassages } from "@/lib/sections";
import { PassageView } from "@/components/act/PassageView";
import { withLetters } from "@/lib/explain";
import { DiagnosticReport } from "@/components/act/DiagnosticReport";
import { APP_NAME, SUBJECTS, choiceLetters, subjectLabel, type Subject } from "@/config/app";
import { cn } from "@/lib/utils";
import { play } from "@/lib/sfx";
import { confetti } from "@/lib/confetti";
import { stillMissed } from "@/lib/stats";
import { QUESTION_COLUMNS, answerKeys, submitAnswers, type AnswerKey } from "@/lib/queries";
import { useFocusPractice } from "@/lib/comfort";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

export const Route = createFileRoute("/_authenticated/practice/session")({
  validateSearch: parsePracticeSearch,
  head: () => ({ meta: [{ title: `Practice session — ${APP_NAME}` }, { name: "description", content: "Answer ACT practice questions." }, { property: "og:title", content: `Practice — ${APP_NAME}` }, { property: "og:description", content: "Answer ACT practice questions." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Session,
});

const SELECT = `${QUESTION_COLUMNS}, passages(title, body, figure_url)`;
// Diagnostic questions stay out of everyday practice so the diagnostic is still fresh when a student takes it.
const NOT_DIAGNOSTIC = "source_tag.is.null,source_tag.not.like.diag-*";
const PASSAGE_SUBJECTS = new Set(["english", "reading", "science"]);
const shuffle = <T,>(list: T[]) => [...list].sort(() => Math.random() - 0.5);
const SESSION_TYPE: Record<string, string> = { diagnostic: "diagnostic", full_test: "full_test" };
const EMPTY: Record<string, string> = { missed: "No mistakes left to review. Every question you missed, you've since gotten right.", bookmarks: "You haven't bookmarked any questions yet." };

async function loadQuestions(s: PracticeSearch, userId: string) {
  if (s.mode === "diagnostic" && s.subject !== "all") {
    const { data, error } = await supabase.from("questions").select(SELECT).eq("source_tag", `diag-${s.subject}`).order("position");
    if (error) throw error;
    return data ?? [];
  }
  if (s.mode === "diagnostic" || s.mode === "full_test") {
    const sets = await Promise.all(
      SUBJECTS.map(async (sub) => {
        const { data, error } = await supabase.from("questions").select(SELECT).eq("subject", sub.id).or(NOT_DIAGNOSTIC).limit(300);
        if (error) throw error;
        if (s.mode === "full_test") return wholePassages(data ?? [], sub.questions);
        // The quick all-section check takes a few loose questions per section; whole passages would make it long.
        return shuffle(data ?? []).slice(0, DIAGNOSTIC_PER_SECTION).sort((a, b) => (a.passage_id ?? "").localeCompare(b.passage_id ?? "") || (a.position ?? 0) - (b.position ?? 0));
      }),
    );
    return sets.flat();
  }
  let query = supabase.from("questions").select(SELECT);
  if (s.subject !== "all") query = query.eq("subject", s.subject);
  if (s.topic !== "all") query = query.eq("topic", s.topic);
  if (s.difficulty !== "mixed") query = query.eq("difficulty", s.difficulty);
  if (s.mode === "missed" || s.mode === "bookmarks") {
    const { data: rows, error: idsError } =
      s.mode === "missed"
        ? await supabase.from("attempts").select("question_id, correct, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(2000)
        : await supabase.from("bookmarks").select("question_id").eq("user_id", userId);
    if (idsError) throw idsError;
    const ids = s.mode === "missed" ? stillMissed(rows as { question_id: string; correct: boolean; created_at: string }[]) : [...new Set((rows ?? []).map((m) => m.question_id))];
    if (ids.length === 0) return [];
    query = query.in("id", ids);
  } else query = query.or(NOT_DIAGNOSTIC);
  const { data, error } = await query.limit(300);
  if (error) throw error;
  return PASSAGE_SUBJECTS.has(s.subject) ? wholePassages(data ?? [], s.count) : shuffle(data ?? []).slice(0, s.count);
}

async function loadByIds(ids: string[]) {
  const { data, error } = await supabase.from("questions").select(SELECT).in("id", ids);
  if (error) throw error;
  const byId = new Map((data ?? []).map((q) => [q.id, q]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}

// Tests and diagnostics survive a reload: same questions, same answers, same clock.
type Saved = { ids: string[]; i: number; results: Result[]; deadline: number | null; session: string | null; at: number };
const resumable = (s: PracticeSearch) => s.mode === "diagnostic" || s.mode === "full_test";
const saveKey = (s: PracticeSearch) => `act-ascend:test:${s.mode}:${s.subject}:v1`;
function readSaved(s: PracticeSearch): Saved | null {
  if (!resumable(s)) return null;
  try {
    const v = JSON.parse(readWelcomePreference(saveKey(s)) ?? "null") as Saved | null;
    return v && Array.isArray(v.ids) && Date.now() - v.at < 24 * 60 * 60 * 1000 ? v : null;
  } catch { return null; }
}
const clearSaved = (s: PracticeSearch) => writeWelcomePreference(saveKey(s), "null");

function Session() {
  const s = Route.useSearch();
  const { user } = Route.useRouteContext();
  const q = useQuery({
    queryKey: ["practice-set", s],
    queryFn: async () => {
      const saved = readSaved(s);
      if (saved) {
        const list = await loadByIds(saved.ids);
        if (list.length === saved.ids.length) return list;
        clearSaved(s);
      }
      return loadQuestions(s, user.id);
    },
    staleTime: Infinity,
  });
  if (q.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (q.isError) return <Panel><p className="text-destructive">Couldn't load questions.</p></Panel>;
  if (q.data.length === 0)
    return <EmptyState icon={s.mode === "missed" ? PartyPopper : Database} title={s.mode === "missed" ? "All caught up!" : "No questions yet"} body={EMPTY[s.mode] ?? "The question bank is still being built."} action={<Button asChild className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>} />;
  return <Run key={q.data.map((x) => x.id).join()} s={s} user={user} list={q.data} />;
}

function Run({ s, user, list }: { s: PracticeSearch; user: { id: string }; list: Awaited<ReturnType<typeof loadQuestions>> }) {
  const [saved] = useState(() => {
    const v = readSaved(s);
    return v && v.ids.join() === list.map((x) => x.id).join() && v.i < list.length ? v : null;
  });
  const [i, setI] = useState(saved?.i ?? 0);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [crossed, setCrossed] = useState<number[]>([]);
  const [results, setResults] = useState<Result[]>(saved?.results ?? []);
  const [keys, setKeys] = useState<Map<string, AnswerKey>>(new Map());
  const [grading, setGrading] = useState(false);
  const [final, setFinal] = useState<Map<string, AnswerKey> | null>(null);
  const [finalError, setFinalError] = useState(false);
  const [pane, setPane] = useState<"passage" | "question">("passage");
  const [combo, setCombo] = useState(0);
  const focus = useFocusPractice();
  const [deadline, setDeadline] = useState<number | null>(saved?.deadline ?? null);
  const [now, setNow] = useState(() => Date.now());
  const calc = useDesmosCalculator();
  const start = useRef(Date.now());
  const sessionId = useRef<PromiseLike<string | null> | null>(saved?.session ? Promise.resolve(saved.session) : null);
  const savedSession = useRef<string | null>(saved?.session ?? null);
  const pending = useRef<Promise<unknown>[]>([]);
  const finished = useRef(false);
  const [showKeys, setShowKeys] = useState(false);
  const onKey = useRef<(e: KeyboardEvent) => void>(() => {});

  const cur = list[i];
  const sectioned = s.mode === "diagnostic" || s.mode === "full_test";
  const sectionDiag = s.mode === "diagnostic" && s.subject !== "all";
  // Tests and diagnostics hold answers until the end, like the real ACT.
  const reveal = !sectioned;
  const remaining = deadline === null ? null : Math.max(0, Math.ceil((deadline - now) / 1000));

  useEffect(() => {
    start.current = Date.now();
    setSel(null);
    setDone(false);
    setCrossed([]);
    if (!cur) return setDeadline(null);
    // Back on the question a reload left off at: keep the saved clock instead of starting a new one.
    if (saved && i === saved.i && saved.deadline !== null) { setNow(Date.now()); return; }
    const newSection = i === 0 || list[i - 1]?.subject !== cur.subject;
    if (s.mode === "timed") setDeadline(Date.now() + perQuestionSeconds(cur.subject) * 1000);
    else if (s.mode === "full_test" && newSection) setDeadline(Date.now() + sectionSeconds(cur.subject) * 1000);
    else if (sectionDiag && i === 0) setDeadline(Date.now() + list.length * perQuestionSeconds(cur.subject) * 1000);
    setNow(Date.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset per question, not per list identity
  }, [i, cur?.id]);

  useEffect(() => {
    if (deadline === null) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [deadline]);

  useEffect(() => {
    if (remaining !== 0 || !cur) return;
    if (s.mode === "timed" && !done) void answer(null);
    if (s.mode === "full_test" || sectionDiag) void skipRestOfSection();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once when the clock reaches zero
  }, [remaining]);

  // Save progress after every move; a finished set clears it.
  useEffect(() => {
    if (!resumable(s)) return;
    if (!cur) return clearSaved(s);
    writeWelcomePreference(saveKey(s), JSON.stringify({ ids: list.map((x) => x.id), i, results, deadline, session: savedSession.current, at: Date.now() } satisfies Saved));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- written on progress, not on every render
  }, [i, results, deadline]);

  useEffect(() => {
    if (!saved) return;
    toast("Picked up where you left off.", { id: "resume-test", action: { label: "Start over", onClick: () => { clearSaved(s); window.location.reload(); } } });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on resume
  }, []);

  // Leaving a test mid-way asks first. Progress is saved either way.
  const inTest = resumable(s) && cur !== undefined;
  useEffect(() => {
    if (!inTest) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [inTest]);

  // Phones: hide the bottom menu bar while answering; Exit is at the top.
  useEffect(() => {
    document.documentElement.dataset["practice"] = "";
    return () => { delete document.documentElement.dataset["practice"]; };
  }, []);

  // A new passage opens on the passage tab (phones only).
  useEffect(() => setPane("passage"), [cur?.passage_id]);

  // At the end, wait for every answer to save, then fetch the keys and grade from them.
  async function gradeAll() {
    setFinalError(false);
    try {
      await Promise.all(pending.current);
      setFinal(await answerKeys(list.map((x) => x.id)));
    } catch {
      setFinalError(true);
    }
  }
  useEffect(() => {
    if (!cur && !final) void gradeAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs when the set ends
  }, [cur]);

  useEffect(() => {
    if (!final || finished.current || !sessionId.current) return;
    finished.current = true;
    const pendingId = sessionId.current;
    void (async () => {
      const id = await pendingId;
      if (id) await supabase.from("sessions").update({ finished_at: new Date().toISOString() }).eq("id", id);
    })();
  }, [final]);

  // Read through a ref so the single listener always sees this render's state.
  onKey.current = (e) => {
    const t = e.target as HTMLElement | null;
    if (e.ctrlKey || e.metaKey || e.altKey || !cur || t?.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
    if (e.key === "?") { setShowKeys((v) => !v); return; }
    const count = Array.isArray(cur.choices) ? cur.choices.length : 0;
    const key = e.key.toUpperCase();
    const k = /^[1-9]$/.test(key) ? Number(key) - 1 : choiceLetters(cur.subject, i + 1, count).indexOf(key);
    if (!done && k >= 0 && k < count) { e.preventDefault(); setSel(k); return; }
    if (key === "X" && !done && sel !== null) { const x = sel; setCrossed((c) => (c.includes(x) ? c.filter((y) => y !== x) : [...c, x])); return; }
    // Enter on a focused button already clicks it.
    if (e.key === "Enter" && !t?.closest("button, a")) {
      e.preventDefault();
      if (done) goNext(); else if (sel !== null) void answer(sel);
    }
  };
  useEffect(() => {
    const f = (e: KeyboardEvent) => onKey.current(e);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);

  useEffect(() => {
    if (!focus) return;
    document.documentElement.dataset["focus"] = "";
    return () => { delete document.documentElement.dataset["focus"]; };
  }, [focus]);

  const getSessionId = () =>
    (sessionId.current ??= supabase
      .from("sessions")
      .insert({ user_id: user.id, type: SESSION_TYPE[s.mode] ?? "practice", subject: s.subject === "all" ? null : s.subject })
      .select("id")
      .single()
      .then((r) => (savedSession.current = r.data?.id ?? null)));

  /** Saves answers; the database grades them. Resolves to the graded rows, or null if saving failed. */
  function save(items: { id: string; selected: number | null }[]) {
    const seconds = Math.round((Date.now() - start.current) / 1000);
    const p = (async () => {
      try {
        const session = await getSessionId();
        return await submitAnswers(items.map((a) => ({ question_id: a.id, selected: a.selected })), { mode: s.mode, session, seconds });
      } catch (e) {
        toast.error(e instanceof Error && e.message.startsWith("Too many") ? e.message : "Couldn't save your answer.");
        return null;
      }
    })();
    pending.current.push(p);
    return p;
  }

  // Reset in the same render as the move so a fast keypress never sees the last question's state.
  function goNext() {
    setSel(null);
    setDone(false);
    setCrossed([]);
    setI(i + 1);
  }

  async function answer(selected: number | null) {
    if (!cur || done || grading) return;
    const q = cur;
    const seconds = Math.round((Date.now() - start.current) / 1000);
    const result = { id: q.id, selected, subject: q.subject, topic: q.topic, seconds };
    if (!reveal) {
      // Tests reveal nothing until the end, where gradeAll scores every answer.
      setResults((r) => [...r, { ...result, correct: false }]);
      play("tick");
      goNext();
      void save([{ id: q.id, selected }]);
      return;
    }
    setGrading(true);
    const row = (await save([{ id: q.id, selected }]))?.[0];
    setGrading(false);
    if (!row) return;
    setKeys((k) => new Map(k).set(q.id, { correct_index: row.correct_index, explanation: row.explanation }));
    setDone(true);
    setResults((r) => [...r, { ...result, correct: row.correct }]);
    if (!row.correct) { play("wrong"); setCombo(0); }
    else { const n = combo + 1; setCombo(n); play(n >= 3 && (n === 3 || n % 5 === 0) ? "combo" : "correct"); }
  }

  async function skipRestOfSection() {
    if (!cur) return;
    const next = list.findIndex((x, k) => k > i && x.subject !== cur.subject);
    const stop = next === -1 ? list.length : next;
    const skipped = list.slice(i, stop);
    toast.info(`Time's up for ${subjectLabel(cur.subject)}.`);
    setResults((r) => [...r, ...skipped.map((x) => ({ id: x.id, selected: null, subject: x.subject, topic: x.topic, correct: false, seconds: 0 }))]);
    setI(stop);
    await save(skipped.map((x) => ({ id: x.id, selected: null })));
  }

  async function bookmark() {
    if (!cur) return;
    const { error } = await supabase.from("bookmarks").upsert({ user_id: user.id, question_id: cur.id });
    if (error) toast.error("Couldn't bookmark"); else toast.success("Bookmarked");
  }
  async function report() {
    if (!cur) return;
    const message = window.prompt("What's wrong with this question?");
    if (!message?.trim()) return;
    const { error } = await supabase.from("question_reports").insert({ user_id: user.id, question_id: cur.id, message: message.trim().slice(0, 1000) });
    if (error) toast.error("Couldn't send report"); else toast.success("Thanks — reported");
  }

  if (!cur) {
    if (finalError) return <Panel><p className="text-destructive">Couldn't load your results.</p><Button className="mt-4 rounded-full" onClick={() => void gradeAll()}>Try again</Button></Panel>;
    if (!final) return <Panel aria-busy="true"><p className="font-medium">Scoring your answers…</p><Skeleton className="mt-4 h-40 rounded-3xl" /></Panel>;
    const graded = results.map((r) => ({ ...r, correct: r.selected !== null && final.get(r.id)?.correct_index === r.selected }));
    const withKeys = list.map((x) => ({ ...x, correct_index: final.get(x.id)?.correct_index ?? -1, explanation: final.get(x.id)?.explanation ?? null }));
    return sectionDiag ? (
      <div className="grid gap-4">
        <DiagnosticReport subject={s.subject as Subject} questions={withKeys} answers={graded} />
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild className="rounded-full"><Link to="/roadmap"><MapIcon />Build my roadmap</Link></Button>
          <Button asChild variant="outline" className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>
        </div>
      </div>
    ) : <Results search={s} results={graded} />;
  }

  const choices = Array.isArray(cur.choices) ? (cur.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(cur.subject, i + 1, choices.length);
  const lesson = lessonFor(cur.subject, cur.topic, cur.skill);
  const key = keys.get(cur.id);

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-3">
        <Link to="/practice" className="inline-flex items-center gap-2 text-sm text-muted-foreground pointer-coarse:min-h-11"><ArrowLeft className="h-4 w-4" />Exit</Link>
        <div className="flex items-center gap-3">
          {cur.subject === "math" && calc.button}
          {remaining !== null && (
            <span role="timer" aria-label={`${remaining} seconds left`} className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold tabular-nums", remaining <= 10 ? "tone-weak" : "bg-card")}>
              <Timer className="h-4 w-4" />{formatClock(remaining)}
            </span>
          )}
          {reveal && combo >= 2 && <span key={combo} aria-live="polite" className="animate-pop-in inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-sm font-bold text-accent-foreground"><Flame className="h-4 w-4" />{combo} in a row</span>}
          <h1 className="text-sm font-medium">{subjectLabel(cur.subject)} · {i + 1} / {list.length}</h1>
          <button type="button" aria-label="Keyboard shortcuts" aria-expanded={showKeys} title="Keyboard shortcuts (?)" onClick={() => setShowKeys((v) => !v)} className="hidden h-9 w-9 items-center justify-center rounded-full bg-card sm:inline-flex"><Keyboard className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="h-2 rounded-full bg-card"><div className="h-2 rounded-full bg-lime-strong transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${((i + (done ? 1 : 0)) / list.length) * 100}%` }} /></div>
      {showKeys && (
        <Panel className="text-sm">
          <p className="mb-2 font-semibold">Keyboard shortcuts</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt className="font-mono font-semibold">{letters.join(" ")} or 1–{choices.length}</dt><dd>Pick an answer</dd>
            <dt className="font-mono font-semibold">Enter</dt><dd>{reveal ? "Submit, then go to the next question" : "Next question"}</dd>
            <dt className="font-mono font-semibold">X</dt><dd>Cross out the picked answer</dd>
            <dt className="font-mono font-semibold">?</dt><dd>Show or hide this list</dd>
          </dl>
        </Panel>
      )}
      {cur.passages && (
        <div role="group" aria-label="Show" className="sticky top-2 z-20 grid grid-cols-2 gap-1 rounded-full bg-card p-1 shadow-sm lg:hidden">
          {(["passage", "question"] as const).map((p) => (
            <button key={p} type="button" aria-pressed={pane === p} onClick={() => { setPane(p); window.scrollTo({ top: 0 }); }} className={cn("min-h-11 rounded-full text-sm font-semibold capitalize", pane === p ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>{p}</button>
          ))}
        </div>
      )}
      <div className={cn("grid grid-cols-1 gap-4", (cur.passages || (cur.subject === "math" && calc.open)) && "lg:grid-cols-2")}>
        {cur.passages && <div className={cn(pane === "question" && "max-lg:hidden")}><PassageView key={cur.passage_id} title={cur.passages.title} body={cur.passages.body} figure={cur.passages.figure_url} active={cur.subject === "english" ? Number(/^\[(\d+)\]/.exec(cur.question_text)?.[1] ?? NaN) : undefined} /></div>}
        <Panel key={cur.id} className={cn(cur.passages && pane === "passage" && "max-lg:hidden")}>
          <div className="mb-4 flex justify-end gap-2">
            <Button variant="ghost" size="icon" aria-label="Bookmark" onClick={bookmark}><Bookmark /></Button>
            <Button variant="ghost" size="icon" aria-label="Report a problem" onClick={report}><Flag /></Button>
          </div>
          {cur.figure && <img src={cur.figure} alt="Figure for this question" className="mx-auto mb-4 max-h-80 w-full max-w-md object-contain dark:invert" />}
          <MathText text={cur.question_text} className="text-lg font-medium" />
          <ul className="mt-5 grid gap-2">
            {choices.map((c, k) => {
              const isX = crossed.includes(k);
              const right = done && k === key?.correct_index;
              const wrong = done && k === sel && !right;
              const state = done ? (k === key?.correct_index ? "bg-lime text-accent-foreground" : k === sel ? "bg-destructive/15" : "bg-secondary") : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary";
              return (
                <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <button disabled={done} onClick={() => setSel(k)} className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors", state, isX && !done && "opacity-40 line-through", right && "animate-pop", wrong && "animate-shake")}>
                    <span className="font-bold">{letters[k]}</span><MathText text={c} />
                    {right && <Check aria-label="Correct answer" className="ml-auto h-5 w-5 shrink-0" />}
                    {wrong && <X aria-label="Your answer" className="ml-auto h-5 w-5 shrink-0 text-destructive" />}
                  </button>
                  {!done && <button aria-label={`Cross out ${letters[k]}`} onClick={() => setCrossed(isX ? crossed.filter((x) => x !== k) : [...crossed, k])} className="flex items-center justify-center rounded-2xl bg-secondary px-3 text-muted-foreground hover:text-foreground pointer-coarse:min-w-11"><X className="h-4 w-4" /></button>}
                </li>
              );
            })}
          </ul>
          {done && (
            <div className="animate-rise mt-5 rounded-2xl bg-secondary p-4">
              <p className="mb-1 font-semibold">{sel === null ? "Time's up." : sel === key?.correct_index ? "Correct!" : "Not quite."}</p>
              {key?.explanation && <Explanation text={withLetters(key.explanation, letters)} />}
            </div>
          )}
          {done && lesson && <div className="mt-3"><LessonCard key={cur.id} lesson={lesson} compact /></div>}
          <div className="mt-5 flex justify-end">
            {done ? <Button className="rounded-full" onClick={goNext}>Next <ArrowRight /></Button> : <Button className="rounded-full" disabled={sel === null || grading} onClick={() => answer(sel)}>{grading ? "Checking…" : reveal ? "Submit" : "Next"}</Button>}
          </div>
        </Panel>
        {cur.subject === "math" && calc.panel}
      </div>
    </div>
  );
}

type Result = { id: string; selected: number | null; subject: string; topic: string; correct: boolean; seconds: number };
const BEST_KEY = (mode: string, subject: string) => `act-ascend:best:${mode}:${subject}:v1`;

function Results({ search, results }: { search: PracticeSearch; results: Result[] }) {
  const { mode } = search;
  const right = results.filter((r) => r.correct).length;
  const pct = results.length ? Math.round((right / results.length) * 100) : 0;
  const avg = results.length ? Math.round(results.reduce((n, r) => n + r.seconds, 0) / results.length) : null;
  const missedTopics = [...new Set(results.filter((r) => !r.correct).map((r) => r.topic))];
  const { sections, composite } = sectionScores(results);
  const sectioned = mode === "diagnostic" || mode === "full_test";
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
        {best === "new" && <p className="animate-pop-in mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1.5 text-sm font-bold text-accent-foreground"><Trophy className="h-4 w-4" />New personal best!</p>}
        <h1 className="display-wide text-3xl sm:text-4xl">{mode === "diagnostic" ? "Diagnostic complete" : mode === "full_test" ? "Practice test complete" : mode === "missed" ? "Review complete" : "Set complete"}</h1>
        <div className="mt-6 flex justify-center"><ProgressRing value={pct} size={160} label="Accuracy" /></div>
        <p className="mt-2 text-muted-foreground">{right} of {results.length} correct</p>
        <p className="mx-auto mt-1 max-w-sm font-medium">{pct >= 85 ? "Excellent. Try a harder set next." : pct >= 65 ? "Solid work. Review the misses to lock it in." : pct >= 40 ? "Good practice. The misses show what to study next." : "Tough set. Read the explanations, then try again."}</p>
        <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
          <Stat icon={Target} label="Accuracy" value={`${pct}%`} />
          <Stat icon={Clock} label="Avg / question" value={avg === null ? "—" : `${avg}s`} />
          <Stat icon={Trophy} label="Best" value={best === "new" ? `${pct}%` : typeof best === "number" ? `${best}%` : `${pct}%`} />
        </div>
        {sectioned && composite !== null && (
          <>
            <p className="mt-6 text-sm font-medium text-muted-foreground">Estimated composite</p>
            <p className="display-wide text-6xl tabular-nums"><CountUp value={reduced ? String(composite) : composite} /></p>
            <ul className="mx-auto mt-6 grid max-w-md gap-2 text-left">
              {sections.map((x) => (
                <li key={x.subject} className="animate-rise grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
                  <span className="font-medium">{x.label}{!COMPOSITE_SECTIONS.includes(x.subject) && <span className="block text-xs font-normal text-muted-foreground">Scored separately</span>}</span>
                  <span className="text-sm text-muted-foreground">{x.correct}/{x.total}</span>
                  <span className="rounded-full bg-lime px-3 py-0.5 font-semibold text-accent-foreground">{x.score}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">A rough estimate from your accuracy, not an official ACT score. The composite averages English, Math and Reading, like the real ACT.</p>
          </>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {mode === "diagnostic" && <Button asChild className="rounded-full"><Link to="/roadmap"><MapIcon />Build my roadmap</Link></Button>}
          {right < results.length && mode !== "full_test" && <Button asChild variant="secondary" className="rounded-full"><Link to="/practice/session" search={{ ...search, mode: "missed", topic: "all", difficulty: "mixed" }}><RotateCcw />Review my mistakes</Link></Button>}
          <Button asChild variant={mode === "diagnostic" ? "outline" : "default"} className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>
        </div>
      </Panel>
      {missedTopics.length > 0 && !sectioned && (
        <Panel>
          <h2 className="text-lg font-semibold">Topics to work on</h2>
          <p className="mt-1 text-sm text-muted-foreground">You missed questions in these. One tap starts 10 more.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {missedTopics.map((t) => {
              const subject = results.find((r) => r.topic === t)?.subject ?? "all";
              const n = results.filter((r) => r.topic === t && !r.correct).length;
              return (
                <li key={t}>
                  <Link to="/practice/session" search={{ subject, topic: t, difficulty: "mixed", count: 10, mode: "untimed" }} className="lift flex items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
                    <span className="min-w-0"><span className="block truncate font-medium">{t}</span><span className="text-xs text-muted-foreground">{n} missed · {subjectLabel(subject)}</span></span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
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

function Stat({ icon: Icon, label, value }: { icon: typeof Target; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary px-2 py-3">
      <Icon className="mx-auto h-4 w-4 text-muted-foreground" />
      <p className="mt-1 text-xl font-bold tabular-nums"><CountUp value={value} /></p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
