import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Choices, MoreGames, Pencil, StartCard } from "@/components/act/games";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL } from "@/config/app";
import { QUICK, TYPES, TYPE_CODES, isType, type ActType } from "@/content/act-types";
import { focusOnMount } from "@/hooks/focus";
import { useAuth } from "@/hooks/use-auth";
import { practiceType, quickType, type TypeResult } from "@/lib/act-type";
import { countType, gameEvent, keep, recall } from "@/lib/games";
import { learnAttempts } from "@/lib/learning";
import { attemptsQuery } from "@/lib/queries";
import { breadcrumbs } from "@/lib/seo";
import { play } from "@/lib/sfx";
import { poster, savePicture, shareIt } from "@/lib/share";

const TITLE = `What's your ACT type? 8 questions, 10 types — ${APP_NAME}`;
const DESCRIPTION = "Are you a ZOOM, a HMMM or a CCCC? 8 quick questions work out what kind of ACT taker you are from how you really answer. Free, no account.";
type Answer = { pick: number; seconds: number };

export const Route = createFileRoute("/type")({
  // `t`: the type of the friend who shared it.
  validateSearch: (s: Record<string, unknown>): { t?: ActType } => (isType(s["t"]) ? { t: s["t"] } : {}),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => {
    const t = loaderData?.t, image = `${SITE_URL}/og/type${t ? `-${t.toLowerCase()}` : ""}.png`;
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: t ? `My ACT type is ${t}. What's yours?` : "There are 10 types of ACT takers. Which one are you?" },
        { property: "og:description", content: t ? `${TYPES[t].name}: ${TYPES[t].line}` : DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: t ? `${t}, ${TYPES[t].name}: ${TYPES[t].line}` : "Ten pencils, one for each ACT type" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
        { "script:ld+json": breadcrumbs([["What's your ACT type?", "/type"]]) },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/type` }],
    };
  },
  component: TypePage,
});

const asAnswers = (v: unknown): Answer[] | null => (Array.isArray(v) && v.length === QUICK.length && v.every((a) => Number.isInteger(a?.pick) && typeof a?.seconds === "number") ? (v as Answer[]) : null);

function TypePage() {
  const { t: friend } = Route.useSearch();
  const { user } = useAuth();
  const attempts = useQuery({ ...attemptsQuery(user?.id ?? ""), enabled: Boolean(user) });
  const real = useMemo(() => (attempts.data ? practiceType(learnAttempts(attempts.data)) : null), [attempts.data]);
  const [quick, setQuick] = useState<Answer[] | null>(null);
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState<number | null>(null);
  useEffect(() => { if (friend) gameEvent("type", "visit"); setQuick(asAnswers(recall("type:v1"))); }, [friend]);

  function finish(answers: Answer[]) {
    const { type } = quickType(answers);
    keep("type:v1", answers);
    setQuick(answers);
    setPlaying(false);
    window.scrollTo({ top: 0 });
    play("fanfare");
    gameEvent("type", "play");
    void countType(type).then(setPct);
  }
  const known = real && real.type !== "GONE" ? real : null;
  const result = known ?? (quick ? quickType(quick) : null);
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-5 pb-20 pt-4 sm:pt-10">
        {playing ? <Quiz onDone={finish} /> : (
          <>
            {friend && !result && <p className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-[#141414]" style={{ background: TYPES[friend].color }}>Your friend is {friend}, {TYPES[friend].name}.</p>}
            <h1 className={result ? "sr-only" : "display-wide text-[2.25rem] sm:text-6xl"}>What's your ACT type?</h1>
            {result ? (
              <Result key={result.type} r={result} real={Boolean(known)} pct={known ? null : pct} friend={friend} picks={known ? null : quick} again={() => { setPlaying(true); window.scrollTo({ top: 0 }); }} />
            ) : (
              <>
                <p className="mt-3 text-muted-foreground">8 quick questions. We watch how you answer, not just what you get right.</p>
                <Button size="lg" className="mt-6 h-14 rounded-full px-7 text-base max-sm:w-full" onClick={() => setPlaying(true)}>Find out<ArrowRight /></Button>
              </>
            )}
            <AllTypes mine={result?.type} />
            <MoreGames not="/type" />
            <p className="mt-6 text-sm text-muted-foreground">Just for fun, but the numbers come from your own answers. Original questions by {APP_NAME}, not from a real ACT.</p>
          </>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}

function Quiz({ onDone }: { onDone: (a: Answer[]) => void }) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const since = useRef(performance.now());
  const k = answers.length, q = QUICK[k];
  useEffect(() => { since.current = performance.now(); }, [k]);
  if (!q) return null;
  function choose(pick: number) {
    const next = [...answers, { pick, seconds: Math.round((performance.now() - since.current) / 100) / 10 }];
    play("tick");
    setAnswers(next);
    if (next.length === QUICK.length) onDone(next);
  }
  return (
    <section aria-label={`Question ${k + 1} of ${QUICK.length}`}>
      <div className="flex gap-1.5" aria-hidden="true">{QUICK.map((_, i) => <span key={i} className={i < k ? "h-2 flex-1 rounded-full bg-lime" : i === k ? "h-2 flex-1 rounded-full bg-foreground" : "h-2 flex-1 rounded-full bg-border"} />)}</div>
      <div key={k} className="animate-rise mt-5 rounded-3xl bg-card p-5 sm:p-8">
        <h1 ref={focusOnMount} tabIndex={-1} className="text-xl font-semibold leading-snug outline-none sm:text-2xl">{q.question}</h1>
        <Choices choices={q.choices} pick={null} onPick={choose} />
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">Go at your normal speed. That's part of it.</p>
    </section>
  );
}

function Result({ r, real, pct, friend, picks, again }: { r: TypeResult; real: boolean; pct: number | null; friend?: ActType | undefined; picks: Answer[] | null; again: () => void }) {
  const info = TYPES[r.type], need = TYPES[info.need];
  const [picture, setPicture] = useState<File | null>(null);
  // Drawn ahead of the tap, so saving is instant.
  useEffect(() => {
    let on = true;
    void poster({ file: `act-type-${r.type.toLowerCase()}`, bg: info.color, kicker: "My ACT type", big: r.type, title: info.name, line: info.line, foot: "What's yours? myactascend.com/type", pose: r.type }).then((f) => { if (on) setPicture(f); }, () => undefined);
    return () => { on = false; };
  }, [r.type, info]);
  const send = () => void shareIt(`My ACT type is ${r.type}. It says I need a ${info.need} in my life. That's you, isn't it?`, `${SITE_URL}/type?t=${r.type}`).then((ok) => { if (ok) gameEvent("type", "share"); });
  const wrong = picks ? QUICK.flatMap((q, k) => (picks[k]?.pick === q.answer ? [] : [q])) : [];
  return (
    <>
      <section className="animate-rise overflow-hidden rounded-3xl p-6 text-[#141414] sm:p-8" style={{ background: info.color }}>
        <p className="font-semibold">{real ? "Your ACT type, from your real practice" : "Your ACT type"}</p>
        <h2 ref={focusOnMount} tabIndex={-1} className="display-wide mt-2 text-[clamp(4.25rem,23vw,8.5rem)] outline-none">{r.type}</h2>
        <Pencil pose={r.type} className="mx-auto mt-2 w-60 sm:w-72" />
        <p className="display-wide mt-2 text-3xl">{info.name}</p>
        <p className="mt-2 text-lg font-medium">{info.line}</p>
        {pct !== null && <p className="mt-3 inline-block rounded-full bg-[#141414] px-4 py-1.5 text-sm font-semibold text-white">{pct}% of people get this one</p>}
        <div className="mt-6 flex flex-wrap gap-2">
          <Button size="lg" className="h-14 rounded-full bg-[#141414] px-7 text-base text-white hover:bg-black max-sm:w-full" onClick={send}><Send />Send it to a friend</Button>
          {picture && <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base text-[#141414] hover:bg-black/10 max-sm:w-full" onClick={() => savePicture(picture)}><Download />Save picture</Button>}
        </div>
      </section>
      {friend && <section className="animate-rise mt-4 flex items-center gap-3 rounded-3xl p-5 text-[#141414]" style={{ background: TYPES[friend].color }}><Pencil pose={friend} className="w-20 shrink-0" /><p><span className="block font-bold">Your friend is {friend}, {TYPES[friend].name}.</span>{friend === info.need ? "Exactly who you need. Study together." : friend === r.type ? "Same type. Sit far apart." : TYPES[friend].line}</p></section>}
      <section className="animate-rise mt-4 grid gap-5 rounded-3xl bg-card p-6 sm:p-8">
        <div><h3 className="font-semibold">What gave you away</h3><ul className="mt-1 grid gap-1">{r.why.map((w) => <li key={w}>{w}</li>)}</ul></div>
        <div><h3 className="font-semibold">What it costs you</h3><p className="mt-1">{info.cost}</p></div>
        <div><h3 className="font-semibold">The fix</h3><p className="mt-1">{info.fix}</p></div>
      </section>
      <section className="animate-rise mt-4 flex items-center gap-4 rounded-3xl p-5 text-[#141414] sm:p-6" style={{ background: need.color }}>
        <Pencil pose={info.need} className="w-24 shrink-0 sm:w-28" />
        <div><h3 className="display-wide text-2xl">You need a {info.need}</h3><p className="mt-1">{r.type === "BOSS" ? "Go find one and drag them back." : `${need.name} is good at exactly what you're not. You know one.`}</p><button type="button" onClick={send} className="mt-2 min-h-8 font-semibold underline underline-offset-4">Send it to them</button></div>
      </section>
      {wrong.length > 0 && (
        <details className="animate-rise mt-4 rounded-3xl bg-card p-6 sm:p-8">
          <summary className="cursor-pointer font-semibold">The {wrong.length === 1 ? "one" : wrong.length} you missed</summary>
          <ul className="mt-4 grid gap-5">{wrong.map((q) => <li key={q.question}><p className="font-medium">{q.question}</p><p className="mt-1"><span className="rounded-md bg-lime px-1.5 font-semibold text-accent-foreground">{q.choices[q.answer]}</span> {q.how}</p><p className="mt-1 text-muted-foreground">{q.why}</p></li>)}</ul>
        </details>
      )}
      {real ? <Button asChild size="lg" className="mt-4 h-14 rounded-full px-7 text-base max-sm:w-full"><Link to="/dashboard">Back to practice<ArrowRight /></Link></Button> : <StartCard title="Now find your real type" body="That was 8 questions. Practice for free and your type updates from how you really work." onStart={() => gameEvent("type", "start")} />}
      <Button variant="ghost" size="lg" className="mt-2 h-12 rounded-full px-5 text-base" onClick={again}><RotateCcw />{real ? "Try the 8 quick questions" : "Take it again"}</Button>
    </>
  );
}

function AllTypes({ mine }: { mine: ActType | undefined }) {
  return (
    <section aria-labelledby="all-types" className="mt-10">
      <h2 id="all-types" className="display-wide mb-4 text-2xl">All 10 types</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TYPE_CODES.map((c) => (
          <li key={c} className="rounded-3xl p-4 text-[#141414]" style={{ background: TYPES[c].color }}>
            <Pencil pose={c} className="mx-auto w-24" />
            <p className="display-wide mt-1 text-2xl">{c}{mine === c && <span className="ml-2 align-middle text-xs font-semibold tracking-normal">You</span>}</p>
            <p className="text-sm font-semibold">{TYPES[c].name}</p>
            <p className="mt-1 text-sm">{TYPES[c].line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
