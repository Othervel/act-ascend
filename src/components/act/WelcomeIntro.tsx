import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Pause, Play, Sparkles, Target, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useReturnFocus } from "@/hooks/focus";
import { useIntroSound } from "@/hooks/use-intro-sound";
import { readWelcomeGoals, welcomeGoalsSchema, writeWelcomePreference, WELCOME_GOALS_KEY } from "@/lib/welcome-preferences";

const slides = [
  { title: `Welcome to ${APP_NAME}`, text: "ACT prep, made personal.", label: "A higher score starts here" },
  { title: "Find your weak spots", text: "One diagnostic shows exactly where to focus.", label: "01 / Find your focus" },
  { title: "A plan for your test date", text: "A weekly roadmap built around your test date and target score.", label: "02 / Make a plan" },
  { title: "Practice that teaches", text: "Original ACT-style questions with detailed explanations.", label: "03 / Keep climbing" },
  { title: "Built with AI, made for students", text: "Every question, test, and study tool is free for students.", label: "Your next chapter" },
];

const BAR_LEVELS = [78, 56, 90, 68];
const SLIDE_DURATION = 5500;

function StartingBars({ reduced, onFilled }: { reduced: boolean; onFilled: () => void }) {
  const [values, setValues] = useState([0, 0, 0, 0]);
  useEffect(() => {
    if (reduced) { setValues(BAR_LEVELS); return; }
    const controls = BAR_LEVELS.map((target, index) => animate(0, target, {
      duration: 1.15, delay: index * 0.16, ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => setValues((previous) => previous.map((item, i) => i === index ? Math.round(value) : item)),
    }));
    const timer = window.setTimeout(onFilled, 1650);
    return () => { controls.forEach((control) => control.stop()); window.clearTimeout(timer); };
  }, [reduced, onFilled]);
  return <div className="intro-bars">{["English", "Math", "Reading", "Science"].map((label, i) => <div key={label} className="intro-bar-column"><span className="intro-bar-value">{values[i] ?? 0}%</span><div className="intro-bar-track"><motion.div className={`intro-bar intro-bar-${i}`} initial={{ scaleY: reduced ? 1 : 0 }} animate={{ scaleY: 1 }} transition={reduced ? { duration: 0 } : { duration: 1.15, delay: i * 0.16, ease: [0.22, 1, 0.36, 1] }}><div /></motion.div></div><span>{label}</span></div>)}</div>;
}

function IntroArtwork({ slide, reduced, onFilled }: { slide: number; reduced: boolean; onFilled: () => void }) {
  if (slide === 0) return <div className="intro-logo-scene"><LogoMark className="intro-logo" /><span className="intro-art-caption">AIM HIGHER.</span></div>;
  if (slide === 1) return (
    <div className="intro-chart-scene">
      <div className="mb-7 flex items-center justify-between text-sm font-semibold"><span>Your starting point</span><Target className="h-5 w-5" /></div>
      <StartingBars reduced={reduced} onFilled={onFilled} />
      <div className="mt-6 flex items-center gap-2 text-xs font-medium"><span className="h-2 w-2 rounded-full bg-lime" /> A clear picture. A stronger start.</div>
    </div>
  );
  if (slide === 2) return (
    <div className="intro-plan-scene">
      <div className="flex items-center justify-between gap-4"><div><span className="text-xs text-intro-muted">ONE WEEK AT A TIME</span><p className="mt-2 text-xl font-bold">Your roadmap</p></div><svg className="intro-ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" /><circle className="intro-ring-fill" cx="40" cy="40" r="32" /><path d="m28 40 8 8 16-16" /></svg></div>
      <div className="mt-8 space-y-5">{["Find your focus", "Build your weekly plan", "Practice toward your goal"].map((label, i) => <div key={label} className={`intro-check-row intro-check-${i}`}><span className="intro-check"><Check className="h-4 w-4" /></span><span className="text-sm font-medium">{label}</span></div>)}</div>
    </div>
  );
  if (slide === 3) return (
    <div className="intro-question-scene">
      <div className="mb-5 flex items-center justify-between"><span className="text-sm font-semibold">Focused practice</span><Sparkles className="h-4 w-4" /></div>
      <div className="intro-skeleton w-full" /><div className="intro-skeleton mt-2 w-3/4" />
      <div className="mt-5 space-y-2">{["A", "B", "C"].map((letter, i) => <div key={letter} className={cn("intro-answer", i === 1 && "intro-answer-selected")}><span className="text-xs font-semibold">{letter}</span><span className="intro-skeleton flex-1" />{i === 1 && <Check className="intro-answer-check h-4 w-4" />}</div>)}</div>
      <div className="intro-explanation"><span className="flex items-center gap-2 text-xs font-semibold"><Check className="h-4 w-4" /> Understand the why</span><div className="intro-skeleton mt-3 w-full" /><div className="intro-skeleton mt-2 w-4/5" /></div>
    </div>
  );
  return <div className="intro-finish-scene"><div className="intro-finish-mark"><LogoMark className="h-20 w-20" /></div><p className="mt-7 text-3xl font-bold">Your ambition.<br />No price tag.</p><div className="mt-6 flex flex-wrap justify-center gap-2">{["100% free", "Original questions", "Progress saved"].map((label) => <span key={label} className="rounded-full bg-intro-paper px-3 py-2 text-xs font-semibold text-intro-ink">{label}</span>)}</div></div>;
}

