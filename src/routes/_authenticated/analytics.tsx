import { createFileRoute } from "@tanstack/react-router";
import { BarChart3 } from "lucide-react";
import { EmptyState, PageTitle } from "@/components/act/ui";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({ meta: [{ title: `Analytics — ${APP_NAME}` }, { name: "description", content: "Detailed trends appear here once you've practiced." }, { property: "og:title", content: `Analytics — ${APP_NAME}` }, { property: "og:description", content: "Detailed trends appear here once you've practiced." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageTitle title="Analytics" icon={BarChart3} />
      <EmptyState icon={BarChart3} title="Coming soon" body="Detailed trends appear here once you've practiced." />
    </div>
  ),
});
