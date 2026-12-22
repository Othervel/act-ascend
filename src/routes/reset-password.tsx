import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";
import { friendlyAuthError } from "@/lib/auth-errors";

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
  // A submit before hydration would reload the page and lose what was typed.
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState<string | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return setErr("At least 8 characters");
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) return setErr(friendlyAuthError(error.message));
    toast.success("Password updated. Use it to sign in on your other devices too.");
    navigate({ to: "/dashboard" });
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <Logo className="mb-6" />
        <form onSubmit={submit} className="grid gap-4 rounded-[2rem] bg-card p-8">
          <h1 className="text-2xl font-bold">Set a new password</h1>
          <Label htmlFor="pw">New password</Label>
          <Input id="pw" type="password" autoComplete="new-password" className="h-12 rounded-2xl" value={pw} onChange={(e) => setPw(e.target.value)} />
          {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
          <Button type="submit" disabled={!hydrated} className="h-12 rounded-full">Update password</Button>
        </form>
      </div>
    </div>
  );
}
