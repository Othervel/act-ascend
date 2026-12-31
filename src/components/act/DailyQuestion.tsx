import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Check, Flame, Lightbulb, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TalkThread } from "@/components/practice/TalkThread";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { PassageView } from "@/components/act/PassageView";
import { CountUp, SlideMark } from "@/components/act/ui";
import { ICON as BADGE_ICON } from "@/components/act/Badges";
import { SUBJECT_ICON } from "@/components/act/subject-icons";
import { figureSize } from "@/config/figure-sizes";
import { badges, closestBadge } from "@/lib/badges";
import { QUESTION_COLUMNS, allRows, attemptsQuery, profileQuery, type AnswerKey } from "@/lib/queries";
import { dailyProgress, localDay, pickDaily } from "@/lib/daily";
import { learnAttempts, type LearnAttempt } from "@/lib/learning";
import { parsePassage, sentenceAround } from "@/lib/passage";
import { answerId, graded, saveRows, useUnsaved } from "@/lib/save-queue";
import { dayIndex } from "@/lib/stats";
import { DAILY_TIPS } from "@/config/daily-tips";
import { SUBJECTS, choiceLetters, subjectLabel, type Subject } from "@/config/app";
import { withLetters } from "@/lib/explain";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";
import { play } from "@/lib/sfx";
import { confetti } from "@/lib/confetti";
import { cn } from "@/lib/utils";

const SUBJECT_KEY = "act-ascend:daily-subject:v1";
/** Daily-bank passages are a paragraph, so they show in full. Practice passages are longer and open on request. */
const SHORT_PASSAGE = 900;

const isSubject = (s: string | null | undefined): s is Subject => SUBJECTS.some((x) => x.id === s);

/** Today's date, kept right while the page stays open past midnight. */
function useToday() {
  const [today, setToday] = useState(() => localDay());
  useEffect(() => {
    const check = () => setToday(localDay());
    const timer = window.setInterval(check, 30_000);
    document.addEventListener("visibilitychange", check);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", check); };
  }, []);
  return today;
}

