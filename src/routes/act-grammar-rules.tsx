import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL, TOPICS } from "@/config/app";
import { GRAMMAR_RULES } from "@/config/grammar";
import { breadcrumbs } from "@/lib/seo";

const TITLE = `ACT English grammar rules — ${APP_NAME}`;
const DESCRIPTION = "The grammar and punctuation rules ACT English tests most: commas, semicolons, apostrophes, agreement, modifiers and more, each with an example.";
const LINK = "inline-block py-1 rounded-sm font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground";
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export const Route = createFileRoute("/act-grammar-rules")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
      { "script:ld+json": breadcrumbs([["ACT grammar rules", "/act-grammar-rules"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/act-grammar-rules` }],
  }),
  component: Grammar,
});

function Grammar() {
  const topics = TOPICS.english.filter((t) => GRAMMAR_RULES[t]?.length);
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-8 lg:pt-14">
        <h1 className="display-wide text-[2.5rem] leading-[1.02] sm:text-6xl">ACT grammar rules</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">ACT English reuses a short list of rules. Learn these and most grammar and punctuation questions become quick.</p>
        <nav aria-label="Topics" className="mt-6 flex flex-wrap gap-2">
          {topics.map((t) => <a key={t} href={`#${slug(t)}`} className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-lime hover:text-accent-foreground">{t}</a>)}
        </nav>
        {topics.map((t) => (
          <section key={t} id={slug(t)} aria-labelledby={`${slug(t)}-h`} className="scroll-mt-6 pt-12">
            <h2 id={`${slug(t)}-h`} className="text-2xl font-bold">{t}</h2>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {GRAMMAR_RULES[t]!.map((r) => (
                <section key={r.name} className="rounded-2xl border border-border p-5">
                  <h3 className="font-semibold">{r.name}</h3>
                  <p className="mt-2">{r.rule}</p>
                  <p className="mt-3 rounded-2xl bg-lime px-4 py-2 text-sm text-accent-foreground"><span className="font-semibold">Example: </span>{r.example}</p>
                </section>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-14 text-muted-foreground">Practice these on ACT-style passages with a free <Link to="/auth" search={{ mode: "signup" }} className={LINK}>{APP_NAME} account</Link>, or read the <Link to="/faq" hash="improve-english" className={LINK}>tips for ACT English</Link>.</p>
      </article>
      <SiteFooter />
    </main>
  );
}
