import { useState } from "react";
import { PillTabs } from "@/components/act/ui";
import { MIN_FOR_ESTIMATE, type estimateHistory } from "@/lib/learning";
import { SUBJECTS, subjectLabel, type Subject } from "@/config/app";
import { cn } from "@/lib/utils";

type Series = "composite" | Subject;

/** Weekly practice estimates as a line inside its likely range, one score at a time. */
export function EstimateTrend({ history, goal }: { history: ReturnType<typeof estimateHistory>; goal: number | null }) {
  const [series, setSeries] = useState<Series>("composite");
  const points = history.map((h) => ({ end: h.end, v: series === "composite" ? h.composite : (h.sections.find((s) => s.subject === series) ?? null) }));
  const have = points.flatMap((p, i) => (p.v ? [{ i, end: p.end, v: p.v }] : []));
  const name = series === "composite" ? "composite" : subjectLabel(series);
  const g = series === "composite" ? goal : null;
  const lo = Math.max(1, Math.min(...have.map((p) => p.v.low), g ?? 36) - 1);
  const hi = Math.min(36, Math.max(...have.map((p) => p.v.high), g ?? 1) + 1);
  // Percent positions: text and dots stay HTML so they don't stretch with the chart.
  const x = (i: number) => ((i + 0.5) * 100) / points.length;
  const y = (s: number) => 14 + ((hi - s) / Math.max(1, hi - lo)) * 80;
  const date = (t: number) => new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <div className="grid gap-4">
      <PillTabs label="Score to show" value={series} onChange={setSeries} options={[{ value: "composite", label: "Composite" }, ...SUBJECTS.map((s) => ({ value: s.id, label: s.label }))]} />
      {have.length === 0 ? (
        <p className="py-6 text-sm text-muted-foreground">
          {series === "composite" ? `No composite estimate yet. It needs ${MIN_FOR_ESTIMATE} different questions each in English, Math and Reading.` : `No ${name} estimate yet. It needs ${MIN_FOR_ESTIMATE} different ${name} questions.`}
        </p>
      ) : (
        <figure>
          <div role="img" aria-label={`Estimated ${name} by week: ${have.map((p) => `${date(p.end)}, ${p.v.score}`).join("; ")}`} className="relative h-48">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              {g !== null && <line x1="0" x2="100" y1={y(g)} y2={y(g)} className="stroke-muted-foreground/60" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />}
              {have.length > 1 && (
                <>
                  <polygon points={[...have.map((p) => `${x(p.i)},${y(p.v.high)}`), ...[...have].reverse().map((p) => `${x(p.i)},${y(p.v.low)}`)].join(" ")} className="fill-lime/45" />
                  <polyline points={have.map((p) => `${x(p.i)},${y(p.v.score)}`).join(" ")} className="fill-none stroke-foreground" strokeWidth={2.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </>
              )}
            </svg>
            {g !== null && <span className="absolute right-0 -translate-y-full pb-0.5 text-xs text-muted-foreground" style={{ top: `${y(g)}%` }}>Goal {g}</span>}
            {have.map((p) => (
              <span key={p.i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x(p.i)}%`, top: `${y(p.v.score)}%` }}>
                <span className="block h-3 w-3 rounded-full border-2 border-foreground bg-card" />
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-semibold tabular-nums">{p.v.score}</span>
              </span>
            ))}
          </div>
          <ol aria-hidden="true" className="mt-2 grid text-center text-xs text-muted-foreground" style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}>
            {points.map((p, i) => <li key={p.end} className={cn("whitespace-nowrap", (points.length - 1 - i) % 2 === 1 && "max-sm:invisible")}>{date(p.end)}</li>)}
          </ol>
          {have.length === 1 && <figcaption className="mt-3 text-sm text-muted-foreground">One week so far. The line starts after another week of practice.</figcaption>}
        </figure>
      )}
    </div>
  );
}
