import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/act/Logo";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL, SUBJECTS } from "@/config/app";
import { ContourPanel } from "@/components/act/ContourPanel";
import { GAMES, GameList } from "@/components/act/games";
import { ProductTour, ScoreRidge, Trail, TryQuestion, useLandingScroll, WordFill, type TourStep } from "@/components/act/Landing";
import { useState } from "react";
import { WelcomeIntro } from "@/components/act/WelcomeIntro";
import { DonateDialog, FeedbackDialog } from "@/components/act/SupportDialogs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${APP_NAME} — Climb your ACT score` },
      { name: "description", content: "Take a diagnostic, get a week-by-week roadmap, and practice every ACT section with instant explanations." },
      { property: "og:title", content: `${APP_NAME} — Climb your ACT score` },
      { property: "og:description", content: "Diagnostic, personal roadmap and focused ACT practice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
      { "script:ld+json": { "@context": "https://schema.org", "@type": "WebSite", name: APP_NAME, url: SITE_URL, description: "Free ACT prep: a diagnostic, a week-by-week roadmap and practice for every section with explanations." } },
      { "script:ld+json": { "@context": "https://schema.org", "@type": "Organization", name: APP_NAME, url: SITE_URL, logo: `${SITE_URL}/icon-512.png` } },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Landing,
});

const TOUR: TourStep[] = [
  { title: "A road to test day", body: "A week-by-week plan from your weakest topics and your test date, with a date, a time and a reason for every task, plus a calendar view and a test-day checklist.", screen: "/tour/roadmap.webp", alt: "The roadmap page: this week's focus, time left, the checkpoint and the road of weekly stops" },
  { title: "Today's set, picked for you", body: "Ten questions a day built from your own answers: reviews that are due come first, then the topics you miss most.", screen: "/tour/today.webp", alt: "Today's set on the dashboard: four reviews, then Trigonometry, Inferences and Punctuation marked as needing work" },
  { title: "Mistakes come back until they stick", body: "Questions you miss or guess return after a gap, and the gap grows each time you get them right.", screen: "/tour/review.webp", alt: "The Review page listing missed questions that are due, with how many times each was missed" },
  { title: "Explanations that teach", body: "Every answer is worked step by step, plus the mistake behind each wrong choice.", screen: "/tour/explain.webp", alt: "A missed geometry question with its step-by-step explanation and why the other choices are wrong" },
  { title: "Desmos built in", body: "The graphing calculator sits next to math questions, just like on the online ACT.", screen: "/tour/desmos.webp", alt: "The Desmos graphing calculator showing a parabola and a line crossing at two points" },
  { title: "Formulas and flashcards", body: "98 math formulas and every grammar rule, with flip cards to drill them.", screen: "/tour/cards.webp", alt: "A math formula flashcard: same base, add the exponents" },
];

const STEPS = [
  { title: "Take the diagnostic", body: "A short mix of all four sections shows where you stand today." },
  { title: "Get your roadmap", body: "A week-by-week plan built around your test date, target score and weakest topics." },
  { title: "Practice and climb", body: "Focused sets with instant feedback. Your practice estimate, with a likely range, updates as you go." },
];

