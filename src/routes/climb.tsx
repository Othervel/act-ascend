import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Dumbbell, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Choices, MoreGames, Pencil, SKY, StartCard } from "@/components/act/games";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL, subjectLabel } from "@/config/app";
import { LEDGES } from "@/content/climb";
import { TRAPS, type Trap } from "@/content/traps";
import { bringUp, focusOnMount } from "@/hooks/focus";
import { confetti } from "@/lib/confetti";
import { countStep, gameEvent, isCode, keep, moveChain, newCode, recall, chainLink, savedClimb, seeChain, type Climb, type Chain } from "@/lib/games";
import { BODIES } from "@/lib/pencil";
import { breadcrumbs } from "@/lib/seo";
import { play } from "@/lib/sfx";
import { shareIt } from "@/lib/share";
import { cn } from "@/lib/utils";

const TOP = LEDGES.length;
/** Right answers it takes to climb back without a friend. */
const ALONE = 5;
const TITLE = `The Climb: 30 ACT traps to the top — ${APP_NAME}`;
const DESCRIPTION = "30 ACT-style traps that get harder as you go. Get one wrong and you slip until a friend beats it and pulls you up. Free, no account.";

export const Route = createFileRoute("/climb")({
  // `r`: the chain of friends this link belongs to. `l`: the ledge they fell from. `up`: set on the link a friend sends back after beating it.
  validateSearch: (s: Record<string, unknown>): { r?: string; l?: number; up?: 1 } => {
    const l = Number(s["l"]);
    return isCode(s["r"]) && Number.isInteger(l) && l >= 1 && l <= TOP ? { r: s["r"], l, ...(s["up"] === 1 ? { up: 1 as const } : {}) } : {};
  },
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => deps,
  head: ({ loaderData: d }) => {
    const title = d?.up ? "You've been pulled up." : d?.l ? `I slipped on ledge ${d.l}. Pull me up?` : "30 ACT traps. How high can you climb?";
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: title },
        { property: "og:description", content: d?.l && !d.up ? "Get this ACT question right and they're back up. Get it wrong and you slip too." : DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:image", content: `${SITE_URL}/og/climb.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Three pencils holding on to each other off the edge of a ledge" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${SITE_URL}/og/climb.png` },
        { "script:ld+json": breadcrumbs([["The Climb", "/climb"]]) },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/climb` }],
    };
  },
  component: ClimbPage,
});

const people = (n: number) => `${n} ${n === 1 ? "person" : "people"}`;

function ClimbPage() {
  const { r, l, up } = Route.useSearch();
  const [me, setMe] = useState<Climb | null>(null); // Null until this browser's own climb is read.
  const [own, setOwn] = useState(false); // They opened the link to their own chain, so it stays their climb after they get up.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- only on arrival
  useEffect(() => { const c = savedClimb(); setMe(c); setOwn(c.chain?.code === r); }, []);
  const save = (c: Climb) => { setMe(c); keep("climb:v1", c); };
  const friend = r && l && !own ? { chain: r, ledge: l } : null;
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-5 pb-20 pt-4 sm:pt-10">
        <h1 className="display-wide text-[2.25rem] sm:text-6xl">The Climb</h1>
        <p className="mt-3 text-muted-foreground">30 traps. Get one wrong and you slip until a friend pulls you up.</p>
        <div id="game" className="scroll-mt-3 pt-6">
          {!me ? <div className="h-[34rem] rounded-3xl bg-card" /> : friend ? <FriendChain key={friend.chain} {...friend} sentUp={up === 1} /> : <MyClimb me={me} save={save} sentUp={up === 1 && r === me.chain?.code} />}
        </div>
        <MoreGames not="/climb" />
        <p className="mt-6 text-sm text-muted-foreground">Original questions by {APP_NAME}, not from a real ACT.</p>
      </div>
      <SiteFooter />
    </main>
  );
}

// ---------------------------------------------------------------- your own climb

