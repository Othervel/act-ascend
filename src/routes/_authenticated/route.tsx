import { createFileRoute, Outlet, redirect, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/act/AppShell";
import { attemptsQuery, isAdminQuery, profileQuery } from "@/lib/queries";
import { keepSaving } from "@/lib/save-queue";
import { rememberPage } from "@/lib/next-page";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ context: { queryClient }, location }) => {
    // The saved session, not a server round trip: every read and write is still checked by the database's own rules.
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) {
      rememberPage(location.href);
      throw redirect({ to: "/auth" });
    }
    // Nearly every page needs these, so they load alongside the page's code instead of after it.
    void queryClient.prefetchQuery(profileQuery(user.id));
    void queryClient.prefetchQuery(attemptsQuery(user.id));
    return { user };
  },
  // Sent with the first HTML, so the page has a shape before any script runs.
  pendingComponent: AppSkeleton,
  component: Layout,
});

function Layout() {
  const { user, queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const profile = useQuery(profileQuery(user.id));
  const admin = useQuery(isAdminQuery(user.id));

  useEffect(() => keepSaving(user.id, () => {
    for (const key of ["attempts", "test-sessions", "finished-tests"]) void queryClient.invalidateQueries({ queryKey: [key, user.id] });
  }), [queryClient, user.id]);

  useEffect(() => {
    let signedOut = false;
    const { data } = supabase.auth.onAuthStateChange((e) => {
      if (e !== "SIGNED_OUT") return;
      signedOut = true;
      navigate({ to: "/auth" });
    });
    return () => {
      data.subscription.unsubscribe();
      // Not sooner: the open page would load everything again with nobody signed in.
      if (signedOut) queryClient.clear();
    };
  }, [navigate, queryClient]);

  const needsOnboarding = profile.isSuccess && !profile.data?.onboarded;
  useEffect(() => {
    if (needsOnboarding && path !== "/onboarding") navigate({ to: "/onboarding" });
  }, [needsOnboarding, path, navigate]);

  if (path === "/onboarding") return <Outlet />;
  if (profile.isPending) return <AppSkeleton />;
  const name = profile.data?.name || user.email || "?";
  const initials = name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  return (
    <AppShell initials={initials} isAdmin={admin.data === true}>
      <Outlet />
    </AppShell>
  );
}

function AppSkeleton() {
  return (
    <div className="min-h-screen bg-background px-4 pt-6 sm:px-6 md:pl-32 md:pr-8 md:pt-8 lg:pl-68" aria-busy="true" aria-label="Loading">
      <div className="fixed inset-y-3 left-3 hidden w-20 rounded-3xl bg-sidebar md:block lg:w-56" />
      <div className="fixed inset-x-3 bottom-3 h-14 rounded-3xl bg-sidebar md:hidden" />
      <Skeleton className="h-12 w-64 max-w-full rounded-full" />
      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Skeleton className="h-96 rounded-3xl" />
        <Skeleton className="h-96 rounded-3xl" />
      </div>
    </div>
  );
}
