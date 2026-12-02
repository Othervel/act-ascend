import { createFileRoute } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { EmptyState, PageTitle } from "@/components/act/ui";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: `Admin — ${APP_NAME}` }, { name: "description", content: "Question editor and bulk import are on the way." }, { property: "og:title", content: `Admin — ${APP_NAME}` }, { property: "og:description", content: "Question editor and bulk import are on the way." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageTitle title="Admin" icon={Shield} />
      <EmptyState icon={Shield} title="Coming soon" body="Question editor and bulk import are on the way." />
    </div>
  ),
});
