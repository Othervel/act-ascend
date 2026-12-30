import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useId, useState, type FormEvent } from "react";
import { ArrowRight, Send, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Choices, MoreGames, Pencil, StartCard } from "@/components/act/games";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL } from "@/config/app";
import { TYPES } from "@/content/act-types";
import { BAITS } from "@/content/baits";
import { focusOnMount, showOnMount } from "@/hooks/focus";
import { baitChoices, baitCounts, baitLink, checkBait, countBait, gameEvent, keep, newCode, readBait, recall, showNumber, type Bait } from "@/lib/games";
import { breadcrumbs } from "@/lib/seo";
import { play } from "@/lib/sfx";
import { shareIt } from "@/lib/share";

const TITLE = `Set a Trap: make your friend miss an ACT question — ${APP_NAME}`;
const DESCRIPTION = "Pick an ACT-style question, type the wrong answer your friend will fall for, and send it. See how many people your trap catches. Free, no account.";

export const Route = createFileRoute("/set-a-trap")({
  // `t`: a trap somebody set, scrambled so the wrong number can't be read off the link.
  validateSearch: (s: Record<string, unknown>): { t?: string } => (typeof s["t"] === "string" && readBait(s["t"]) ? { t: s["t"] } : {}),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: loaderData?.t ? "Somebody set a trap for you." : "Set a trap for your smartest friend." },
      { property: "og:description", content: loaderData?.t ? "One ACT question. One of the answers was typed in just to get you." : DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og/set-a-trap.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "One of these answers is a trap a friend set for you" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og/set-a-trap.png` },
      { "script:ld+json": breadcrumbs([["Set a Trap", "/set-a-trap"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/set-a-trap` }],
  }),
  component: function SetATrap() {
    const { t } = Route.useSearch();
    const [back, setBack] = useState(false); // They're getting their friend back.
    const bait = t && !back ? readBait(t) : null;
    return (
      <main id="main" className="min-h-screen overflow-x-clip bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-2xl px-5 pb-20 pt-4 sm:pt-10">
          {bait ? <Caught bait={bait} onBack={() => { setBack(true); window.scrollTo({ top: 0 }); }} /> : <Setter back={back} />}
          <MoreGames not="/set-a-trap" />
          <p className="mt-6 text-sm text-muted-foreground">Original questions by {APP_NAME}, not from a real ACT.</p>
        </div>
        <SiteFooter />
      </main>
    );
  },
});

const PINK = TYPES.OOPS.color;

function Setter({ back }: { back: boolean }) {
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState("");
  const [problem, setProblem] = useState("");
  const [mine, setMine] = useState<Bait[]>([]);
  const [set, setSet] = useState<Bait | null>(null);
  const field = useId();
  // Everyone starts on a different question, so a group chat doesn't get the same one ten times.
  useEffect(() => { setMine(recall<Bait[]>("baits:v1") ?? []); setAt(Math.floor(Math.random() * BAITS.length)); }, []);
  const q = BAITS[at]!;

  function submit(e: FormEvent) {
    e.preventDefault();
    const bait = checkBait(q, typed);
    if (typeof bait === "string") return setProblem(bait);
    const made = { q: at, bait, code: newCode() };
    const all = [made, ...mine].slice(0, 20);
    setMine(all);
    keep("baits:v1", all);
    setSet(made);
    setTyped("");
    setProblem("");
    play("pop");
    gameEvent("bait", "play");
  }
  const next = () => { setAt((at + 1) % BAITS.length); setTyped(""); setProblem(""); setSet(null); };
  return (
    <>
      <h1 className="display-wide text-[2.25rem] sm:text-6xl">{back ? "Get them back" : "Set a Trap"}</h1>
      <p className="mt-3 text-muted-foreground">Type the wrong answer your friend will fall for. They get the question. You find out if it worked.</p>
      {set ? <TrapSet bait={set} again={next} /> : (
        <section aria-label="Your trap" className="animate-rise mt-6 rounded-3xl bg-card p-5 sm:p-8">
          <p className="text-xl font-semibold leading-snug sm:text-2xl">{q.question}</p>
          <p className="mt-4 rounded-2xl bg-lime px-4 py-3 text-accent-foreground"><span className="font-bold">Right answer: {showNumber(q, q.answer)}</span><span className="mt-1 block text-sm">{q.how}</span></p>
          <form onSubmit={submit} className="mt-5" noValidate>
            <label htmlFor={field} className="font-semibold">What wrong number will they fall for?</label>
            <div className="mt-2 flex items-center gap-2 text-2xl font-bold">
              {q.pre && <span>{q.pre}</span>}
              <Input id={field} value={typed} onChange={(e) => { setTyped(e.target.value); setProblem(""); }} inputMode="decimal" autoComplete="off" maxLength={9} aria-invalid={Boolean(problem)} aria-describedby={`${field}-help`} className="h-14 w-36 rounded-2xl text-center text-2xl font-bold md:text-2xl" />
              {q.post && <span>{q.post}</span>}
            </div>
            <p id={`${field}-help`} role="status" className={problem ? "mt-2 text-sm font-medium text-destructive" : "mt-2 text-sm text-muted-foreground"}>{problem || "Best trap: what you'd get if you skipped a step."}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button type="submit" size="lg" className="h-14 rounded-full px-7 text-base max-sm:w-full">Set the trap<ArrowRight /></Button>
              <Button type="button" size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base max-sm:w-full" onClick={next}><Shuffle />Another question</Button>
            </div>
          </form>
        </section>
      )}
      <MyTraps list={mine} />
    </>
  );
}

