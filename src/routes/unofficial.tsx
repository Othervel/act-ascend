import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Download, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MoreGames, Pencil, StartCard } from "@/components/act/games";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL } from "@/config/app";
import { CONFESSIONS, rankFor } from "@/content/confessions";
import { focusOnMount } from "@/hooks/focus";
import { gameEvent } from "@/lib/games";
import type { Pose } from "@/lib/pencil";
import { breadcrumbs } from "@/lib/seo";
import { play } from "@/lib/sfx";
import { poster, savePicture, shareIt } from "@/lib/share";

const PERFECT = CONFESSIONS.length;
const TITLE = `The Unofficial ACT: 36 confessions, no math — ${APP_NAME}`;
const DESCRIPTION = "36 things people do on the ACT. Every one you've done costs a point. What's your score? Free, no account, just for fun.";

export const Route = createFileRoute("/unofficial")({
  // `s`: the score of the friend who shared it.
  validateSearch: (q: Record<string, unknown>): { s?: number } => (Number.isInteger(q["s"]) && Number(q["s"]) >= 0 && Number(q["s"]) <= PERFECT ? { s: Number(q["s"]) } : {}),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: loaderData?.s === undefined ? "The Unofficial ACT: 36 confessions, no math" : `I got a ${loaderData.s} on the ACT.*` },
      { property: "og:description", content: loaderData?.s === undefined ? DESCRIPTION : "*The unofficial one. 36 confessions, no math. What do you get?" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og/unofficial.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "The Unofficial ACT: 36 confessions, no math" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og/unofficial.png` },
      { "script:ld+json": breadcrumbs([["The Unofficial ACT", "/unofficial"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/unofficial` }],
  }),
  component: function Unofficial() {
    const { s: friend } = Route.useSearch();
    const [done, setDone] = useState<ReadonlySet<number>>(new Set());
    const [score, setScore] = useState<number | null>(null);
    useEffect(() => { if (friend !== undefined) gameEvent("unofficial", "visit"); }, [friend]);
    const toggle = (k: number) => setDone((d) => { const n = new Set(d); if (!n.delete(k)) n.add(k); return n; });
    return (
      <main id="main" className="min-h-screen overflow-x-clip bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-2xl px-5 pb-20 pt-4 sm:pt-10">
          {score !== null ? <Score score={score} friend={friend} again={() => { setScore(null); setDone(new Set()); window.scrollTo({ top: 0 }); }} /> : (
            <>
              {friend !== undefined && <p className="mb-4 inline-block rounded-full bg-lime px-4 py-2 font-semibold text-accent-foreground">Your friend got a {friend}.</p>}
              <h1 className="display-wide text-[2.25rem] sm:text-6xl">The Unofficial ACT</h1>
              <p className="mt-3 text-muted-foreground">36 confessions. No math. Check everything you've done. Each one costs you a point.</p>
              <ul className="mt-6 grid gap-2">
                {CONFESSIONS.map((c, k) => (
                  <li key={c}><label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl bg-card px-4 py-3 text-lg transition-colors has-checked:bg-lime has-checked:text-accent-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring"><input type="checkbox" checked={done.has(k)} onChange={() => { toggle(k); play("tick"); }} className="h-6 w-6 shrink-0 accent-[#141414]" /><span>{c}</span></label></li>
                ))}
              </ul>
              <div className="sticky bottom-0 -mx-5 mt-4 flex items-center justify-between gap-3 bg-background/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
                <p role="status" className="font-semibold">{done.size} confessed</p>
                <Button size="lg" className="h-14 rounded-full px-7 text-base" onClick={() => { setScore(PERFECT - done.size); gameEvent("unofficial", "play"); window.scrollTo({ top: 0 }); }}>Get my score<ArrowRight /></Button>
              </div>
            </>
          )}
          <MoreGames not="/unofficial" />
          <p className="mt-6 text-sm text-muted-foreground">A joke, not a real score. Not made or approved by ACT, Inc.</p>
        </div>
        <SiteFooter />
      </main>
    );
  },
});

const poseFor = (score: number): Pose => (score >= 30 ? "BOSS" : score >= 17 ? "HMMM" : score >= 10 ? "CCCC" : "ZOOM");

function Score({ score, friend, again }: { score: number; friend?: number | undefined; again: () => void }) {
  const [shown, setShown] = useState(PERFECT); // Drops from a perfect 36 down to the truth.
  const [picture, setPicture] = useState<File | null>(null);
  const [, title, line] = rankFor(score);
  const landed = shown === score;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(score); return; }
    const timer = window.setInterval(() => setShown((n) => { if (n <= score) { window.clearInterval(timer); return score; } play("tick"); return n - 1; }), 70);
    return () => window.clearInterval(timer);
  }, [score]);
  useEffect(() => { if (landed) play("fanfare"); }, [landed]);
  useEffect(() => {
    let on = true;
    void poster({ file: `unofficial-act-${score}`, bg: "#eaf27a", kicker: "The Unofficial ACT", big: String(score), title, line, foot: "Yours? myactascend.com/unofficial", pose: poseFor(score) }).then((f) => { if (on) setPicture(f); }, () => undefined);
    return () => { on = false; };
  }, [score, title, line]);
  return (
    <>
      <section className="overflow-hidden rounded-3xl bg-lime p-6 text-accent-foreground sm:p-8">
        <h1 className="font-semibold">Your score on the Unofficial ACT</h1>
        <p aria-hidden="true" className="display-wide mt-2 text-[clamp(8rem,46vw,14rem)] tabular-nums">{shown}</p>
        <p className="font-semibold">out of 36</p>
        {landed && (
          <div className="animate-rise">
            <Pencil pose={poseFor(score)} className="mx-auto w-48" />
            <h2 ref={focusOnMount} tabIndex={-1} className="display-wide mt-2 text-3xl outline-none"><span className="sr-only">{score} out of 36. </span>{title}</h2>
            <p className="mt-2 text-lg">{line}{friend !== undefined && ` Your friend got a ${friend}.`}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button size="lg" className="h-14 rounded-full bg-[#141414] px-7 text-base text-white hover:bg-black max-sm:w-full" onClick={() => void shareIt(`I got a ${score} on the ACT.* What did you get? (*the unofficial one)`, `${SITE_URL}/unofficial?s=${score}`).then((ok) => { if (ok) gameEvent("unofficial", "share"); })}><Send />Send your score</Button>
              {picture && <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base text-[#141414] hover:bg-black/10 max-sm:w-full" onClick={() => savePicture(picture)}><Download />Save picture</Button>}
            </div>
          </div>
        )}
      </section>
      {landed && <StartCard title="Now for the real one" body="The free quick check gives you an estimated ACT score. The kind colleges care about." onStart={() => gameEvent("unofficial", "start")} />}
      <Button variant="ghost" size="lg" className="mt-2 h-12 rounded-full px-5 text-base" onClick={again}><RotateCcw />Confess again</Button>
    </>
  );
}