/** One question a day in the section the student picks, with the run of days, the week and a tip beside it. */
export function DailyQuestion({ userId }: { userId: string }) {
  const attempts = useQuery(attemptsQuery(userId));
  const profile = useQuery(profileQuery(userId));
  const [picked, setPicked] = useState(() => readWelcomePreference(SUBJECT_KEY));
  const today = useToday();
  const learn = learnAttempts(attempts.data ?? []);
  const progress = dailyProgress(learn);
  const weak = profile.data?.weak_sections?.[0];
  const subject: Subject = isSubject(picked) ? picked : isSubject(weak) ? weak : "english";
  const pick = (s: Subject) => { play("tick"); setPicked(s); writeWelcomePreference(SUBJECT_KEY, s); };
  const done = progress.today.size;
  const tips = DAILY_TIPS[subject];
  const next = closestBadge(badges(learn).filter((b) => b.daily));
  const NextIcon = next && BADGE_ICON[next.id];

  return (
    <section aria-labelledby="daily-title" className="animate-rise grid grid-cols-1 overflow-hidden rounded-3xl bg-card lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      <div className="flex flex-col gap-5 bg-lime p-5 text-accent-foreground sm:p-7">
        <div className="flex items-center justify-between gap-4 lg:block">
          <h2 id="daily-title" className="display-wide text-2xl sm:text-3xl">Daily question</h2>
          <p className="flex items-center gap-2 lg:mt-6">
            <Flame aria-hidden="true" className={cn("h-7 w-7 lg:h-12 lg:w-12", progress.streak > 0 ? "fill-current" : "opacity-40")} />
            <span className="display-wide text-4xl leading-none tabular-nums lg:text-7xl"><CountUp value={progress.streak} /></span>
            <span className="text-sm font-semibold leading-tight">day<br />streak</span>
          </p>
        </div>
        <ol className="grid grid-cols-7 gap-1" aria-label="Daily questions in the last 7 days">
          {progress.week.map((d, k) => (
            <li key={k} className="grid justify-items-center gap-1.5" aria-label={`${k === 6 ? "Today" : d.label}: ${d.done} done`}>
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold", d.done ? "bg-[#141414] text-lime" : k === 6 ? "border-2 border-dashed border-current" : "bg-black/10")}>
                {d.done === 4 ? <Check aria-hidden="true" className="h-4 w-4" /> : d.done || null}
              </span>
              <span className={cn("text-xs", k === 6 && "font-bold")}>{k === 6 ? "Today" : d.label}</span>
            </li>
          ))}
        </ol>
        <p className="text-sm">
          {done === 0 ? (progress.streak > 0 ? "Answer one today to keep your streak." : "Answer one today to start a streak.") : done === 4 ? "All four sections done today." : `${done} of 4 sections done today.`}
        </p>
        <div className="mt-auto grid gap-2">
          {next && NextIcon && !attempts.isPending && (
            <div className="grid max-lg:hidden grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-[#141414] p-4 text-sm text-[#f5f5f2]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-accent-foreground"><NextIcon aria-hidden="true" className="h-5 w-5" /></span>
              <div className="min-w-0">
                <p><span className="font-semibold">Next badge: {next.title}.</span> <span className="text-white/75">{next.body}.</span></p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20"><span className="block h-full rounded-full bg-lime transition-[width] duration-700" style={{ width: `${(next.have / next.need) * 100}%` }} /></span>
                  <span className="text-xs tabular-nums text-white/75">{next.have} of {next.need}</span>
                </div>
              </div>
            </div>
          )}
          <div className="rounded-2xl bg-black/[0.07] p-4">
            <p className="flex items-center gap-2 text-sm font-semibold"><Lightbulb aria-hidden="true" className="h-4 w-4" />{subjectLabel(subject)} tip for today</p>
            <p className="mt-1.5 font-medium leading-snug lg:text-lg">{tips[dayIndex(today + subject, tips.length)]}</p>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col p-5 sm:p-7">
        <div role="group" aria-label="Section for your daily question" className="grid grid-cols-4 gap-1 rounded-2xl bg-secondary p-1">
          {SUBJECTS.map((s) => {
            const Icon = SUBJECT_ICON[s.id];
            const on = s.id === subject, finished = progress.today.has(s.id);
            return (
              <button key={s.id} type="button" aria-pressed={on} onClick={() => pick(s.id)} className={cn("relative isolate flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-semibold outline-ring transition-colors focus-visible:outline-2 sm:min-h-12 sm:flex-row sm:gap-2 sm:text-sm", on ? "text-primary-foreground" : "hover:bg-card")}>
                {on && <SlideMark group="daily-subject" className="bg-primary" />}
                {finished ? <Check aria-hidden="true" className="h-4 w-4" /> : <Icon aria-hidden="true" className="h-4 w-4" />}
                {s.label}{finished && <span className="sr-only">, done today</span>}
              </button>
            );
          })}
        </div>
        {attempts.isPending ? <Skeleton className="mt-5 h-72 rounded-2xl" /> : (
          <Today key={subject + today} userId={userId} subject={subject} today={today} learn={learn} done={progress.today.get(subject)} left={SUBJECTS.filter((s) => s.id !== subject && !progress.today.has(s.id)).map((s) => s.id)} onPick={pick} />
        )}
      </div>
    </section>
  );
}

function Today({ userId, subject, today, learn, done, left, onPick }: { userId: string; subject: Subject; today: string; learn: LearnAttempt[]; done: LearnAttempt | undefined; left: Subject[]; onPick: (s: Subject) => void }) {
  const waiting = useUnsaved(userId) > 0;
  const [sel, setSel] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [key, setKey] = useState<AnswerKey | null>(null);
  const [busy, setBusy] = useState(false);
  const [showPassage, setShowPassage] = useState(false);
  const q = useQuery({
    queryKey: ["daily-question", userId, subject, today],
    enabled: !done,
    // Picked once a day, so practicing elsewhere doesn't swap the question while a student is thinking about it.
    staleTime: Infinity,
    queryFn: async () => {
      const rows = await allRows((from, to) => supabase.from("questions").select("id, source_tag, position").eq("subject", subject).or("source_tag.is.null,source_tag.not.like.diag-*").order("id").range(from, to));
      const row = pickDaily(rows, new Set(learn.map((a) => a.question_id)), today);
      if (!row) return null;
      const { data, error } = await supabase.from("questions").select(`${QUESTION_COLUMNS}, passages(title, body, figure_url)`).eq("id", row.id).single();
      if (error) throw error;
      return data;
    },
  });

  if (done && !answered) return <Done done={done} subject={subject} left={left} onPick={onPick} />;
  if (q.isPending) return <Skeleton className="mt-5 h-72 rounded-2xl" />;
  if (q.isError) return <div className="mt-5 grid justify-items-start gap-3 text-sm"><p>Couldn't load today's question.</p><Button variant="secondary" className="rounded-full" onClick={() => void q.refetch()}>Try again</Button></div>;
  if (!q.data) return <p className="mt-5 text-sm text-muted-foreground">There are no {subjectLabel(subject)} questions yet. Pick another section.</p>;

  const d = q.data;
  const choices = Array.isArray(d.choices) ? (d.choices as unknown[]).map(String) : [];
  const letters = choiceLetters(d.subject, 1, choices.length);
  const right = key !== null && sel === key.correct_index;
  const passage = d.passages;
  const short = passage !== null && passage.body.length <= SHORT_PASSAGE && !passage.figure_url;
  const box = Number(/^\[(\d+)\]/.exec(d.question_text)?.[1] ?? NaN);
  const sentence = passage && !short && !Number.isNaN(box) ? sentenceAround(passage.body, box) : null;
  const underline = "font-semibold underline decoration-lime-strong decoration-[3px] underline-offset-4";

  async function submit() {
    if (sel === null || busy) return;
    setBusy(true);
    // One id per student, question and day, so a second tab or a reload can't count it twice.
    const id = answerId(answerId(userId, d.id), `${today.replaceAll("-", "")}-0000-0000-0000-000000000000`);
    // The database grades the answer and only then sends back the key. Offline, it waits on this device ungraded.
    await saveRows(userId, [{ id, overwrite: false, answer: { question_id: d.id, selected_index: sel, time_spent_sec: 0, mode: "daily", confidence: null, session_id: null } }]);
    const g = graded(id);
    setBusy(false);
    setAnswered(true);
    if (g?.correct_index == null) return;
    setKey({ correct_index: g.correct_index, explanation: g.explanation });
    if (sel === g.correct_index) { play("combo"); confetti({ count: 80, y: 0.4 }); } else play("wrong");
  }

  return (
    <div className="mt-5 flex flex-1 flex-col">
      {passage && short && (
        <div className="mb-4 grid gap-3 rounded-2xl border border-border p-4 leading-relaxed">
          {parsePassage(passage.body).map((tokens, p) => (
            <p key={p}>{tokens.map((t, k) => ("box" in t && t.box !== undefined ? <span key={k} className={underline}>{t.text}</span> : t.text))}</p>
          ))}
        </div>
      )}
      {passage && !short && (
        <div className="mb-4">
          {sentence?.text && <p className="mb-3 rounded-2xl border border-border p-4 leading-relaxed">{sentence.before}<span className={underline}>{sentence.text}</span>{sentence.after}</p>}
          <Button variant="secondary" size="sm" className="h-auto min-h-9 whitespace-normal rounded-full text-left" aria-expanded={showPassage} onClick={() => setShowPassage(!showPassage)}>{showPassage ? "Hide passage" : `Read the passage: ${passage.title}`}</Button>
          {showPassage && <div className="mt-3"><PassageView title={passage.title} body={passage.body} figure={passage.figure_url} active={Number.isNaN(box) ? undefined : box} /></div>}
        </div>
      )}
      <p className="mb-1 text-xs font-semibold text-muted-foreground">{d.topic}</p>
      <MathText text={d.question_text.replace(/^\[\d+\]\s*/, "")} className="text-lg font-medium leading-snug" />
      {d.figure && <img src={d.figure} {...figureSize(d.figure)} alt="Figure for this question" className="mx-auto mt-4 max-h-64 w-full max-w-sm object-contain dark:invert" />}
      <ul className="mt-4 grid gap-2">
        {choices.map((c, k) => {
          const isRight = answered && k === key?.correct_index;
          const isWrong = answered && k === sel && !isRight;
          return (
            <li key={k}>
              <button type="button" disabled={answered || busy} aria-pressed={sel === k} onClick={() => { play("tick"); setSel(k); }} className={cn("flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left transition-[background-color,transform] active:scale-[.99]", isRight ? "animate-pop bg-lime text-accent-foreground" : isWrong ? "animate-shake bg-destructive/15" : sel === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border")}>
                <span className="font-bold">{letters[k]}</span><MathText text={c} />
                {isRight && <Check aria-label="Correct answer" className="ml-auto h-4 w-4 shrink-0" />}
              </button>
            </li>
          );
        })}
      </ul>
      {answered ? (
        <div className="animate-rise mt-4 grid gap-4">
          <div className="rounded-2xl bg-secondary p-4 text-sm">
            <p className="text-base font-semibold">{!key ? "Your answer is kept on this device. We'll check it and count it toward your streak when you're back online." : <>{right ? "Correct!" : "Not quite."} {waiting ? "Your answer isn't saved yet, so it doesn't count toward your streak. It's kept on this device and will save when you're back online." : right ? "It counts toward your streak." : "It still counts toward your streak."}</>}</p>
            {key?.explanation && <Explanation text={withLetters(key.explanation, letters)} className="mt-2" />}
            {done && <TalkThread questionId={d.id} />}
          </div>
          <More left={left} onPick={onPick} />
        </div>
      ) : (
        <div className="mt-auto pt-4"><Button size="lg" className="w-full rounded-full sm:w-auto sm:px-10" disabled={sel === null || busy} onClick={() => void submit()}>{busy ? "Checking…" : "Check answer"}</Button></div>
      )}
    </div>
  );
}

function Done({ done, subject, left, onPick }: { done: LearnAttempt; subject: Subject; left: Subject[]; onPick: (s: Subject) => void }) {
  const now = new Date();
  const hours = Math.max(1, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()) / 3_600_000));
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center">
      <span className={cn("animate-pop-in flex h-16 w-16 items-center justify-center rounded-full", done.correct ? "bg-lime text-accent-foreground" : "bg-secondary")}>{done.correct ? <Check className="h-8 w-8" /> : <X className="h-8 w-8" />}</span>
      <p className="display-wide text-2xl">{done.correct ? `${subjectLabel(subject)} is done` : `${subjectLabel(subject)} is done, with a miss`}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{done.correct ? "You got it right." : "It comes back tomorrow in Review, so you get another go."} A new {subjectLabel(subject)} question is ready in about {hours} {hours === 1 ? "hour" : "hours"}.</p>
      <More left={left} onPick={onPick} />
    </div>
  );
}

function More({ left, onPick }: { left: Subject[]; onPick: (s: Subject) => void }) {
  if (left.length === 0) return <p className="text-sm font-semibold">That's all four sections for today.</p>;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium">Keep going:</span>
      {left.map((s) => { const Icon = SUBJECT_ICON[s]; return <Button key={s} variant="secondary" className="rounded-full" onClick={() => onPick(s)}><Icon />{subjectLabel(s)}</Button>; })}
    </div>
  );
}
