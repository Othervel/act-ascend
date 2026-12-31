import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Check, X as XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { SlideMark, Tilt } from "@/components/act/ui";
import { SUBJECT_ICON } from "@/components/act/subject-icons";
import { SUBJECTS, type Subject } from "@/config/app";
import { pencil } from "@/lib/pencil";
import { sparkOnMount } from "@/lib/spark";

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

// The ridge draws once per visit; coming back to the page shows it finished.
let ridgeDrawn = false;

export function ScoreRidge() {
  const reduce = useReducedMotion();
  const [replay] = useState(() => !ridgeDrawn);
  useEffect(() => { ridgeDrawn = true; }, []);
  // Always animate to the finished state: reduced motion or a return visit just gets there instantly.
  const skip = reduce === true || !replay;
  const [hover, setHover] = useState<{ i: number; dx: number } | null>(null);
  const track = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * W;
    const i = Math.min(SCORES.length - 1, Math.max(0, Math.round(((vx - PAD_L) / (W - PAD_L - 16)) * (SCORES.length - 1))));
    setHover({ i, dx: (W / 2 - vx) * 0.04 });
  };
  const draw = { initial: replay ? { pathLength: 0 } : false as const, animate: { pathLength: 1 }, transition: skip ? { duration: 0 } : { duration: 1.1, ease: [0.65, 0, 0.35, 1] as const } };
  const last = SCORES.length - 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full touch-pan-y select-none" role="img" aria-label="A score line climbing the 1 to 36 ACT scale from week one to test day, like a mountain ridge" onPointerMove={track} onPointerDown={track} onPointerLeave={() => setHover(null)}>
      <defs>
        <clipPath id="ridge-clip"><rect x={PAD_L} y={0} width={W - PAD_L} height={H - PAD_B} /></clipPath>
        <linearGradient id="ridge-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".1" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient>
      </defs>
      <g clipPath="url(#ridge-clip)">
        <g className="text-foreground/[.09] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none" style={{ transform: `translate(${reduce ? 0 : (hover?.dx ?? 0)}px, 0)` }} fill="none" stroke="currentColor" strokeWidth="1.2">
          {CONTOURS.map((d, i) => <path key={i} d={d} />)}
        </g>
      </g>
      {[12, 18, 24, 30, 36].map((s) => (
        <g key={s}>
          <line x1={PAD_L} x2={W - 8} y1={Y(s)} y2={Y(s)} className="stroke-foreground/15" strokeDasharray="2 6" />
          <text x={PAD_L - 12} y={Y(s) + 4} textAnchor="end" className="fill-muted-foreground font-display text-[13px] font-bold tabular-nums">{s}</text>
        </g>
      ))}
      <motion.path d={`${RIDGE} L${X(last)},${H - PAD_B} L${X(0)},${H - PAD_B} Z`} fill="url(#ridge-fill)" className="text-foreground" initial={replay ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={skip ? { duration: 0 } : { delay: 0.7, duration: 0.5 }} />
      <motion.path d={RIDGE} fill="none" className="stroke-foreground" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" {...draw} />
      <line x1={PAD_L} x2={W - 8} y1={H - PAD_B} y2={H - PAD_B} className="stroke-foreground" strokeWidth="1.5" />
      <text x={X(0)} y={H - 14} className="fill-muted-foreground text-[13px]">Week 1</text>
      <text x={X(last)} y={H - 14} textAnchor="end" className="fill-muted-foreground text-[13px]">Test day</text>
      <motion.g initial={replay ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={skip ? { duration: 0 } : { delay: 1.05, type: "spring", stiffness: 260, damping: 18 }}>
        <line x1={X(last)} x2={X(last)} y1={Y(31)} y2={Y(31) - 46} className="stroke-foreground" strokeWidth="2.5" />
        <path d={`M${X(last)},${Y(31) - 46} l-34,9 l34,9 Z`} className="fill-lime stroke-foreground" strokeWidth="2" strokeLinejoin="round" />
        <circle cx={X(last)} cy={Y(31)} r="7" className="fill-lime stroke-foreground" strokeWidth="3" />
      </motion.g>
      <circle cx={X(0)} cy={Y(SCORES[0]!)} r="6" className="fill-card stroke-foreground" strokeWidth="3" />
      {hover && (
        <g pointerEvents="none" aria-hidden="true">
          <line x1={X(hover.i)} x2={X(hover.i)} y1={TOP} y2={H - PAD_B} className="stroke-foreground/40" strokeDasharray="3 5" />
          <circle cx={X(hover.i)} cy={Y(SCORES[hover.i]!)} r="8" className="fill-lime stroke-foreground" strokeWidth="3" />
          <text x={X(hover.i)} y={TOP - 6} textAnchor={hover.i > SCORES.length - 4 ? "end" : hover.i < 3 ? "start" : "middle"} className="fill-foreground text-[13px] font-semibold">{hover.i === SCORES.length - 1 ? "Test day" : `Week ${hover.i + 1}`}</text>
        </g>
      )}
    </svg>
  );
}

