import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { MathText } from "@/components/act/MathText";
import { Explanation } from "@/components/act/Explanation";
import { PassageView } from "@/components/act/PassageView";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL, choiceLetters, type Subject } from "@/config/app";
import { figureSize } from "@/config/figure-sizes";
import type { Pack } from "@/content/packs/types";
import { withLetters } from "@/lib/explain";
import { breadcrumbs } from "@/lib/seo";

const LINK = "inline-block py-1 rounded-sm font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground";

// Public sample per subject: the first passage (or first 10 Math questions) of practice set 1. Diagnostics stay private.
const PAGES: Record<Subject, { label: string; intro: string; faq: string; load: () => Promise<Pack> }> = {
  math: { label: "Math", faq: "improve-math", intro: "Ten ACT-style Math questions across numbers, algebra, geometry and statistics. Try each one, then open the answer for a step-by-step solution.", load: () => import("@/content/packs/practice-math-1").then((m) => m.practiceMath1) },
  english: { label: "English", faq: "improve-english", intro: "A full ACT-style English passage with its questions. The numbers in the passage match the questions below it.", load: () => import("@/content/packs/practice-english-1").then((m) => m.practiceEnglish1) },
  reading: { label: "Reading", faq: "read-faster", intro: "A full ACT-style Reading passage with its questions. Read the passage once, then answer from the text.", load: () => import("@/content/packs/practice-reading-1").then((m) => m.practiceReading1) },
  science: { label: "Science", faq: "improve-science", intro: "A full ACT-style Science passage with its figure and questions. Most answers come straight from the data.", load: () => import("@/content/packs/practice-science-1").then((m) => m.practiceScience1) },
};

const isSubject = (s: string): s is Subject => Object.hasOwn(PAGES, s);
const titleFor = (s: Subject) => `ACT ${PAGES[s].label} practice questions with answers — ${APP_NAME}`;
const descFor = (s: Subject) => `Free ACT ${PAGES[s].label} practice questions written in the style of the real test, each with the answer and a step-by-step explanation.`;

export const Route = createFileRoute("/act-practice-questions/$subject")({
  loader: async ({ params }) => {
    if (!isSubject(params.subject)) throw notFound();
    const pack = await PAGES[params.subject].load();
    const p = pack.passages?.[0];
    return {
      subject: params.subject,
      passage: p ? { title: p.title, body: p.body, figure: p.figure ? `/figures/${p.figure}` : null } : null,
      questions: (p ? p.questions : (pack.questions ?? []).slice(0, 10)).map(({ key, question, choices, explanation, figure }) => ({ key, question, choices, explanation, figure: figure ? `/figures/${figure}` : null })),
    };
  },
  head: ({ params }) => {
    if (!isSubject(params.subject)) return {};
    const s = params.subject, url = `/act-practice-questions/${s}`;
    return {
      meta: [
        { title: titleFor(s) },
        { name: "description", content: descFor(s) },
        { property: "og:title", content: titleFor(s) },
        { property: "og:description", content: descFor(s) },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...SHARE_IMAGE_META,
        { "script:ld+json": breadcrumbs([[`ACT ${PAGES[s].label} practice questions`, url]]) },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}${url}` }],
    };
  },
  component: Practice,
});

function Practice() {
  const { subject, passage, questions } = Route.useLoaderData();
  const page = PAGES[subject];
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-8 lg:pt-14">
        <h1 className="display-wide text-[2.5rem] leading-[1.02] sm:text-6xl">ACT {page.label} practice questions</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{page.intro}</p>
        <nav aria-label="Other subjects" className="mt-6 flex flex-wrap gap-2">
          {(Object.keys(PAGES) as Subject[]).map((s) => (
            <Link key={s} to="/act-practice-questions/$subject" params={{ subject: s }} aria-current={s === subject ? "page" : undefined} className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-lime hover:text-accent-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background">{PAGES[s].label}</Link>
          ))}
        </nav>

        {passage && (
          <section aria-label="Passage" className="mt-10 rounded-3xl border border-border p-5 sm:p-8">
            <PassageView title={passage.title} body={passage.body} figure={passage.figure} />
          </section>
        )}

        <ol className="mt-10 space-y-6">
          {questions.map((q, i) => {
            const letters = choiceLetters(subject, i + 1, q.choices.length);
            return (
              <li key={q.key} className="rounded-3xl border border-border p-5 sm:p-7">
                <h2 className="text-sm font-semibold text-muted-foreground">Question {i + 1}</h2>
                {q.figure && <img src={q.figure} {...figureSize(q.figure)} alt={`Figure for question ${i + 1}`} className="mx-auto my-4 max-h-80 w-full max-w-md object-contain dark:invert" />}
                <MathText text={q.question} className="mt-2 block text-lg font-medium" />
                <ul className="mt-4 space-y-2">
                  {q.choices.map((c, j) => (
                    <li key={j} className="flex gap-3"><span className="font-semibold">{letters[j]}.</span><MathText text={c} className="min-w-0" /></li>
                  ))}
                </ul>
                <details className="mt-5 border-t border-border pt-4">
                  <summary className="cursor-pointer font-semibold focus-visible:outline-ring">Show the answer and explanation</summary>
                  <Explanation text={withLetters(q.explanation, letters)} className="mt-3" />
                </details>
              </li>
            );
          })}
        </ol>

        <p className="mt-14 text-muted-foreground">
          Want more? A free <Link to="/auth" search={{ mode: "signup" }} className={LINK}>{APP_NAME} account</Link> has hundreds more questions, timed sections and a plan built around your test date. Or read the <Link to="/faq" hash={page.faq} className={LINK}>tips for ACT {page.label}</Link>.
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
