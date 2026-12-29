import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy — ${APP_NAME}` },
      { name: "description", content: "What ACT Ascend, the free ACT prep site, collects about you, why it's needed, who can see it and how to delete it." },
      { property: "og:title", content: `Privacy Policy — ${APP_NAME}` },
      { property: "og:description", content: "What ACT Ascend, the free ACT prep site, collects about you, why it's needed, who can see it and how to delete it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: Page,
});

function Page() {
  return (
    <main id="main" className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-6">
        <article className="mx-auto max-w-3xl space-y-4 rounded-3xl bg-card p-6 leading-relaxed text-muted-foreground sm:p-8 [&_h2]:pt-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          <h1 className="display-wide text-4xl text-foreground sm:text-5xl">Privacy Policy</h1>
          <p className="pt-2 text-sm">Last updated December 28, 2026</p>
          <p>{APP_NAME} is a free ACT study site. This page explains, in plain words, what we collect, who can see it and what you can do about it.</p>

          <h2>Who can use {APP_NAME}</h2>
          <p>You must be 13 or older to create an account. If we learn that someone under 13 has signed up, we delete the account. A parent can ask us to do this with the Feedback button.</p>

          <h2>What we collect</h2>
          <ul>
            <li>Your email address and password. Passwords are stored scrambled (hashed); nobody can read them, including us.</li>
            <li>If you sign in with Google: your name, email address and profile picture link from your Google account. We never see your Google password.</li>
            <li>What you enter in your profile: display name, test date, target score, daily goal and the sections you want to work on.</li>
            <li>Your practice: the answers you give, how long each one takes, how sure you say you are, why you say you missed a question, bookmarks, notes you leave yourself, and any problems you report with a question.</li>
            <li>Which hours you had the site open, so we can count how many students are active.</li>
            <li>If you use ACT Talk: your nickname, posts and replies, the posts you mark as helpful and the ones you report.</li>
            <li>In the week before your test: our estimate of your score. If you choose to add your real score afterward, we keep it next to our estimate.</li>
            <li>Trap of the Day and the other games need no account. We count how many people played, picked each answer, got each type, shared or tapped through. A link you send holds a random code, so we can count how many people slipped on the same ledge or fell for your trap. Those counts are kept for up to 60 days, with no names. To stop repeat answers we keep a scrambled device and network code for up to two days. It can't be turned back into who you are.</li>
            <li>Feedback you send us, and an email address if you choose to add one.</li>
          </ul>
          <p>Settings such as dark mode, text size and sound stay on your own device and are not sent to us.</p>

          <h2>What we don't do</h2>
          <ul>
            <li>We don't sell your data or show ads.</li>
            <li>We don't use analytics, ad trackers or tracking cookies. The only browser storage we use keeps you signed in and remembers your settings, unfinished practice, flashcards and how your games went.</li>
            <li>We don't use your data to train AI.</li>
          </ul>

          <h2>Who can see your data</h2>
          <p>You can see all of your own data. The site's admin can see each student's email, name, join date, last visit and number of answers, plus feedback and question reports, so we can run the site and answer you. If you post in ACT Talk, other signed-in students see your nickname and what you wrote, never your name or email. Nobody is told who reported a post. If a post is reported and its author deletes it, the admin can still read it. Our public page on how close our estimates are shows totals only, never one student's score. We don't share your data with anyone else, unless the law requires it.</p>

          <h2>Services we use</h2>
          <ul>
            <li><strong className="text-foreground">Supabase</strong> stores the database and handles sign-in.</li>
            <li><strong className="text-foreground">Cloudflare</strong> hosts the website.</li>
            <li><strong className="text-foreground">Resend</strong> delivers practice reminders. They're off unless you turn them on in Settings. If you do, Resend receives your email address, first name and days to your test, and every email has a link to stop them.</li>
            <li><strong className="text-foreground">YouTube</strong> plays lesson videos in its privacy-enhanced mode, and only after you press play.</li>
            <li><strong className="text-foreground">Desmos</strong> runs the graphing calculator in practice, and only loads after you press Calculator. It works under its own privacy policy.</li>
            <li><strong className="text-foreground">Cash App</strong> handles donations. Donating is optional and happens on Cash App, under its own privacy policy.</li>
          </ul>

          <h2>How long we keep it</h2>
          <p>We keep your data while you have an account. When you delete your account, your profile, answers, bookmarks, visit history, question reports, ACT Talk posts and the feedback you sent while signed in are deleted right away, along with the replies under those posts. One exception: if we banned you from ACT Talk, we keep a scrambled copy of your email address so the ban still works. It can't be read as an email. Copies may stay in our database provider's backups for a short time before they are erased.</p>

          <h2>Your choices</h2>
          <p>You can download your data or delete your account at any time from Settings. For any other privacy question or request, use the Feedback button on the site.</p>

          <h2>Changes</h2>
          <p>If we change this policy, we'll update the date at the top. Big changes will be announced on the site.</p>
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
