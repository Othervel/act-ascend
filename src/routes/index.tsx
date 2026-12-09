import { createFileRoute, Link } from "@tanstack/react-router";
import { Calculator, Flame, Heart, Layers, Lightbulb, Map, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/act/Logo";
import { APP_NAME, SHARE_IMAGE_META, SUBJECTS } from "@/config/app";
import { ScoreRidge, TryQuestion, WordFill } from "@/components/act/Landing";
import { useEffect, useState } from "react";
import { WelcomeIntro } from "@/components/act/WelcomeIntro";
import { DonateDialog, FeedbackDialog } from "@/components/act/SupportDialogs";
import { shouldShowIntro } from "@/lib/intro-visit";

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
    ],
  }),
  component: Landing,
});

const FEATURES = [
  { icon: Map, title: "A road to test day", body: "A week-by-week plan from your weakest topics and your test date, with a date, a time and a reason for every task, plus a calendar view and a test-day checklist." },
  { icon: Lightbulb, title: "Explanations that teach", body: "Every answer shows why it's right, plus the mistake behind each wrong choice." },
  { icon: Calculator, title: "Desmos built in", body: "The graphing calculator sits next to math questions, just like on test day." },
  { icon: Layers, title: "Formulas and flashcards", body: "98 math formulas and every grammar rule, with flip cards to drill them." },
  { icon: Flame, title: "Streaks and badges", body: "A daily goal and a question of the day keep you coming back." },
  { icon: RotateCcw, title: "Mistakes come back", body: "Questions you miss return until you get them right." },
];

const STEPS = [
  { title: "Take the diagnostic", body: "A short mix of all four sections shows where you stand today." },
  { title: "Get your roadmap", body: "A week-by-week plan built around your test date, target score and weakest topics." },
  { title: "Practice and climb", body: "Focused sets with instant feedback. Your estimated score updates as you go." },
];

