import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { Logo } from "@/components/act/Logo";
import { useSessionWatch } from "@/hooks/use-session-watch";
import { THEME_SCRIPT } from "@/lib/theme";
import { COMFORT_SCRIPT } from "@/lib/comfort";

function NotFoundComponent() {
  useEffect(() => { document.title = "Page not found — ACT Ascend"; }, []);
  return (
    <main id="main" className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-5">
      <Link to="/" aria-label="ACT Ascend home" className="self-start rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"><Logo className="whitespace-nowrap text-lg" /></Link>
      {/* Faint contour rings: the visitor is off the map. */}
      <svg aria-hidden="true" viewBox="-300 -300 600 600" className="pointer-events-none absolute -right-40 top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 text-foreground/10">
        {Array.from({ length: 9 }, (_, k) => <ellipse key={k} cx="0" cy="0" rx={40 + k * 32} ry={28 + k * 26} transform={`rotate(${k * 4})`} fill="none" stroke="currentColor" strokeWidth="1.5" />)}
      </svg>
      <div className="relative my-auto">
        <p className="display-wide text-[7rem] leading-none sm:text-[11rem]">404</p>
        <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">This trail doesn't go anywhere.</h1>
        <p className="mt-3 max-w-md text-muted-foreground">The page you followed doesn't exist or has moved. Head back to the start, or pick up practice where you left off.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary-hover hover:text-accent-foreground">Back to the start</Link>
          <Link to="/practice" className="inline-flex h-12 items-center rounded-full px-6 font-medium transition-colors hover:bg-lime hover:text-accent-foreground">Go to practice</Link>
        </div>
      </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  // After a deploy, a tab still running the old version asks for script files that no longer exist.
  // Reload once to pick up the new version; the timestamp stops a reload loop if the error is real.
  useEffect(() => {
    if (!/dynamically imported module|Importing a module script failed|error loading dynamically imported/i.test(String(error instanceof Error ? error.message : error))) return;
    try {
      if (Date.now() - Number(sessionStorage.getItem("stale-reload") ?? 0) < 10_000) return;
      sessionStorage.setItem("stale-reload", String(Date.now()));
    } catch { return; }
    location.reload();
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, sets its own head(). Never add og:image or twitter:image
    // here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ACT Ascend — ACT test prep" },
      { name: "description", content: "Diagnose, plan and practice for the ACT with a personal study roadmap." },
      { property: "og:title", content: "ACT Ascend — ACT test prep" },
      { property: "og:description", content: "Diagnose, plan and practice for the ACT with a personal study roadmap." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#eaf27a" },
      { name: "apple-mobile-web-app-title", content: "ACT Ascend" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + COMFORT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="sr-only z-[100] rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useSessionWatch(queryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster />
    </QueryClientProvider>
  );
}
