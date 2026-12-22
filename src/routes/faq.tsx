import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ContourPanel } from "@/components/act/ContourPanel";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";
import { FAQ_GROUPS } from "@/content/faq";
import { breadcrumbs } from "@/lib/seo";

const TITLE = `ACT questions, answered — ${APP_NAME}`;
const DESCRIPTION = "Straight answers to what students ask about the ACT: scoring, a good score, how long to study, and how to improve in English, Math, Reading and Science.";
const LINK = "inline-block py-1 rounded-sm font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
      { "script:ld+json": breadcrumbs([["ACT questions", "/faq"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/faq` }],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [input, setQuery] = useState("");
  const query = input.trim();
  const hash = useLocation({ select: (l) => l.hash });
  // Links such as /faq#improve-math should land on an open answer.
  useEffect(() => {
    const el = hash && document.getElementById(hash);
    if (el instanceof HTMLDetailsElement) el.open = true;
  }, [hash]);
  const groups = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/(?<=\w{3})s$/, ""));
    if (!words.length) return FAQ_GROUPS;
    return FAQ_GROUPS.map((g) => ({ ...g, items: g.items.filter((f) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w))) })).filter((g) => g.items.length);
  }, [query]);

  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-5 pb-10 pt-8 lg:pt-14">
        <h1 className="display-wide text-[2.5rem] leading-[1.02] sm:text-6xl">ACT questions, answered.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">What students ask most about the ACT, with short answers you can use today.</p>
        <label className="relative mt-8 block max-w-xl">
          <span className="sr-only">Search the questions</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" value={input} onChange={(e) => setQuery(e.target.value)} placeholder="Search, like &quot;good score&quot;" className="h-12 rounded-full pl-12 text-base" />
        </label>
        {!query && (
          <nav aria-label="Topics" className="mt-6 flex flex-wrap gap-2">
            {FAQ_GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-lime hover:text-accent-foreground">{g.title}</a>
            ))}
          </nav>
        )}
      </section>

      <div className="mx-auto max-w-4xl px-5 pb-20" aria-live="polite">
        {groups.length === 0 && (
          <p className="py-10 text-muted-foreground">No questions match "{query}". Try one word, like "score" or "math".</p>
        )}
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-6 pt-10">
            <h2 id={`${g.id}-title`} className="text-2xl font-bold">{g.title}</h2>
            <div className="mt-3 divide-y divide-border border-y border-border">
              {g.items.map((f) => (
                <details key={f.id} id={f.id} open={!!query} className="group scroll-mt-6 py-5">
                  <summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">{f.q}</summary>
                  <p className="mt-3 max-w-3xl text-muted-foreground">{f.a}</p>
                  {f.link && (
                    <p className="mt-2">
                      <Link to={f.link.to} search={f.link.to === "/auth" ? { mode: "signup" } : {}} className={LINK}>{f.link.label}</Link>
                    </p>
                  )}
                </details>
              ))}
            </div>
            {g.practice && <p className="mt-4"><Link to="/act-practice-questions/$subject" params={{ subject: g.practice }} className={LINK}>Try {g.title} practice questions</Link></p>}
          </section>
        ))}

        <ContourPanel className="mt-16 rounded-[2rem] bg-[#141414] px-6 py-12 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:px-12">
          <h2 className="display-wide max-w-2xl text-3xl sm:text-4xl">Find out where you stand.</h2>
          <p className="mt-4 max-w-xl text-[#f5f5f2]/75">A free diagnostic shows your weakest topics, then you get a plan built around your test date.</p>
          <Button asChild size="lg" className="mt-8 h-12 rounded-full bg-lime px-6 text-base text-accent-foreground hover:bg-white hover:text-[#111]"><Link to="/auth" search={{ mode: "signup" }}>Start free</Link></Button>
        </ContourPanel>
      </div>
      <SiteFooter />
    </main>
  );
}