function MyClimb({ me, save, sentUp }: { me: Climb; save: (c: Climb) => void; sentUp: boolean }) {
  const [last, setLast] = useState<{ ledge: number; pick: number | null; note: string } | null>(null); // The ledge just passed, until they tap on.
  const [pct, setPct] = useState<number | null>(null);
  const [alone, setAlone] = useState(false);
  const [chain] = useChain(me.chain?.code);
  const saved = Boolean(me.chain && (sentUp || chain?.saved));

  function choose(pick: number) {
    const right = pick === LEDGES[me.at]!.answer;
    gameEvent("climb", "play");
    setPct(null);
    void countStep(me.at + 1, !right).then(setPct);
    play(right ? "combo" : "wrong");
    bringUp("game");
    if (right) return passed(pick, "Right.");
    const code = newCode();
    save({ at: me.at, falls: me.falls + 1, chain: { code, pick } });
    void moveChain(code, "fell");
  }
  function passed(pick: number | null, note: string) {
    setLast({ ledge: me.at, pick, note });
    setAlone(false);
    bringUp("game");
    save({ at: me.at + 1, falls: me.falls });
    if (me.at + 1 === TOP) { play("fanfare"); confetti(); }
  }

  if (me.chain && !last) {
    const ledge = me.at + 1;
    if (alone && !saved) return <ClimbAlone onUp={() => { void moveChain(me.chain!.code, "left"); play("fanfare"); passed(null, "You climbed back up."); }} onBack={() => { setAlone(false); bringUp("game"); }} />;
    return (<>
      <Slipped count={chain?.people ?? 1} saved={saved} title={saved ? "Somebody pulled you up!" : "You slipped."}>
        {saved ? (
          <Button size="lg" className="mt-5 h-14 rounded-full px-7 text-base max-sm:w-full" onClick={() => { play("fanfare"); confetti(); passed(null, "You're back up."); }}>Climb up<ArrowRight /></Button>
        ) : (
          <>
            <p className="mt-2 text-lg">You fell for the trap on ledge {ledge}.{pct !== null && ` So did ${pct}% of climbers.`} A friend has to beat it to pull you up.{(chain?.people ?? 1) > 1 && ` ${chain!.people} of you are holding on now.`}</p>
            <CallFriend code={me.chain.code} ledge={ledge} count={chain?.people ?? 1} />
            <Button size="lg" variant="ghost" className="mt-2 h-12 rounded-full px-5 text-base max-sm:w-full" onClick={() => { setAlone(true); bringUp("game"); }}><Dumbbell />Climb back alone: {ALONE} right</Button>
            <p className="mt-3 text-sm opacity-70">You'll see the right answer once you're up.</p>
          </>
        )}
      </Slipped>
      {!saved && <StartCard title="While you hold on" body="The free quick check gives you an estimated ACT score and finds your weak spots." onStart={() => gameEvent("climb", "start")} />}
    </>);
  }
  const t = LEDGES[last?.ledge ?? me.at];
  const top = me.at === TOP;
  return (
    <>
      <Mountain at={me.at} falls={me.falls} />
      {top && <Summit falls={me.falls} again={() => { setLast(null); save({ at: 0, falls: 0 }); bringUp("game"); }} />}
      {t && (
        <section key={t.question} aria-label={last ? "The ledge you just climbed" : `Ledge ${me.at + 1}`} className="animate-rise mt-4 rounded-3xl bg-card p-5 sm:p-8">
          {last && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 ref={focusOnMount} tabIndex={-1} className="display-wide text-3xl outline-none">{last.note}</h2>
              {!top && <Button size="lg" className="h-12 rounded-full px-6 text-base" onClick={() => { setLast(null); bringUp("game"); }}>Next ledge<ArrowRight /></Button>}
            </div>
          )}
          <p className="text-sm font-semibold text-muted-foreground">Ledge {(last?.ledge ?? me.at) + 1} · {subjectLabel(t.subject)}</p>
          <p className="mt-2 text-xl font-semibold leading-snug sm:text-2xl">{t.question}</p>
          <Choices choices={t.choices} pick={last ? last.pick ?? -1 : null} right={last ? t.answer : undefined} trap={t.trap} fresh={last !== null} onPick={choose} />
          {last && <Explained t={t} />}
        </section>
      )}
      {top && <StartCard onStart={() => gameEvent("climb", "start")} />}
    </>
  );
}

const Explained = ({ t }: { t: Trap }) => (
  <div className="mt-5 grid gap-3">
    <p>{t.how}</p>
    <p className="text-muted-foreground"><span className="font-semibold">The trap:</span> {t.why}</p>
  </div>
);

