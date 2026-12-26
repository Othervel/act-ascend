import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Logo } from "@/components/act/Logo";
import { ProfileForm } from "@/components/act/ProfileForm";
import { profileDefaults } from "@/lib/profile-form";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { APP_NAME } from "@/config/app";
import { profileQuery } from "@/lib/queries";
import { readWelcomeGoals, writeWelcomePreference, WELCOME_GOALS_KEY, type WelcomeGoals } from "@/lib/welcome-preferences";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: `Welcome — ${APP_NAME}` }, { name: "description", content: "Set up your study plan." }, { property: "og:title", content: `Welcome — ${APP_NAME}` }, { property: "og:description", content: "Set up your study plan." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Onboarding,
});

function Onboarding() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const [goals, setGoals] = useState<WelcomeGoals | null>(null);
  const profile = useQuery(profileQuery(user.id));
  const p = profile.data;
  // Read welcome-tour drafts only after hydration.
  useEffect(() => setGoals(readWelcomeGoals()), []);

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-xl">
        <Logo />
        <div className="mt-6 grid gap-5 rounded-[2rem] bg-card p-7 sm:p-9">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Let's set your goals</h1>
            <p className="mt-1 text-muted-foreground">We'll use this to build your plan. Only what we need.</p>
          </div>
          {/* Starts from what's saved, so coming back here never replaces a profile with a blank one. */}
          {profile.isError ? (
            <div className="grid justify-items-start gap-3">
              <p>Couldn't load your profile.</p>
              <Button variant="secondary" className="rounded-full" onClick={() => void profile.refetch()}>Try again</Button>
            </div>
          ) : profile.isPending ? <Skeleton className="h-96 rounded-3xl" /> : (
            <ProfileForm
              key={goals ? "draft" : "blank"}
              userId={user.id}
              defaults={{ ...profileDefaults(p), ...(goals && !p?.onboarded ? { test_date: goals.test_date, target_score: String(goals.target_score) } : {}) }}
              submitLabel="Continue to dashboard"
              onSaved={() => {
                writeWelcomePreference(WELCOME_GOALS_KEY, "null");
                navigate({ to: "/dashboard" });
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
