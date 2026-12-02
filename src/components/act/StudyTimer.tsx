import { useEffect, useState } from "react";
import { Coffee, Minus, Pause, Play, RotateCcw, Timer, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatClock } from "@/lib/sections";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const LENGTH = { focus: 25 * 60, break: 5 * 60 };
type Mode = keyof typeof LENGTH;

/**
 * A focus timer that floats over every page. It lives in the app shell, so it keeps running while you move around.
 * shortcut: state resets on a full page reload; persist endsAt if students ask for that.
 */
export function StudyTimer({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const [mode, setMode] = useState<Mode>("focus");
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [left, setLeft] = useState(LENGTH.focus);

  useEffect(() => {
    if (endsAt === null) return;
    const t = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(s);
      if (s > 0) return;
      const next: Mode = mode === "focus" ? "break" : "focus";
      play("bell");
      toast.success(mode === "focus" ? "Focus session done. Take a 5-minute break!" : "Break's over. Ready for another round?");
      setMode(next);
      setLeft(LENGTH[next]);
      setEndsAt(null);
      setOpen(true);
    }, 250);
    return () => window.clearInterval(t);
  }, [endsAt, mode, setOpen]);

  if (!open && endsAt === null) return null;
  const running = endsAt !== null;
  const pct = 1 - left / LENGTH[mode];
  const start = () => { play("pop"); setEndsAt(Date.now() + left * 1000); };
  const pause = () => { play("tick"); setEndsAt(null); };
  const reset = (m: Mode = mode) => { play("tick"); setEndsAt(null); setMode(m); setLeft(LENGTH[m]); };

  // Minimized: a pill keeps showing the time while it runs.
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label={`Study timer: ${formatClock(left)} left. Open`} className="animate-pop-in app-timer fixed bottom-24 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold tabular-nums text-primary-foreground shadow-lg md:bottom-6 md:right-6">
        {mode === "focus" ? <Timer className="h-4 w-4" /> : <Coffee className="h-4 w-4" />}{formatClock(left)}
      </button>
    );
  }

  return (
    <section aria-label="Study timer" className="animate-pop-in app-timer fixed bottom-24 right-4 z-40 w-64 rounded-3xl bg-card p-4 shadow-xl ring-1 ring-border md:bottom-6 md:right-6">
      <div className="flex items-center justify-between">
        <div role="group" aria-label="Timer mode" className="flex gap-1 rounded-full bg-secondary p-1 text-xs font-semibold">
          {(["focus", "break"] as const).map((m) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => reset(m)} className={cn("rounded-full px-3 py-1 capitalize", mode === m && "bg-primary text-primary-foreground")}>{m}</button>)}
        </div>
        <div className="flex">
          <button type="button" aria-label="Minimize timer" onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-secondary"><Minus className="h-4 w-4" /></button>
          <button type="button" aria-label="Close timer" onClick={() => { setEndsAt(null); setOpen(false); }} className="rounded-full p-1.5 hover:bg-secondary"><X className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="relative mx-auto my-3 h-32 w-32">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="44" strokeWidth="8" fill="none" className="stroke-secondary" />
          <circle cx="50" cy="50" r="44" strokeWidth="8" fill="none" strokeLinecap="round" className={mode === "focus" ? "stroke-lime-strong" : "stroke-primary"} strokeDasharray={276.5} strokeDashoffset={276.5 * (1 - pct)} style={{ transition: "stroke-dashoffset 300ms linear" }} />
        </svg>
        <span role="timer" className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold tabular-nums">{formatClock(left)}</span>
          <span className="text-xs text-muted-foreground">{mode === "focus" ? "Stay focused" : "Stretch, sip water"}</span>
        </span>
      </div>
      <div className="flex justify-center gap-2">
        {running ? <Button className="rounded-full" onClick={pause}><Pause />Pause</Button> : <Button className="rounded-full" onClick={start}><Play />Start</Button>}
        <Button variant="secondary" size="icon" className="rounded-full" aria-label="Reset" onClick={() => reset()}><RotateCcw /></Button>
      </div>
    </section>
  );
}
