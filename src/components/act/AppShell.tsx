import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutGrid, Target, Map, BarChart3, BookOpen, Settings, Shield, Heart, MessageSquare, Sun, Moon, Monitor, Search, Timer, Volume2, VolumeX } from "lucide-react";
import { preview, useMuted } from "@/lib/sfx";
import { QuickSearch } from "./QuickSearch";
import { StudyTimer } from "./StudyTimer";
import { THEMES, useTheme } from "@/lib/theme";
import { LogoMark } from "./Logo";
import { DonateDialog, FeedbackDialog } from "./SupportDialogs";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const SIDE_BUTTON = "flex h-12 w-12 [@media(max-height:56rem)]:h-10 [@media(max-height:56rem)]:w-10 items-center justify-center rounded-2xl text-sidebar-foreground transition-[color,background-color,transform] hover:bg-sidebar-accent active:scale-90 motion-reduce:active:scale-100 hover:text-sidebar-accent-foreground";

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

function SoundButton({ className, label }: { className: string; label?: boolean }) {
  const [muted, setMuted] = useMuted();
  const text = muted ? "Turn sounds on" : "Turn sounds off";
  const Icon = muted ? VolumeX : Volume2;
  return <button type="button" aria-label={text} aria-pressed={!muted} title={text} onClick={() => { setMuted(!muted); if (muted) preview("chime"); }} className={className}><Icon className={label ? "h-4 w-4" : "h-5 w-5"} />{label && (muted ? "Sound off" : "Sound on")}</button>;
}

const PILL = "inline-flex h-10 pointer-coarse:h-11 items-center gap-2 rounded-full bg-card px-4 text-sm font-medium";

/** Tells the server this student has the site open, for the admin's "online now" and daily counts. */
function usePresence() {
  useEffect(() => {
    const ping = () => {
      // Errors are ignored: if the visits migration isn't applied yet, the app works the same without it.
      if (document.visibilityState === "visible") void supabase.rpc("touch_presence").then(() => undefined, () => undefined);
    };
    ping();
    const id = window.setInterval(ping, 2 * 60 * 1000);
    document.addEventListener("visibilitychange", ping);
    return () => { window.clearInterval(id); document.removeEventListener("visibilitychange", ping); };
  }, []);
}

export function AppShell({ children, initials, isAdmin }: { children: ReactNode; initials: string; isAdmin: boolean }) {
  usePresence();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [search, setSearch] = useState(false);
  const [timer, setTimer] = useState(false);
  const active = (to: string) => path === to || path.startsWith(to + "/");
  return (
    <div className="min-h-screen bg-background">
      <aside className="app-nav fixed inset-y-3 left-3 z-30 hidden w-20 flex-col items-center rounded-3xl bg-sidebar py-5 [scrollbar-width:none] md:flex overflow-y-auto [@media(max-height:56rem)]:py-3">
        {/* Short laptop screens can't fit every button at full size, so they shrink and the bar scrolls as a last resort. */}
        <Link to="/dashboard" aria-label="Home" className="shrink-0"><LogoMark className="h-10 w-10" /></Link>
        <nav aria-label="Main" className="mt-8 flex flex-1 flex-col items-center gap-2 [@media(max-height:56rem)]:mt-4 [@media(max-height:56rem)]:gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              aria-label={n.label}
              title={n.label}
              className={cn(
                SIDE_BUTTON,
                active(n.to) && "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
              )}
            >
              <n.icon className="h-5 w-5" />
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" aria-label="Admin" title="Admin" className={cn(SIDE_BUTTON, active("/admin") && "bg-sidebar-primary text-sidebar-primary-foreground")}>
              <Shield className="h-5 w-5" />
            </Link>
          )}
        </nav>
        <div className="mb-3 mt-2 flex flex-col items-center gap-2 [@media(max-height:56rem)]:gap-1">
          <button type="button" aria-label="Quick search (Ctrl+K)" title="Quick search (Ctrl+K)" onClick={() => setSearch(true)} className={SIDE_BUTTON}><Search className="h-5 w-5" /></button>
          <button type="button" aria-label="Study timer" title="Study timer" aria-pressed={timer} onClick={() => setTimer(!timer)} className={SIDE_BUTTON}><Timer className="h-5 w-5" /></button>
          <SoundButton className={SIDE_BUTTON} />
          <ThemeButton className={SIDE_BUTTON} />
          <FeedbackDialog><button type="button" aria-label="Send feedback" title="Send feedback" className={SIDE_BUTTON}><MessageSquare className="h-5 w-5" /></button></FeedbackDialog>
          <DonateDialog><button type="button" aria-label="Donate" title="Donate" className={SIDE_BUTTON}><Heart className="h-5 w-5" /></button></DonateDialog>
        </div>
        <Link to="/settings" aria-label="Your profile" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold text-sidebar-accent-foreground">
          {initials}
        </Link>
      </aside>

      <main id="main" tabIndex={-1} className="app-main outline-none px-4 pb-28 pt-16 sm:px-6 md:pb-10 md:pl-32 md:pr-8 md:pt-8">
        <div className="mx-auto max-w-7xl">{children}</div>
        {/* The mobile bottom nav has no room, so phones get these under the page instead. */}
        <div className="app-nav mt-8 flex flex-wrap justify-center gap-2 md:hidden">
          <button type="button" onClick={() => setTimer(!timer)} className={PILL}><Timer className="h-4 w-4" />Timer</button>
          <SoundButton className={PILL} label />
          <FeedbackDialog><button type="button" className={PILL}><MessageSquare className="h-4 w-4" />Feedback</button></FeedbackDialog>
          <DonateDialog><button type="button" className={PILL}><Heart className="h-4 w-4" />Donate</button></DonateDialog>
        </div>
      </main>

      <nav aria-label="Main" className="app-nav fixed inset-x-3 bottom-3 z-30 flex items-center justify-around rounded-3xl bg-sidebar px-1 py-2 md:hidden">
        {[...NAV, ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: Shield } as const] : [])].map((n) => (
          <Link key={n.to} to={n.to} aria-label={n.label} className={cn("flex h-12 min-w-0 max-w-11 flex-1 items-center justify-center rounded-2xl text-sidebar-foreground transition-transform active:scale-90 motion-reduce:active:scale-100", active(n.to) && "bg-sidebar-primary text-sidebar-primary-foreground")}>
            <n.icon className="h-5 w-5" />
          </Link>
        ))}
      </nav>
      {/* Phones get search up top, where the thumb-friendly bottom bar has no room. */}
      <button type="button" aria-label="Quick search" onClick={() => setSearch(true)} className="app-nav fixed right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-md md:hidden"><Search className="h-5 w-5" /></button>
      <QuickSearch open={search} onOpenChange={setSearch} isAdmin={isAdmin} onTimer={() => setTimer(true)} />
      <StudyTimer open={timer} setOpen={setTimer} />
    </div>
  );
}
