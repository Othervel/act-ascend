import { useEffect, useId, useState, type ComponentProps, type KeyboardEvent, type PointerEvent, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useMotionTemplate, useReducedMotion, useSpring, type MotionValue } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("animate-rise rounded-3xl bg-card p-5 sm:p-6", className)} {...props} />;
}

export function PageTitle({ title, icon: Icon, subtitle, children }: { title: string; icon?: LucideIcon; subtitle?: string; children?: ReactNode }) {
  return (
    <header className="animate-rise mb-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h1 className="display-wide flex flex-wrap items-center gap-3 text-[1.9rem] sm:text-5xl">
            {title}
            {Icon && (
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-accent-foreground sm:inline-flex">
                <Icon className="h-5 w-5" />
              </span>
            )}
          </h1>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}

/** The selected-state background that slides between options in a group. Put it inside the selected button (relative isolate). */
export function SlideMark({ group, className }: { group: string; className?: string }) {
  const reduced = useReducedMotion() === true;
  return <motion.span aria-hidden="true" layoutId={group} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 40 }} className={cn("absolute inset-0 -z-10 rounded-[inherit]", className)} />;
}

export function PillTabs<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string }) {
  const group = useId();
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const at = options.findIndex((o) => o.value === value), last = options.length - 1;
    const to = e.key === "ArrowRight" ? (at === last ? 0 : at + 1) : e.key === "ArrowLeft" ? (at <= 0 ? last : at - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    const next = options[to];
    if (!next) return;
    e.preventDefault();
    e.stopPropagation(); // Practice tests also listen for the arrows, to change question.
    onChange(next.value);
    e.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex gap-2 overflow-x-auto pb-1">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
          className={cn(
            "relative isolate h-10 shrink-0 rounded-full px-5 pointer-coarse:h-11 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
            value === o.value ? "text-primary-foreground" : "bg-card text-foreground hover:bg-secondary",
          )}
        >
          {value === o.value && <SlideMark group={group} className="bg-primary" />}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SegmentedBar({ value, segments = 10, label = "Progress" }: { value: number; segments?: number; label?: string }) {
  const filled = Math.round((value / 100) * segments);
  return (
    <div className="flex gap-1" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      {Array.from({ length: segments }, (_, i) => (
        <span key={i} style={i < filled ? { animationDelay: `${i * 50}ms` } : undefined} className={cn("h-2.5 flex-1 rounded-full", i < filled ? "animate-grow-x bg-primary dark:bg-lime" : "bg-secondary")} />
      ))}
    </div>
  );
}

export function StatCard({ label, value, badge, icon: Icon, children, highlight }: { label: string; value: ReactNode; badge?: string | undefined; icon?: LucideIcon; children?: ReactNode; highlight?: boolean }) {
  return (
    <div className={cn("animate-rise flex flex-col gap-3 rounded-3xl p-5", highlight ? "bg-lime text-accent-foreground" : "bg-card")}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <span className={cn("truncate text-sm font-medium", highlight ? "" : "text-muted-foreground")}>{label}</span>
        {Icon && (
          <span className={cn("flex h-9 w-9 items-center justify-center rounded-full", highlight ? "bg-primary text-primary-foreground" : "bg-secondary")}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold tracking-tight"><CountUp value={value} /></span>
        {badge && <span className="rounded-full bg-lime px-2 py-0.5 text-xs font-semibold text-accent-foreground">{badge}</span>}
      </div>
      {children}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, body, action }: { icon: LucideIcon; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="animate-rise flex flex-col items-center justify-center gap-3 rounded-3xl bg-card px-6 py-10 text-center">
      <span aria-hidden="true" className="relative mb-2 flex h-28 w-28 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-lime/25" />
        <span className="absolute inset-4 rounded-full bg-lime/45" />
        <span className="absolute left-1 top-3 h-2.5 w-2.5 rounded-full bg-lime-strong animate-float [animation-delay:.6s]" />
        <span className="absolute bottom-4 right-0 h-2 w-2 rounded-full bg-primary/40 animate-float [animation-delay:1.4s]" />
        <span className="absolute right-3 top-1 h-1.5 w-1.5 rounded-full bg-primary/30 animate-float" />
        <span className="animate-float relative flex h-14 w-14 items-center justify-center rounded-2xl bg-lime text-accent-foreground shadow-md">
          <Icon className="h-6 w-6" />
        </span>
      </span>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{body}</p>
      {action}
    </div>
  );
}

export function ProgressRing({ value, size = 96, label }: { value: number; size?: number; label: string }) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <svg width={size} height={size} role="img" aria-label={`${label}: ${v}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} strokeWidth="10" fill="none" className="stroke-secondary" />
      <circle cx={size / 2} cy={size / 2} r={r} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ "--ring-c": c } as CSSProperties} transform={`rotate(-90 ${size / 2} ${size / 2})`} className="animate-ring stroke-lime-strong" />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="fill-foreground text-lg font-bold"><CountUp value={`${v}%`} /></text>
    </svg>
  );
}

/** Counts the leading number of a value up from 0 on mount, e.g. 42 or "87%". Anything else renders as is. */
export function CountUp({ value }: { value: ReactNode }) {
  const match = typeof value === "number" || typeof value === "string" ? /^(\d+)(.*)$/s.exec(String(value)) : null;
  const target = match ? Number(match[1]) : 0;
  const reduced = useReducedMotion() === true;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!match || reduced) { setN(target); return; }
    const controls = animate(0, target, { duration: 0.9, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setN(Math.round(x)) });
    return () => controls.stop();
  }, [target, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  return match ? <>{n}{match[2]}</> : <>{value}</>;
}

/** Leans its child toward a mouse pointer in 3D, with an optional sheen. Touch and reduced motion get a flat child. */
export function Tilt({ children, className, max = 7, glare = false, style }: { children: ReactNode; className?: string; max?: number; glare?: boolean; style?: { rotateX: MotionValue<number>; scale: MotionValue<number> } }) {
  const reduced = useReducedMotion() === true;
  const spring = { stiffness: 180, damping: 22, mass: 0.6 };
  const rx = useSpring(0, spring), ry = useSpring(0, spring), gx = useSpring(50, spring), gy = useSpring(20, spring), go = useSpring(0, spring);
  const sheen = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.22), transparent 55%)`;
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    ry.set((x - 0.5) * max * 2); rx.set((0.5 - y) * max * 2); gx.set(x * 100); gy.set(y * 100); go.set(1);
  };
  const leave = () => { rx.set(0); ry.set(0); go.set(0); };
  return (
    <div className={cn("[perspective:1200px]", className)} onPointerMove={move} onPointerLeave={leave}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        <motion.div style={style ?? {}} className="relative">
          {children}
          {glare && <motion.div aria-hidden="true" style={{ backgroundImage: sheen, opacity: go }} className="pointer-events-none absolute inset-0 rounded-[2.6rem] mix-blend-soft-light" />}
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Tracks the pointer as --px/--py (px) on the element, for CSS spotlights. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
}
