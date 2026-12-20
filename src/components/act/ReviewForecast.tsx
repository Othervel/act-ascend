import { cn } from "@/lib/utils";

/** Bars for the reviews falling due on each coming day, from reviewForecast. Today includes anything overdue. */
export function ReviewForecast({ forecast }: { forecast: { date: number; count: number }[] }) {
  const max = Math.max(1, ...forecast.map((x) => x.count));
  return (
    <ol className="grid grid-cols-7 items-end gap-1.5" aria-label="Reviews due each day">
      {forecast.map((d, k) => {
        const day = new Date(d.date);
        return (
          <li key={d.date} className="grid justify-items-center gap-1" aria-label={`${k === 0 ? "Today" : day.toLocaleDateString("en-US", { weekday: "long" })}: ${d.count}`}>
            <span className="text-xs tabular-nums text-muted-foreground">{d.count || ""}</span>
            <span className="flex h-20 w-full items-end justify-center">
              <span className={cn("animate-grow-y w-full max-w-8 origin-bottom rounded-md", d.count === 0 ? "bg-border" : k === 0 ? "bg-lime-strong" : "bg-foreground/80")} style={{ height: d.count ? `${(d.count / max) * 100}%` : "3px" }} />
            </span>
            <span className={cn("text-xs", k === 0 ? "font-semibold" : "text-muted-foreground")}>{k === 0 ? "Today" : day.toLocaleDateString("en-US", { weekday: "narrow" })}</span>
          </li>
        );
      })}
    </ol>
  );
}
