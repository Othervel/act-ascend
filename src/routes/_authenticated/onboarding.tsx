import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/act/Logo";
import { ProfileForm } from "@/components/act/ProfileForm";
import { APP_NAME } from "@/config/app";
import { readWelcomeGoals, writeWelcomePreference, WELCOME_GOALS_KEY, type WelcomeGoals } from "@/lib/welcome-preferences";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: `Welcome — ${APP_NAME}` }, { name: "description", content: "Set up your study plan." }, { property: "og:title", content: `Welcome — ${APP_NAME}` }, { property: "og:description", content: "Set up your study plan." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Onboarding,
});

function Onboarding() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const [goals, setGoals] = useState<WelcomeGoals | null>(null);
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
          <ProfileForm
            key={goals ? "draft" : "blank"}
            userId={user.id}
            defaults={{ name: "", test_date: goals?.test_date ?? "", target_score: String(goals?.target_score ?? 30), daily_goal: "20", weak_sections: [] }}
            submitLabel="Continue to dashboard"
            onSaved={() => {
              writeWelcomePreference(WELCOME_GOALS_KEY, "null");
              navigate({ to: "/dashboard" });
            }}
          />
        </div>
      </div>
    </div>
  );
}