/* Real, original practice questions visitors can answer right on the page, one per section. */
const SAMPLES: Record<Subject, { topic: string; context?: [before: string, underlined: string, after: string]; question: string; choices: string[]; answer: number; why: string }> = {
  english: {
    topic: "Commas",
    context: ["My aunt, who has flown planes for thirty ", "years still", " prints her boarding pass."],
    question: "Which choice is best for the underlined portion?",
    choices: ["NO CHANGE", "years, still", "years; still", "years. Still"],
    answer: 1,
    why: "\"Who has flown planes for thirty years\" is extra information in the middle of the sentence. It opens with a comma, so it has to close with one.",
  },
  math: {
    topic: "Linear equations",
    question: "A phone plan costs $20 per month plus $0.10 for each text message. Maya's bill this month was $34.50. How many text messages did she send?",
    choices: ["125", "145", "165", "345"],
    answer: 1,
    why: "Subtract the monthly fee first: $34.50 − $20 = $14.50 was spent on texts. At $0.10 each, that's 14.50 ÷ 0.10 = 145 messages.",
  },
  reading: {
    topic: "Inferences",
    context: ["Every morning the baker set one roll on the back step. She said it was for the birds. But she always wrapped it in paper, and by six o'clock the paper was folded neatly on the rail.", "", ""],
    question: "It can reasonably be inferred that the roll was:",
    choices: ["eaten by birds.", "stolen by a rival.", "too stale to sell.", "left for a person."],
    answer: 3,
    why: "Birds don't fold paper. The wrapping and the neatly folded paper point to a person, whatever the baker says.",
  },
  science: {
    topic: "Reading data",
    context: ["A ball was dropped onto a tile floor. From 50 cm it bounced to 30 cm. From 100 cm it bounced to 60 cm. From 150 cm it bounced to 90 cm.", "", ""],
    question: "From 200 cm, the ball would most likely bounce to about:",
    choices: ["100 cm", "110 cm", "120 cm", "150 cm"],
    answer: 2,
    why: "Each extra 50 cm of drop adds 30 cm of bounce. One more step takes 90 cm to 120 cm.",
  },
};

