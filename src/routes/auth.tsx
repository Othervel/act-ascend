import { createFileRoute, Link, useHydrated, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Logo } from "@/components/act/Logo";
import { ContourPanel } from "@/components/act/ContourPanel";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";
import { friendlyAuthError, linkError } from "@/lib/auth-errors";
import { takeNextPage } from "@/lib/next-page";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): { mode?: "signup" } => (s["mode"] === "signup" ? { mode: "signup" } : {}),
  head: () => ({
    meta: [
      { title: `Sign in — ${APP_NAME}` },
      { name: "description", content: `Sign in or create your free ${APP_NAME} account to get your ACT diagnostic, roadmap and practice.` },
      { property: "og:title", content: `Sign in — ${APP_NAME}` },
      { property: "og:description", content: `Sign in or create your free ${APP_NAME} account to get your ACT diagnostic, roadmap and practice.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...SHARE_IMAGE_META,
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/auth` }],
  }),
  component: AuthPage,
});

const schema = z.object({ email: z.string().trim().email("Enter a valid email"), password: z.string().min(8, "At least 8 characters") });

/** Whether Google is switched on in Supabase (Authentication, Providers), so the button never shows before it works. */
async function googleEnabled() {
  try {
    const r = await fetch(`${import.meta.env["VITE_SUPABASE_URL"]}/auth/v1/settings`, { headers: { apikey: String(import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]) } });
    const settings = (await r.json()) as { external?: { google?: boolean } };
    return settings.external?.google === true;
  } catch {
    return false;
  }
}

const GoogleG = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

type Mode = "signin" | "signup" | "forgot" | "resend";
const TITLES: Record<Mode, string> = { signin: "Welcome back", signup: "Create your account", forgot: "Reset your password", resend: "Get a new link" };
const EXPIRED = "That link has expired or was already used. If you've confirmed your email before, just sign in. If not, we'll send you a new link.";

