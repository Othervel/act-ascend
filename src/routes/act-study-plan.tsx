import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";
import { TEST_DAY } from "@/config/testday";
import { breadcrumbs } from "@/lib/seo";

const TITLE = `ACT study plan: 4, 8 and 12 weeks — ${APP_NAME}`;
const DESCRIPTION = "Free week-by-week ACT study plans for 4, 8 or 12 weeks, with what to practice each week, a sample weekly schedule and a test-day checklist.";
const LINK = "inline-block py-1 rounded-sm font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground";

const PLANS: { id: string; title: string; who: string; weeks: [when: string, focus: string, work: string][] }[] = [
  {
    id: "4-weeks",
    title: "4-week plan",
    who: "For a test that's coming up soon. Plan on about an hour a day, five days a week, and go after the points that come fastest.",
    weeks: [
      ["Week 1", "Find the gaps", "Take a diagnostic in English, Math and Reading. List your three weakest topics. Start memorizing the math formulas and read through the grammar rules."],
      ["Week 2", "Fix the rules", "Practice punctuation, agreement and sentence structure in English. In Math, work on your weakest topic, untimed, until you can explain each step."],
      ["Week 3", "Add the clock", "Do one timed section on each study day, switching subjects. Spend as long reviewing the section as you spent taking it. End the week with one full timed test."],
      ["Week 4", "Rehearse", "Go over last weekend's full test and redo the questions you missed, then keep the last two days light."],
    ],
  },
  {
    id: "8-weeks",
    title: "8-week plan",
    who: "For most schedules. Plan on three or four sessions a week of 45 to 60 minutes, with room to learn a topic before you're timed on it.",
    weeks: [
      ["Week 1", "Measure", "Take a diagnostic, write down your score for each topic, and look up the score ranges for the colleges you want."],
      ["Weeks 2 and 3", "Weakest topics first", "Pick two English topics and two Math topics. Practice one topic per session, untimed, and log the reason for every miss."],
      ["Week 4", "Reading, and Science if you're taking it", "Practice finding the line that proves each Reading answer. In Science, practice reading axes, units and trends before you look at the choices."],
      ["Week 5", "Check in", "Take a full timed test. Compare it with week 1 and replace any topic that has improved with the next weakest one."],
      ["Weeks 6 and 7", "Timed sections", "Do two timed sections a week and use the other sessions to redo old misses. Practice guessing and moving on when a question runs long."],
      ["Week 8", "Rehearse", "Take one last full test at least five days before the real one. Review it, skim the formulas and rules, and rest."],
    ],
  },
  {
    id: "12-weeks",
    title: "12-week plan",
    who: "For a bigger score jump, or a busy season. Plan on two or three sessions a week of 45 minutes, so school and sports still fit.",
    weeks: [
      ["Week 1", "Measure", "Take a diagnostic and choose a goal score. Put your study days on a calendar now, while it's still empty."],
      ["Weeks 2 to 4", "English and Math basics", "Learn the grammar rules a few at a time and the formulas a topic at a time. Practice each one the same day you learn it, then mix in a few questions from earlier topics."],
      ["Weeks 5 and 6", "Reading and Science", "Work through one passage per session. For each miss, find the line or the data point that proves the right answer."],
      ["Week 7", "First full test", "Take a full timed test, then use the whole week to review it. Update your list of weak topics."],
      ["Weeks 8 to 10", "Mixed and timed", "Keep mixing topics, now against the clock, which is how the real test feels. Move from medium to hard questions in your stronger subjects."],
      ["Week 11", "Second full test", "Take another full test at the time of day your real one starts. Fix pacing problems, not just missed topics."],
      ["Week 12", "Taper", "Redo your logged mistakes, do two short timed sections, and stop studying the night before."],
    ],
  },
];

const WEEK: [day: string, work: string][] = [
  ["Monday", "Learn or review one weak topic, then 15 to 20 untimed questions on it."],
  ["Wednesday", "Same topic again, a little faster. Log every miss with the reason."],
  ["Thursday", "A different subject: one Reading or Science passage, reviewed line by line."],
  ["Saturday", "One timed section, then a full review. Redo last week's misses."],
];

export const Route = createFileRoute("/act-study-plan")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
      { "script:ld+json": breadcrumbs([["ACT study plan", "/act-study-plan"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/act-study-plan` }],
  }),
  component: StudyPlan,
});

function Rows({ rows }: { rows: [string, ...string[]][] }) {
  return (
    <dl className="mt-5 divide-y divide-border border-y border-border">
      {rows.map(([when, ...rest]) => (
        <div key={when} className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
          <dt className="font-semibold">{when}</dt>
          <dd>
            {rest.length > 1 && <p className="font-semibold">{rest[0]}</p>}
            <p className="text-muted-foreground">{rest.at(-1)}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function StudyPlan() {
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-8 lg:pt-14">
        <h1 className="display-wide text-[2.5rem] leading-[1.02] sm:text-6xl">ACT study plan</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">Count the weeks until your test, pick the plan that fits, and put the sessions on your calendar. If you're between two plans, use the longer one's order and skip what you already know.</p>
        <nav aria-label="Plans" className="mt-6 flex flex-wrap gap-2">
          {[...PLANS, { id: "sample-week", title: "Sample week" }, { id: "test-day", title: "Test day" }].map((p) => <a key={p.id} href={`#${p.id}`} className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-lime hover:text-accent-foreground">{p.title}</a>)}
        </nav>

        {PLANS.map((p) => (
          <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="scroll-mt-6 pt-12">
            <h2 id={`${p.id}-h`} className="text-2xl font-bold">{p.title}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">{p.who}</p>
            <Rows rows={p.weeks} />
          </section>
        ))}

        <section id="sample-week" aria-labelledby="sample-week-h" className="scroll-mt-6 pt-12">
          <h2 id="sample-week-h" className="text-2xl font-bold">What one week looks like</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Four sessions from the middle of the 8-week plan. Move the days to fit yours, but keep a gap before you redo a missed question.</p>
          <Rows rows={WEEK} />
        </section>

        <section aria-labelledby="log-h" className="pt-12">
          <h2 id="log-h" className="text-2xl font-bold">Keep a mistake log</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">For every miss, write the topic and one reason: didn't know it, misread it, or ran out of time. The reason tells you what to do next. If you didn't know it, study the topic. If you misread it, slow down on the question itself. If you ran out of time, practice skipping sooner.</p>
        </section>

        <section id="test-day" aria-labelledby="test-day-h" className="scroll-mt-6 pt-12">
          <h2 id="test-day-h" className="text-2xl font-bold">Test-day checklist</h2>
          {TEST_DAY.map((d) => (
            <div key={d.title} className="mt-5">
              <h3 className="font-semibold">{d.title}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">{d.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </section>

        <p className="mt-14 text-muted-foreground">
          Start with the <Link to="/act-math-formulas" className={LINK}>math formulas</Link>, the <Link to="/act-grammar-rules" className={LINK}>grammar rules</Link> or some <Link to="/act-practice-questions/$subject" params={{ subject: "english" }} className={LINK}>practice questions</Link>. A free <Link to="/auth" search={{ mode: "signup" }} className={LINK}>{APP_NAME} account</Link> gives you a diagnostic and builds a plan around your own test date.
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
