import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Choices, MoreGames, StartCard } from "@/components/act/games";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL, subjectLabel } from "@/config/app";
import { trapDay, trapFor } from "@/content/traps";
import { focusOnMount } from "@/hooks/focus";
import { breadcrumbs } from "@/lib/seo";
import { answerTrap, fellPct, savedPick, shareLink, trapEvent, trapPicture, trapResult, type TrapResult } from "@/lib/trap-share";
import { savePicture, shareIt } from "@/lib/share";
import { play } from "@/lib/sfx";

const TITLE = `Trap of the Day: can you get out? — ${APP_NAME}`;
const DESCRIPTION = "One sneaky ACT-style question a day, the same for everyone. The obvious answer is a trap. Free, no account, about 30 seconds.";

export const Route = createFileRoute("/trap")({
  // `d`: the day a friend shared. `c`: 1 when they fell for it, 0 when they got out.
  validateSearch: (s: Record<string, unknown>): { d?: string; c?: 0 | 1 } => ({
    ...(typeof s["d"] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s["d"]) ? { d: s["d"] } : {}),
    ...(s["c"] === 0 || s["c"] === 1 ? { c: s["c"] } : {}),
  }),
  loaderDeps: ({ search }) => ({ d: search.d }),
  loader: ({ deps }) => ({ day: trapDay(deps.d) }), // Worked out once, so the server and the browser agree on the day.
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "This ACT question looks easy. It's a trap." },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og-trap.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Trap of the Day: this ACT question looks easy. It isn't." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-trap.png` },
      { "script:ld+json": breadcrumbs([["Trap of the Day", "/trap"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/trap` }],
  }),
  component: function TrapPage() {
    const { day } = Route.useLoaderData();
    return <TrapOfTheDay key={day} day={day} />;
  },
});

function TrapOfTheDay({ day }: { day: string }) {
  const { c } = Route.useSearch();
  const t = trapFor(day);
  const [pick, setPick] = useState<number | null>(null);
  const [fresh, setFresh] = useState(false);
  const [result, setResult] = useState<TrapResult | null>(null);
  const [picture, setPicture] = useState<File | null>(null);
  const done = pick !== null;
  const out = pick === t.answer, fell = pick === t.trap;
  const pct = fellPct(result, t.trap);
  const headline = out ? "I got out." : fell ? "I fell for it." : "It got me.";

  useEffect(() => {
    if (c !== undefined) trapEvent("visit");
    const old = savedPick(day);
    if (old === null) return;
    setPick(old);
    void trapResult(day).then(setResult);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per day's trap
  }, []);

  // Drawn ahead of the tap: phones only open the share sheet right after one.
  useEffect(() => {
    if (!done) return;
    let on = true;
    void trapPicture(headline, pct).then((f) => { if (on) setPicture(f); }, () => undefined);
    return () => { on = false; };
  }, [done, headline, pct]);

  function choose(k: number) {
    if (done) return;
    setPick(k);
    setFresh(true);
    play(k === t.answer ? "combo" : "wrong");
    void answerTrap(day, k).then(setResult);
  }

  const link = shareLink(day, !out);
  const text = `${headline} ${pct === null ? "This ACT question looks easy. It isn't." : `${pct}% of people fell for this ACT question.`} Your turn:`;
  const share = async () => { if (await shareIt(text, link, picture)) trapEvent("share"); };

  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-5 pb-20 pt-4 sm:pt-10">
        {c !== undefined && !done && <p className="mb-4 inline-block rounded-full bg-lime px-4 py-2 font-semibold text-accent-foreground">{c === 1 ? "Your friend fell for this. Will you?" : "Your friend got out of this one. Can you?"}</p>}
        <h1 className="display-wide text-[2.25rem] sm:text-6xl">Trap of the Day</h1>
        <p className="mt-3 text-muted-foreground">One question. The obvious answer is a trap.</p>

        <section aria-label="Today's question" className="mt-6 rounded-3xl bg-card p-5 sm:p-8">
          <p className="text-sm font-semibold text-muted-foreground">{subjectLabel(t.subject)}</p>
          <p className="mt-2 text-xl font-semibold leading-snug sm:text-2xl">{t.question}</p>
          <Choices choices={t.choices} pick={pick} right={t.answer} trap={t.trap} fresh={fresh} onPick={choose} />
        </section>

        {done && (
          <>
            <section className="animate-rise mt-4 rounded-3xl bg-[#141414] p-6 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:p-8">
              <h2 ref={fresh ? focusOnMount : undefined} tabIndex={-1} className="display-wide text-4xl text-lime outline-none sm:text-5xl">{out ? "You got out." : fell ? "You fell for it." : "Not the trap, but not it either."}</h2>
              <p className="mt-3 text-lg">{pct !== null ? `${pct}% of ${result!.total!.toLocaleString("en-US")} people fell for this one.` : result ? "You're one of the first to try it. The percentage shows once 50 people have answered." : "Send it around and see who else falls in."}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button size="lg" className="h-14 rounded-full bg-lime px-7 text-base text-[#141414] hover:bg-white max-sm:w-full" onClick={() => void share()}><Send />Send to a friend</Button>
                {picture && <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base text-[#f5f5f2] hover:bg-white/10 hover:text-white max-sm:w-full" onClick={() => savePicture(picture)}><Download />Save picture</Button>}
              </div>
              <p className="mt-3 text-sm text-white/65">They get the same question, never the answer or your name.</p>
            </section>
            <section className="animate-rise mt-4 grid gap-4 rounded-3xl bg-card p-6 sm:p-8">
              <div><h2 className="font-semibold">Why the trap works</h2><p className="mt-1">{t.why}</p></div>
              <div><h2 className="font-semibold">How to get out</h2><p className="mt-1">{t.how}</p></div>
            </section>
            <StartCard onStart={() => trapEvent("start")} />
          </>
        )}
        <MoreGames not="/trap" />
        <p className="mt-6 text-sm text-muted-foreground">A new trap every day at midnight Central. Original questions by {APP_NAME}, not from a real ACT.</p>
      </div>
      <SiteFooter />
    </main>
  );
}