export function WelcomeIntro({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const reduced = useReducedMotion() === true;
  const sound = useIntroSound();
  const returnFocus = useReturnFocus();
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [touching, setTouching] = useState(false);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [goals, setGoals] = useState({ target_score: "30", test_date: "" });
  const [error, setError] = useState<string | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const lastSlide = useRef(0);
  const current = slides[slide];
  const onFilled = useCallback(() => sound.play("chime"), [sound.play]);

  useEffect(() => {
    if (open) {
      setSlide(0); lastSlide.current = 0; setPaused(reduced); setTouching(false); setElapsed(0); setError(null);
      const saved = readWelcomeGoals();
      if (saved) setGoals({ target_score: String(saved.target_score), test_date: saved.test_date });
    }
  }, [open, reduced]);

  useEffect(() => {
    if (!open || touching || paused || slide === slides.length - 1) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - previous; previous = now;
      if (!document.hidden) setElapsed((value) => Math.min(SLIDE_DURATION, value + delta));
    }, 50);
    return () => window.clearInterval(timer);
  }, [open, touching, paused, slide]);

  useEffect(() => {
    if (elapsed < SLIDE_DURATION || slide === slides.length - 1) return;
    setDirection(1); setSlide((value) => Math.min(value + 1, slides.length - 1)); setElapsed(0);
  }, [elapsed, slide]);

  useEffect(() => {
    if (!open || lastSlide.current === slide) return;
    lastSlide.current = slide;
    sound.play("tick");
    if (slide !== slides.length - 1) return;
    const timer = window.setTimeout(() => sound.play("success"), 160);
    return () => window.clearTimeout(timer);
  }, [open, slide, sound.play]);

  if (!current) return null;
  const goTo = (next: number) => {
    const bounded = Math.max(0, Math.min(slides.length - 1, next));
    if (bounded === slide) return;
    setDirection(bounded > slide ? 1 : -1); setSlide(bounded); setElapsed(0);
  };
  const advance = (step: number) => goTo(slide + step);
  const startDiagnostic = (event: React.FormEvent) => {
    event.preventDefault();
    const result = welcomeGoalsSchema.safeParse(goals);
    if (!result.success) { setError("Choose a target score from 1–36 and a valid test date."); return; }
    writeWelcomePreference(WELCOME_GOALS_KEY, JSON.stringify(result.data));
    onOpenChange(false);
    void navigate({ to: "/auth", search: { mode: "signup" } });
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="intro-overlay" />
        <DialogPrimitive.Content className="intro-modal" aria-describedby="intro-description"
          onClickCapture={sound.unlock}
          onCloseAutoFocus={returnFocus.onCloseAutoFocus}
          onOpenAutoFocus={(event) => { returnFocus.onOpenAutoFocus(); event.preventDefault(); document.getElementById("intro-skip")?.focus(); }}
          onKeyDown={(event) => { if (event.target instanceof Element && event.target.closest("input, textarea, select")) return; if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); advance(event.key === "ArrowRight" ? 1 : -1); } }}
          onPointerDown={(event) => { if (event.pointerType !== "mouse") { setTouching(true); pointer.current = { x: event.clientX, y: event.clientY }; } }}
          onPointerCancel={() => { setTouching(false); pointer.current = null; }}
          onPointerUp={(event) => {
            setTouching(false);
            const start = pointer.current;
            pointer.current = null;
            if (!start || Math.abs(event.clientY - start.y) > 60 || (event.target instanceof Element && event.target.closest("button, a, input, label"))) return;
            const delta = event.clientX - start.x;
            if (Math.abs(delta) > 40) advance(delta < 0 ? 1 : -1);
          }}>
          <div className="intro-topbar"><span className="text-xs font-semibold uppercase">{APP_NAME} / Welcome</span><Button id="intro-skip" variant="ghost" className="intro-skip h-11 rounded-full px-5" onClick={() => onOpenChange(false)} aria-label="Skip welcome intro">Skip</Button></div>
          <div className="intro-slide-stage"><AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div key={slide} className="intro-slide" custom={direction} variants={{ enter: (step: number) => ({ opacity: 0, x: reduced ? 0 : step * 45 }), active: { opacity: 1, x: 0 }, exit: (step: number) => ({ opacity: 0, x: reduced ? 0 : step * -30 }) }} initial="enter" animate="active" exit="exit" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 27, mass: 0.85 }}>
            <div className={cn("intro-artwork", slide === 0 && "intro-artwork-dark", slide === 4 && "intro-artwork-lime")} aria-hidden="true"><IntroArtwork slide={slide} reduced={reduced} onFilled={onFilled} /></div>
            <div className="intro-copy" aria-live="polite" aria-atomic="true">
              <p className="intro-eyebrow">{current.label}</p>
              <DialogPrimitive.Title className="intro-title">{current.title}</DialogPrimitive.Title>
              <DialogPrimitive.Description id="intro-description" className="intro-description">{current.text}</DialogPrimitive.Description>
              {slide === 0 && <span className="intro-free-badge">100% free. No credit card. No catch.</span>}
              {slide === 4 && <form className="intro-final-actions" onSubmit={startDiagnostic}>
                <div className="intro-goals"><div><Label htmlFor="intro-target">Target composite score</Label><Input id="intro-target" type="number" min={1} max={36} required value={goals.target_score} onChange={(event) => setGoals({ ...goals, target_score: event.target.value })} /></div><div><Label htmlFor="intro-date">Test date</Label><Input id="intro-date" type="date" required value={goals.test_date} onChange={(event) => setGoals({ ...goals, test_date: event.target.value })} /></div></div>
                {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                <Button type="submit" className="intro-primary h-12 rounded-full px-5">Start your diagnostic <ArrowRight /></Button>
                <Button type="button" variant="outline" className="intro-secondary h-12 rounded-full" onClick={() => onOpenChange(false)}>Explore first</Button>
                <p className="intro-disclaimer">{APP_NAME} is not affiliated with or endorsed by ACT, Inc.</p>
              </form>}
            </div>
          </motion.div></AnimatePresence></div>
          <div className="intro-timer" role="progressbar" aria-label="Slide progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={slide === 4 ? 100 : Math.round(elapsed / SLIDE_DURATION * 100)}><motion.div animate={{ scaleX: slide === 4 ? 1 : elapsed / SLIDE_DURATION }} transition={{ duration: reduced ? 0 : 0.05, ease: "linear" }} /></div>
          <div className="intro-bottom-bar">
            <Button variant="ghost" size="icon" className="intro-control" aria-label="Previous slide" title="Previous slide" disabled={slide === 0} onClick={() => advance(-1)}><ArrowLeft /></Button>
            <div className="flex items-center gap-1" role="group" aria-label="Intro slides">{slides.map((item, i) => <Button key={item.title} variant="ghost" className="intro-dot-button" aria-label={`Go to slide ${i + 1}: ${item.title}`} aria-current={slide === i ? "step" : undefined} onClick={() => goTo(i)}><span className={cn("intro-dot", slide === i && "intro-dot-active")} /></Button>)}</div>
            <div className="flex gap-1"><Button variant="ghost" size="icon" className="intro-control" aria-label={sound.muted ? "Unmute intro sounds" : "Mute intro sounds"} title={sound.muted ? "Unmute sounds" : "Mute sounds"} aria-pressed={sound.muted} onClick={sound.toggleMute}>{sound.muted ? <VolumeX /> : <Volume2 />}</Button><Button variant="ghost" size="icon" className="intro-control" disabled={slide === 4} aria-label={paused ? "Resume automatic slides" : "Pause automatic slides"} title={paused ? "Resume" : "Pause"} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? <Play /> : <Pause />}</Button><Button variant="ghost" size="icon" className="intro-control" aria-label="Next slide" title="Next slide" disabled={slide === slides.length - 1} onClick={() => advance(1)}><ArrowRight /></Button></div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}