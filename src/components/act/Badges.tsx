import { useEffect, useState } from "react";
import { AlarmClockCheck, Award, BookCheck, BookOpen, CalendarCheck, CalendarHeart, CalendarRange, Crosshair, Dumbbell, Flame, FlaskConical, Footprints, Gauge, Grid2x2Check, HandHeart, History, Medal, Mountain, PenLine, PieChart, Repeat, Rocket, RotateCcw, ShieldCheck, Sigma, Sparkles, Stethoscope, Sun, Timer, TrendingUp, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/act/ui";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { closestBadge, type Badge, type BadgeId } from "@/lib/badges";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";
import { cn } from "@/lib/utils";

export const ICON: Record<BadgeId, LucideIcon> = {
  first: Footprints, fifty: Sparkles, hundred: Medal, "five-hundred": Rocket, "streak-3": Flame, "streak-7": CalendarCheck, steady: CalendarRange, sharpshooter: Crosshair,
  "heavy-lifter": Dumbbell, comeback: RotateCcw, reviewer: History, calibrated: Gauge, "well-rounded": PieChart, rising: TrendingUp, diagnosed: Stethoscope, "test-runner": Timer, "topic-master": BookCheck, helper: HandHeart, thousand: Mountain, "streak-30": ShieldCheck,
  daily: Award, "daily-3": Repeat, "daily-7": AlarmClockCheck, "daily-30": CalendarHeart, "daily-four": Grid2x2Check, "daily-right": Sun, "daily-english": PenLine, "daily-math": Sigma, "daily-reading": BookOpen, "daily-science": FlaskConical,
};
const SEEN_KEY = "act-ascend:badges-seen:v1";

export function Badges({ list }: { list: Badge[] }) {
  const [fresh, setFresh] = useState<BadgeId[]>([]);
  const earned = list.filter((b) => b.earned);
  const next = closestBadge(list);

  // Badges earned since this device last looked pop in once. Stored after hydration only.
  useEffect(() => {
    let seen: string[] = [];
    try { seen = JSON.parse(readWelcomePreference(SEEN_KEY) ?? "[]") as string[]; } catch { /* Treat as none seen. */ }
    const now = earned.map((b) => b.id).filter((id) => !seen.includes(id));
    if (now.length === 0) return;
    setFresh(now);
    writeWelcomePreference(SEEN_KEY, JSON.stringify([...seen, ...now]));
    if (seen.length > 0 || now.length < earned.length) {
      if (now.length > 2) toast.success(`${now.length} new badges earned`);
      else for (const id of now) toast.success(`Badge earned: ${list.find((b) => b.id === id)?.title}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- check when the earned set changes
  }, [earned.map((b) => b.id).join()]);

  return (
    <Panel>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Badges</h2>
        <span className="text-sm text-muted-foreground">{earned.length} of {list.length} earned</span>
      </div>
      {next && <p className="mt-1 text-sm text-muted-foreground">Closest: <span className="font-semibold text-foreground">{next.title}</span>. {next.body}{next.need > 1 && ` (${next.have} of ${next.need})`}.</p>}
      {[{ title: "Practice", items: list.filter((b) => !b.daily) }, { title: "Daily questions", items: list.filter((b) => b.daily) }].map(({ title, items }) => (
        <div key={title} className="mt-6">
          <h3 className="mb-3 text-sm font-semibold">{title}</h3>
          <ul className="grid grid-cols-3 gap-3 min-[420px]:grid-cols-4 sm:grid-cols-6 lg:grid-cols-10">
            {items.map((b, k) => {
              const Icon = ICON[b.id];
              return (
                <li key={b.id}>
                  <Popover>
                    <PopoverTrigger className="group flex w-full flex-col items-center gap-1.5 rounded-2xl p-1 text-center outline-ring focus-visible:outline-2">
                      <span
                        style={fresh.includes(b.id) ? { animationDelay: `${k * 80}ms` } : undefined}
                        className={cn("relative flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:-rotate-6 group-hover:scale-110 group-data-[state=open]:-rotate-6 group-data-[state=open]:scale-110 motion-reduce:transition-none", b.earned ? "bg-lime text-accent-foreground shadow-sm" : "bg-secondary text-muted-foreground/50", fresh.includes(b.id) && "animate-pop-in")}
                      >
                        <Icon className="h-6 w-6" />
                        {!b.earned && b.need > 1 && <span className="absolute inset-x-2 bottom-1.5 h-1 overflow-hidden rounded-full bg-muted-foreground/15"><span className="block h-full rounded-full bg-muted-foreground/50" style={{ width: `${(b.have / b.need) * 100}%` }} /></span>}
                      </span>
                      <span className={cn("text-xs font-medium leading-tight", !b.earned && "text-muted-foreground")}>{b.title}</span>
                      <span className="sr-only">{b.earned ? "Earned" : "Not earned yet"}</span>
                    </PopoverTrigger>
                    <PopoverContent className="w-60 rounded-2xl p-4 text-sm">
                      <p className="font-semibold">{b.title}</p>
                      <p className="mt-1 text-muted-foreground">{b.body}</p>
                      {b.earned ? (
                        <p className="mt-3 inline-flex rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">Earned</p>
                      ) : b.need > 1 ? (
                        <div className="mt-3">
                          <div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary dark:bg-lime" style={{ width: `${(b.have / b.need) * 100}%` }} /></div>
                          <p className="mt-1.5 text-xs text-muted-foreground">{b.have} of {b.need}</p>
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-muted-foreground">Not earned yet</p>
                      )}
                    </PopoverContent>
                  </Popover>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </Panel>
  );
}
