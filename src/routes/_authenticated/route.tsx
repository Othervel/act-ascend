import { createFileRoute, Outlet, redirect, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/act/AppShell";
import { isAdminQuery, profileQuery } from "@/lib/queries";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  component: Layout,
});

function Layout() {
  const { user } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const profile = useQuery(profileQuery(user.id));
  const admin = useQuery(isAdminQuery(user.id));

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((e) => {
      if (e === "SIGNED_OUT") navigate({ to: "/auth" });
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);

  const needsOnboarding = profile.isSuccess && !profile.data?.onboarded;
  useEffect(() => {
    if (needsOnboarding && path !== "/onboarding") navigate({ to: "/onboarding" });
  }, [needsOnboarding, path, navigate]);

  if (path === "/onboarding") return <Outlet />;
  if (profile.isPending) {
    return (
      <div className="min-h-screen bg-background p-8 md:pl-32 xl:pl-68">
        <Skeleton className="h-12 w-72 rounded-full" />
        <div className="mt-6 grid gap-4 md:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36 rounded-3xl" />)}</div>
      </div>
    );
  }
  const name = profile.data?.name || user.email || "?";
  const initials = name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  return (
    <AppShell initials={initials} isAdmin={admin.data === true}>
      <Outlet />
    </AppShell>
  );
}
