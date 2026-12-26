import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { MathText } from "@/components/act/MathText";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL, TOPICS } from "@/config/app";
import { MATH_FORMULAS } from "@/config/formulas";
import { breadcrumbs } from "@/lib/seo";

const TITLE = `ACT Math formulas to memorize — ${APP_NAME}`;
const DESCRIPTION = "Every formula you need for ACT Math, by topic: algebra, functions, geometry, trigonometry, statistics and exponents, with a note on when to use each.";
const LINK = "inline-block py-1 rounded-sm font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground";
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export const Route = createFileRoute("/act-math-formulas")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
      { "script:ld+json": breadcrumbs([["ACT Math formulas", "/act-math-formulas"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/act-math-formulas` }],
  }),
  component: Formulas,
});

function Formulas() {
  const topics = TOPICS.math.filter((t) => MATH_FORMULAS[t]?.length);
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-8 lg:pt-14">
        <h1 className="display-wide text-[2.5rem] leading-[1.02] sm:text-6xl">ACT Math formulas</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">The ACT doesn't hand you a formula sheet, so these are the ones worth knowing by heart, grouped the way the test groups its math.</p>
        <nav aria-label="Topics" className="mt-6 flex flex-wrap gap-2">
          {topics.map((t) => <a key={t} href={`#${slug(t)}`} className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-lime hover:text-accent-foreground">{t}</a>)}
        </nav>
        {topics.map((t) => (
          <section key={t} id={slug(t)} aria-labelledby={`${slug(t)}-h`} className="scroll-mt-6 pt-12">
            <h2 id={`${slug(t)}-h`} className="text-2xl font-bold">{t}</h2>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {MATH_FORMULAS[t]!.map((f) => (
                <section key={f.name} className="rounded-2xl border border-border p-5">
                  <h3 className="font-semibold">{f.name}</h3>
                  <div className="my-3 overflow-x-auto rounded-2xl bg-lime px-4 py-2 text-sm text-accent-foreground sm:text-lg"><MathText text={f.formula} /></div>
                  <p className="text-sm text-muted-foreground"><MathText text={f.note} /></p>
                </section>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-14 text-muted-foreground">Practice these on real ACT-style questions with a free <Link to="/auth" search={{ mode: "signup" }} className={LINK}>{APP_NAME} account</Link>, or read the <Link to="/faq" hash="improve-math" className={LINK}>tips for ACT Math</Link>.</p>
      </article>
      <SiteFooter />
    </main>
  );
}
