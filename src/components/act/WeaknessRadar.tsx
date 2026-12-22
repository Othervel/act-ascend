import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { PillTabs } from "@/components/act/ui";
import { MASTERY_LABEL, masteryNeeds, targetDifficulty, type MasteryLevel, type TopicMastery } from "@/lib/learning";
import { SUBJECTS, type Subject } from "@/config/app";
import { cn } from "@/lib/utils";

const R = 92;
/** The dashed ring: the same 80 the mastery rule in learning.ts asks for. */
const MASTERED_AT = 80;

const angle = (k: number, n: number) => -Math.PI / 2 + (k * 2 * Math.PI) / n;
const at = (k: number, n: number, value: number, radius = R) => [Math.cos(angle(k, n)) * radius * (value / 100), Math.sin(angle(k, n)) * radius * (value / 100)] as const;
const shape = (values: number[]) => values.map((v, k) => `${k ? "L" : "M"}${at(k, values.length, v).map((c) => c.toFixed(1)).join(",")}`).join(" ") + "Z";

export const LEVEL_TONE: Record<MasteryLevel, string> = {
  mastered: "bg-lime text-accent-foreground",
  proficient: "bg-secondary",
  learning: "tone-weak",
  started: "border border-border",
  new: "border border-dashed border-border text-muted-foreground",
};

/** Two lines at the space nearest the middle, so long topic names fit around the chart. */
function splitLabel(name: string) {
  const words = name.split(" ");
  if (name.length <= 12 || words.length < 2) return [name];
  let best = 1;
  for (let i = 2; i < words.length; i++) {
    const gap = (j: number) => Math.abs(words.slice(0, j).join(" ").length - words.slice(j).join(" ").length);
    if (gap(i) < gap(best)) best = i;
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

function lastPracticed(ms: number, now = Date.now()) {
  const day = (t: number) => new Date(t).setHours(0, 0, 0, 0);
  const d = Math.round((day(now) - day(ms)) / 86_400_000);
  return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}

/**
 * Mastery for every topic in one section as a radar, with the same topics as a list of
 * buttons, so the chart is for looking and the list works by keyboard and screen reader.
 */
export function WeaknessRadar({ mastery, initial }: { mastery: TopicMastery[]; initial: Subject }) {
  const reduce = useReducedMotion() === true;
  const [subject, setSubject] = useState<Subject>(initial);
  const [picked, setPicked] = useState<string | null>(null);
  const topics = mastery.filter((m) => m.subject === subject);
  const weakest = topics.filter((t) => t.level !== "new").sort((a, b) => a.score - b.score)[0];
  const active = topics.find((t) => t.topic === picked) ?? weakest ?? topics[0];
  const n = topics.length;
  const values = topics.map((t) => (t.level === "new" ? 0 : t.score));
  const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 120, damping: 18 } as const);

  return (
    <div className="@container grid gap-4">
      <PillTabs label="Section" value={subject} onChange={(s) => { setSubject(s); setPicked(null); }} options={SUBJECTS.map((s) => ({ value: s.id, label: s.label }))} />
      <div className="grid items-center gap-4 @xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <svg viewBox="-196 -142 392 284" className="mx-auto h-auto w-full max-w-md" aria-hidden="true">
          {[25, 50, 75, 100].map((v) => <path key={v} d={shape(Array(n).fill(v))} className="fill-none stroke-border" />)}
          <path d={shape(Array(n).fill(MASTERED_AT))} className="fill-none stroke-lime-strong" strokeWidth={1.5} strokeDasharray="4 4" />
          {topics.map((t, k) => {
            const [x, y] = at(k, n, 100);
            return <line key={t.topic} x1={0} y1={0} x2={x} y2={y} className={t === active ? "stroke-foreground/60" : "stroke-border"} />;
          })}
          <motion.path key={subject} initial={reduce ? false : { d: shape(Array(n).fill(0)) }} animate={{ d: shape(values) }} transition={spring} className="fill-lime/45 stroke-foreground" strokeWidth={2} strokeLinejoin="round" />
          {topics.map((t, k) => {
            if (t.level === "new") return null;
            const [x, y] = at(k, n, t.score);
            return (
              <g key={`${subject}-${t.topic}`} className="cursor-pointer" onClick={() => setPicked(t.topic)}>
                <circle cx={x} cy={y} r={14} className="fill-transparent" />
                <motion.circle initial={reduce ? false : { cx: 0, cy: 0 }} animate={{ cx: x, cy: y }} transition={spring} r={t === active ? 7 : 5} className={cn("stroke-foreground transition-[r]", t.level === "mastered" ? "fill-lime-strong" : t.level === "proficient" ? "fill-foreground" : "fill-card")} strokeWidth={2} />
              </g>
            );
          })}
          {topics.map((t, k) => {
            const [x, y] = at(k, n, 100, R + 12);
            const cos = Math.cos(angle(k, n)), sin = Math.sin(angle(k, n));
            const parts = splitLabel(t.topic);
            const top = sin < -0.2 ? y - (parts.length - 1) * 13 : sin > 0.2 ? y + 10 : y - ((parts.length - 1) * 13) / 2 + 4;
            return (
              <text key={t.topic} x={x} y={top} textAnchor={cos > 0.2 ? "start" : cos < -0.2 ? "end" : "middle"} onClick={() => setPicked(t.topic)} className={cn("cursor-pointer text-[11px]", t === active ? "fill-foreground font-semibold" : t.level === "new" ? "fill-muted-foreground/70" : "fill-muted-foreground")}>
                {parts.map((p, i) => <tspan key={p} x={x} dy={i ? 13 : 0}>{p}</tspan>)}
              </text>
            );
          })}
        </svg>

        <div className="grid gap-3">
          <ul className="grid gap-1" aria-label="Topics">
            {topics.map((t) => (
              <li key={t.topic}>
                <button type="button" aria-pressed={t === active} onClick={() => setPicked(t.topic)} className={cn("grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring", t === active ? "bg-secondary" : "hover:bg-secondary/60")}>
                  <span className="truncate font-medium">{t.topic}</span>
                  <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", LEVEL_TONE[t.level])}>{t.level === "new" ? MASTERY_LABEL.new : `${MASTERY_LABEL[t.level]} ${t.score}`}</span>
                </button>
              </li>
            ))}
          </ul>
          {active && (
            <div className="rounded-2xl border border-border p-4" aria-live="polite">
              <p className="font-semibold">{active.topic}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {active.level === "new" ? "Not started yet." : `${active.right} of ${active.answered} right${masteryNeeds(active) ? ` (${masteryNeeds(active)})` : ""}. Last practiced ${lastPracticed(active.lastAt ?? Date.now())}.`}
              </p>
              <Button asChild size="sm" className="mt-3 rounded-full">
                <Link to="/practice/session" search={{ subject: active.subject, topic: active.topic, difficulty: active.level === "new" ? "mixed" : targetDifficulty(active.score), count: 10, mode: "untimed" }}>Practice {active.topic}</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
