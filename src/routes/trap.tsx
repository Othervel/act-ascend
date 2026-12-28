import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Download, Send, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL, subjectLabel } from "@/config/app";
import { trapDay, trapFor } from "@/content/traps";
import { focusOnMount } from "@/hooks/focus";
import { breadcrumbs } from "@/lib/seo";
import { answerTrap, fellPct, savedPick, shareLink, trapEvent, trapPicture, trapResult, type TrapResult } from "@/lib/trap-share";
import { play } from "@/lib/sfx";
import { cn } from "@/lib/utils";

const TITLE = `Trap of the Day: can you get out? — ${APP_NAME}`;
const DESCRIPTION = "One sneaky ACT-style question a day, the same for everyone. The obvious answer is a trap. Free, no account, about 30 seconds.";
const LETTERS = ["A", "B", "C", "D"];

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
  async function share() {
    try {
      if (navigator.share) {
        const files = picture && navigator.canShare?.({ files: [picture] }) ? { files: [picture] } : {};
        await navigator.share({ text: `${text} ${link}`, ...files });
      } else {
        await navigator.clipboard.writeText(`${text} ${link}`);
        toast.success("Copied. Paste it to a friend.");
      }
      trapEvent("share");
    } catch (e) {
      if ((e as Error).name !== "AbortError") toast.error("Couldn't share. Copy the page address instead.");
    }
  }
  function savePicture() {
    if (!picture) return;
    const url = URL.createObjectURL(picture);
    Object.assign(document.createElement("a"), { href: url, download: picture.name }).click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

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
          <ul className="mt-5 grid gap-2">
            {t.choices.map((ch, k) => {
              const right = done && k === t.answer, wrong = done && k === pick && !right;
              return (
                <li key={ch}>
                  <button type="button" disabled={done} aria-pressed={pick === k} onClick={() => choose(k)} className={cn("flex min-h-14 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-lg transition-[background-color,transform] active:scale-[0.99] motion-reduce:active:scale-100", right ? "bg-lime text-accent-foreground" : wrong ? "bg-destructive/15" : "bg-secondary", !done && "hover:bg-border", fresh && wrong && "animate-shake")}>
                    <span className="font-bold">{LETTERS[k]}</span><span className="min-w-0">{ch}</span>
                    {right && <Check aria-label="Correct answer" className="ml-auto h-5 w-5 shrink-0" />}
                    {wrong && <X aria-label="Your answer" className="ml-auto h-5 w-5 shrink-0 text-destructive" />}
                    {done && k === t.trap && !wrong && <span className="ml-auto shrink-0 rounded-full border border-current px-2 py-0.5 text-xs font-semibold">The trap</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {done && (
          <>
            <section className="animate-rise mt-4 rounded-3xl bg-[#141414] p-6 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:p-8">
              <h2 ref={fresh ? focusOnMount : undefined} tabIndex={-1} className="display-wide text-4xl text-lime outline-none sm:text-5xl">{out ? "You got out." : fell ? "You fell for it." : "Not the trap, but not it either."}</h2>
              <p className="mt-3 text-lg">{pct !== null ? `${pct}% of ${result!.total!.toLocaleString("en-US")} people fell for this one.` : result ? "You're one of the first to try it. The percentage shows once 50 people have answered." : "Send it around and see who else falls in."}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button size="lg" className="h-14 rounded-full bg-lime px-7 text-base text-[#141414] hover:bg-white max-sm:w-full" onClick={() => void share()}><Send />Send to a friend</Button>
                {picture && <Button size="lg" variant="ghost" className="h-14 rounded-full px-5 text-base text-[#f5f5f2] hover:bg-white/10 hover:text-white max-sm:w-full" onClick={savePicture}><Download />Save picture</Button>}
              </div>
              <p className="mt-3 text-sm text-white/65">They get the same question, never the answer or your name.</p>
            </section>
            <section className="animate-rise mt-4 grid gap-4 rounded-3xl bg-card p-6 sm:p-8">
              <div><h2 className="font-semibold">Why the trap works</h2><p className="mt-1">{t.why}</p></div>
              <div><h2 className="font-semibold">How to get out</h2><p className="mt-1">{t.how}</p></div>
            </section>
            <section className="animate-rise mt-4 rounded-3xl bg-lime p-6 text-accent-foreground sm:p-8">
              <h2 className="display-wide text-2xl sm:text-3xl">Which traps get you?</h2>
              <p className="mt-2">The free quick check finds them and gives you an estimated ACT score.</p>
              <Button asChild size="lg" className="mt-5 h-12 rounded-full px-6 text-base"><Link to="/auth" search={{ mode: "signup" }} onClick={() => trapEvent("start")}>Take the free quick check<ArrowRight /></Link></Button>
            </section>
          </>
        )}
        <p className="mt-6 text-sm text-muted-foreground">A new trap every day at midnight Central. Original questions by {APP_NAME}, not from a real ACT.</p>
      </div>
      <SiteFooter />
    </main>
  );
}
