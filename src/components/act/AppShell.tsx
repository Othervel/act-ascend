import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutGrid, Target, Map, BarChart3, BookOpen, Settings, Shield, Heart, MessageSquare, Sun, Moon, Monitor } from "lucide-react";
import { THEMES, useTheme } from "@/lib/theme";
import { LogoMark } from "./Logo";
import { DonateDialog, FeedbackDialog } from "./SupportDialogs";
import { cn } from "@/lib/utils";

const SIDE_BUTTON = "flex h-12 w-12 items-center justify-center rounded-2xl text-sidebar-foreground transition-[color,background-color,transform] hover:bg-sidebar-accent active:scale-90 motion-reduce:active:scale-100 hover:text-sidebar-accent-foreground";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { to: "/practice", label: "Practice", icon: Target },
  { to: "/roadmap", label: "Roadmap", icon: Map },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/tools", label: "Study tools", icon: BookOpen },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

const THEME_ICON = { light: Sun, dark: Moon, system: Monitor };

function ThemeButton({ className }: { className: string }) {
  const { theme, setTheme } = useTheme();
  const Icon = THEME_ICON[theme];
  const next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length] ?? "system";
  const label = `Theme: ${theme}. Switch to ${next}`;
  return <button type="button" aria-label={label} title={label} onClick={() => setTheme(next)} className={className}><Icon className="h-5 w-5" /></button>;
}

export function AppShell({ children, initials, isAdmin }: { children: ReactNode; initials: string; isAdmin: boolean }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = (to: string) => path === to || path.startsWith(to + "/");
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-3 left-3 z-30 hidden w-20 flex-col items-center rounded-3xl bg-sidebar py-5 md:flex">
        <Link to="/dashboard" aria-label="Home"><LogoMark className="h-10 w-10" /></Link>
        <nav aria-label="Main" className="mt-8 flex flex-1 flex-col items-center gap-2">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              aria-label={n.label}
              title={n.label}
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl text-sidebar-foreground transition-[color,background-color,transform] hover:bg-sidebar-accent active:scale-90 motion-reduce:active:scale-100 hover:text-sidebar-accent-foreground",
                active(n.to) && "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
              )}
            >
              <n.icon className="h-5 w-5" />
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" aria-label="Admin" title="Admin" className={cn("flex h-12 w-12 items-center justify-center rounded-2xl text-sidebar-foreground hover:bg-sidebar-accent", active("/admin") && "bg-sidebar-primary text-sidebar-primary-foreground")}>
              <Shield className="h-5 w-5" />
            </Link>
          )}
        </nav>
        <div className="mb-3 flex flex-col items-center gap-2">
          <ThemeButton className={SIDE_BUTTON} />
          <FeedbackDialog><button type="button" aria-label="Send feedback" title="Send feedback" className={SIDE_BUTTON}><MessageSquare className="h-5 w-5" /></button></FeedbackDialog>
          <DonateDialog><button type="button" aria-label="Donate" title="Donate" className={SIDE_BUTTON}><Heart className="h-5 w-5" /></button></DonateDialog>
        </div>
        <Link to="/settings" aria-label="Your profile" className="flex h-11 w-11 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold text-sidebar-accent-foreground">
          {initials}
        </Link>
      </aside>

      <main className="px-4 pb-28 pt-6 sm:px-6 md:pb-10 md:pl-32 md:pr-8 md:pt-8">
        <div className="mx-auto max-w-7xl">{children}</div>
        {/* The mobile bottom nav has no room, so phones get these under the page instead. */}
        <div className="mt-8 flex justify-center gap-2 md:hidden">
          <FeedbackDialog><button type="button" className="inline-flex h-10 items-center gap-2 rounded-full bg-card px-4 text-sm font-medium"><MessageSquare className="h-4 w-4" />Feedback</button></FeedbackDialog>
          <DonateDialog><button type="button" className="inline-flex h-10 items-center gap-2 rounded-full bg-card px-4 text-sm font-medium"><Heart className="h-4 w-4" />Donate</button></DonateDialog>
        </div>
      </main>

      <nav aria-label="Main" className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-around rounded-3xl bg-sidebar px-1 py-2 md:hidden">
        {[...NAV, ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: Shield } as const] : [])].map((n) => (
          <Link key={n.to} to={n.to} aria-label={n.label} className={cn("flex h-12 min-w-0 max-w-11 flex-1 items-center justify-center rounded-2xl text-sidebar-foreground transition-transform active:scale-90 motion-reduce:active:scale-100", active(n.to) && "bg-sidebar-primary text-sidebar-primary-foreground")}>
            <n.icon className="h-5 w-5" />
          </Link>
        ))}
      </nav>
    </div>
  );
}
