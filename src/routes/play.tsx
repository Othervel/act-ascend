import { createFileRoute } from "@tanstack/react-router";
import { GameList } from "@/components/act/games";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SITE_URL } from "@/config/app";
import { breadcrumbs } from "@/lib/seo";

const TITLE = `Free ACT games to play with friends — ${APP_NAME}`;
const DESCRIPTION = "Climb a mountain of ACT traps, find your ACT type, set a trap for a friend and take the Unofficial ACT. Free, no account.";

export const Route = createFileRoute("/play")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: "ACT games to play with friends" }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og/play.png` }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }, { property: "og:image:alt", content: "A row of pencils from the ACT Ascend games" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: `${SITE_URL}/og/play.png` }, { "script:ld+json": breadcrumbs([["Games", "/play"]]) },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/play` }],
  }),
  component: () => (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-4 sm:pt-10">
        <h1 className="display-wide text-[2.25rem] sm:text-6xl">Play</h1>
        <p className="mb-6 mt-3 text-muted-foreground">Free, no account. Better with a friend.</p>
        <GameList big />
      </div>
      <SiteFooter />
    </main>
  ),
});
