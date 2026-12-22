import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Check, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TalkThread } from "@/components/practice/TalkThread";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { attemptsQuery } from "@/lib/queries";
import { dayIndex } from "@/lib/stats";
import { choiceLetters, subjectLabel } from "@/config/app";
import { withLetters } from "@/lib/explain";
import { play } from "@/lib/sfx";
import { confetti } from "@/lib/confetti";
import { cn } from "@/lib/utils";

const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function DailyQuestion({ userId }: { userId: string }) {
  const qc = useQueryClient();
  const today = localDay();
  const attempts = useQuery(attemptsQuery(userId));
  const doneToday = (attempts.data ?? []).find((a) => a.mode === "daily" && localDay(new Date(a.created_at)) === today);
  const q = useQuery({
    queryKey: ["daily-question", today],
    queryFn: async () => {
      // Standalone questions only, so it fits on the dashboard without a passage.
      const { count, error } = await supabase.from("questions").select("id", { count: "exact", head: true }).is("passage_id", null);
      if (error) throw error;
      if (!count) return null;
      const k = dayIndex(today, count);
      const { data, error: e2 } = await supabase.from("questions").select("*").is("passage_id", null).order("id").range(k, k);
      if (e2) throw e2;
      return data?.[0] ?? null;
    },
    staleTime: Infinity,
  });
  const [sel, setSel] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [saved, setSaved] = useState(false);

  async function submit() {
    if (!q.data || sel === null) return;
    const correct = sel === q.data.correct_index;
    setAnswered(true);
    if (correct) { play("combo"); confetti({ count: 80, y: 0.4 }); } else play("wrong");
    const { error } = await supabase.from("attempts").insert({ user_id: userId, question_id: q.data.id, selected_index: sel, correct, time_spent_sec: 0, mode: "daily" });
    if (error) toast.error("Couldn't save your answer.");
    else { setSaved(true); void qc.invalidateQueries({ queryKey: attemptsQuery(userId).queryKey }); }
  }

  const wrap = (body: React.ReactNode) => (
    <section className="animate-rise flex flex-col rounded-3xl bg-card p-5 sm:p-6">
      <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-lime-strong" />Question of the day</p>
      {body}
    </section>
  );

  if (q.isPending || attempts.isPending) return wrap(<Skeleton className="h-40 rounded-2xl" />);
  if (q.isError || !q.data) return wrap(<p className="text-sm text-muted-foreground">A new question shows up here every day once the question bank has questions.</p>);
  if (doneToday && !answered) {
    return wrap(
      <div className="flex flex-1 flex-col items-center justify-center gap-2 py-6 text-center">
        <span className={cn("animate-pop-in flex h-14 w-14 items-center justify-center rounded-full", doneToday.correct ? "bg-lime text-accent-foreground" : "bg-secondary")}>{doneToday.correct ? <Check className="h-7 w-7" /> : <X className="h-7 w-7" />}</span>
        <p className="font-semibold">{doneToday.correct ? "You nailed today's question!" : "Today's question is done."}</p>
        <p className="text-sm text-muted-foreground">Come back tomorrow for a new one.</p>
      </div>,
    );
  }

  const d = q.data;
  const choices = Array.isArray(d.choices) ? (d.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(d.subject, 1, choices.length);
  return wrap(
    <>
      <p className="mb-2 text-xs font-semibold text-muted-foreground">{subjectLabel(d.subject)}, {d.topic}</p>
      <MathText text={d.question_text} className="font-medium" />
      <ul className="mt-4 grid gap-2">
        {choices.map((c, k) => {
          const right = answered && k === d.correct_index;
          const wrong = answered && k === sel && !right;
          return (
            <li key={k}>
              <button type="button" disabled={answered} onClick={() => { play("tick"); setSel(k); }} className={cn("flex w-full items-center gap-3 rounded-2xl min-h-11 px-4 py-2.5 text-left text-sm transition-colors", right ? "animate-pop bg-lime text-accent-foreground" : wrong ? "animate-shake bg-destructive/15" : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/70")}>
                <span className="font-bold">{letters[k]}</span><MathText text={c} />
                {right && <Check aria-label="Correct answer" className="ml-auto h-4 w-4 shrink-0" />}
              </button>
            </li>
          );
        })}
      </ul>
      {answered ? (
        <div className="animate-rise mt-4 rounded-2xl bg-secondary p-3 text-sm">
          <p className="font-semibold">{sel === d.correct_index ? "Correct! It counts toward your streak." : "Not quite. It still counts toward your streak."}</p>
          {d.explanation && <Explanation text={withLetters(d.explanation, letters)} className="mt-2" />}
          {saved && <TalkThread questionId={d.id} />}
        </div>
      ) : (
        <Button className="mt-4 self-end rounded-full" disabled={sel === null} onClick={submit}>Check answer</Button>
      )}
    </>,
  );
}
