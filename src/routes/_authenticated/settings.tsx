import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle, Panel } from "@/components/act/ui";
import { supabase } from "@/integrations/supabase/client";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: `Settings — ${APP_NAME}` }, { name: "description", content: "Your account settings." }, { property: "og:title", content: `Settings — ${APP_NAME}` }, { property: "og:description", content: "Your account settings." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = Route.useRouteContext();
  return (
    <div>
      <PageTitle title="Settings" icon={Settings} />
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Signed in</p><p className="text-sm text-muted-foreground">{user.email}</p></div>
        <Button className="rounded-full" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </Panel>
    </div>
  );
}