function Landing() {
  const [introOpen, setIntroOpen] = useState(false);
  const root = useLandingScroll();
  const signup = (label: string, className = "") => <Button asChild size="lg" className={`h-auto min-h-12 whitespace-normal rounded-full px-6 text-base ${className}`}><Link to="/auth" search={{ mode: "signup" }}>{label}</Link></Button>;
  return (
    <main ref={root} id="main" className="landing-page min-h-screen overflow-x-clip bg-background">
      <WelcomeIntro open={introOpen} onOpenChange={setIntroOpen} />
      <header className="site-header mx-auto max-w-6xl py-5">
        <Logo className="whitespace-nowrap text-lg" />
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Phones get Donate in the footer; the header has no room. */}
          <Button asChild variant="ghost" className="hidden rounded-full sm:inline-flex"><Link to="/schools">For schools</Link></Button>
          <DonateDialog><Button variant="ghost" className="hidden rounded-full md:inline-flex"><Heart />Donate</Button></DonateDialog>
          <Button asChild variant="ghost" className="rounded-full"><Link to="/auth">Sign in</Link></Button>
          <Button asChild className="rounded-full"><Link to="/auth" search={{ mode: "signup" }}>Start free</Link></Button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 pb-16 pt-6 lg:grid-cols-[1fr_1.1fr] lg:pt-12">
        <div>
          {/* The headline and intro paint with the HTML: they are the largest paint, so no entrance on them. */}
          <h1 className="display-wide text-[2.6rem] sm:text-6xl lg:text-[4.4rem]">Climb your ACT score.</h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">One diagnostic estimates your score and finds your weak spots. A plan built for your test date tells you what to do each week. Every question explains itself. All of it is free.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {signup("Start the free diagnostic")}
            <Button asChild size="lg" variant="ghost" className="h-12 rounded-full px-6 text-base"><a href="#try">Try a question first</a></Button>
          </div>
          <div className="mt-5">
            <Button variant="link" className="h-auto min-h-6 gap-2 p-0 text-muted-foreground hover:text-foreground" onClick={() => setIntroOpen(true)}><span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime text-accent-foreground"><Play className="!size-3 fill-current" /></span>Take the 1-minute tour</Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Counselor or teacher? <Link to="/schools" className="inline-block rounded-sm py-1 font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground">Get the share kit for your school</Link></p>
        </div>
        <div className="-mx-2 sm:mx-0"><ScoreRidge /></div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 md:grid-cols-4">
          {SUBJECTS.map((s, i) => (
            <div key={s.id} className={`py-8 pr-4 ${i % 2 ? "pl-5 md:pl-6" : ""} ${i > 0 ? "md:border-l md:border-border md:pl-6" : ""} ${i === 1 ? "border-l border-border" : ""} ${i === 3 ? "border-l border-border" : ""} ${i > 1 ? "border-t border-border md:border-t-0" : ""}`}>
              <p className="font-semibold">{s.label}</p>
              <p className="mt-3 display-wide text-5xl tabular-nums">{s.questions}</p>
              <p className="mt-2 text-sm text-muted-foreground">questions in {s.minutes} minutes</p>
            </div>
          ))}
        </div>
      </section>

      <section id="try" className="mx-auto grid max-w-6xl scroll-mt-6 gap-8 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <h2 data-headline className="display-wide text-4xl sm:text-5xl">Try one.</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">This is what practice feels like: pick an answer and see the explanation straight away. Every question on {APP_NAME} is original and written in the style of the real test.</p>
          <p className="mt-4 max-w-sm text-muted-foreground">With a free account there is a new one every day, in the section you choose, with a streak to keep and badges to earn.</p>
        </div>
        <TryQuestion cta={signup("Get your full diagnostic")} />
      </section>

      <section aria-labelledby="trap-title" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-lime p-6 text-accent-foreground sm:p-10 md:flex-row md:items-center md:justify-between">
          <div><h2 id="trap-title" data-headline className="display-wide text-3xl sm:text-5xl">Trap of the Day</h2><p className="mt-3 max-w-lg">One ACT question a day where the obvious answer is wrong. No account, 30 seconds.</p></div>
          <Button asChild size="lg" className="h-12 shrink-0 self-start rounded-full px-6 text-base md:self-center"><Link to="/trap">Try to get out</Link></Button>
        </div>
        <h2 data-headline className="display-wide mb-6 mt-16 text-4xl sm:text-5xl">Play with a friend.</h2>
        <div data-players><GameList games={GAMES.filter((g) => g.to !== "/trap")} big /></div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 data-headline className="display-wide text-4xl sm:text-5xl">How it works</h2>
        <Trail />
        <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[auto_1fr] gap-5 md:block">
              <span data-step-mark className="flex h-11 w-11 items-center justify-center rounded-full bg-lime font-display text-lg font-extrabold text-accent-foreground ring-2 ring-foreground transition-colors duration-300 data-[ahead]:bg-card data-[ahead]:text-foreground data-[ahead]:ring-border">{i + 1}</span>
              <div className="md:mt-6">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-xs text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 data-headline className="display-wide text-4xl sm:text-5xl">Everything for the climb</h2>
        <ProductTour steps={TOUR} />
      </section>

      <section aria-labelledby="schools" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-semibold text-muted-foreground">For counselors and teachers</p>
            <h2 id="schools" data-headline className="display-wide mt-3 text-4xl sm:text-5xl">Share it with every student.</h2>
            <p className="mt-4 max-w-lg text-muted-foreground">There's a printable flyer with a QR code, an announcement you can paste into Google Classroom, and the privacy facts your school will ask about.</p>
            <Button asChild size="lg" className="mt-8 h-12 rounded-full px-6 text-base"><Link to="/schools">Get the share kit</Link></Button>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-border">
            {[["No cost, ever", "No trial, no paid tier, no paywall."], ["No ads or trackers", "No analytics, ad trackers or tracking cookies."], ["Runs on Chromebooks", "Any browser, any device. Nothing to install."]].map(([t, b]) => (
              <li key={t} className="flex items-start gap-4 bg-background p-5">
                <span aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 rounded-full bg-lime ring-2 ring-foreground" />
                <span><span className="block font-semibold">{t}</span><span className="text-sm text-muted-foreground">{b}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="sr-only">Why it's free</h2>
        <WordFill className="display-wide max-w-5xl text-3xl leading-[1.12] sm:text-5xl sm:leading-[1.08]" text={`A good ACT score opens doors. Getting one shouldn't depend on what your family can pay for tutoring, so ${APP_NAME} is free for every student, with no trial and no paywall.`} />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="mb-5 text-2xl font-bold">Questions people ask</h2>
        <div className="landing-faq divide-y divide-border border-y border-border">
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Is it really free?</summary><p className="mt-3 max-w-3xl text-muted-foreground">Yes. Practice questions, diagnostics, full-length tests and your roadmap are all free. Donations help keep it running, but they're optional and unlock nothing extra.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Are these official ACT questions?</summary><p className="mt-3 max-w-3xl text-muted-foreground">No. Questions are original, ACT-style practice written for {APP_NAME}, with AI assistance and review.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Is the score estimate my real ACT score?</summary><p className="mt-3 max-w-3xl text-muted-foreground">No. It's a practice estimate worked out from your answers to our original questions, shown with a likely range. Only the ACT gives official scores.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Does it cover Science?</summary><p className="mt-3 max-w-3xl text-muted-foreground">Yes. Science practice uses real-looking tables and graphs, and the composite score follows the new ACT, which counts English, Math and Reading.</p></details>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <ContourPanel className="rounded-[2rem] bg-[#141414] px-6 py-14 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:px-12 sm:py-20">
          <h2 data-headline className="display-wide max-w-2xl text-4xl sm:text-6xl">Your next point starts today.</h2>
          <p className="mt-5 max-w-lg text-[#f5f5f2]/75">The diagnostic takes about 20 minutes. You'll leave with a plan built for your test date.</p>
          {signup("Start the free diagnostic", "mt-8 bg-lime text-accent-foreground hover:bg-white hover:text-[#111] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0")}
        </ContourPanel>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} {APP_NAME}. Not affiliated with ACT, Inc.</span>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 [&>*]:min-h-8"><Link to="/play" className="inline-flex items-center hover:text-foreground">Games</Link><Link to="/trap" className="inline-flex items-center hover:text-foreground">Trap of the Day</Link><Link to="/class" className="inline-flex items-center hover:text-foreground">Class Mode</Link><Link to="/how-close" className="inline-flex items-center hover:text-foreground">How close we are</Link><Link to="/schools" className="inline-flex items-center hover:text-foreground">For schools</Link><Link to="/faq" className="inline-flex items-center hover:text-foreground">ACT questions</Link><Link to="/act-practice-questions/$subject" params={{ subject: "math" }} className="inline-flex items-center hover:text-foreground">Practice questions</Link><Link to="/act-study-plan" className="inline-flex items-center hover:text-foreground">Study plan</Link><Link to="/act-math-formulas" className="inline-flex items-center hover:text-foreground">Math formulas</Link><Link to="/act-grammar-rules" className="inline-flex items-center hover:text-foreground">Grammar rules</Link><Button variant="link" className="h-auto p-0 text-muted-foreground" onClick={() => setIntroOpen(true)}>Take the tour</Button><DonateDialog><Button variant="link" className="h-auto p-0 text-muted-foreground">Donate</Button></DonateDialog><FeedbackDialog><Button variant="link" className="h-auto p-0 text-muted-foreground">Feedback</Button></FeedbackDialog><Link to="/terms" className="inline-flex items-center hover:text-foreground">Terms</Link><Link to="/privacy" className="inline-flex items-center hover:text-foreground">Privacy</Link></nav>
        </div>
      </footer>
    </main>
  );
}
