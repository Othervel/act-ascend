import { createFileRoute, Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useReducer, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark, Check, Database, Eye, EyeOff, Flag, Flame, Keyboard, ListChecks, Map as MapIcon, Maximize2, MessageSquareWarning, Minimize2, PartyPopper, Timer, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, Panel, PillTabs } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { LessonCard } from "@/components/act/LessonCard";
import { PassageView } from "@/components/act/PassageView";
import { DiagnosticReport } from "@/components/act/DiagnosticReport";
import { useDesmosCalculator } from "@/components/act/DesmosCalculator";
import { FixedLabel } from "@/components/practice/FixedLabel";
import { NoteFromMe, NoteToMe } from "@/components/practice/FutureNote";
import { ReadAloud } from "@/components/practice/ReadAloud";
import { SecondPass } from "@/components/practice/SecondPass";
import { TrapAutopsy } from "@/components/practice/TrapAutopsy";
import { ReportDialog } from "@/components/practice/ReportDialog";
import { TalkThread } from "@/components/practice/TalkThread";
import { Whiteboard } from "@/components/practice/Whiteboard";
import { UnsavedNotice } from "@/components/practice/UnsavedNotice";
import { SessionResults, TwoScorePanel, type PlanState, type Result } from "@/components/practice/SessionResults";
import { focusOnMount } from "@/hooks/focus";
import { lessonFor } from "@/config/lessons";
import { APP_NAME, choiceLetters, subjectLabel, type Subject } from "@/config/app";
import { figureSize } from "@/config/figure-sizes";
import { parsePracticeSearch, type PracticeSearch } from "@/lib/practice-search";
import { formatClock, perQuestionSeconds, sectionScores, sectionSeconds } from "@/lib/sections";
import { loadSession, type LoadedSession, type SessionQuestion } from "@/lib/session-load";
import { CONFIDENCE_LEVELS, MAX_QUESTION_SECONDS, MISTAKE_TYPES, followUpFor, insertFollowUp, mistakeTypesFor, stepUp, suggestMistake, type Confidence, type MistakeType } from "@/lib/learning";
import { bookmarkIdsQuery, roadmapQuery } from "@/lib/queries";
import { answerId, saveMistake, saveRows } from "@/lib/save-queue";
import { changesOf, twoScores } from "@/lib/insights";
import { dropUnfinished, saveUnfinished } from "@/lib/unfinished";
import { buildPlan } from "@/lib/build-plan";
import { withLetters } from "@/lib/explain";
import { useAskConfidence, useFocusPractice, usePredictFirst, setFocusPractice, setPredictFirst } from "@/lib/comfort";
import { loadBoards, newBoard, saveBoards } from "@/lib/board";
import { play } from "@/lib/sfx";
import { sparkOnMount } from "@/lib/spark";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/practice/session")({
  validateSearch: parsePracticeSearch,
  head: () => ({ meta: [{ title: `Practice session — ${APP_NAME}` }, { name: "description", content: "Answer ACT practice questions." }, { property: "og:title", content: `Practice — ${APP_NAME}` }, { property: "og:description", content: "Answer ACT practice questions." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Session,
});

const SESSION_TYPE: Record<string, string> = { diagnostic: "diagnostic", full_test: "full_test" };
const EMPTY: Record<string, { title: string; body: string }> = {
  missed: { title: "All caught up", body: "No mistakes left to retry. Every question you missed, you've since gotten right." },
  bookmarks: { title: "No bookmarks yet", body: "Tap the bookmark on any question to save it here." },
  review: { title: "Nothing due today", body: "Questions you miss come back on a schedule: the next day, then 3 days later, then a week. Check back tomorrow, or start today's set." },
};
const MAX_FOLLOW_UPS = 3;

function Session() {
  const s = Route.useSearch();
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  // gcTime 0: smart and review sets depend on history, so a new visit builds a fresh set unless one was left unfinished.
  // retry off: each request already retries for about 7 seconds, and Query's own retries on top made the error take 36.
  const q = useQuery({ queryKey: ["practice-set", s], queryFn: () => loadSession(s, user.id, qc), staleTime: Infinity, gcTime: 0, retry: false });

  if (q.isPending) return <SessionSkeleton />;
  if (q.isError)
    return (
      <Panel className="grid justify-items-start gap-3">
        <h1 className="text-lg font-semibold">Couldn't load questions</h1>
        <p className="text-sm text-muted-foreground">Check your connection and try again.</p>
        <Button className="rounded-full" onClick={() => void q.refetch()}>Try again</Button>
      </Panel>
    );
  if (q.data.questions.length === 0) {
    const empty = EMPTY[s.mode] ?? { title: "No questions yet", body: "The question bank is still being built." };
    return (
      <EmptyState
        icon={s.mode === "missed" || s.mode === "review" ? PartyPopper : Database}
        title={empty.title}
        body={empty.body}
        action={
          <div className="flex flex-wrap justify-center gap-2">
            {s.mode === "review" && <Button asChild className="rounded-full"><Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 10, mode: "smart" }}>Start today's set</Link></Button>}
            <Button asChild variant={s.mode === "review" ? "outline" : "default"} className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>
          </div>
        }
      />
    );
  }
  return <Runner key={q.dataUpdatedAt} s={s} userId={user.id} initial={q.data} onRestart={() => void q.refetch()} />;
}

function SessionSkeleton() {
  return (
    <div className="grid gap-4" aria-busy="true" aria-label="Loading questions">
      <div className="flex items-center justify-between"><Skeleton className="h-6 w-16 rounded-full" /><Skeleton className="h-10 w-48 rounded-full" /></div>
      <Skeleton className="h-2 rounded-full" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-[28rem] rounded-3xl" />
        <Skeleton className="h-[28rem] rounded-3xl" />
      </div>
    </div>
  );
}

type Entry = {
  selected: number | null;
  /** The first choice picked, to see whether changing it helped. */
  first?: number | null;
  crossed: number[];
  flagged: boolean;
  confidence: Confidence | null;
  mistake: MistakeType | null;
  /** The saved answer's id, once it is saved. */
  attemptId: string | null;
  /** What was last sent for this question in a test, so revisits only write when the answer changes. */
  saved: number | null | undefined;
  seconds: number;
  /** Practice: answered and revealed. Test: its section is finished. */
  done: boolean;
  note: "follow-up" | "harder" | null;
};
const blank = (): Entry => ({ selected: null, crossed: [], flagged: false, confidence: null, mistake: null, attemptId: null, saved: undefined, seconds: 0, done: false, note: null });

function Runner({ s, userId, initial, onRestart }: { s: PracticeSearch; userId: string; initial: LoadedSession; onRestart: () => void }) {
  const qc = useQueryClient();
  const back = initial.resume;
  const [list, setList] = useState<SessionQuestion[]>(initial.questions);
  const pool = useRef(initial.pool);
  const [i, setI] = useState(back?.i ?? 0);
  const [wentBack, setWentBack] = useState(false);
  const [over, setOver] = useState(false);
  // Questions before `floor` belong to finished test sections, which (like the real ACT) can't be reopened.
  const [floor, setFloor] = useState(back?.floor ?? 0);
  const [combo, setCombo] = useState(back?.combo ?? 0);
  const [showKeys, setShowKeys] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [pane, setPane] = useState<"passage" | "question">("passage");
  const [hideTimer, setHideTimer] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  // Entries live in a ref so async saves always read the latest answer; `render` repaints after each change.
  const store = useRef((back?.entries ?? {}) as Record<string, Entry>);
  const [, render] = useReducer((n: number) => n + 1, 0);
  const focus = useFocusPractice();
  const askConfidence = useAskConfidence();
  const predict = usePredictFirst();
  const calc = useDesmosCalculator();
  const bookmarks = useQuery(bookmarkIdsQuery(userId));
  const [plan, setPlan] = useState<PlanState>("none");
  /** The untimed second try at a test: picks by question, or "skipped". */
  const [second, setSecond] = useState<Map<string, number | null> | "skipped" | null>(null);
  const start = useRef(Date.now());
  // Made here, not by the database, so every answer in the set has its id before anything is sent.
  const [sessionId] = useState(() => back?.sessionId ?? crypto.randomUUID());
  const [boards] = useState(() => loadBoards(userId, sessionId));
  /** Working on the whiteboard. Stays on from question to question. */
  const [board, setBoard] = useState(false);
  /** Looking at the answer key without leaving the whiteboard for the next question. */
  const [keyUp, setKeyUp] = useState(false);
  const [fullBoard, setFullBoard] = useState(false);
  const opened = useRef(false);
  const followUps = useRef(back?.followUps ?? 0);
  const sectionDeadlines = useRef(new Map<string, number>());
  const closed = useRef(false); // Finished or restarted: nothing left to come back to.
  const lastPassage = useRef<string | null>(null);
  const onKey = useRef<(e: KeyboardEvent) => void>(() => {});

  const test = s.mode === "diagnostic" || s.mode === "full_test" || s.mode === "timed";
  const sectionDiag = s.mode === "diagnostic" && s.subject !== "all";
  const quickCheck = s.mode === "diagnostic" && !sectionDiag;
  const cur = over ? undefined : list[i];
  const get = (id: string) => store.current[id] ?? blank();
  const patch = (id: string, p: Partial<Entry>) => { store.current = { ...store.current, [id]: { ...get(id), ...p } }; render(); save.current(); };
  const e = cur ? get(cur.id) : blank();
  const pick = (id: string, k: number) => patch(id, { selected: k, first: get(id).first ?? k });
  /** Seconds on a question, this visit included. */
  const spent = (en: Entry) => Math.min(MAX_QUESTION_SECONDS, en.seconds + Math.round((Date.now() - start.current) / 1000));
  const sectionStart = (k: number) => { let a = k; while (a > 0 && list[a - 1]?.subject === list[k]?.subject) a--; return a; };
  const sectionEnd = (k: number) => { let b = k; while (b < list.length && list[b]?.subject === list[k]?.subject) b++; return b; };
  const remaining = deadline === null ? null : Math.max(0, Math.ceil((deadline - now) / 1000));
  const results: Result[] = list.flatMap((x) => {
    const en = store.current[x.id];
    return en?.done ? [{ id: x.id, selected: en.selected, subject: x.subject, topic: x.topic, difficulty: x.difficulty, correct: en.selected === x.correct_index, seconds: en.seconds, confidence: en.confidence, mistake: en.mistake }] : [];
  });

  // Keeps the student's place on this device. Read through a ref so late answer saves and the unmount see the latest state.
  const save = useRef(() => {});
  save.current = () => {
    if (closed.current || over || !cur) return;
    const answered = Object.values(store.current).filter((x) => x.done || x.selected !== null).length;
    if (!answered) return;
    const mine = get(cur.id);
    const entries = mine.done ? store.current : { ...store.current, [cur.id]: { ...mine, seconds: spent(mine) } };
    saveUnfinished(userId, {
      s, i, floor, combo, entries, answered,
      ids: list.map((x) => x.id),
      // shortcut: 200 spare questions for follow-ups is plenty for a set of 50; raise it if sets get longer.
      pool: pool.current.slice(0, 200).map((x) => x.id),
      followUps: followUps.current,
      sessionId,
      left: Object.fromEntries([...sectionDeadlines.current].map(([k, d]) => [k, Math.max(0, d - Date.now())])),
      at: Date.now(),
    });
  };
  useEffect(() => { save.current(); }, [i, floor, list, combo]);
  useEffect(() => {
    const f = () => { save.current(); saveBoards(userId, sessionId, boards); };
    // Phones can drop a hidden tab without a pagehide.
    const hidden = () => { if (document.visibilityState === "hidden") f(); };
    window.addEventListener("pagehide", f);
    document.addEventListener("visibilitychange", hidden);
    return () => { window.removeEventListener("pagehide", f); document.removeEventListener("visibilitychange", hidden); f(); };
  }, [userId, sessionId, boards]);
  useEffect(() => {
    if (!back) return;
    toast.info("Picked up where you left off.", { action: { label: "Start over", onClick: () => { closed.current = true; dropUnfinished(userId, s); onRestart(); } } });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the set opens
  }, []);

  useEffect(() => {
    start.current = Date.now();
    setRevealed(false);
    setKeyUp(false);
    setConfirmFinish(false);
    if (!cur) { setDeadline(null); return; }
    setPane(cur.passage_id && cur.passage_id !== lastPassage.current ? "passage" : "question");
    lastPassage.current = cur.passage_id;
    if (s.mode === "full_test" || s.mode === "timed" || sectionDiag) {
      // One clock per section, started the first time the section opens, so moving back and forth doesn't reset it.
      const key = sectionDiag ? "all" : cur.subject;
      let d = sectionDeadlines.current.get(key);
      if (d === undefined) {
        const left = back?.left[key];
        d = Date.now() + (left !== undefined ? left / 1000 : s.mode === "timed" || sectionDiag ? (sectionEnd(i) - sectionStart(i)) * perQuestionSeconds(cur.subject) : sectionSeconds(cur.subject)) * 1000;
        sectionDeadlines.current.set(key, d);
      }
      setDeadline(d);
    }
    setNow(Date.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset per question, not per list identity
  }, [i, cur?.id, over]);

  useEffect(() => {
    if (deadline === null) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [deadline]);

  useEffect(() => {
    if (remaining !== 0 || !cur) return;
    if (test) finishSection(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once when the clock reaches zero
  }, [remaining]);

  useEffect(() => {
    if (!over) return;
    closed.current = true;
    dropUnfinished(userId, s);
    if (quickCheck) setPlan("building");
    void saveRows(userId, [{ id: sessionId, overwrite: true, session: { ...sessionRow, finished_at: new Date().toISOString(), score_json: scoreJson() } }]).then(async () => {
      await qc.invalidateQueries({ queryKey: ["attempts", userId] });
      if (quickCheck) {
        try {
          // A first check builds the first plan. An existing plan is left alone: rebuilding clears ticked-off tasks.
          if ((await qc.fetchQuery({ ...roadmapQuery(userId), staleTime: 0 })).length === 0) await buildPlan(qc, userId);
          setPlan("ready");
        } catch { setPlan("none"); }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the set ends
  }, [over]);

  useEffect(() => {
    if (!focus || over) return; // The menu comes back with the results.
    document.documentElement.dataset["focus"] = "";
    return () => { delete document.documentElement.dataset["focus"]; };
  }, [focus, over]);

  // Read through a ref so the single listener always sees this render's state.
  onKey.current = (ev) => {
    const t = ev.target as HTMLElement | null;
    if (ev.ctrlKey || ev.metaKey || ev.altKey || !cur || t?.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
    if (ev.key === "?") { setShowKeys((v) => !v); return; }
    if (test && ev.key === "ArrowRight") { ev.preventDefault(); forward(); return; }
    if (test && ev.key === "ArrowLeft") { ev.preventDefault(); go(i - 1); return; }
    const key = ev.key.toUpperCase();
    if (test && key === "M") { patch(cur.id, { flagged: !e.flagged }); return; }
    const k = /^[1-9]$/.test(key) ? Number(key) - 1 : letters.indexOf(key);
    if (!e.done && !covered && k >= 0 && k < choices.length) { ev.preventDefault(); pick(cur.id, k); return; }
    if (key === "X" && !e.done && e.selected !== null) { cross(e.selected); return; }
    // Enter on a focused button already clicks it, but on the choice just picked it submits.
    if (ev.key === "Enter" && (!t?.closest("button, a") || t.closest("[data-choice][aria-pressed=true]"))) {
      ev.preventDefault();
      if (test) forward();
      else if (e.done) next();
      else if (e.selected !== null) void submit(e.selected, null);
    }
  };
  useEffect(() => {
    const f = (ev: KeyboardEvent) => onKey.current(ev);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);

  /** What a finished set keeps: its scores, whether changed answers helped, and for tests the order asked and the untimed score. */
  function scoreJson(untimed?: { right: number; composite: number | null; tried: number }) {
    const changes = changesOf(list.flatMap((x) => { const en = store.current[x.id]; return en?.done ? [{ first: en.first ?? null, selected: en.selected, correct_index: x.correct_index }] : []; }));
    return { ...sectionScores(results), ...(changes && { changes }), ...(test && { order: list.map((x) => x.id) }), ...(untimed && { untimed }) };
  }
  const key = new Map(list.map((x) => [x.id, x.correct_index]));
  function finishSecond(picks: Map<string, number | null> | null) {
    setSecond(picks ?? "skipped");
    if (!picks) return;
    const both = twoScores(results, picks, key);
    void saveRows(userId, [{ id: sessionId, overwrite: true, session: { ...sessionRow, finished_at: new Date().toISOString(), score_json: scoreJson({ right: both.untimed.right, composite: both.untimed.composite, tried: both.tried }) } }]);
  }

  const sessionRow = { type: SESSION_TYPE[s.mode] ?? "practice", subject: s.subject === "all" ? null : s.subject };
  const idOf = (questionId: string) => get(questionId).attemptId ?? answerId(sessionId, questionId);

  /** Keeps answers on this device until they're saved. `overwrite` is for tests, where an answer can change until its section ends. */
  function saveAnswers(rows: { question_id: string; selected_index: number | null; correct: boolean; time_spent_sec: number; confidence: Confidence | null }[], overwrite: boolean) {
    const set = opened.current ? [] : [{ id: sessionId, overwrite: false, session: sessionRow }];
    opened.current = true;
    return saveRows(userId, [...set, ...rows.map((r) => ({ id: idOf(r.question_id), overwrite, answer: { ...r, mode: s.mode, session_id: sessionId } }))]);
  }

  // ---- practice

  async function submit(selected: number | null, confidence: Confidence | null) {
    if (!cur || e.done) return;
    const item = cur;
    const correct = selected === item.correct_index;
    const seconds = spent(e);
    let note: Entry["note"] = null;
    let nextList = list;
    const used = new Set(list.map((x) => x.id));
    if (!correct && (s.mode === "untimed" || s.mode === "smart") && followUps.current < MAX_FOLLOW_UPS) {
      const f = followUpFor(item, pool.current, used);
      if (f) {
        nextList = insertFollowUp(nextList, i, f);
        pool.current = pool.current.filter((p) => p.id !== f.id);
        followUps.current++;
        note = "follow-up";
      }
    }
    if (correct && s.mode === "smart") {
      const history = [...results.map((r) => ({ topic: r.topic, correct: r.correct })), { topic: item.topic, correct }];
      const stepped = stepUp(nextList, i, pool.current, used, history);
      if (stepped) {
        const j = stepped.findIndex((x, k) => x !== nextList[k]);
        const out = nextList[j];
        const added = stepped[j];
        if (out && added) pool.current = [...pool.current.filter((p) => p.id !== added.id), out];
        nextList = stepped;
        note = "harder";
      }
    }
    if (nextList !== list) setList(nextList);
    patch(item.id, { selected, confidence, done: true, seconds, note });
    setKeyUp(true);
    if (!correct) { play("wrong"); setCombo(0); }
    else { const n = combo + 1; setCombo(n); play(n >= 3 && (n === 3 || n % 5 === 0) ? "combo" : "correct"); }
    // The first answer stands, even if another tab has the same set open.
    if (await saveAnswers([{ question_id: item.id, selected_index: selected, correct, time_spent_sec: seconds, confidence }], false)) patch(item.id, { attemptId: idOf(item.id) });
  }

  function tag(kind: MistakeType) {
    if (!cur) return;
    const next = e.mistake === kind ? null : kind;
    patch(cur.id, { mistake: next });
    saveMistake(userId, idOf(cur.id), next);
  }

  function next() {
    if (i + 1 >= list.length) setOver(true);
    else setI(i + 1);
  }

  // ---- tests

  /** Saves a test answer if it changed. */
  function persist(item: SessionQuestion) {
    const en = get(item.id);
    if (en.selected === null || en.selected === en.saved) return;
    patch(item.id, { saved: en.selected });
    void saveAnswers([{ question_id: item.id, selected_index: en.selected, correct: en.selected === item.correct_index, time_spent_sec: en.seconds, confidence: null }], true);
  }

  function leave() {
    if (!cur) return;
    patch(cur.id, { seconds: spent(get(cur.id)) });
    start.current = Date.now();
    if (test) persist(cur);
  }

  function go(k: number) {
    if (!cur || k === i || k < floor || k >= sectionEnd(i)) return;
    leave();
    setWentBack(k < i);
    setI(k);
  }

  function forward() {
    if (!cur) return;
    play("tick");
    if (i + 1 < sectionEnd(i)) go(i + 1);
    else { leave(); setShowNav(true); setFullBoard(false); } // The question list is on the page, under a full-screen board.
  }

  function finishSection(timeUp = false) {
    if (!cur) return;
    leave();
    const a = floor, b = sectionEnd(i);
    if (timeUp) toast.info(`Time's up for ${subjectLabel(cur.subject)}.`);
    const section = list.slice(a, b);
    const unanswered = section.filter((x) => get(x.id).selected === null);
    for (const x of section) patch(x.id, { done: true });
    setShowNav(false);
    if (b >= list.length) setOver(true);
    else { setFloor(b); setWentBack(false); setI(b); }
    // A blank never replaces an answer given in another tab.
    if (unanswered.length) void saveAnswers(unanswered.map((x) => ({ question_id: x.id, selected_index: null, correct: false, time_spent_sec: get(x.id).seconds, confidence: null })), false);
  }

  // ---- shared

  function cross(k: number) {
    if (!cur) return;
    patch(cur.id, { crossed: e.crossed.includes(k) ? e.crossed.filter((x) => x !== k) : [...e.crossed, k] });
  }

  async function toggleBookmark() {
    if (!cur) return;
    const id = cur.id;
    const key = bookmarkIdsQuery(userId).queryKey;
    const had = bookmarks.data?.has(id) ?? false;
    qc.setQueryData(key, (old: Set<string> | undefined) => {
      const n = new Set(old);
      if (had) n.delete(id); else n.add(id);
      return n;
    });
    const { error } = had
      ? await supabase.from("bookmarks").delete().eq("user_id", userId).eq("question_id", id)
      : await supabase.from("bookmarks").upsert({ user_id: userId, question_id: id });
    if (error) toast.error(had ? "Couldn't remove the bookmark." : "Couldn't bookmark this question.");
    void qc.invalidateQueries({ queryKey: key });
    void qc.invalidateQueries({ queryKey: ["bookmarks", userId] });
  }

  if (over || !cur) {
    const again = test && !quickCheck && second === null ? list.flatMap((q, k) => { const en = get(q.id); return en.done && (en.selected === null || en.flagged) ? [{ q, number: k - sectionStart(k) + 1, first: en.selected }] : []; }) : [];
    if (again.length > 0) return <div className="grid gap-4"><UnsavedNotice userId={userId} /><SecondPass items={again} onDone={finishSecond} /></div>;
    const both = second instanceof Map ? twoScores(results, second, key) : null;
    if (sectionDiag)
      return (
        <div className="grid gap-4">
          <UnsavedNotice userId={userId} />
          {both && <TwoScorePanel both={both} />}
          <DiagnosticReport subject={s.subject as Subject} questions={list} answers={results} />
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild className="rounded-full"><Link to="/roadmap"><MapIcon />Build my roadmap</Link></Button>
            <Button asChild variant="outline" className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>
          </div>
        </div>
      );
    return (
      <div className="grid gap-4">
        <UnsavedNotice userId={userId} />
        <SessionResults userId={userId} search={s} results={results} questions={list} plan={plan} both={both} onRestart={onRestart} />
      </div>
    );
  }

  const choices = Array.isArray(cur.choices) ? (cur.choices as unknown[]).map(String) : [];
  const secStart = test ? sectionStart(i) : 0;
  const secEnd = test ? sectionEnd(i) : list.length;
  const number = i - secStart + 1;
  const letters = choiceLetters(cur.subject, number, choices.length);
  const lesson = lessonFor(cur.subject, cur.topic, cur.skill, [cur.question_text, ...choices].join("\n"));
  const covered = !test && predict && !e.done && !revealed;
  const correct = e.selected === cur.correct_index;
  const bookmarked = bookmarks.data?.has(cur.id) ?? false;
  const suggestion = e.done && !correct ? suggestMistake({ selected: e.selected, time: e.seconds, subject: cur.subject, confidence: e.confidence }) : null;
  const section = list.slice(secStart, secEnd);
  const answeredInSection = section.filter((x) => get(x.id).selected !== null).length;
  const flaggedInSection = section.filter((x) => get(x.id).flagged).length;
  const progress = test ? (i + 1) / list.length : (i + (e.done ? 1 : 0)) / list.length;
  const fix = MISTAKE_TYPES.find((m) => m.id === e.mistake)?.fix;

  const hasBoard = cur.subject === "math";
  const onBoard = hasBoard && board && !keyUp;
  let sheet = boards.get(cur.id);
  if (onBoard && !sheet) boards.set(cur.id, (sheet = newBoard()));

  const actions = test ? (
    <div className="mt-5 flex items-center justify-between gap-2">
      <Button variant="ghost" className="rounded-full" disabled={i <= floor} onClick={() => go(i - 1)}><ArrowLeft />Back</Button>
      <Button className="rounded-full" onClick={forward}>{i + 1 < secEnd ? <>Next<ArrowRight /></> : "Review section"}</Button>
    </div>
  ) : e.done ? (
    <div className="mt-5 flex justify-end"><Button className="rounded-full" onClick={next}>{i + 1 >= list.length ? "See results" : "Next"}<ArrowRight /></Button></div>
  ) : askConfidence ? (
    <div className="mt-5 grid gap-2 sm:flex sm:items-center sm:justify-end">
      <p className="text-sm text-muted-foreground sm:mr-auto">{e.selected === null ? "Pick an answer, then say how sure you are." : "How sure are you? Your pick submits."}</p>
      <div className="grid grid-cols-3 gap-2 sm:flex sm:shrink-0">
        {CONFIDENCE_LEVELS.map((l) => (
          <Button key={l.value} variant={l.value === 3 ? "default" : "secondary"} className="h-12 rounded-full px-3 sm:px-5" disabled={e.selected === null} onClick={() => void submit(e.selected, l.value)}>{l.label}</Button>
        ))}
      </div>
    </div>
  ) : (
    <div className="mt-5 flex justify-end"><Button className="rounded-full" disabled={e.selected === null} onClick={() => void submit(e.selected, null)}>Submit</Button></div>
  );

  const answersLabel = !test && e.done ? "Answer key" : "Answers";
  const boardSwitch = (
    <PillTabs
      label="Show the answers or the whiteboard"
      value={onBoard ? "board" : "answers"}
      onChange={(v) => {
        if (v !== "board") return e.done ? setKeyUp(true) : setBoard(false);
        setBoard(true);
        setKeyUp(false);
        if (window.matchMedia("(max-width: 639px)").matches) setFullBoard(true); // A phone has no room to write beside the question.
      }}
      options={[{ value: "answers", label: answersLabel }, { value: "board", label: !test && e.done && sheet?.strokes.length ? "My work" : "Whiteboard" }]}
    />
  );
  /** The choices in one row under the whiteboard, so picking an answer never means leaving it. */
  const quickChoices = covered ? (
    <Button variant="secondary" className="mt-3 w-full rounded-full" onClick={() => setRevealed(true)}><Eye />Show choices</Button>
  ) : (
    <ul aria-label="Answer choices" className="mt-3 flex gap-2 overflow-x-auto pb-1">
      {choices.map((c, k) => {
        const right = !test && e.done && k === cur.correct_index;
        const wrong = !test && e.done && k === e.selected && !right;
        return (
          <li key={k} className="flex-1">
            <button type="button" data-choice disabled={e.done} aria-pressed={e.selected === k} onClick={() => pick(cur.id, k)} className={cn("flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2 transition-colors", right ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : e.selected === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border", e.crossed.includes(k) && !e.done && "opacity-40 line-through")}>
              <span className="font-bold">{letters[k]}</span><MathText text={c} />
              {right && <Check aria-label="Correct answer" className="h-4 w-4 shrink-0" />}
              {wrong && <X aria-label="Your answer" className="h-4 w-4 shrink-0 text-destructive" />}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/practice" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground pointer-coarse:min-h-11"><ArrowLeft className="h-4 w-4" />Exit</Link>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {cur.subject === "math" && calc.button}
          {remaining !== null && (
            <button type="button" onClick={() => setHideTimer((h) => !h)} aria-label={hideTimer ? "Show timer" : `${formatClock(remaining)} left. Hide timer`} className={cn("inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold tabular-nums transition-colors", remaining <= 10 || (test && remaining <= 300 && !hideTimer) ? "tone-weak" : "bg-card hover:bg-secondary")}>
              <Timer className="h-4 w-4" />
              <span role="timer" aria-live="off">{hideTimer ? "Show" : formatClock(remaining)}</span>
            </button>
          )}
          {!test && combo >= 2 && <span key={combo} aria-live="polite" className="animate-pop-in inline-flex h-10 items-center gap-1 rounded-full bg-lime px-3 text-sm font-bold text-accent-foreground"><Flame className="h-4 w-4" />{combo} in a row</span>}
          {!test && (
            <button type="button" aria-pressed={predict} onClick={() => setPredictFirst(!predict)} title="Cover the choices until you've thought of an answer" className={cn("inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors", predict ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>
              {predict ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}<span className="max-sm:sr-only">Predict first</span>
            </button>
          )}
          {test && (
            <button type="button" aria-expanded={showNav} onClick={() => setShowNav((v) => !v)} className={cn("inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors", showNav ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>
              <ListChecks className="h-4 w-4" />Questions
            </button>
          )}
          <button type="button" aria-pressed={focus} title={focus ? "Show the menu" : "Hide the menu"} onClick={() => setFocusPractice(!focus)} className={cn("inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors", focus ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>
            {focus ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}<span className="max-sm:sr-only">{focus ? "Show menu" : "Hide menu"}</span>
          </button>
          <h1 className="px-1 text-sm"><span className="font-semibold">{subjectLabel(cur.subject)}</span> <span className="tabular-nums text-muted-foreground">{number} of {secEnd - secStart}</span></h1>
          <button type="button" aria-label="Keyboard shortcuts" aria-expanded={showKeys} title="Keyboard shortcuts (?)" onClick={() => setShowKeys((v) => !v)} className="hidden h-10 w-10 items-center justify-center rounded-full bg-card hover:bg-secondary sm:inline-flex"><Keyboard className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-card" role="progressbar" aria-label="Progress through this set" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
        <div className="h-full origin-left rounded-full bg-lime-strong transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {showKeys && (
        <Panel className="text-sm">
          <h2 className="mb-2 font-semibold">Keyboard shortcuts</h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt className="font-mono font-semibold">{letters.join(" ")} or 1–{choices.length}</dt><dd>Pick an answer</dd>
            <dt className="font-mono font-semibold">Enter</dt><dd>{test ? "Next question" : "Submit, then go to the next question"}</dd>
            <dt className="font-mono font-semibold">X</dt><dd>Cross out the picked answer</dd>
            {test && <><dt className="font-mono font-semibold">← →</dt><dd>Previous or next question</dd><dt className="font-mono font-semibold">M</dt><dd>Flag the question to revisit</dd></>}
            <dt className="font-mono font-semibold">?</dt><dd>Show or hide this list</dd>
          </dl>
        </Panel>
      )}

      {test && showNav && (
        <Panel aria-label={`${subjectLabel(cur.subject)} questions`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-semibold">{subjectLabel(cur.subject)}: {answeredInSection} of {section.length} answered</h2>
            {flaggedInSection > 0 && <p className="text-sm text-muted-foreground">{flaggedInSection} flagged</p>}
          </div>
          <ol className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2">
            {section.map((x, k) => {
              const en = get(x.id);
              const n = k + 1;
              const here = secStart + k === i;
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    onClick={() => { go(secStart + k); setShowNav(false); }}
                    aria-current={here ? "step" : undefined}
                    aria-label={`Question ${n}, ${en.selected === null ? "not answered" : "answered"}${en.flagged ? ", flagged" : ""}`}
                    className={cn("relative flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold tabular-nums transition-colors", en.selected === null ? "border border-dashed border-border hover:bg-secondary" : "bg-secondary hover:bg-border", here && "ring-2 ring-primary")}
                  >
                    {n}
                    {en.flagged && <Flag aria-hidden="true" className="absolute right-1 top-1 h-3 w-3 fill-current" />}
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
            {confirmFinish ? (
              <>
                <p className="mr-auto text-sm">{section.length - answeredInSection > 0 ? `${section.length - answeredInSection} unanswered will count as wrong.` : "All answered."} You can't come back to this section.</p>
                <Button variant="ghost" className="rounded-full" onClick={() => setConfirmFinish(false)}>Keep working</Button>
                <Button className="rounded-full" onClick={() => finishSection()}>Finish section</Button>
              </>
            ) : (
              <Button className="rounded-full" onClick={() => setConfirmFinish(true)}>Finish {subjectLabel(cur.subject)}</Button>
            )}
          </div>
        </Panel>
      )}

      {cur.passages && (
        <div className="sticky top-2 z-20 w-fit rounded-full bg-background/90 p-1 pb-0 shadow-sm backdrop-blur lg:hidden">
          <PillTabs value={pane} onChange={setPane} label="Show the passage or the question" options={[{ value: "passage", label: "Passage" }, { value: "question", label: `Question ${number}` }]} />
        </div>
      )}

      <div className={cn("grid grid-cols-1 gap-4", (cur.passages || (cur.subject === "math" && calc.open)) && "lg:grid-cols-2")}>
        {cur.passages && (
          <div className={cn("min-w-0", pane !== "passage" && "max-lg:hidden")}>
            <PassageView key={cur.passage_id} title={cur.passages.title} body={cur.passages.body} figure={cur.passages.figure_url} active={cur.subject === "english" ? Number(/^\[(\d+)\]/.exec(cur.question_text)?.[1] ?? NaN) : undefined} />
            <Button variant="secondary" className="mt-3 w-full rounded-full lg:hidden" onClick={() => setPane("question")}>Go to question {number}</Button>
          </div>
        )}
        <Panel key={cur.id} ref={focusOnMount} tabIndex={-1} aria-label={`Question ${number}`} className={cn("min-w-0 outline-none", wentBack ? "animate-prev" : "animate-next", cur.passages && pane !== "question" && "max-lg:hidden")}>
          <div className="mb-4 flex items-center justify-end gap-1">
            {test && (
              <Button variant="ghost" size="sm" aria-pressed={e.flagged} onClick={() => patch(cur.id, { flagged: !e.flagged })} className={cn("rounded-full", e.flagged && "bg-secondary")}>
                <Flag className={cn(e.flagged && "fill-current")} />{e.flagged ? "Flagged" : "Flag"}
              </Button>
            )}
            <ReadAloud key={`${cur.id}${covered}`} label="Read the question aloud" text={[cur.question_text, ...(covered ? [] : choices.map((c, k) => `${letters[k]}. ${c}`))].join(". ")} />
            <Button variant="ghost" size="icon" aria-pressed={bookmarked} aria-label={bookmarked ? "Remove bookmark" : "Bookmark this question"} onClick={toggleBookmark} className="rounded-full">
              <Bookmark className={cn(bookmarked && "animate-pop fill-current")} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Report a problem with this question" onClick={() => setReportOpen(true)} className="rounded-full"><MessageSquareWarning /></Button>
          </div>
          <FixedLabel on={cur.fixed_on} />
          {!test && !e.done && <NoteFromMe userId={userId} questionId={cur.id} />}
          {cur.figure && !onBoard && <img src={cur.figure} {...figureSize(cur.figure)} alt="Figure for this question" className="mx-auto mb-4 max-h-80 w-full max-w-md object-contain dark:invert" />}
          <MathText text={cur.question_text} className="text-lg font-medium" />

          {hasBoard && <div className="mt-4">{boardSwitch}</div>}

          {onBoard && sheet ? (
            <>
              {!fullBoard && <Whiteboard key={cur.id} board={sheet} figure={cur.figure} full={false} onFull={setFullBoard} className="mt-2 h-[max(22rem,calc(100dvh-24rem))]" />}
              {quickChoices}
            </>
          ) : covered ? (
            <div className="mt-5 grid justify-items-center gap-3 rounded-2xl border border-dashed border-border px-4 py-8 text-center">
              <p className="max-w-sm text-sm text-muted-foreground">Work out your answer before you look. Then find it among the choices.</p>
              <Button variant="secondary" className="rounded-full" onClick={() => setRevealed(true)}><Eye />Show choices</Button>
            </div>
          ) : (
            <ul className="mt-5 grid gap-2">
              {choices.map((c, k) => {
                const isX = e.crossed.includes(k);
                const right = !test && e.done && k === cur.correct_index;
                const wrong = !test && e.done && k === e.selected && !right;
                const state = !test && e.done
                  ? right ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : "bg-secondary"
                  : e.selected === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border";
                return (
                  <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                    <button type="button" data-choice disabled={e.done} aria-pressed={e.selected === k} onClick={() => pick(cur.id, k)} className={cn("relative flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-left transition-[background-color,color,transform] active:scale-[0.99] motion-reduce:active:scale-100", state, isX && !e.done && "opacity-40 line-through", right && "animate-pop", wrong && "animate-shake")}>
                      <span className="font-bold">{letters[k]}</span><MathText text={c} />
                      {right && <Check ref={correct ? sparkOnMount : undefined} aria-label="Correct answer" className="ml-auto h-5 w-5 shrink-0" />}
                      {wrong && <X aria-label="Your answer" className="ml-auto h-5 w-5 shrink-0 text-destructive" />}
                    </button>
                    {!e.done && <button type="button" aria-label={`${isX ? "Restore" : "Cross out"} ${letters[k]}`} aria-pressed={isX} onClick={() => cross(k)} className="flex items-center justify-center rounded-2xl bg-secondary px-3 text-muted-foreground hover:bg-border hover:text-foreground pointer-coarse:min-w-11"><X className="h-4 w-4" /></button>}
                  </li>
                );
              })}
            </ul>
          )}

          {!onBoard && <>
          {!test && e.done && (
            <div className="animate-rise mt-5 grid gap-2 rounded-2xl bg-secondary p-4">
              <p ref={focusOnMount} tabIndex={-1} className="font-semibold outline-none">{e.selected === null ? "Time's up." : correct ? "Correct." : "Not quite."} {!correct && <span className="sr-only">The answer is {letters[cur.correct_index]}. </span>}<span className="font-normal text-muted-foreground">{cur.topic}</span></p>
              {correct && e.confidence === 1 && <p className="text-sm">Right, but you were guessing. It will come back for review so it sticks.</p>}
              {!correct && e.confidence === 3 && <p className="text-sm">You were sure, so this is worth a close look. It goes to the front of your review queue.</p>}
              {e.note === "follow-up" && <p className="text-sm">Another {cur.topic} question is coming up in this set.</p>}
              {e.note === "harder" && <p className="text-sm">Three in a row on {cur.topic}. The next one is a step harder.</p>}
              {cur.explanation && <div className="-my-2 -ml-2"><ReadAloud label="Read the explanation aloud" text={withLetters(cur.explanation, letters)} /></div>}
              {cur.explanation && <Explanation text={withLetters(cur.explanation, letters)} />}
            </div>
          )}

          {!test && e.done && !correct && e.selected !== null && (
            <fieldset className="mt-4">
              <legend className="text-sm font-semibold">What went wrong?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {mistakeTypesFor(cur.subject).map((m) => (
                  <button key={m.id} type="button" aria-pressed={e.mistake === m.id} onClick={() => tag(m.id)} className={cn("min-h-10 rounded-full px-3.5 text-sm transition-colors", e.mistake === m.id ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border")}>
                    {m.label}{suggestion === m.id && e.mistake !== m.id && <span className="text-muted-foreground"> (likely)</span>}
                  </button>
                ))}
              </div>
              {fix && <p className="mt-2 text-sm text-muted-foreground">{fix}</p>}
            </fieldset>
          )}

          {!test && e.done && !correct && <NoteToMe key={cur.id} userId={userId} questionId={cur.id} />}
          {!test && e.done && correct && <TrapAutopsy key={cur.id} choices={choices} letters={letters} explanation={cur.explanation} />}

          {!test && e.attemptId && <TalkThread questionId={cur.id} />}

          {!test && e.done && lesson && <div className="mt-3"><LessonCard key={cur.id} lesson={lesson} compact /></div>}
          </>}

          {actions}
        </Panel>
        {cur.subject === "math" && calc.panel}
      </div>
      {onBoard && sheet && (
        <DialogPrimitive.Root open={fullBoard} onOpenChange={setFullBoard}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background" />
            <DialogPrimitive.Content aria-describedby={undefined} onOpenAutoFocus={(ev) => ev.preventDefault()} className="fixed inset-0 z-50 flex flex-col bg-background p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-[max(0.5rem,env(safe-area-inset-top))] outline-none sm:p-4">
              <DialogPrimitive.Title className="sr-only">Whiteboard, question {number}</DialogPrimitive.Title>
              <div className="flex items-start justify-between gap-2">
                {boardSwitch}
                {remaining !== null && !hideTimer && <span className="shrink-0 rounded-full bg-card px-3 py-2 text-sm font-semibold tabular-nums">{formatClock(remaining)}</span>}
              </div>
              <div className="mb-2 max-h-[20dvh] shrink-0 overflow-y-auto px-2 py-1"><MathText text={cur.question_text} className="font-medium" /></div>
              <Whiteboard key={cur.id} board={sheet} figure={cur.figure} full onFull={setFullBoard} className="flex-1" />
              {quickChoices}
              <div className="[&>div]:mt-2">{actions}</div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
      )}
      <ReportDialog open={reportOpen} onOpenChange={setReportOpen} userId={userId} questionId={cur.id} />
    </div>
  );
}
