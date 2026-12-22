import { cn } from "@/lib/utils";

/** Rounded pill bars: black track with lime fill = accuracy. Dashed outline for inactive days. */
export function PillBarChart({ data }: { data: { label: string; count: number; accuracy: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <div className="flex h-52 items-end justify-between gap-2 sm:gap-4">
      {data.map((d, k) => {
        const h = d.count === 0 ? 100 : Math.max(18, (d.count / max) * 100);
        return (
          <div key={d.label} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="relative flex w-full max-w-12 flex-1 items-end">
              {d.count > 0 && (
                // Wider than a bar, so the outer bars line theirs up with the chart's edge instead of spilling off a phone.
                <span className={cn("pointer-events-none absolute -top-9 translate-y-1 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground opacity-0 transition-[opacity,translate] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none", k < 2 ? "left-0" : k >= data.length - 2 ? "right-0" : "left-1/2 -translate-x-1/2")}>
                  {d.count} done, {d.accuracy}% right
                </span>
              )}
              <div
                tabIndex={0}
                role="img"
                aria-label={`${d.label}: ${d.count} questions, ${d.accuracy}% accuracy`}
                style={{ height: `${h}%` }}
                className={cn(
                  "animate-grow-y relative w-full overflow-hidden rounded-full outline-ring focus-visible:outline-2",
                  d.count === 0 ? "border-2 border-dashed border-muted-foreground/40" : "bg-primary dark:bg-secondary",
                )}
              >
                {d.count > 0 && <div className="absolute inset-x-1 bottom-1 rounded-full bg-lime" style={{ height: `calc(${d.accuracy}% - 0.5rem)`, minHeight: d.accuracy > 0 ? "0.75rem" : 0 }} />}
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}
