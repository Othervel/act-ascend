import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, BookText, Calculator, BookOpen, FlaskConical, ClipboardCheck, Map, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";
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
    ],
  }),
  component: Landing,
});

const SECTIONS = [
  { icon: BookText, name: "English", body: "Grammar, punctuation and rhetoric — 50 questions in 35 minutes." },
  { icon: Calculator, name: "Math", body: "Algebra through trig — 45 questions in 50 minutes." },
  { icon: BookOpen, name: "Reading", body: "Main ideas, inferences and purpose across four passages." },
  { icon: FlaskConical, name: "Science", body: "Read charts, compare viewpoints and reason from data." },
];

const STEPS = [
  { icon: ClipboardCheck, title: "Take the diagnostic", body: "A balanced mix across all four sections shows where you stand." },
  { icon: Map, title: "Get your roadmap", body: "A weekly plan built around your test date, target and weakest topics." },
  { icon: Target, title: "Practice and climb", body: "Focused sets with instant feedback and clear explanations." },
];

function Landing() {
  const [introOpen, setIntroOpen] = useState(false);
  useEffect(() => {
    if (shouldShowIntro(() => window.localStorage, () => window.sessionStorage)) setIntroOpen(true);
    const elements = document.querySelectorAll(".landing-page section");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("landing-visible"); observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    elements.forEach((element) => { element.classList.add("landing-reveal"); observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="landing-page min-h-screen bg-background">
      <WelcomeIntro open={introOpen} onOpenChange={setIntroOpen} />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo className="text-lg" />
        <div className="flex items-center gap-2">
          {/* Phones get Donate in the footer; the header has no room. */}
          <DonateDialog><Button variant="ghost" className="hidden rounded-full sm:inline-flex"><Heart />Donate</Button></DonateDialog>
          <Button asChild variant="ghost" className="rounded-full"><Link to="/auth">Sign in</Link></Button>
          <Button asChild className="rounded-full"><Link to="/auth" search={{ mode: "signup" }}>Get started <span className="rounded-full bg-lime px-2 py-0.5 text-xs font-semibold text-accent-foreground">Free</span></Link></Button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-12 pt-6">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2rem] bg-card p-8 sm:p-12">
            <div className="flex flex-wrap gap-2"><span className="inline-flex rounded-full bg-lime px-3 py-1 text-xs font-semibold text-accent-foreground">ACT prep, made personal</span><span className="inline-flex rounded-full bg-lime px-3 py-1 text-xs font-semibold text-accent-foreground">100% free</span></div>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">Aim higher.<br />Climb your ACT score.</h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">Find your weak spots in one diagnostic, follow a plan made for your test date, and practice with explanations that actually teach.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-6 text-base"><Link to="/auth" search={{ mode: "signup" }}>Start your diagnostic <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-0 bg-secondary px-6 text-base"><Link to="/auth">I have an account</Link></Button>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-[2rem] bg-lime p-8 text-accent-foreground">
              <p className="text-sm font-medium">Target composite</p>
              <p className="mt-2 text-7xl font-extrabold tracking-tight">32</p>
              <div className="mt-6 flex gap-1">{Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-3 flex-1 rounded-full ${i < 7 ? "bg-primary" : "bg-primary/15"}`} />)}</div>
              <p className="mt-3 text-sm">Set a goal and watch your progress fill in.</p>
            </div>
            <div className="rounded-[2rem] bg-sidebar p-8 text-sidebar-accent-foreground">
              <p className="text-sm text-sidebar-foreground">Every section, one plan</p>
              <p className="mt-2 text-2xl font-bold">English · Math · Reading · Science</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <h2 className="mb-5 text-2xl font-bold tracking-tight">The four sections</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((s) => (
            <div key={s.name} className="rounded-3xl bg-card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary"><s.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 text-lg font-semibold">{s.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="mb-5 text-2xl font-bold tracking-tight">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="rounded-3xl bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                <s.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <div className="border-t border-border pt-10">
          <h2 className="text-2xl font-bold">Why it's free</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">ACT prep shouldn't depend on what your family can afford. {APP_NAME} is free for every student.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="mb-5 text-2xl font-bold">Frequently asked questions</h2>
        <div className="divide-y divide-border border-y border-border">
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Is it really free?</summary><p className="mt-3 max-w-3xl text-muted-foreground">Yes. All practice questions, diagnostics, full-length tests, and your roadmap are free.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">Are these official ACT questions?</summary><p className="mt-3 max-w-3xl text-muted-foreground">No. Questions are original, ACT-style practice written for {APP_NAME}, with AI assistance and review.</p></details>
        </div>
      </section>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} {APP_NAME}. Not affiliated with ACT, Inc.</span>
          <nav className="flex flex-wrap items-center gap-5"><Button variant="link" className="h-auto p-0 text-muted-foreground" onClick={() => setIntroOpen(true)}>Replay intro</Button><DonateDialog><Button variant="link" className="h-auto p-0 text-muted-foreground">Donate</Button></DonateDialog><FeedbackDialog><Button variant="link" className="h-auto p-0 text-muted-foreground">Feedback</Button></FeedbackDialog><Link to="/terms" className="hover:text-foreground">Terms</Link><Link to="/privacy" className="hover:text-foreground">Privacy</Link></nav>
        </div>
      </footer>
    </div>
  );
}
