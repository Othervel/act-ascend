import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";
import { friendlyAuthError, landingHref, linkError } from "@/lib/auth-errors";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: `Reset password — ${APP_NAME}` },
      { name: "description", content: "Choose a new password." },
      { property: "og:title", content: `Reset password — ${APP_NAME}` },
      { property: "og:description", content: "Choose a new password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Reset,
});

function Reset() {
  const navigate = useNavigate();
  const hydrated = useHydrated(); // On a slow phone, a tap before the page is ready would only reload it.
  const [pw, setPw] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState<"ready" | "expired" | "sent">("ready");

  useEffect(() => {
    // Checked first: with a bad link, someone else could still be signed in here, and their password would be the one changed.
    if (linkError(landingHref())) return setState("expired");
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "INITIAL_SESSION" && !session) setState("expired");
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return setErr("Use at least 8 characters");
    setErr(null);
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) {
      if (/session/i.test(error.message)) setState("expired");
      return setErr(friendlyAuthError(error.message));
    }
    toast.success("Password updated. Use it to sign in on your other devices too.");
    navigate({ to: "/dashboard" });
  }

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    const r = z.string().trim().email().safeParse(email);
    if (!r.success) return setErr("Enter a valid email");
    setErr(null);
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(r.data, { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    if (error) return setErr(friendlyAuthError(error.message));
    setState("sent");
  }

  const problem = err && <p role="alert" className="text-sm text-destructive">{err}</p>;
  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <Logo className="mb-6" />
        {state === "ready" ? (
          <form key="new" onSubmit={submit} className="grid gap-4 rounded-[2rem] bg-card p-8" noValidate>
            <h1 className="text-2xl font-bold">Set a new password</h1>
            <Label htmlFor="pw">New password</Label>
            <Input id="pw" type="password" disabled={!hydrated} autoComplete="new-password" className="h-12 rounded-2xl" value={pw} onChange={(e) => setPw(e.target.value)} />
            {problem}
            <Button type="submit" disabled={busy || !hydrated} className="h-12 rounded-full">{busy ? "Please wait…" : "Update password"}</Button>
          </form>
        ) : (
          <form key="expired" onSubmit={sendLink} className="grid gap-4 rounded-[2rem] bg-card p-8" noValidate>
            <h1 className="text-2xl font-bold">{state === "sent" ? "Check your email" : "This link doesn't work any more"}</h1>
            <p role="status" className="text-muted-foreground">{state === "sent" ? "If that email has an account, a new link is on its way. Check your spam folder if it doesn't come." : "Reset links work once and expire after a while. Enter your email and we'll send you a new one."}</p>
            {state === "expired" && (
              <>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" autoComplete="email" className="h-12 rounded-2xl" value={email} onChange={(e) => setEmail(e.target.value)} />
                {problem}
                <Button type="submit" disabled={busy} className="h-12 rounded-full">{busy ? "Please wait…" : "Send a new link"}</Button>
              </>
            )}
            <Link to="/auth" className="justify-self-start py-1 text-sm font-medium underline-offset-4 hover:underline">Back to sign in</Link>
          </form>
        )}
      </div>
    </main>
  );
}