function TrapSet({ bait, again }: { bait: Bait; again: () => void }) {
  const q = BAITS[bait.q]!, lure = q.lures[String(bait.bait)];
  return (
    <section className="animate-rise mt-6 rounded-3xl p-6 text-[#141414] sm:p-8" style={{ background: PINK }}>
      <Pencil pose="up" className="w-28" />
      <h2 ref={focusOnMount} tabIndex={-1} className="display-wide mt-2 text-4xl outline-none">{lure ? "Oh, that's evil." : "Trap set."}</h2>
      <p className="mt-2 text-lg">{lure ? `${showNumber(q, bait.bait)} is one people really fall for. ${lure}` : `The bait is ${showNumber(q, bait.bait)}. Now send it to the friend who thinks they're good at math.`}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button size="lg" className="h-14 rounded-full bg-[#141414] px-7 text-base text-white hover:bg-black max-sm:w-full" onClick={() => send(bait)}><Send />Send it</Button>
        <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base text-[#141414] hover:bg-black/10 max-sm:w-full" onClick={again}>Set another</Button>
      </div>
    </section>
  );
}
const send = (bait: Bait) => void shareIt("I made this one just for you. Don't fall for it.", baitLink(bait)).then((ok) => { if (ok) gameEvent("bait", "share"); });

/** The traps set in this browser, and how each one is doing. */
function MyTraps({ list }: { list: Bait[] }) {
  const [counts, setCounts] = useState<Map<string, { tries: number; caught: number }>>(new Map());
  const codes = list.map((b) => b.code).join();
  useEffect(() => {
    if (!codes) return;
    const look = () => { if (document.visibilityState === "visible") void baitCounts(codes.split(",")).then((rows) => { if (rows) setCounts(new Map(rows.map((r) => [r.code, r]))); }); };
    look();
    document.addEventListener("visibilitychange", look);
    return () => document.removeEventListener("visibilitychange", look);
  }, [codes]);
  if (!list.length) return null;
  return (
    <section aria-labelledby="my-traps" className="animate-rise mt-4 rounded-3xl bg-card p-5 sm:p-8">
      <h2 id="my-traps" className="font-semibold">Your traps</h2>
      <ul className="mt-3 grid grid-cols-1 gap-2">
        {list.map((b) => {
          const q = BAITS[b.q], n = counts.get(b.code);
          return q && (
            <li key={b.code} className="flex items-center gap-3 rounded-2xl bg-secondary py-3 pl-4 pr-2">
              <div className="min-w-0 flex-1"><p className="font-semibold">{n?.tries ? `Caught ${n.caught} of ${n.tries}` : "Nobody's tried it yet"}</p><p className="truncate text-sm text-muted-foreground">{showNumber(q, b.bait)} · {q.question}</p></div>
              <Button size="icon" variant="ghost" aria-label={`Send the ${showNumber(q, b.bait)} trap again`} className="h-11 w-11 shrink-0 rounded-full" onClick={() => send(b)}><Send /></Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** What the friend sees. */
function Caught({ bait, onBack }: { bait: Bait; onBack: () => void }) {
  const q = BAITS[bait.q]!, options = baitChoices(q, bait.bait);
  const key = `bait:v1:${bait.code}`;
  const [pick, setPick] = useState<number | null>(null);
  const [fresh, setFresh] = useState(false);
  useEffect(() => { gameEvent("bait", "visit"); const old = recall<number>(key); if (old !== null && old >= 0 && old < 4) setPick(old); }, [key]);
  const chosen = pick === null ? null : options[pick]!;
  const out = chosen === q.answer, got = chosen === bait.bait;
  function choose(k: number) {
    setPick(k);
    setFresh(true);
    keep(key, k);
    play(options[k] === q.answer ? "combo" : "wrong");
    void countBait(bait.code, options[k] === bait.bait);
  }
  return (
    <>
      <h1 className="display-wide text-[2.25rem] sm:text-6xl">Somebody set a trap for you</h1>
      <p className="mt-3 text-muted-foreground">One of these answers was typed in by a friend, just to get you.</p>
      <section aria-label="The question" className="mt-6 rounded-3xl bg-card p-5 sm:p-8">
        <p className="text-xl font-semibold leading-snug sm:text-2xl">{q.question}</p>
        <Choices choices={options.map((n) => showNumber(q, n))} pick={pick} right={options.indexOf(q.answer)} trap={options.indexOf(bait.bait)} fresh={fresh} onPick={choose} />
      </section>
      {chosen !== null && (
        <>
          <section ref={fresh ? showOnMount : undefined} className="animate-rise mt-4 rounded-3xl p-6 text-[#141414] sm:p-8" style={{ background: out ? TYPES.CCCC.color : PINK }}>
            <Pencil pose={out ? "up" : got ? "OOPS" : "WAIT"} className="w-28" />
            <h2 ref={fresh ? focusOnMount : undefined} tabIndex={-1} className="display-wide mt-2 text-4xl outline-none">{out ? "You dodged it." : got ? "Got you." : "Wrong, but not their trap."}</h2>
            <p className="mt-2 text-lg">{got ? `They typed ${showNumber(q, bait.bait)} just for you. ${q.lures[String(bait.bait)] ?? ""}` : `The bait was ${showNumber(q, bait.bait)}.`}</p>
            <Button size="lg" className="mt-5 h-14 rounded-full bg-[#141414] px-7 text-base text-white hover:bg-black max-sm:w-full" onClick={onBack}>{got ? "Get them back" : "Set one for them"}<ArrowRight /></Button>
          </section>
          <section className="animate-rise mt-4 rounded-3xl bg-card p-6 sm:p-8"><h2 className="font-semibold">How to get it right</h2><p className="mt-1">{q.how}</p></section>
          <StartCard onStart={() => gameEvent("bait", "start")} />
        </>
      )}
    </>
  );
}
