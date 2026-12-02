import { useEffect, useState } from "react";
import { Award, BookCheck, CalendarCheck, Crosshair, Flame, Footprints, Medal, Rocket, Sparkles, Stethoscope, Timer, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/act/ui";
import type { Badge, BadgeId } from "@/lib/badges";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";
import { cn } from "@/lib/utils";

const ICON: Record<BadgeId, LucideIcon> = { first: Footprints, fifty: Sparkles, hundred: Medal, "five-hundred": Rocket, "streak-3": Flame, "streak-7": CalendarCheck, sharpshooter: Crosshair, diagnosed: Stethoscope, "test-runner": Timer, "topic-master": BookCheck, daily: Award };
const SEEN_KEY = "act-ascend:badges-seen:v1";

export function Badges({ list }: { list: Badge[] }) {
  const [fresh, setFresh] = useState<BadgeId[]>([]);
  const earned = list.filter((b) => b.earned);

  // Badges earned since this device last looked pop in once. Stored after hydration only.
  useEffect(() => {
    let seen: string[] = [];
    try { seen = JSON.parse(readWelcomePreference(SEEN_KEY) ?? "[]") as string[]; } catch { /* Treat as none seen. */ }
    const now = earned.map((b) => b.id).filter((id) => !seen.includes(id));
    if (now.length === 0) return;
    setFresh(now);
    writeWelcomePreference(SEEN_KEY, JSON.stringify([...seen, ...now]));
    if (seen.length > 0 || now.length < earned.length) for (const id of now) toast.success(`Badge earned: ${list.find((b) => b.id === id)?.title}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- check when the earned set changes
  }, [earned.map((b) => b.id).join()]);

  return (
    <Panel>
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Badges</h2>
        <span className="text-sm text-muted-foreground">{earned.length} of {list.length} earned</span>
      </div>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11">
        {list.map((b, k) => {
          const Icon = ICON[b.id];
          return (
            <li key={b.id} title={`${b.title}: ${b.body}`} className="flex flex-col items-center gap-1.5 text-center">
              <span
                style={fresh.includes(b.id) ? { animationDelay: `${k * 80}ms` } : undefined}
                className={cn("relative flex h-14 w-14 items-center justify-center rounded-2xl transition-transform hover:-rotate-6 hover:scale-110", b.earned ? "bg-lime text-accent-foreground shadow-sm" : "bg-secondary text-muted-foreground/50", fresh.includes(b.id) && "animate-pop-in")}
              >
                <Icon className="h-6 w-6" />
                {!b.earned && b.need > 1 && <span className="absolute inset-x-2 bottom-1.5 h-1 overflow-hidden rounded-full bg-muted-foreground/15"><span className="block h-full rounded-full bg-muted-foreground/50" style={{ width: `${(b.have / b.need) * 100}%` }} /></span>}
              </span>
              <span className={cn("text-xs font-medium leading-tight", !b.earned && "text-muted-foreground")}>{b.title}</span>
              <span className="sr-only">{b.earned ? "Earned" : `${b.body}. Progress ${b.have} of ${b.need}`}</span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
