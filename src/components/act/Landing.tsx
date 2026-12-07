import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Check, X as XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/* Elevation profile: the ACT's 1–36 scale as a mountain the score climbs over the weeks to test day. */
const W = 640, H = 440, PAD_L = 44, PAD_B = 40, TOP = 24;
const SCORES = [17, 18, 17.5, 19.5, 21, 20.5, 22.5, 24, 23.5, 26, 27.5, 27, 29, 30.5, 31];
const X = (i: number) => PAD_L + (i / (SCORES.length - 1)) * (W - PAD_L - 16);
const Y = (s: number) => TOP + ((36 - s) / 35) * (H - TOP - PAD_B);
const RIDGE = SCORES.map((s, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(s).toFixed(1)}`).join(" ");

/** Wobbly closed loops around the summit, like contour lines on a trail map. */
function contour(cx: number, cy: number, r: number, seed: number) {
  const pts = Array.from({ length: 48 }, (_, k) => {
    const a = (k / 48) * Math.PI * 2;
    const rr = r * (1 + 0.13 * Math.sin(3 * a + seed) + 0.07 * Math.sin(5 * a - seed * 1.7));
    return `${(cx + rr * Math.cos(a) * 1.45).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join(" L")} Z`;
}
const CONTOURS = [30, 62, 96, 132, 170, 212, 258, 306].map((r, i) => contour(X(SCORES.length - 1) - 40, Y(31) + 30, r, i * 0.9));

export function ScoreRidge() {
  const reduce = useReducedMotion();
  const draw = reduce ? { initial: false as const } : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.8, ease: [0.65, 0, 0.35, 1] as const, delay: 0.25 } };
  const last = SCORES.length - 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="A score line climbing the 1 to 36 ACT scale from week one to test day, like a mountain ridge">
      <defs>
        <clipPath id="ridge-clip"><rect x={PAD_L} y={0} width={W - PAD_L} height={H - PAD_B} /></clipPath>
        <linearGradient id="ridge-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".1" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient>
      </defs>
      <g clipPath="url(#ridge-clip)" className="text-foreground/[.09]" fill="none" stroke="currentColor" strokeWidth="1.2">
        {CONTOURS.map((d, i) => <path key={i} d={d} />)}
      </g>
      {[12, 18, 24, 30, 36].map((s) => (
        <g key={s}>
          <line x1={PAD_L} x2={W - 8} y1={Y(s)} y2={Y(s)} className="stroke-foreground/15" strokeDasharray="2 6" />
          <text x={PAD_L - 12} y={Y(s) + 4} textAnchor="end" className="fill-muted-foreground font-display text-[13px] font-bold tabular-nums">{s}</text>
        </g>
      ))}
      <motion.path d={`${RIDGE} L${X(last)},${H - PAD_B} L${X(0)},${H - PAD_B} Z`} fill="url(#ridge-fill)" className="text-foreground" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }} />
      <motion.path d={RIDGE} fill="none" className="stroke-foreground" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" {...draw} />
      <line x1={PAD_L} x2={W - 8} y1={H - PAD_B} y2={H - PAD_B} className="stroke-foreground" strokeWidth="1.5" />
      <text x={X(0)} y={H - 14} className="fill-muted-foreground text-[13px]">Week 1</text>
      <text x={X(last)} y={H - 14} textAnchor="end" className="fill-muted-foreground text-[13px]">Test day</text>
      <motion.g initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, type: "spring", stiffness: 260, damping: 18 }}>
        <line x1={X(last)} x2={X(last)} y1={Y(31)} y2={Y(31) - 46} className="stroke-foreground" strokeWidth="2.5" />
        <path d={`M${X(last)},${Y(31) - 46} l-34,9 l34,9 Z`} className="fill-lime stroke-foreground" strokeWidth="2" strokeLinejoin="round" />
        <circle cx={X(last)} cy={Y(31)} r="7" className="fill-lime stroke-foreground" strokeWidth="3" />
      </motion.g>
      <circle cx={X(0)} cy={Y(SCORES[0]!)} r="6" className="fill-card stroke-foreground" strokeWidth="3" />
    </svg>
  );
}

/* A real, original practice question visitors can answer right on the page. */
const SAMPLE = {
  label: "Math · Linear equations",
  question: "A phone plan costs $20 per month plus $0.10 for each text message. Maya's bill this month was $34.50. How many text messages did she send?",
  choices: ["125", "145", "165", "345"],
  answer: 1,
  why: "Subtract the monthly fee first: $34.50 − $20 = $14.50 was spent on texts. At $0.10 each, that's 14.50 ÷ 0.10 = 145 messages.",
};

export function TryQuestion({ cta }: { cta: React.ReactNode }) {
  const [pick, setPick] = useState<number | null>(null);
  const done = pick !== null;
  const right = pick === SAMPLE.answer;
  return (
    <div className="rounded-[2rem] bg-card p-6 sm:p-8">
      <p className="text-sm font-medium text-muted-foreground">{SAMPLE.label}</p>
      <p className="mt-3 text-lg font-medium leading-relaxed sm:text-xl">{SAMPLE.question}</p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {SAMPLE.choices.map((c, k) => {
          const isAnswer = k === SAMPLE.answer, isPick = k === pick;
          return (
            <li key={c}>
              <button
                type="button"
                disabled={done}
                onClick={() => setPick(k)}
                className={cn(
                  "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left font-medium transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default",
                  !done && "bg-secondary hover:bg-lime hover:text-accent-foreground active:scale-[.98]",
                  done && isAnswer && "animate-pop bg-lime text-accent-foreground",
                  done && isPick && !isAnswer && "animate-shake bg-destructive/15",
                  done && !isAnswer && !isPick && "bg-secondary opacity-60",
                )}
              >
                <span className="font-display font-bold">{"ABCD"[k]}</span>
                <span className="flex-1">{c}</span>
                {done && isAnswer && <Check className="h-5 w-5" aria-hidden="true" />}
                {done && isPick && !isAnswer && <XIcon className="h-5 w-5" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {done && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
            <p className="mt-5 font-semibold">{right ? "Correct." : `Not quite. The answer is ${SAMPLE.choices[SAMPLE.answer]}.`}</p>
            <p className="mt-1 text-muted-foreground">{SAMPLE.why}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {cta}
              <button type="button" onClick={() => setPick(null)} className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium text-muted-foreground hover:text-foreground">Try again</button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/** A statement whose words darken one by one as it scrolls through the screen. */
export function WordFill({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => reduce ? <span key={i}>{w} </span> : <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.5, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** The student's estimated composite and goal on the 1–36 scale, as a trail to the summit. */
export function ClimbMeter({ score, goal }: { score: number | null; goal: number | null }) {
  const reduce = useReducedMotion();
  const pct = (s: number) => ((s - 1) / 35) * 100;
  return (
    <div>
      <div className="relative mx-2 mt-14 mb-9 h-3 rounded-full bg-secondary">
        {score !== null && (
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-primary dark:bg-lime" initial={reduce ? false : { width: 0 }} animate={{ width: `${pct(score)}%` }} transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.2 }} />
        )}
        {[1, 12, 18, 24, 30, 36].map((t) => (
          <span key={t} className="absolute top-5 -translate-x-1/2 font-display text-xs font-bold tabular-nums text-muted-foreground" style={{ left: `${pct(t)}%` }}>{t}</span>
        ))}
        {goal !== null && (
          <div className="absolute bottom-1.5 -translate-x-[1px]" style={{ left: `${pct(goal)}%` }}>
            <svg aria-hidden="true" width="34" height="40" viewBox="0 0 34 40" className="overflow-visible"><line x1="1" x2="1" y1="2" y2="40" className="stroke-foreground" strokeWidth="2.5" /><path d="M1 2 l28 8 l-28 8 Z" className="fill-lime stroke-foreground" strokeWidth="2" strokeLinejoin="round" /></svg>
          </div>
        )}
        {score !== null && (
          <motion.span className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-card bg-primary shadow dark:bg-lime" initial={reduce ? false : { left: "0%" }} animate={{ left: `${pct(score)}%` }} transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.2 }} />
        )}
      </div>
      <p className="sr-only">{score !== null ? `Estimated composite ${score} of 36.` : "No estimate yet."}{goal !== null ? ` Goal ${goal}.` : ""}</p>
    </div>
  );
}
