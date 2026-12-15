import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/act/Logo";
import { ContourPanel } from "@/components/act/Landing";
import { FeedbackDialog } from "@/components/act/SupportDialogs";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";

const DESCRIPTION = `${APP_NAME} is free ACT prep you can share with every student: a diagnostic, a plan built for their test date and explained practice. No ads, no trackers, no paywall.`;

export const Route = createFileRoute("/schools")({
  head: () => ({
    meta: [
      { title: `For schools and counselors — ${APP_NAME}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${APP_NAME} for schools and counselors` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/schools` }],
  }),
  component: Schools,
});

const HOST = SITE_URL.replace(/^https?:\/\//, "");

const ANNOUNCEMENT = `Free ACT prep for our students: ${APP_NAME} (${HOST}) is a free study site with a diagnostic, a week-by-week plan built around your test date, and practice for English, Math, Reading and Science with an explanation for every answer. There is no cost, no trial and no ads. Sign up with an email address on any Chromebook, laptop or phone. You need to be 13 or older to make an account.`;

// Every line here restates the privacy policy, the terms or what the app does. Keep them in step.
const FACTS = [
  { term: "Cost", detail: "Free for every student. No trial, no paywall. Donations are optional and unlock nothing." },
  { term: "Ads and tracking", detail: "No ads, no analytics, no ad trackers and no tracking cookies." },
  { term: "Student data", detail: "Never sold and never used to train AI. Students can download or delete everything from Settings." },
  { term: "Accounts", detail: "Email sign-up for students 13 and older. Accounts found to belong to someone under 13 are deleted." },
  { term: "Devices", detail: "Runs in the browser on Chromebooks, laptops, tablets and phones. Nothing to install." },
  { term: "Questions", detail: `Original ACT-style questions written for ${APP_NAME} with AI assistance and review. Not affiliated with ACT, Inc.` },
];

const STUDENT_GETS = [
  ["A diagnostic", "A short mix of all four sections that shows where a student stands."],
  ["A roadmap to test day", "Week-by-week tasks built from their test date, target score and weakest topics."],
  ["Explained practice", "Every answer explains why it's right and what went wrong in each wrong choice."],
  ["Timed sections and full tests", "ACT pacing, Desmos next to math questions, and a score report after."],
  ["Study tools", "Math formulas, grammar rules, flashcards and short video lessons by topic."],
  ["Comfort settings", "Dark mode, larger text and keyboard shortcuts."],
] as const;

const FAQ = [
  ["Can I see my students' progress?", "Not at the moment. Each student's progress is private to their own account."],
  ["Is this official ACT material?", `No. ${APP_NAME} is independent and isn't affiliated with or endorsed by ACT, Inc. The questions are original and follow the style of the real test.`],
  ["How is the composite estimated?", "From the student's accuracy so far, on the 1–36 scale. Like the new ACT, it averages English, Math and Reading; Science is reported on its own. It's a study guide, not a prediction."],
  ["Will it ever cost money?", "No. There's no paid tier. The site runs on optional donations."],
  ["How do we reach you?", "Use the feedback form below. Add an email address and we'll reply."],
] as const;

function Schools() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ANNOUNCEMENT);
      setCopied(true);
      toast.success("Announcement copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy. Select the text and copy it instead.");
    }
  };
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background print:min-h-0 print:bg-white">
      <div className="print:hidden">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link to="/" aria-label={`${APP_NAME} home`}><Logo className="text-lg" /></Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="rounded-full"><Link to="/">For students</Link></Button>
            <Button asChild className="rounded-full"><Link to="/auth" search={{ mode: "signup" }}>Try it free</Link></Button>
          </div>
        </header>

        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pt-14">
          <div>
            <p className="font-semibold text-muted-foreground">For schools and counselors</p>
            <h1 className="display-wide mt-4 text-[2.5rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">Free ACT prep you can hand to every student.</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{APP_NAME} gives each student a diagnostic, a plan built for their test date and practice that explains every answer. It costs nothing, shows no ads and doesn't track students.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-12 rounded-full px-6 text-base" onClick={() => window.print()}><Printer />Print the flyer</Button>
              <Button size="lg" variant="outline" className="h-12 rounded-full px-6 text-base" onClick={copy}>{copied ? <Check /> : <Copy />}Copy the announcement</Button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm rotate-[1.5deg] rounded-[1.75rem] bg-card p-3 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)] ring-1 ring-border transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none">
            <Flyer compact />
          </div>
        </section>

        <section aria-labelledby="facts" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 id="facts" className="display-wide text-3xl sm:text-4xl">The short version</h2>
            <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {FACTS.map((f) => (
                <div key={f.term} className="border-t border-foreground py-5">
                  <dt className="font-display text-lg font-extrabold">{f.term}</dt>
                  <dd className="mt-2 text-muted-foreground">{f.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">The full details are in the <Link to="/privacy" className="font-medium text-foreground underline underline-offset-4">privacy policy</Link> and <Link to="/terms" className="font-medium text-foreground underline underline-offset-4">terms</Link>, written in plain words.</p>
          </div>
        </section>

        <section aria-labelledby="gets" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="gets" className="display-wide text-3xl sm:text-4xl">What a student gets</h2>
            <p className="mt-4 max-w-sm text-muted-foreground">Everything below is in the free account. There is nothing to unlock.</p>
            <Button asChild variant="link" className="mt-2 h-auto p-0 text-base"><Link to="/" hash="try">Try a sample question</Link></Button>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl bg-border sm:grid-cols-2">
            {STUDENT_GETS.map(([title, body], i) => (
              <li key={title} className="bg-background p-6">
                <span className="font-display text-sm font-extrabold tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="kit" className="mx-auto max-w-6xl px-5 pb-20">
          <h2 id="kit" className="display-wide text-3xl sm:text-4xl">Share it</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold">Announcement</h3>
              <p className="mt-1 text-sm text-muted-foreground">For email, Google Classroom, a newsletter or morning announcements.</p>
              <blockquote className="mt-5 rounded-2xl bg-secondary p-5 leading-relaxed">{ANNOUNCEMENT}</blockquote>
              <Button className="mt-5 rounded-full" onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy the announcement"}</Button>
            </div>
            <div className="flex flex-col rounded-3xl bg-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold">Flyer</h3>
              <p className="mt-1 text-sm text-muted-foreground">One page, black and white friendly, with a QR code that opens the site. Prints on Letter or A4.</p>
              <div className="mt-5 flex flex-1 items-center gap-6 rounded-2xl bg-secondary p-5">
                <img src="/qr.svg" alt={`QR code that opens ${HOST}`} width={112} height={112} className="h-28 w-28 shrink-0 rounded-lg bg-white p-2" />
                <div className="min-w-0">
                  <p className="font-display text-2xl font-extrabold break-words">{HOST}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Point a phone camera at the code to open the site.</p>
                </div>
              </div>
              <Button className="mt-5 self-start rounded-full" onClick={() => window.print()}><Printer />Print the flyer</Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq" className="mx-auto max-w-6xl px-5 pb-20">
          <h2 id="faq" className="mb-5 text-2xl font-bold">Questions from schools</h2>
          <div className="landing-faq divide-y divide-border border-y border-border">
            {FAQ.map(([q, a]) => (
              <details key={q} className="py-5"><summary className="cursor-pointer text-lg font-semibold focus-visible:outline-ring">{q}</summary><p className="mt-3 max-w-3xl text-muted-foreground">{a}</p></details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16">
          <ContourPanel className="rounded-[2rem] bg-[#141414] px-6 py-14 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 sm:px-12 sm:py-16">
            <h2 className="display-wide max-w-2xl text-3xl sm:text-5xl">Questions, or want to tell us how your students use it?</h2>
            <p className="mt-5 max-w-lg text-[#f5f5f2]/75">Send us a note. Add your email address and we'll get back to you.</p>
            <FeedbackDialog><Button size="lg" className="mt-8 h-12 rounded-full bg-lime px-6 text-base text-accent-foreground hover:bg-lime/90">Contact us</Button></FeedbackDialog>
          </ContourPanel>
        </section>

        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()} {APP_NAME}. Not affiliated with ACT, Inc.</span>
            <nav className="flex flex-wrap gap-5"><Link to="/" className="hover:text-foreground">Home</Link><Link to="/terms" className="hover:text-foreground">Terms</Link><Link to="/privacy" className="hover:text-foreground">Privacy</Link></nav>
          </div>
        </footer>
      </div>

      {/* Only the flyer prints. */}
      <div className="hidden print:block"><Flyer /></div>
    </main>
  );
}

/** The one-page handout. Light ground and ink lines so it reads in black and white. */
function Flyer({ compact = false }: { compact?: boolean }) {
  return (
    <article aria-label="Printable flyer" className={compact ? "rounded-[1.25rem] bg-white p-6 text-[#111]" : "flex h-screen flex-col bg-white p-[0.6in] text-[#111]"}>
      <div className="flex items-center justify-between">
        <Logo className={compact ? "text-sm" : "text-2xl"} />
        <span className={compact ? "text-[0.6rem] font-semibold" : "text-sm font-semibold"}>Free for every student</span>
      </div>
      <h2 className={compact ? "display-wide mt-6 text-[1.7rem] leading-[1]" : "display-wide mt-[0.8in] text-[64pt] leading-[0.95]"}>Climb your ACT score.</h2>
      <ul className={compact ? "mt-4 space-y-1.5 text-xs" : "mt-[0.5in] space-y-4 text-[17pt]"}>
        {["Find your weak spots with a short diagnostic", "Get a week-by-week plan for your test date", "Practice with an explanation for every answer"].map((t) => (
          <li key={t} className="flex gap-2"><span aria-hidden="true" className={compact ? "mt-1 h-2 w-2 shrink-0 rounded-full bg-[#d7e34a] ring-1 ring-[#111]" : "mt-2.5 h-4 w-4 shrink-0 rounded-full bg-[#d7e34a] ring-2 ring-[#111]"} />{t}</li>
        ))}
      </ul>
      <div className={compact ? "mt-6 flex items-end justify-between gap-3 border-t-2 border-[#111] pt-4" : "mt-auto flex items-end justify-between gap-8 border-t-4 border-[#111] pt-[0.4in]"}>
        <div>
          <p className={compact ? "text-[0.6rem]" : "text-[13pt]"}>No cost. No ads. No trial.</p>
          <p className={compact ? "font-display text-base font-extrabold" : "font-display text-[30pt] font-extrabold"}>{HOST}</p>
        </div>
        <img src="/qr.svg" alt="" width={compact ? 72 : 180} height={compact ? 72 : 180} className={compact ? "h-[72px] w-[72px]" : "h-[1.9in] w-[1.9in]"} />
      </div>
      {!compact && <p className="mt-[0.3in] text-[9pt]">Not affiliated with or endorsed by ACT, Inc. Accounts are for students 13 and older.</p>}
    </article>
  );
}
