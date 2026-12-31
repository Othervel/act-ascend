import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TYPES } from "@/content/act-types";
import { useAuth } from "@/hooks/use-auth";
import { pencil, type Pose } from "@/lib/pencil";
import { sparkOnMount } from "@/lib/spark";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D"];
export const SKY = "#bfe3ff";

/** The answer buttons for the public games. `right` gives the answer away, so leave it out until they've earned it. */
export function Choices({ choices, pick, right, trap, fresh, onPick }: { choices: readonly string[]; pick: number | null; right?: number | undefined; trap?: number | undefined; fresh?: boolean; onPick: (k: number) => void }) {
  const done = pick !== null;
  return (
    <ul className="mt-5 grid gap-2">
      {choices.map((ch, k) => {
        const good = done && k === right, wrong = done && k === pick && !good;
        return (
          <li key={ch}>
            <button type="button" disabled={done} aria-pressed={pick === k} onClick={() => onPick(k)} className={cn("relative flex min-h-14 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-lg transition-[background-color,transform] active:scale-[0.99] motion-reduce:active:scale-100", good ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : "bg-secondary", !done && "hover:bg-border", fresh && wrong && "animate-shake", fresh && good && "animate-pop")}>
              <span className="font-bold">{LETTERS[k]}</span><span className="min-w-0">{ch}</span>
              {good && <Check ref={fresh && k === pick ? sparkOnMount : undefined} aria-label="Correct answer" className="ml-auto h-5 w-5 shrink-0" />}
              {wrong && <X aria-label="Your answer" className="ml-auto h-5 w-5 shrink-0 text-destructive" />}
              {done && right !== undefined && k === trap && !wrong && <span className="ml-auto shrink-0 rounded-full border border-current px-2 py-0.5 text-xs font-semibold">The trap</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export const Pencil = ({ pose, body, className }: { pose: Pose; body?: string; className?: string }) => <img src={pencil(pose, body)} alt="" width={480} height={540} draggable={false} className={cn("h-auto select-none", className)} />;

/** Where a game hands a visitor over to the real thing. Students who are signed in already have it. */
export function StartCard({ title = "Which traps get you?", body = "The free quick check finds them and gives you an estimated ACT score.", onStart }: { title?: string; body?: string; onStart: () => void }) {
  const { user } = useAuth();
  if (user) return null;
  return (
    <section className="animate-rise mt-4 rounded-3xl bg-lime p-6 text-accent-foreground sm:p-8">
      <h2 className="display-wide text-2xl sm:text-3xl">{title}</h2>
      <p className="mt-2">{body}</p>
      <Button asChild size="lg" className="mt-5 h-12 rounded-full px-6 text-base"><Link to="/auth" search={{ mode: "signup" }} onClick={onStart}>Take the free quick check<ArrowRight /></Link></Button>
    </section>
  );
}

export const GAMES = [
  { to: "/climb", name: "The Climb", line: "30 traps. Get one wrong and you slip until a friend pulls you up.", pose: "hold", color: SKY },
  { to: "/type", name: "What's your ACT type?", line: "8 questions, 2 minutes, one brutally honest answer.", pose: "HMMM", color: TYPES.HMMM.color },
  { to: "/set-a-trap", name: "Set a Trap", line: "Pick the wrong answer your friend will fall for. See who you catch.", pose: "OOPS", color: TYPES.OOPS.color },
  { to: "/unofficial", name: "The Unofficial ACT", line: "36 confessions. No math. Worst score wins.", pose: "CCCC", color: TYPES.CCCC.color },
  { to: "/trap", name: "Trap of the Day", line: "One sneaky question a day, the same one for everybody.", pose: "WAIT", color: TYPES.WAIT.color },
] as const satisfies readonly { to: string; name: string; line: string; pose: Pose; color: string }[];

export function GameList({ games = GAMES, big }: { games?: readonly (typeof GAMES)[number][]; big?: boolean }) {
  return (
    <ul className={cn("grid gap-3", big ? "sm:grid-cols-2" : "grid-cols-2")}>
      {games.map((g) => (
        <li key={g.to}>
          <Link to={g.to} style={{ background: g.color }} className={cn("group flex h-full overflow-hidden rounded-3xl text-[#141414] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:hover:translate-y-0", big ? "items-center gap-2 p-5" : "flex-col p-4")}>
            <Pencil pose={g.pose} className={cn("origin-bottom transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none", big ? "w-28 shrink-0 sm:w-32" : "mx-auto w-20")} />
            <span className={cn(!big && "mt-2")}><span className={cn("block font-bold leading-tight", big && "display-wide text-2xl")}>{g.name}</span>{big && <span className="mt-2 block">{g.line}</span>}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The other games, at the end of each one. */
export const MoreGames = ({ not }: { not: (typeof GAMES)[number]["to"] }) => (
  <section aria-labelledby="more-games" className="mt-10">
    <h2 id="more-games" className="display-wide mb-4 text-2xl">More to play</h2>
    <GameList games={GAMES.filter((g) => g.to !== not)} />
  </section>
);