function Summit({ falls, again }: { falls: number; again: () => void }) {
  const text = falls ? `I climbed all 30 ACT traps and only fell ${falls} time${falls === 1 ? "" : "s"}. Beat that:` : "I climbed all 30 ACT traps without falling once. Beat that:";
  return (
    <section className="animate-rise mt-4 rounded-3xl p-6 text-[#141414] sm:p-8" style={{ background: SKY }}>
      <Pencil pose="BOSS" className="w-32" />
      <h2 className="display-wide mt-3 text-4xl">You're at the top.</h2>
      <p className="mt-2 text-lg">30 ledges, {falls === 0 ? "no falls" : `${falls} fall${falls === 1 ? "" : "s"}`}.</p>
      <Button size="lg" className="mt-5 h-14 rounded-full bg-[#141414] px-7 text-base text-white hover:bg-black max-sm:w-full" onClick={() => void shareIt(text, `${SITE_URL}/climb`).then((ok) => { if (ok) gameEvent("climb", "share"); })}><Send />Rub it in</Button>
      <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base text-[#141414] hover:bg-black/10 max-sm:w-full" onClick={again}>Climb again</Button>
    </section>
  );
}

/** The slow way back: right answers from the Trap of the Day pile. A miss costs nothing. */
function ClimbAlone({ onUp, onBack }: { onUp: () => void; onBack: () => void }) {
  const [order] = useState(() => TRAPS.map((_, k) => [Math.random(), k] as const).sort((a, b) => a[0] - b[0]).map(([, k]) => k));
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const t = TRAPS[order[at % order.length]!]!;
  return (
    <section aria-label="Climb back alone" className="animate-rise rounded-3xl bg-card p-5 sm:p-8">
      <h2 ref={focusOnMount} tabIndex={-1} className="display-wide text-3xl outline-none">Climb back alone</h2>
      <p className="mt-2 text-muted-foreground" role="status">{right} of {ALONE} right</p>
      <div aria-hidden="true" className="mt-3 flex gap-2">{Array.from({ length: ALONE }, (_, k) => <span key={k} className={cn("h-3 flex-1 rounded-full transition-colors duration-300", k < right ? "bg-lime" : "bg-secondary")} />)}</div>
      <p className="mt-6 text-xl font-semibold leading-snug">{t.question}</p>
      <Choices key={at} choices={t.choices} pick={pick} right={t.answer} trap={t.trap} fresh onPick={(k) => { setPick(k); play(k === t.answer ? "correct" : "wrong"); if (k === t.answer) setRight(right + 1); }} />
      {pick !== null && <Explained t={t} />}
      <div className="mt-5 flex flex-wrap gap-2">
        {pick !== null && (right >= ALONE ? <Button size="lg" className="h-14 rounded-full px-7 text-base max-sm:w-full" onClick={onUp}>Climb up<ArrowRight /></Button> : <Button size="lg" className="h-14 rounded-full px-7 text-base max-sm:w-full" onClick={() => { setPick(null); setAt(at + 1); bringUp("game"); }}>Next<ArrowRight /></Button>)}
        <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base max-sm:w-full" onClick={onBack}>Back to the ledge</Button>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- a friend who slipped

function FriendChain({ chain: code, ledge, sentUp }: { chain: string; ledge: number; sentUp: boolean }) {
  const t = LEDGES[ledge - 1]!;
  const key = `chain:v1:${code}`;
  const [mine, setMine] = useState<{ pick: number } | null>(() => recall(key)); // What this browser already picked for them.
  const [fresh, setFresh] = useState(false);
  const [live, setLive] = useChain(code);
  const beat = mine?.pick === t.answer, fell = mine !== null && !beat;
  const saved = sentUp || Boolean(live?.saved);
  const others = live?.people ?? null;
  useEffect(() => gameEvent("climb", "visit"), []);

  function choose(pick: number) {
    const right = pick === t.answer;
    setMine({ pick });
    setFresh(true);
    keep(key, { pick });
    play(right ? "fanfare" : "wrong");
    bringUp("game");
    if (right) confetti();
    gameEvent("climb", "play");
    void moveChain(code, right ? "beat" : "fell").then((x) => { if (x) setLive(x); });
  }
  const start = <Button asChild size="lg" variant="ghost" className="mt-2 h-14 rounded-full px-5 text-base max-sm:w-full"><Link to="/climb">Start your own climb<ArrowRight /></Link></Button>;

  if (beat) {
    const pulled = Math.max(others ?? 1, 1);
    return (
      <Slipped count={pulled} saved title={pulled === 1 ? "You pulled them up!" : `You pulled up ${people(pulled)}!`}>
        <p className="mt-2 text-lg">They don't know yet.</p>
        <Button size="lg" className="mt-5 h-14 rounded-full px-7 text-base max-sm:w-full" onClick={() => void shareIt("I just pulled you up. You owe me.", chainLink(code, ledge, true)).then((ok) => { if (ok) gameEvent("climb", "share"); })}><Send />Tell them</Button>
        {start}
        <Explained t={t} />
      </Slipped>
    );
  }
  if (saved) return (
    <Slipped count={Math.max(others ?? 1, 1)} saved title={fell ? "Somebody pulled you all up!" : "They're already back up."}>
      {fell ? <Explained t={t} /> : <p className="mt-2 text-lg">Somebody beat you to it. Your turn on the mountain.</p>}
      {start}
    </Slipped>
  );
  if (fell) return (
    <Slipped count={others ?? 2} saved={false} title="You slipped too.">
      <p className="mt-2 text-lg">{others && others > 1 ? `${others} of you need` : "You both need"} somebody smarter.</p>
      <CallFriend code={code} ledge={ledge} count={others ?? 2} />
      {start}
    </Slipped>
  );
  return (
    <>
      <Slipped count={others ?? 1} saved={false} title={others && others > 1 ? `${people(others)} are holding on.` : "Your friend slipped."}>
        <p className="mt-2 text-lg">Beat this trap and {others && others > 1 ? "everyone goes" : "they go"} up. Miss it and you slip too.</p>
      </Slipped>
      <section aria-label="The trap that got them" className="animate-rise mt-4 rounded-3xl bg-card p-5 sm:p-8">
        <p className="text-sm font-semibold text-muted-foreground">Ledge {ledge} · {subjectLabel(t.subject)} · One try</p>
        <p className="mt-2 text-xl font-semibold leading-snug sm:text-2xl">{t.question}</p>
        <Choices choices={t.choices} pick={null} fresh={fresh} onPick={choose} />
      </section>
    </>
  );
}

function CallFriend({ code, ledge, count }: { code: string; ledge: number; count: number }) {
  const who = count > 1 ? `${count} of us` : "I";
  const them = count > 1 ? "us" : "me";
  return (
    <Button size="lg" className="mt-5 h-14 rounded-full bg-[#141414] px-7 text-base text-white hover:bg-black max-sm:w-full" onClick={() => void shareIt(`${who} slipped on ledge ${ledge}. Get this ACT question right and you pull ${them} up. Get it wrong and you slip too.`, chainLink(code, ledge)).then((ok) => { if (ok) gameEvent("climb", "share"); })}>
      <Send />Call a friend for help
    </Button>
  );
}

/** Keeps an eye on a chain while the page is open: now, when they come back to it, and every so often in between. */
function useChain(code: string | undefined) {
  const [chain, setChain] = useState<Chain | null>(null);
  const saved = chain?.saved;
  useEffect(() => {
    setChain(null);
  }, [code]);
  useEffect(() => {
    if (!code || saved) return;
    let on = true, tries = 0;
    const look = () => { if (document.visibilityState === "visible") void seeChain(code).then((x) => { if (on && x) setChain(x); }); };
    look();
    // shortcut: 10 minutes of checking every 15 seconds, then only when they come back. Use Supabase Realtime if chains get busy.
    const timer = window.setInterval(() => { if (++tries > 40) window.clearInterval(timer); else look(); }, 15_000);
    document.addEventListener("visibilitychange", look);
    return () => { on = false; window.clearInterval(timer); document.removeEventListener("visibilitychange", look); };
  }, [code, saved]);
  return [chain, setChain] as const;
}

// ---------------------------------------------------------------- pictures

/** Everyone who slipped, holding on to each other off the edge. */
function Slipped({ count, saved, title, children }: { count: number; saved: boolean; title: string; children: ReactNode }) {
  const shown = Math.max(1, Math.min(count, 5)), tall = [250, 320, 370, 405, 430][shown - 1]!;
  const size = Math.min(160, (tall - 44) / (0.95 * (shown - 1) + 1.06)); // The last one's feet stay inside the picture.
  const was = useRef(count);
  const added = count > was.current;
  useEffect(() => { was.current = count; }, [count]);
  return (
    <section className="animate-rise overflow-hidden rounded-3xl text-[#141414]" style={{ background: SKY }}>
      <div aria-hidden="true" className="relative overflow-hidden" style={{ height: tall }}>
        <Clouds />
        <svg viewBox="0 0 400 70" className="absolute inset-x-0 top-0 h-auto w-full" preserveAspectRatio="none"><path d="M0 0h400v34l-26 12-22-8-30 20-28-14-20 10-24-22-18 4-22-2-28 18-30-10-22 14-34-20-26 12-30-8-24 14-16-10z" fill="#4a4a43" stroke="#141414" strokeWidth="4" strokeLinejoin="round" /><path d="M0 0h400v14H0z" fill="#6fdb9a" stroke="#141414" strokeWidth="4" /></svg>
        <div className={saved ? "absolute inset-0 animate-haul" : "absolute inset-0 animate-drop"}>
          <span className="absolute left-1/2 top-[1.6rem]" style={{ width: size, marginLeft: -size / 2 }}><Holding n={shown} size={size} up={saved} added={added} /></span>
        </div>
        {count > shown && <span className="absolute bottom-4 right-4 rounded-full bg-[#141414] px-4 py-2 font-bold text-white">+{count - shown} more</span>}
      </div>
      <div className="p-6 pt-2 sm:p-8 sm:pt-2">
        <h2 key={title} ref={focusOnMount} tabIndex={-1} className="display-wide text-4xl outline-none">{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** Each friend holds on to the feet of the one above, so the whole line sways together. */
function Holding({ k = 0, n, size, up, added }: { k?: number; n: number; size: number; up: boolean; added: boolean }) {
  if (k >= n) return null;
  return (
    <span className={cn("absolute left-0 block w-full", !up && "animate-swing")} style={{ top: k ? size * 0.95 : 0, animationDelay: `${k * -0.35}s` }}>
      <Pencil pose={up ? "up" : "hold"} body={BODIES[k % BODIES.length]!} className={cn("w-full", added && k === n - 1 && "animate-pop-in")} />
      <Holding k={k + 1} n={n} size={size} up={up} added={added} />
    </span>
  );
}

const Clouds = () => (
  <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice"><g fill="#fff" opacity=".85"><path d="M20 130q0-16 18-16q6-16 24-12q16-10 26 6q18 0 18 16q0 8-10 8H30q-10 0-10-2z" /><path d="M292 200q0-14 16-14q6-14 22-10q14-8 24 6q16 0 16 14q0 6-8 6h-60q-10 0-10-2z" /><path d="M306 92q0-10 11-10q4-10 15-7q10-6 17 4q11 0 11 10q0 5-6 5h-42q-6 0-6-2z" /></g></svg>
);

/** 30 steps up a mountain, the climbed ones lit, with the climber standing on the last. */
function Mountain({ at, falls }: { at: number; falls: number }) {
  const X = 24, STEP = 9.2, BASE = 162, RISE = 3.9;
  const stairs = (n: number) => `M0 190V${BASE}H${X}${Array.from({ length: n }, (_, k) => `V${BASE - RISE * (k + 1)}H${X + STEP * (k + 1)}`).join("")}`;
  const px = at ? X + STEP * (at - 0.5) : 14, py = BASE - RISE * at;
  return (
    <section aria-label="Your climb" className="animate-rise relative overflow-hidden rounded-3xl text-[#141414]" style={{ background: SKY }}>
      <div className="absolute left-5 top-4 z-10"><p className="display-wide text-2xl">{at === TOP ? "The top" : `Ledge ${at}`}<span className="text-base font-semibold opacity-60"> of {TOP}</span></p>{falls > 0 && <p className="text-sm font-semibold opacity-70">{falls} fall{falls === 1 ? "" : "s"}</p>}</div>
      <div className="relative">
        <svg viewBox="0 0 330 190" aria-hidden="true" className="block h-auto w-full">
          <path d="M0 150l46-34 30 20 60-62 44 40 34-26 60 60 56-30v72H0z" fill="#a3d2f5" />
          <path d={`${stairs(TOP)}L330 ${BASE - RISE * TOP + 40}V190z`} fill="#4a4a43" stroke="#141414" strokeWidth="3" strokeLinejoin="round" />
          {at > 0 && <path d={`${stairs(at)}V190z`} fill="#eaf27a" stroke="#141414" strokeWidth="3" strokeLinejoin="round" />}
          <path d={`M${X + STEP * TOP - 3} ${BASE - RISE * TOP}v-30l17 7-17 8`} fill="#ff6b57" stroke="#141414" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <span aria-hidden="true" className="absolute w-[15%] -translate-x-1/2 translate-y-[8%] transition-[left,bottom] duration-500 ease-out motion-reduce:transition-none" style={{ left: `${(px / 330) * 100}%`, bottom: `${((190 - py) / 190) * 100}%` }}><Pencil key={at} pose={at === TOP ? "up" : "stand"} className="w-full animate-hop" /></span>
      </div>
    </section>
  );
}