function AuthPage() {
  const search = Route.useSearch();
  const { history } = useRouter();
  const hydrated = useHydrated(); // On a slow phone, a tap before the page is ready would only reload it.
  const [mode, setMode] = useState<Mode>(search.mode === "signup" ? "signup" : "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  /** The confirmation email can be sent again: right after signing up, or when signing in before confirming. */
  const [canResend, setCanResend] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [googleOn, setGoogleOn] = useState(false);

  useEffect(() => { void googleEnabled().then(setGoogleOn); }, []);

  useEffect(() => {
    // Read before the Supabase client starts: it takes the sign-in details out of the address.
    const { href } = window.location;
    const confirmed = /[#&]access_token=/.test(href) && /[#&]type=signup/.test(href);
    const problem = linkError(href);
    if (problem === "expired") { setMode("resend"); setNotice(EXPIRED); }
    if (problem === "other") setError("Sign-in didn't finish. Try again, or use your email.");
    let left = false;
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && !left) {
        left = true;
        if (confirmed) toast.success("Your email is confirmed and you're signed in.");
        else if (problem === "expired") toast.info("That link has expired or was already used, but you're already signed in.");
        history.replace(takeNextPage());
      }
      if (!session && confirmed && event === "INITIAL_SESSION") setNotice("Your email is confirmed. Sign in to start.");
    });
    return () => data.subscription.unsubscribe();
  }, [history]);

  function switchTo(next: Mode) {
    setMode(next); setSent(null); setError(null); setNotice(null); setCanResend(false); setPassword("");
  }

  async function sendConfirmation() {
    const r = z.string().trim().email().safeParse(email);
    if (!r.success) return setError("Enter a valid email");
    setError(null);
    setBusy(true);
    const { error: err } = await supabase.auth.resend({ type: "signup", email: r.data, options: { emailRedirectTo: `${window.location.origin}/auth` } });
    setBusy(false);
    if (err) return setError(friendlyAuthError(err.message));
    setNotice(null);
    setCanResend(true);
    setSent(`If ${r.data} still needs confirming, a new link is on its way. Open it and you'll be signed in. If it doesn't come, check your spam folder. If you've already confirmed, just sign in.`);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCanResend(false);
    if (mode === "resend") return sendConfirmation();
    if (mode === "forgot") {
      const r = z.string().trim().email().safeParse(email);
      if (!r.success) return setError("Enter a valid email");
      setBusy(true);
      const { error: err } = await supabase.auth.resetPasswordForEmail(r.data, { redirectTo: `${window.location.origin}/reset-password` });
      setBusy(false);
      if (err) return setError(friendlyAuthError(err.message));
      return setSent("We sent a reset link to your email. You can open it on any device, like your phone. Once you've picked a new password, come back here and sign in with it.");
    }
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Check your details");
    if (mode === "signup" && !agreed) return setError("Please confirm you're 13 or older and agree to the Terms and Privacy Policy.");
    setBusy(true);
    if (mode === "signup") {
      const { data, error: err } = await supabase.auth.signUp({ ...parsed.data, options: { emailRedirectTo: `${window.location.origin}/auth` } });
      setBusy(false);
      if (err) return setError(friendlyAuthError(err.message));
      // Supabase sends no email for an address that already has an account, and says so only with an empty list here.
      if (data.user?.identities?.length === 0) return setError("An account with this email already exists. Sign in instead, or reset your password if you forgot it.");
      if (!data.session) {
        setCanResend(true);
        setSent(`We sent a link to ${parsed.data.email}. Open it to confirm your account and you'll be signed in. If it doesn't come in a few minutes, check your spam folder.`);
      }
    } else {
      const { error: err } = await supabase.auth.signInWithPassword(parsed.data);
      setBusy(false);
      if (err) {
        setCanResend(/not confirmed/i.test(err.message));
        return setError(friendlyAuthError(err.message));
      }
    }
  }

  async function google() {
    if (mode === "signup" && !agreed) return setError("Please confirm you're 13 or older and agree to the Terms and Privacy Policy.");
    const { error: err } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/auth` } });
    if (err) toast.error("Sign-in didn't work. Please try again.");
  }

  const withPassword = mode === "signin" || mode === "signup";
  const problem = (
    <>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {canResend && <Button type="button" variant="outline" disabled={busy} className="h-12 rounded-full" onClick={() => void sendConfirmation()}>Send a new link</Button>}
    </>
  );

  return (
    <main id="main" className="grid min-h-screen bg-background p-3 lg:grid-cols-[1fr_1fr] lg:gap-3">
      <ContourPanel className="hidden rounded-[2rem] bg-[#141414] p-12 text-[#f5f5f2] dark:ring-1 dark:ring-white/10 lg:flex lg:flex-col [&>div.relative]:flex [&>div.relative]:h-full [&>div.relative]:flex-col">
        <Link to="/" aria-label={`${APP_NAME} home`} className="self-start rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-lime"><Logo className="text-lg" /></Link>
        <div className="mt-auto">
          <p className="display-wide max-w-md text-5xl leading-[1]">Your plan to test day starts here.</p>
          <ul className="mt-8 grid max-w-md gap-3 text-[#f5f5f2]/80">
            {["A diagnostic that finds your weak spots", "A week-by-week roadmap for your test date", "Practice with an explanation for every answer"].map((t) => (
              <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-lime" />{t}</li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-[#f5f5f2]/60">Free for every student. No ads, no trial.</p>
        </div>
      </ContourPanel>
      <div className="flex items-center justify-center px-1 py-7 sm:px-4">
      <div className="w-full max-w-md">
        <div className="mb-5 rounded-[2rem] bg-[#141414] p-6 text-[#f5f5f2] lg:hidden">
          <Link to="/" aria-label={`${APP_NAME} home`} className="inline-block rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-lime"><Logo /></Link>
          <p className="display-wide mt-6 text-[1.7rem] leading-[1.02]">Your plan to test day starts here.</p>
          <p className="mt-2 text-sm text-[#f5f5f2]/70">Free for every student. No ads, no trial.</p>
        </div>
        <div className="rounded-[2rem] bg-card p-7 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight">{TITLES[mode]}</h1>
          {notice && <p className="mt-4 rounded-2xl bg-lime p-4 text-sm text-accent-foreground" role="status">{notice}</p>}
          {sent ? (
            <div className="mt-4 grid gap-4">
              <p className="rounded-2xl bg-lime p-4 text-sm text-accent-foreground" role="status">{sent}</p>
              {problem}
            </div>
          ) : (
            <>
              {withPassword && googleOn && (
                <div className="mt-6 grid gap-3">
                  <Button type="button" variant="outline" className="h-12 rounded-full border-[#747775] bg-[#FFFFFF] text-[#1F1F1F] hover:bg-[#F7F7F7] hover:text-[#1F1F1F]" onClick={google}>
                    <GoogleG /> Continue with Google
                  </Button>
                  {mode === "signin" && <p className="text-xs text-muted-foreground">New here? By continuing with Google you confirm you're 13 or older and agree to the <Link to="/terms" target="_blank" className="underline underline-offset-4">Terms</Link> and <Link to="/privacy" target="_blank" className="underline underline-offset-4">Privacy Policy</Link>.</p>}
                  <div className="my-2 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or with email<span className="h-px flex-1 bg-border" /></div>
                </div>
              )}
              <form onSubmit={submit} className={googleOn && withPassword ? "grid gap-4" : "mt-6 grid gap-4"} noValidate>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" autoComplete="email" className="h-12 rounded-2xl" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                {withPassword && (
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} className="h-12 rounded-2xl" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                )}
                {mode === "signup" && (
                  <div className="flex items-start gap-3 text-sm">
                    <Checkbox id="agree" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
                    <Label htmlFor="agree" className="font-normal leading-snug">
                      I'm 13 or older and I agree to the <Link to="/terms" target="_blank" className="underline underline-offset-4">Terms</Link> and <Link to="/privacy" target="_blank" className="underline underline-offset-4">Privacy Policy</Link>.
                    </Label>
                  </div>
                )}
                {problem}
                <Button type="submit" disabled={busy || !hydrated} className="h-12 rounded-full text-base">
                  {busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : mode === "resend" ? "Send a new link" : "Sign in"}
                </Button>
              </form>
            </>
          )}
          <div className="mt-6 flex flex-wrap justify-between gap-2 text-sm [&>button]:-mx-3 [&>button]:min-h-9 [&>button]:rounded-full [&>button]:px-3 [&>button]:transition-colors [&>button:hover]:bg-lime [&>button:hover]:text-accent-foreground [&>button:hover]:no-underline">
            {mode === "signin" ? (
              <>
                <button className="font-medium underline-offset-4 hover:underline" onClick={() => switchTo("signup")}>Create an account</button>
                <button className="text-muted-foreground hover:underline" onClick={() => switchTo("forgot")}>Forgot password?</button>
              </>
            ) : (
              <button className="font-medium underline-offset-4 hover:underline" onClick={() => switchTo("signin")}>{mode === "forgot" && sent ? "Sign in with my new password" : mode === "signup" && !sent ? "I already have an account" : "Back to sign in"}</button>
            )}
          </div>
        </div>
      </div>
      </div>
    </main>
  );
}