export function TryQuestion({ cta }: { cta: React.ReactNode }) {
  const [subject, setSubject] = useState<Subject>("math");
  const [pick, setPick] = useState<number | null>(null);
  const first = useRef<HTMLButtonElement>(null);
  const sample = SAMPLES[subject];
  const done = pick !== null;
  const right = pick === sample.answer;
  return (
    <div className="rounded-[2rem] bg-card p-6 sm:p-8">
      <div role="group" aria-label="Pick a section" className="mb-6 grid grid-cols-4 gap-1 rounded-2xl bg-secondary p-1">
        {SUBJECTS.map((s) => {
          const Icon = SUBJECT_ICON[s.id];
          return (
            <button key={s.id} type="button" aria-pressed={s.id === subject} onClick={() => { setSubject(s.id); setPick(null); }} className={cn("relative isolate flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-semibold outline-ring transition-colors focus-visible:outline-2 sm:min-h-12 sm:flex-row sm:gap-2 sm:text-sm", s.id === subject ? "text-primary-foreground" : "hover:bg-card")}>
              {s.id === subject && <SlideMark group="try-subject" className="bg-primary" />}
              <Icon aria-hidden="true" className="h-4 w-4" />{s.label}
            </button>
          );
        })}
      </div>
      <p className="text-sm font-medium text-muted-foreground">{sample.topic}</p>
      {sample.context && <p className="mt-3 rounded-2xl border border-border p-4 leading-relaxed">{sample.context[0]}<span className="font-semibold underline decoration-lime-strong decoration-[3px] underline-offset-4">{sample.context[1]}</span>{sample.context[2]}</p>}
      <p className="mt-3 text-lg font-medium leading-relaxed sm:text-xl">{sample.question}</p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {sample.choices.map((c, k) => {
          const isAnswer = k === sample.answer, isPick = k === pick;
          return (
            <li key={c}>
              <button
                ref={k === 0 ? first : undefined}
                type="button"
                aria-disabled={done} // Not `disabled`: that would drop keyboard focus from the choice just made.
                onClick={() => { if (!done) setPick(k); }}
                className={cn(
                  "relative flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left font-medium transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:cursor-default",
                  !done && "bg-secondary hover:bg-lime hover:text-accent-foreground active:scale-[.98]",
                  done && isAnswer && "animate-pop bg-lime text-accent-foreground",
                  done && isPick && !isAnswer && "animate-shake bg-destructive/15",
                  done && !isAnswer && !isPick && "bg-secondary opacity-60",
                )}
              >
                <span className="font-display font-bold">{"ABCD"[k]}</span>
                <span className="flex-1">{c}</span>
                {done && isAnswer && <Check ref={right ? sparkOnMount : undefined} className="h-5 w-5" aria-hidden="true" />}
                {done && isPick && !isAnswer && <XIcon className="h-5 w-5" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {done && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
            <p className="mt-5 font-semibold">{right ? "Correct." : `Not quite. The answer is ${sample.choices[sample.answer]?.replace(/\.$/, "")}.`}</p>
            <p className="mt-1 text-muted-foreground">{sample.why}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {cta}
              <button type="button" onClick={() => { setPick(null); first.current?.focus(); }} className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium text-muted-foreground hover:text-foreground">Try again</button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/** Loads the scroll motion once the page works. Reduced motion never downloads it. */
export function useLandingScroll() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let stop: (() => void) | undefined, gone = false;
    // Without it the page is simply still.
    import("@/lib/landing-scroll").then((m) => { if (!gone && root.current) stop = m.landingScroll(root.current); }, () => undefined);
    return () => { gone = true; stop?.(); };
  }, [reduce]);
  return root;
}

/* The hero's ridge again, now with somebody on it. `stops` are where the three steps sit. */
const TRAILS = [
  { media: "(min-width: 768px)", show: "hidden md:block", w: 1112, h: 330, size: 104, stops: [[24, 296], [405, 214], [786, 124]], line: "M24 296L100 276L160 288L250 240L320 252L405 214L480 192L548 206L640 154L704 166L786 124L866 104L928 118L1050 78" },
  { media: "(max-width: 767.98px)", show: "md:hidden", w: 360, h: 230, size: 84, stops: [[14, 212], [118, 170], [224, 124]], line: "M14 212L42 202L62 208L92 180L118 170L146 156L164 162L196 130L224 124L250 108L268 114L300 88" },
] as const;

/** A pencil climbing to the flag. Its arms and legs are black ink, so dark mode puts the sky behind it. As HTML it has already made it; landing-scroll.ts ties the climb to the scroll. */
export function Trail() {
  return TRAILS.map((t) => {
    const [x, y] = t.line.slice(t.line.lastIndexOf("L") + 1).split(" ").map(Number) as [number, number];
    return (
      <svg key={t.media} data-trail={t.media} viewBox={`0 0 ${t.w} ${t.h}`} className={cn("mt-6 h-auto w-full overflow-visible dark:rounded-3xl dark:bg-[#bfe3ff] dark:p-5 dark:[--background:#fff] dark:[--foreground:#141414]", t.show)} aria-hidden="true">
        <path d={`${t.line}H${t.w}V${t.h}H${t.stops[0][0]}Z`} className="fill-foreground/[.04]" />
        <path d={t.line} fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" className="stroke-foreground/40" />
        <path data-trail-line d={t.line} pathLength={1} fill="none" strokeWidth="5" strokeLinejoin="round" className="stroke-foreground" />
        <path d={`M${x} ${y}H${t.w}`} strokeWidth="5" className="stroke-foreground" />
        <path d={`M${x + 22} ${y - 2}v-62l34 9-34 9`} className="fill-lime stroke-foreground" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {t.stops.map(([cx, cy]) => <circle key={cx} data-stop cx={cx} cy={cy} r="8" strokeWidth="3" className="fill-lime stroke-foreground transition-[fill] duration-200 data-[ahead]:fill-background" />)}
        <g data-walker transform={`translate(${x} ${y})`}><image href={pencil("up")} x={-t.size / 2} y={-t.size * 1.06} width={t.size} height={t.size * 1.125} /></g>
      </svg>
    );
  });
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

export type TourStep = { title: string; body: string; screen: string; alt: string };

/** Features told beside a phone running the real app: the screen wipes up to the step being read. Phones get a swipeable row. */
export function ProductTour({ steps }: { steps: TourStep[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const grid = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() === true;
  // The phone lies back and stands up as the tour scrolls in.
  const { scrollYProgress } = useScroll({ target: grid, offset: ["start end", "start 20%"] });
  const lean = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [28, 0]);
  const grow = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.88, 1]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["step"]));
    }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  // One list: a swipeable row of phones on small screens, scroll-told steps beside a sticky phone on large ones.
  return (
    <div ref={grid} className="mt-10 lg:grid lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-12">
      <ol aria-label="Features" className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 lg:mx-0 lg:block lg:overflow-visible lg:p-0">
        {steps.map((s, i) => (
          <li key={s.title} ref={(el) => { refs.current[i] = el; }} data-step={i} className="w-[78%] max-w-xs shrink-0 snap-start lg:flex lg:min-h-[58vh] lg:w-auto lg:max-w-none lg:flex-col lg:justify-center lg:first:min-h-[40vh] lg:last:min-h-[50vh]">
            <div className="lg:hidden"><PhoneFrame><img src={s.screen} alt={s.alt} loading="lazy" decoding="async" width={645} height={1146} className="absolute inset-0 h-full w-full object-cover" /></PhoneFrame></div>
            <div className={cn("mt-5 transition-colors duration-500 lg:mt-0", i === active ? "" : "lg:[&>h3]:text-muted-foreground")}>
              <h3 className="display-wide text-2xl leading-[1.05] lg:max-w-md lg:text-4xl">{s.title}</h3>
              <p className="mt-2 text-muted-foreground lg:mt-4 lg:max-w-md lg:text-lg">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="sticky top-[12vh] hidden self-start py-4 lg:block">
        <Tilt glare style={{ rotateX: lean, scale: grow }}>
          <PhoneFrame>
            {steps.map((s, i) => (
              <img
                key={s.screen}
                src={s.screen}
                alt={i === active ? s.alt : ""}
                aria-hidden={i !== active}
                loading={i ? "lazy" : "eager"}
                decoding="async"
                width={645}
                height={1146}
                style={{ zIndex: i }}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-[clip-path,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-[opacity] motion-reduce:duration-200",
                  i <= active ? "scale-100 [clip-path:inset(0_0_0_0)] motion-reduce:opacity-100" : "scale-[1.06] [clip-path:inset(100%_0_0_0)] motion-reduce:scale-100 motion-reduce:opacity-0 motion-reduce:[clip-path:none]",
                )}
              />
            ))}
          </PhoneFrame>
        </Tilt>
        <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
          {steps.map((s, i) => <span key={s.title} className={cn("h-1.5 rounded-full transition-[width,background-color] duration-500", i === active ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25")} />)}
        </div>
      </div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[22rem] rounded-[2.6rem] bg-[#0b0b0b] p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-foreground/15">
      <div className="relative aspect-[645/1146] overflow-hidden rounded-[2.1rem] bg-[#141414]">{children}</div>
    </div>
  );
}
