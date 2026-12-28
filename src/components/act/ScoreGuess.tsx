import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Panel } from "@/components/act/ui";
import { trapToday } from "@/content/traps";

type Guess = { test_date: string; estimate: number; low: number; high: number; real_score: number | null; real_at: string | null };
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
/** How long after a test the card keeps asking, and how long the result stays up. */
const ASK_DAYS = 120, SHOW_DAYS = 14;

/** Saves our estimate in the week before the test, then offers to compare it with the real score. Shows nothing the rest of the time. */
export function ScoreGuess({ userId, testDate, estimate }: { userId: string; testDate: string | null; estimate: { score: number; low: number; high: number } | null }) {
  const qc = useQueryClient();
  const key = ["score-guess", userId];
  const today = trapToday();
  const [score, setScore] = useState("");
  const [busy, setBusy] = useState(false);
  const q = useQuery({
    queryKey: key,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.from("score_guesses").select("test_date, estimate, low, high, real_score, real_at").eq("user_id", userId).order("test_date", { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      return data as Guess | null;
    },
  });
  const until = testDate ? daysBetween(today, testDate) : null;
  const saving = q.isSuccess && estimate !== null && until !== null && until >= 1 && until <= 7;
  const old = q.data?.test_date === testDate ? q.data : null;
  const same = old && estimate && old.estimate === estimate.score && old.low === estimate.low && old.high === estimate.high;
  useEffect(() => {
    if (!saving || same || !estimate) return;
    void supabase.rpc("save_guess", { estimate: estimate.score, low: estimate.low, high: estimate.high }).then(({ error }) => { if (!error) void qc.invalidateQueries({ queryKey: ["score-guess", userId] }); }, () => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the numbers, not the object
  }, [saving, same, estimate?.score, estimate?.low, estimate?.high]);

  const g = q.data;
  if (!g) return null;
  const since = daysBetween(g.test_date, today);
  if (since < 0) return <Panel><h2 className="font-semibold">Our guess for test day: {g.estimate}</h2><p className="mt-1 text-sm text-muted-foreground">Likely {g.low} to {g.high}. It locks when test day starts. When your real score comes back, come see <Link to="/how-close" className="font-medium text-foreground underline underline-offset-4">how close we were</Link>.</p></Panel>;
  if (g.real_score !== null) {
    if (g.real_at && Date.now() - Date.parse(g.real_at) > SHOW_DAYS * 86_400_000) return null;
    const off = Math.abs(g.real_score - g.estimate);
    return <Panel><h2 className="font-semibold">We guessed {g.estimate}. You got {g.real_score}.</h2><p className="mt-1 text-sm text-muted-foreground">{off === 0 ? "Right on." : `We were off by ${off}.`} {g.real_score > g.estimate ? "You beat our guess. " : ""}<Link to="/how-close" className="font-medium text-foreground underline underline-offset-4">See how we do overall</Link></p></Panel>;
  }
  if (since < 1 || since > ASK_DAYS) return null;
  async function send(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(score);
    if (!Number.isInteger(n) || n < 1 || n > 36) { toast.error("Enter your composite, a whole number from 1 to 36."); return; }
    setBusy(true);
    const { error } = await supabase.rpc("save_real_score", { t: g!.test_date, score: n });
    setBusy(false);
    if (error) { toast.error("Couldn't save your score. Try again."); return; }
    void qc.invalidateQueries({ queryKey: key });
  }
  return (
    <Panel>
      <h2 className="font-semibold">Got your score back?</h2>
      <p className="mt-1 text-sm text-muted-foreground">We guessed {g.estimate} (likely {g.low} to {g.high}). Add your real composite if you'd like to see how close we were. It counts toward our <Link to="/how-close" className="font-medium text-foreground underline underline-offset-4">public totals</Link>, never with your name. You can only enter it once.</p>
      <form onSubmit={(e) => void send(e)} className="mt-4 flex gap-2">
        <Input inputMode="numeric" value={score} onChange={(e) => setScore(e.target.value)} aria-label="Your real ACT composite" placeholder="1 to 36" maxLength={2} className="h-11 w-28 rounded-full px-4" />
        <Button type="submit" className="h-11 rounded-full" disabled={busy || !score}>Compare</Button>
      </form>
    </Panel>
  );
}
