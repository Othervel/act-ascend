import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: `Terms of Service — ${APP_NAME}` },
      { name: "description", content: "The rules for using ACT Ascend, the free ACT prep site: who can sign up, what you can post and how accounts work." },
      { property: "og:title", content: `Terms of Service — ${APP_NAME}` },
      { property: "og:description", content: "The rules for using ACT Ascend, the free ACT prep site: who can sign up, what you can post and how accounts work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms` }],
  }),
  component: Page,
});

function Page() {
  return (
    <main id="main" className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-6">
        <article className="mx-auto max-w-3xl space-y-4 rounded-3xl bg-card p-6 leading-relaxed text-muted-foreground sm:p-8 [&_h2]:pt-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          <h1 className="display-wide text-4xl text-foreground sm:text-5xl">Terms of Service</h1>
          <p className="pt-2 text-sm">Last updated December 22, 2026</p>
          <p>By creating an account or using {APP_NAME}, you agree to these terms.</p>

          <h2>Who can use it</h2>
          <p>You must be 13 or older to create an account. Keep your password private; you're responsible for what happens on your account.</p>

          <h2>What {APP_NAME} is</h2>
          <p>{APP_NAME} is a free study tool for ACT preparation. It is not affiliated with or endorsed by ACT, Inc. ACT® is a registered trademark of its owner and is used here only to describe the test this site helps you study for. All practice questions are original. Score estimates are approximations and do not guarantee any result on the real test.</p>

          <h2>Fair use</h2>
          <ul>
            <li>Use the site for your own studying.</li>
            <li>Don't copy or resell our questions, explanations or other content.</li>
            <li>Don't try to break, overload or get into parts of the site you aren't allowed to use.</li>
          </ul>
          <p>We may suspend or delete accounts that break these rules.</p>

          <h2>ACT Talk</h2>
          <p>ACT Talk lets students explain and ask about practice questions. What you post is seen by other signed-in students under your nickname, so:</p>
          <ul>
            <li>Be kind. No bullying, threats, hate, sexual content or swearing.</li>
            <li>Keep it private. Never post your or anyone else's real name, school, address, phone number, email or social accounts.</li>
            <li>Don't post links, ads or questions from a real ACT test.</li>
            <li>Write your own words. You keep the rights to what you write and let us show it on the site.</li>
          </ul>
          <p>We check each student's first 3 posts, and later posts that look off, before others see them. We hide reported posts until we've looked. We can remove any post or stop anyone from posting. We can't read everything before it appears, and advice from other students can be wrong. Report anything that breaks these rules with the Report button. If someone is in danger, call 911; to talk to someone any time, call or text 988.</p>

          <h2>Donations</h2>
          <p>Donations are optional, one-time gifts sent through Cash App. They don't buy any features or services, there is no subscription, and they are not refundable through us.</p>

          <h2>No guarantees</h2>
          <p>The site is provided "as is" and "as available." We work to keep it accurate and online, but we don't promise it will be error-free or always available, and we may change or remove features at any time.</p>

          <h2>Limit of liability</h2>
          <p>To the fullest extent the law allows, {APP_NAME} and the people who run it are not liable for any indirect or consequential losses, or for any test score or admission decision, from your use of the site. Because the site is free, our total liability for any claim is limited to $0, or the smallest amount the law allows.</p>

          <h2>Ending your account</h2>
          <p>You can delete your account at any time in Settings.</p>

          <h2>Changes</h2>
          <p>We may update these terms and will change the date at the top when we do. If you keep using the site after a change, you accept the new terms.</p>

          <p>See also our <Link to="/privacy" className="inline-block rounded-sm py-0.5 font-medium text-foreground underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:bg-lime hover:text-accent-foreground">Privacy Policy</Link>.</p>
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