function Landing() {
  const [introOpen, setIntroOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (shouldShowIntro(() => window.localStorage, () => window.sessionStorage)) setIntroOpen(true);
  }, []);
  // Always animate to visible: SSR renders the hidden start state before reduced motion is known, so a reduced-motion visitor still needs the (instant) move to opacity 1.
  const rise = (i: number) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: reduce ? { duration: 0 } : { delay: 0.1 + i * 0.12, type: "spring" as const, stiffness: 120, damping: 20 } });
  const signup = (label: string, className = "") => <Button asChild size="lg" className={`h-12 rounded-full px-6 text-base ${className}`}><Link to="/auth" search={{ mode: "signup" }}>{label}</Link></Button>;
  return (
    <main id="main" className="landing-page min-h-screen overflow-x-clip bg-background">
      <WelcomeIntro open={introOpen} onOpenChange={setIntroOpen} />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo className="text-lg" />
        <div className="flex items-center gap-2">
          {/* Phones get Donate in the footer; the header has no room. */}
          <DonateDialog><Button variant="ghost" className="hidden rounded-full sm:inline-flex"><Heart />Donate</Button></DonateDialog>
          <Button asChild variant="ghost" className="rounded-full"><Link to="/auth">Sign in</Link></Button>
          <Button asChild className="rounded-full"><Link to="/auth" search={{ mode: "signup" }}>Start free</Link></Button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-6 lg:grid-cols-[1fr_1.1fr] lg:pt-12">
        <div>
          <motion.h1 {...rise(0)} className="display-wide text-[2.6rem] sm:text-6xl lg:text-[4.4rem]">Climb your ACT score.</motion.h1>
          <motion.p {...rise(1)} className="mt-6 max-w-md text-lg text-muted-foreground">One diagnostic finds your weak spots. A plan built for your test date tells you what to do each week. Every question explains itself. All of it is free.</motion.p>
          <motion.div {...rise(2)} className="mt-8 flex flex-wrap gap-3">
            {signup("Start the free diagnostic")}
            <Button asChild size="lg" variant="ghost" className="h-12 rounded-full px-6 text-base"><a href="#try">Try a question first</a></Button>
          </motion.div>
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
          <h2 className="display-wide text-4xl sm:text-5xl">Try one.</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">This is what practice feels like: pick an answer and see the explanation straight away. Every question on {APP_NAME} is original and written in the style of the real test.</p>
        </div>
        <TryQuestion cta={signup("Get your full diagnostic")} />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="display-wide text-4xl sm:text-5xl">How it works</h2>
        <ol className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden="true" className="absolute bottom-4 left-[1.375rem] top-4 border-l-2 border-dashed border-foreground/25 md:bottom-auto md:left-6 md:right-6 md:top-[1.375rem] md:border-l-0 md:border-t-2" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[auto_1fr] gap-5 md:block">
              <span className={`relative flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-extrabold ${i === STEPS.length - 1 ? "bg-lime text-accent-foreground ring-2 ring-foreground" : "bg-primary text-primary-foreground"}`}>{i + 1}</span>
              <div className="md:mt-6">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-xs text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="display-wide text-4xl sm:text-5xl">Everything for the climb</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.li
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              {...(reduce ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { delay: (i % 3) * 0.08, type: "spring" as const, stiffness: 140, damping: 20 } })}
              className={`feature-card group rounded-[1.75rem] p-6 ${i === 0 ? "bg-lime text-accent-foreground sm:col-span-2 sm:p-8 lg:row-span-2" : "bg-card"}`}
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${i === 0 ? "bg-primary text-primary-foreground" : "bg-lime text-accent-foreground"}`}><f.icon className="h-5 w-5" /></span>
              <h3 className={`mt-5 font-semibold ${i === 0 ? "display-wide text-3xl sm:text-4xl" : "text-lg"}`}>{f.title}</h3>
              <p className={`mt-2 ${i === 0 ? "max-w-md text-lg" : "text-sm text-muted-foreground"}`}>{f.body}</p>
              {i === 0 && <RoadSketch />}
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <h2 className="sr-only">Why it's free</h2>
        <WordFill className="display-wide max-w-5xl text-3xl leading-[1.12] sm:text-5xl sm:leading-[1.08]" text={`A good ACT score opens doors. Getting one shouldn't depend on what your family can pay for tutoring, so ${APP_NAME} is free for every student, with no trial and no paywall.`} />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="mb-5 text-2xl font-bold">Questions people ask</h2>
        <div className="divide-y divide-border border-y border-border">
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Is it really free?</summary><p className="mt-3 max-w-3xl text-muted-foreground">Yes. Practice questions, diagnostics, full-length tests and your roadmap are all free. Donations help keep it running, but they're optional and unlock nothing extra.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Are these official ACT questions?</summary><p className="mt-3 max-w-3xl text-muted-foreground">No. Questions are original, ACT-style practice written for {APP_NAME}, with AI assistance and review.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Does it cover Science?</summary><p className="mt-3 max-w-3xl text-muted-foreground">Yes. Science practice uses real-looking tables and graphs, and the composite score follows the new ACT, which counts English, Math and Reading.</p></details>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-primary-foreground sm:px-12 sm:py-20">
          <h2 className="display-wide max-w-2xl text-4xl sm:text-6xl">Your next point starts today.</h2>
          <p className="mt-5 max-w-lg text-primary-foreground/75">The diagnostic takes about 15 minutes. You'll leave with a plan built for your test date.</p>
          {signup("Start the free diagnostic", "mt-8 bg-lime text-accent-foreground hover:bg-lime/90")}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} {APP_NAME}. Not affiliated with ACT, Inc.</span>
          <nav className="flex flex-wrap items-center gap-5"><Button variant="link" className="h-auto p-0 text-muted-foreground" onClick={() => setIntroOpen(true)}>Replay intro</Button><DonateDialog><Button variant="link" className="h-auto p-0 text-muted-foreground">Donate</Button></DonateDialog><FeedbackDialog><Button variant="link" className="h-auto p-0 text-muted-foreground">Feedback</Button></FeedbackDialog><Link to="/terms" className="hover:text-foreground">Terms</Link><Link to="/privacy" className="hover:text-foreground">Privacy</Link></nav>
        </div>
      </footer>
    </main>
  );
}

/** A small winding road with weekly stops, echoing the roadmap page. */
function RoadSketch() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 120" className="mt-8 h-auto w-full">
      <path d="M10 95 C 90 95, 110 30, 190 30 S 300 95, 370 80 S 470 20, 510 22" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" opacity=".9" />
      <path d="M10 95 C 90 95, 110 30, 190 30 S 300 95, 370 80 S 470 20, 510 22" fill="none" stroke="var(--lime)" strokeWidth="2" strokeDasharray="10 12" strokeLinecap="round" />
      {[[10, 95], [190, 30], [370, 80], [510, 22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={i === 3 ? "var(--card)" : "currentColor"} stroke="currentColor" strokeWidth="3" />)}
    </svg>
  );
}
