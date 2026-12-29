import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { BookmarkX, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { PassageView } from "@/components/act/PassageView";
import { FixedLabel } from "@/components/practice/FixedLabel";
import { NoteFromMe, NoteToMe } from "@/components/practice/FutureNote";
import { ReadAloud } from "@/components/practice/ReadAloud";
import { TrapAutopsy } from "@/components/practice/TrapAutopsy";
import { TalkThread } from "@/components/practice/TalkThread";
import { choiceLetters, subjectLabel } from "@/config/app";
import { figureSize } from "@/config/figure-sizes";
import { focusOnMount } from "@/hooks/focus";
import { QUESTION_COLUMNS, bookmarkIdsQuery, type AnswerKey } from "@/lib/queries";
import type { ReviewItem } from "@/lib/learning";
import { withLetters } from "@/lib/explain";
import { sentenceAround } from "@/lib/passage";
import { graded, saveRows } from "@/lib/save-queue";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

/** No answer key: loaders add `key` from answerKeys for questions the student has answered. */
export const QUESTION_SELECT = `${QUESTION_COLUMNS}, passages(title, body, figure_url)`;

export type QuestionRow = { id: string; subject: string; topic: string; difficulty: string; question_text: string; choices: unknown; key: AnswerKey | null; figure: string | null; passage_id: string | null; passages: { title: string; body: string; figure_url: string | null } | null; fixed_on?: string | null };

/** One question to try again, with its answer, explanation and talk. `revealed` starts it open and answered. `taken` shows how it was answered in a test, closed until the student opens it. */
export function QuestionCard({ q, item, userId, saved = false, taken, revealed = false, startOpen = revealed, mode = "review" }: { q: QuestionRow; item?: ReviewItem | undefined; userId: string; saved?: boolean; taken?: { number: number; selected: number | null } | undefined; revealed?: boolean; startOpen?: boolean; mode?: "review" | "untimed" }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(startOpen);
  const [sel, setSel] = useState<number | null>(taken?.selected ?? null);
  const [key, setKey] = useState<AnswerKey | null>(q.key);
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(revealed || !!taken);
  // The talk opens once an answer is on record, so it never spoils a question.
  const [talk, setTalk] = useState(revealed || !!taken);
  const [showPassage, setShowPassage] = useState(false);
  const choices = Array.isArray(q.choices) ? (q.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(q.subject, taken?.number ?? 1, choices.length);
  const correct = key !== null && sel === key.correct_index;
  const box = q.subject === "english" ? Number(/^\[(\d+)\]/.exec(q.question_text)?.[1] ?? NaN) : NaN;
  const around = q.passages && !Number.isNaN(box) ? sentenceAround(q.passages.body, box) : null;
  const sentence = around?.text ? around : null; // Questions about a whole passage have nothing underlined.
  const next = item && item.due > Date.now() ? new Date(item.due).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : null;

  async function check() {
    if (sel === null || busy) return;
    setBusy(true);
    // The database grades the answer and sends back the key. The answers list reloads by itself once this is saved.
    const id = crypto.randomUUID();
    const saved = await saveRows(userId, [{ id, overwrite: false, answer: { question_id: q.id, selected_index: sel, time_spent_sec: 0, mode, confidence: null, session_id: null } }]);
    const g = graded(id);
    setBusy(false);
    if (!saved || g?.correct_index == null) { toast.info("Your answer is kept on this device. We'll check it when you're back online."); return; }
    setKey({ correct_index: g.correct_index, explanation: g.explanation });
    setChecked(true);
    setTalk(true);
    play(sel === g.correct_index ? "correct" : "wrong");
  }

  async function unsave() {
    const { error } = await supabase.from("bookmarks").delete().eq("user_id", userId).eq("question_id", q.id);
    if (error) { toast.error("Couldn't remove the bookmark."); return; }
    void qc.invalidateQueries({ queryKey: bookmarkIdsQuery(userId).queryKey });
    void qc.invalidateQueries({ queryKey: ["bookmarks", userId] });
  }

  return (
    <li>
      <Panel className="p-0 sm:p-0">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 p-5 sm:p-6">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="grid min-w-0 gap-1 text-left">
            <span className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
              {taken && <span className="text-sm font-semibold text-foreground">Question {taken.number}</span>}
              <span>{taken ? q.topic : `${subjectLabel(q.subject)}, ${q.topic}`}</span>
              {taken && (
                <span className={cn("rounded-full px-2 py-0.5", correct ? "bg-lime text-accent-foreground" : sel === null ? "bg-secondary" : "tone-weak")}>
                  {correct ? `Right: ${letters[key?.correct_index ?? -1]}` : `${sel === null ? "Left blank" : `You picked ${letters[sel]}`}, answer ${letters[key?.correct_index ?? -1]}`}
                </span>
              )}
              {item?.misconception && <span className="tone-weak rounded-full px-2 py-0.5">Missed while sure</span>}
              {item && item.lapses >= 2 && <span className="rounded-full bg-secondary px-2 py-0.5">Missed {item.lapses} times</span>}
              {next && <span className="rounded-full bg-secondary px-2 py-0.5">Back on {next}</span>}
            </span>
            {sentence ? (
              <>
                <span className={cn("font-medium", !open && "line-clamp-3")}>{sentence.before}<span className="underline decoration-lime-strong decoration-2 underline-offset-4">{sentence.text}</span>{sentence.after}</span>
                <span className="text-sm text-muted-foreground">{q.question_text.replace(/^\[\d+\]\s*/, "")}</span>
              </>
            ) : (
              <MathText text={q.question_text.replace(/^\[\d+\]\s*/, "")} className={cn("font-medium", !open && "line-clamp-2")} />
            )}
          </button>
          <div className="flex items-center gap-1">
            {saved && <Button variant="ghost" size="icon" aria-label="Remove bookmark" className="rounded-full" onClick={() => void unsave()}><BookmarkX /></Button>}
            <Button variant="ghost" size="icon" aria-label={open ? "Hide question" : taken ? "See the answer" : "Try this question"} aria-expanded={open} className="rounded-full" onClick={() => setOpen(!open)}>
              <ChevronDown className={cn("transition-transform duration-200", open && "rotate-180")} />
            </Button>
          </div>
        </div>
        {open && (
          <div className="animate-rise grid grid-cols-1 gap-4 border-t border-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            {q.passages && (
              <div>
                <Button variant="secondary" size="sm" className="h-auto min-h-9 whitespace-normal rounded-full text-left" aria-expanded={showPassage} onClick={() => setShowPassage(!showPassage)}>{showPassage ? "Hide passage" : `Read the passage: ${q.passages.title}`}</Button>
                {showPassage && <div className="mt-3"><PassageView title={q.passages.title} body={q.passages.body} figure={q.passages.figure_url} active={Number.isNaN(box) ? undefined : box} /></div>}
              </div>
            )}
            <FixedLabel on={q.fixed_on} />
            {!checked && <NoteFromMe userId={userId} questionId={q.id} />}
            {q.figure && <img src={q.figure} {...figureSize(q.figure)} alt="Figure for this question" className="mx-auto max-h-72 w-full max-w-md object-contain dark:invert" />}
            <ul className="grid gap-2">
              {choices.map((c, k) => {
                const right = checked && k === key?.correct_index;
                const wrong = checked && k === sel && !right;
                return (
                  <li key={k}>
                    <button type="button" disabled={checked || busy} aria-pressed={sel === k} onClick={() => setSel(k)} className={cn("flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors", checked ? (right ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : "bg-secondary") : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border", right && "animate-pop", wrong && "animate-shake")}>
                      <span className="font-bold">{letters[k]}</span><MathText text={c} />
                    </button>
                  </li>
                );
              })}
            </ul>
            {checked ? (
              <div className="animate-rise grid gap-2 rounded-2xl bg-secondary p-4">
                <p ref={revealed || taken ? undefined : focusOnMount} tabIndex={-1} className="font-semibold outline-none">{sel === null ? "Here's the worked answer." : correct ? (mode === "review" && !taken ? "Correct. It will come back after a longer gap." : "Correct.") : taken ? "Not quite." : "Not yet. It comes back tomorrow."}{!correct && <span className="sr-only"> The answer is {letters[key?.correct_index ?? -1]}.</span>}</p>
                {key?.explanation && <div className="-my-2 -ml-2"><ReadAloud label="Read the explanation aloud" text={withLetters(key.explanation, letters)} /></div>}
                {key?.explanation && <Explanation text={withLetters(key.explanation, letters)} />}
              </div>
            ) : (
              <div className="flex flex-wrap justify-end gap-2">
                {key && <Button variant="ghost" className="rounded-full" onClick={() => { setChecked(true); setTalk(mode === "review"); }} disabled={sel !== null}>Show the answer</Button>}
                <Button className="rounded-full" disabled={sel === null || busy} onClick={() => void check()}>{busy ? "Checking…" : "Check"}</Button>
              </div>
            )}
            {checked && !correct && sel !== null && <NoteToMe userId={userId} questionId={q.id} />}
            {checked && correct && <TrapAutopsy choices={choices} letters={letters} explanation={key?.explanation ?? null} />}
            {checked && talk && <TalkThread questionId={q.id} startOpen={revealed || mode === "untimed"} />}
          </div>
        )}
      </Panel>
    </li>
  );
}
