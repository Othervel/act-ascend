import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/act/Logo";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/config/app";

const UUID = /^[0-9a-f-]{36}$/i;

export const Route = createFileRoute("/stop-emails")({
  validateSearch: (s: Record<string, unknown>): { t?: string } => (typeof s["t"] === "string" && UUID.test(s["t"]) ? { t: s["t"] } : {}),
  head: () => ({ meta: [{ title: `Stop reminder emails — ${APP_NAME}` }, { name: "robots", content: "noindex" }] }),
  server: {
    handlers: {
      // A mail app's own unsubscribe button posts here without opening the page.
      POST: async ({ request }) => {
        const t = new URL(request.url).searchParams.get("t") ?? "";
        if (!UUID.test(t)) return new Response("Bad link", { status: 400 });
        const { error } = await supabase.rpc("reminders_stop", { t });
        return new Response(error ? "Try again" : "Stopped", { status: error ? 500 : 200 });
      },
    },
  },
  component: StopEmails,
});

function StopEmails() {
  const { t } = Route.useSearch();
  const [state, setState] = useState<"ask" | "busy" | "done" | "failed">("ask");
  // A button, not an automatic stop on load: mail scanners open links by themselves.
  async function stop() {
    if (!t) return;
    setState("busy");
    const { error } = await supabase.rpc("reminders_stop", { t });
    setState(error ? "failed" : "done");
  }
  return (
    <main id="main" className="min-h-screen bg-background px-5 py-8">
      <div className="mx-auto max-w-lg">
        <Link to="/" aria-label={`${APP_NAME} home`}><Logo /></Link>
        <div className="mt-8 grid justify-items-start gap-4 rounded-3xl bg-card p-7 sm:p-9" aria-live="polite">
          <h1 className="text-2xl font-bold tracking-tight">{state === "done" ? "Reminders are off" : "Stop practice reminders?"}</h1>
          <p className="text-muted-foreground">
            {state === "done" ? "You won't get any more of these emails. You can turn them back on in Settings." : !t ? "This link is incomplete. You can turn reminders off in Settings." : state === "failed" ? "That didn't go through. Try again, or turn them off in Settings." : "Your account and progress stay just as they are."}
          </p>
          {state !== "done" && t && <Button className="rounded-full" disabled={state === "busy"} onClick={() => void stop()}>{state === "busy" ? "Stopping…" : "Stop the emails"}</Button>}
          {(state === "done" || !t) && <Button asChild variant="secondary" className="rounded-full"><Link to="/settings">Open Settings</Link></Button>}
        </div>
      </div>
    </main>
  );
}
