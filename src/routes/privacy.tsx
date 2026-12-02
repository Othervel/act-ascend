import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy — ${APP_NAME}` },
      { name: "description", content: `Privacy Policy for ${APP_NAME}.` },
      { property: "og:title", content: `Privacy Policy — ${APP_NAME}` },
      { property: "og:description", content: `Privacy Policy for ${APP_NAME}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen bg-background px-5 py-8">
      <div className="mx-auto max-w-2xl">
        <Link to="/"><Logo /></Link>
        <article className="mt-8 space-y-4 rounded-3xl bg-card p-8 leading-relaxed text-muted-foreground">
          <h1 className="text-3xl font-bold text-foreground">Privacy Policy</h1>
          <p>Many of our students are minors, so we collect only what is needed to run your study plan: your email, a display name, your test date, target score, daily goal, your practice answers, and which hours you had the site open (so we can count how many students are active).</p><p>We never sell your data or show ads. Your practice history is visible only to you.</p><p>You can export your data or delete your account at any time from Settings.</p>
        </article>
      </div>
    </div>
  );
}
