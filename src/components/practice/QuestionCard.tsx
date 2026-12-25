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
import { TalkThread } from "@/components/practice/TalkThread";
import { choiceLetters, subjectLabel } from "@/config/app";
import { QUESTION_COLUMNS, bookmarkIdsQuery, submitAnswers, type AnswerKey } from "@/lib/queries";
import type { ReviewItem } from "@/lib/learning";
import { withLetters } from "@/lib/explain";
import { sentenceAround } from "@/lib/passage";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

/** Students can't read answer keys from questions: callers add `key` from answerKeys (questions already answered). */
export const QUESTION_SELECT = `${QUESTION_COLUMNS}, passages(title, body, figure_url)`;

export type QuestionRow = { id: string; subject: string; topic: string; difficulty: string; question_text: string; choices: unknown; key: AnswerKey | null; figure: string | null; passage_id: string | null; passages: { title: string; body: string; figure_url: string | null } | null };

/** One question to try again, with its answer, explanation and talk. `revealed` starts it open and answered. */
export function QuestionCard({ q, item, userId, saved = false, revealed = false, startOpen = revealed, mode = "review" }: { q: QuestionRow; item?: ReviewItem | undefined; userId: string; saved?: boolean; revealed?: boolean; startOpen?: boolean; mode?: "review" | "untimed" }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(startOpen);
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(revealed);
  // The talk opens once an answer is on record, so it never spoils a question.
  const [talk, setTalk] = useState(revealed);
  const [showPassage, setShowPassage] = useState(false);
  const [busy, setBusy] = useState(false);
  const [key, setKey] = useState<AnswerKey | null>(q.key);
  const choices = Array.isArray(q.choices) ? (q.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(q.subject, 1, choices.length);
  const correct = key !== null && sel === key.correct_index;
  const box = q.subject === "english" ? Number(/^\[(\d+)\]/.exec(q.question_text)?.[1] ?? NaN) : NaN;
  const around = q.passages && !Number.isNaN(box) ? sentenceAround(q.passages.body, box) : null;
  const sentence = around?.text ? around : null; // Questions about a whole passage have nothing underlined.
  const next = item && item.due > Date.now() ? new Date(item.due).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : null;

  async function check() {
    if (sel === null || busy) return;
    setBusy(true);
    try {
      // The database grades the answer and sends back the key.
      const [row] = await submitAnswers([{ question_id: q.id, selected: sel }], { mode });
      if (!row || row.correct_index === null) throw new Error("No result");
      setKey({ correct_index: row.correct_index, explanation: row.explanation });
      setChecked(true);
      setTalk(true);
      play(row.correct ? "correct" : "wrong");
      void qc.invalidateQueries({ queryKey: ["attempts", userId] });
    } catch {
      toast.error("Couldn't save your answer.");
    } finally {
      setBusy(false);
    }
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
              <span>{subjectLabel(q.subject)}, {q.topic}</span>
              {item?.misconception && <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-destructive">Missed while sure</span>}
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
            <Button variant="ghost" size="icon" aria-label={open ? "Hide question" : "Try this question"} aria-expanded={open} className="rounded-full" onClick={() => setOpen(!open)}>
              <ChevronDown className={cn("transition-transform duration-200", open && "rotate-180")} />
            </Button>
          </div>
        </div>
        {open && (
          <div className="animate-rise grid gap-4 border-t border-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            {q.passages && (
              <div>
                <Button variant="secondary" size="sm" className="rounded-full" aria-expanded={showPassage} onClick={() => setShowPassage(!showPassage)}>{showPassage ? "Hide passage" : `Read the passage: ${q.passages.title}`}</Button>
                {showPassage && <div className="mt-3"><PassageView title={q.passages.title} body={q.passages.body} figure={q.passages.figure_url} active={Number.isNaN(box) ? undefined : box} /></div>}
              </div>
            )}
            {q.figure && <img src={q.figure} alt="Figure for this question" className="mx-auto max-h-72 w-full max-w-md object-contain dark:invert" />}
            <ul className="grid gap-2">
              {choices.map((c, k) => {
                const right = checked && k === key?.correct_index;
                const wrong = checked && k === sel && !right;
                return (
                  <li key={k}>
                    <button type="button" disabled={checked} aria-pressed={sel === k} onClick={() => setSel(k)} className={cn("flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors", checked ? (right ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : "bg-secondary") : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border", right && "animate-pop", wrong && "animate-shake")}>
                      <span className="font-bold">{letters[k]}</span><MathText text={c} />
                    </button>
                  </li>
                );
              })}
            </ul>
            {checked ? (
              <div className="animate-rise grid gap-2 rounded-2xl bg-secondary p-4">
                <p className="font-semibold">{sel === null ? "Here's the worked answer." : correct ? (mode === "review" ? "Correct. It will come back after a longer gap." : "Correct.") : "Not yet. It comes back tomorrow."}</p>
                {key?.explanation && <Explanation text={withLetters(key.explanation, letters)} />}
              </div>
            ) : (
              <div className="flex flex-wrap justify-end gap-2">
                {key && <Button variant="ghost" className="rounded-full" onClick={() => { setChecked(true); setTalk(mode === "review"); }} disabled={sel !== null}>Show the answer</Button>}
                <Button className="rounded-full" disabled={sel === null || busy} onClick={() => void check()}>{busy ? "Checking…" : "Check"}</Button>
              </div>
            )}
            {checked && talk && <TalkThread questionId={q.id} startOpen={revealed || mode === "untimed"} />}
          </div>
        )}
      </Panel>
    </li>
  );
}
