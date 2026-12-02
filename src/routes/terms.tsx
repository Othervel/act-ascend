import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: `Terms of Service — ${APP_NAME}` },
      { name: "description", content: `Terms of Service for ${APP_NAME}.` },
      { property: "og:title", content: `Terms of Service — ${APP_NAME}` },
      { property: "og:description", content: `Terms of Service for ${APP_NAME}.` },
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
          <h1 className="text-3xl font-bold text-foreground">Terms of Service</h1>
          <p>{APP_NAME} is a study tool for ACT preparation. It is not affiliated with or endorsed by ACT, Inc. Score estimates are approximations and do not guarantee results.</p><p>Use the app for personal study only. Do not share your account or copy question content outside the app.</p><p>We may update features or these terms; continued use means you accept the changes.</p>
        </article>
      </div>
    </div>
  );
}
