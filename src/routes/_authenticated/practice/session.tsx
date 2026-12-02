import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark, Database, Flag } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { useDesmosCalculator } from "@/components/act/DesmosCalculator";
import { parsePracticeSearch } from "@/lib/practice-search";
import { APP_NAME, choiceLetters, subjectLabel } from "@/config/app";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/practice/session")({
  validateSearch: parsePracticeSearch,
  head: () => ({ meta: [{ title: `Practice session — ${APP_NAME}` }, { name: "description", content: "Answer ACT practice questions." }, { property: "og:title", content: `Practice — ${APP_NAME}` }, { property: "og:description", content: "Answer ACT practice questions." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Session,
});

function Session() {
  const s = Route.useSearch();
  const { user } = Route.useRouteContext();
  const q = useQuery({
    queryKey: ["practice-set", s],
    queryFn: async () => {
      let query = supabase.from("questions").select("*, passages(title, body)").eq("subject", s.subject);
      if (s.topic !== "all") query = query.eq("topic", s.topic);
      if (s.difficulty !== "mixed") query = query.eq("difficulty", s.difficulty);
      if (s.mode === "missed") {
        const { data: missed } = await supabase.from("attempts").select("question_id").eq("user_id", user.id).eq("correct", false).limit(500);
        const ids = [...new Set((missed ?? []).map((m) => m.question_id))];
        if (ids.length === 0) return [];
        query = query.in("id", ids);
      }
      const { data, error } = await query.limit(200);
      if (error) throw error;
      return (data ?? []).sort(() => Math.random() - 0.5).slice(0, s.count);
    },
    staleTime: Infinity,
  });
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [crossed, setCrossed] = useState<number[]>([]);
  const [right, setRight] = useState(0);
  const calc = useDesmosCalculator();
  const start = useRef(Date.now());
  const sessionId = useRef<string | null>(null);

  useEffect(() => { start.current = Date.now(); setSel(null); setDone(false); setCrossed([]); }, [i]);

  if (q.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (q.isError) return <Panel><p className="text-destructive">Couldn't load questions.</p></Panel>;
  const list = q.data;
  if (list.length === 0)
    return <EmptyState icon={Database} title="No questions yet" body={s.mode === "missed" ? "No missed questions to review." : "The question bank is still being built."} action={<Button asChild className="rounded-full"><Link to="/practice">Back to Practice</Link></Button>} />;
  if (i >= list.length)
    return (
      <Panel className="text-center">
        <h1 className="text-3xl font-bold">Set complete</h1>
        <p className="mt-2 text-muted-foreground">{right} of {list.length} correct</p>
        <Button asChild className="mt-6 rounded-full"><Link to="/practice">New set</Link></Button>
      </Panel>
    );
  const cur = list[i]!;
  const choices = Array.isArray(cur.choices) ? (cur.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(cur.subject, i + 1, choices.length);

  async function submit() {
    if (sel === null) return;
    setDone(true);
    const correct = sel === cur.correct_index;
    if (correct) setRight((r) => r + 1);
    if (!sessionId.current) {
      const { data } = await supabase.from("sessions").insert({ user_id: user.id, type: "practice", subject: s.subject }).select("id").single();
      sessionId.current = data?.id ?? null;
    }
    const { error } = await supabase.from("attempts").insert({ user_id: user.id, question_id: cur.id, selected_index: sel, correct, time_spent_sec: Math.round((Date.now() - start.current) / 1000), mode: s.mode, session_id: sessionId.current });
    if (error) toast.error("Couldn't save your answer.");
  }
  async function bookmark() {
    const { error } = await supabase.from("bookmarks").upsert({ user_id: user.id, question_id: cur.id });
    if (error) toast.error("Couldn't bookmark"); else toast.success("Bookmarked");
  }
  async function report() {
    const message = window.prompt("What's wrong with this question?");
    if (!message?.trim()) return;
    const { error } = await supabase.from("question_reports").insert({ user_id: user.id, question_id: cur.id, message: message.trim().slice(0, 1000) });
    if (error) toast.error("Couldn't send report"); else toast.success("Thanks — reported");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-3">
        <Link to="/practice" className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" />Exit</Link>
        <div className="flex items-center gap-3">{cur.subject === "math" && calc.button}<span className="text-sm font-medium">{subjectLabel(cur.subject)} · {i + 1} / {list.length}</span></div>
      </div>
      <div className="h-2 rounded-full bg-card"><div className="h-2 rounded-full bg-lime-strong" style={{ width: `${((i + (done ? 1 : 0)) / list.length) * 100}%` }} /></div>
      <div className={cn("grid gap-4", cur.passages && "lg:grid-cols-2")}>
        {cur.passages && <Panel className="max-h-[70vh] overflow-auto"><h2 className="mb-3 font-semibold">{cur.passages.title}</h2><MathText text={cur.passages.body} className="leading-relaxed" /></Panel>}
        <Panel>
          <div className="mb-4 flex justify-end gap-2">
            <Button variant="ghost" size="icon" aria-label="Bookmark" onClick={bookmark}><Bookmark /></Button>
            <Button variant="ghost" size="icon" aria-label="Report a problem" onClick={report}><Flag /></Button>
          </div>
          <MathText text={cur.question_text} className="text-lg font-medium" />
          <ul className="mt-5 grid gap-2">
            {choices.map((c, k) => {
              const isX = crossed.includes(k);
              const state = done ? (k === cur.correct_index ? "bg-lime text-accent-foreground" : k === sel ? "bg-destructive/15" : "bg-secondary") : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary";
              return (
                <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <button disabled={done} onClick={() => setSel(k)} className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-left", state, isX && !done && "opacity-40 line-through")}>
                    <span className="font-bold">{letters[k]}</span><MathText text={c} />
                  </button>
                  {!done && <button aria-label={`Cross out ${letters[k]}`} onClick={() => setCrossed(isX ? crossed.filter((x) => x !== k) : [...crossed, k])} className="rounded-2xl bg-secondary px-3 text-sm">✕</button>}
                </li>
              );
            })}
          </ul>
          {done && cur.explanation && <div className="mt-5 rounded-2xl bg-secondary p-4"><p className="mb-1 font-semibold">{sel === cur.correct_index ? "Correct!" : "Not quite."}</p><MathText text={cur.explanation} /></div>}
          <div className="mt-5 flex justify-end">
            {done ? <Button className="rounded-full" onClick={() => setI(i + 1)}>Next <ArrowRight /></Button> : <Button className="rounded-full" disabled={sel === null} onClick={submit}>Submit</Button>}
          </div>
        </Panel>
      </div>
      {cur.subject === "math" && calc.panel}
    </div>
  );
}
