import { createFileRoute } from "@tanstack/react-router";
import { Map } from "lucide-react";
import { EmptyState, PageTitle } from "@/components/act/ui";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/_authenticated/roadmap")({
  head: () => ({ meta: [{ title: `Roadmap — ${APP_NAME}` }, { name: "description", content: "Your week-by-week plan appears here after your diagnostic." }, { property: "og:title", content: `Roadmap — ${APP_NAME}` }, { property: "og:description", content: "Your week-by-week plan appears here after your diagnostic." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageTitle title="Roadmap" icon={Map} />
      <EmptyState icon={Map} title="Coming soon" body="Your week-by-week plan appears here after your diagnostic." />
    </div>
  ),
});
