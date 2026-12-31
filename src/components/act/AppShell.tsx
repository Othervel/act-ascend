import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutGrid, Target, History, Map, BarChart3, BookOpen, Settings, Shield, Heart, MessageSquare, MessagesSquare, Sun, Moon, Monitor, Search, Timer, Volume2, VolumeX, Menu, UserRound } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { preview, useMuted } from "@/lib/sfx";
import { QuickSearch } from "./QuickSearch";
import { StudyTimer } from "./StudyTimer";
import { THEMES, useTheme } from "@/lib/theme";
import { LogoMark } from "./Logo";
import { SlideMark } from "./ui";
import { APP_NAME } from "@/config/app";
import { DonateDialog, FeedbackDialog } from "./SupportDialogs";
import { useTalkMe } from "@/lib/talk";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

// Below xl the rail is icons only and shrinks on short screens; from xl it is a labeled sidebar.
const SIDE_BUTTON = "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sidebar-foreground transition-[color,background-color,transform] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:scale-90 motion-reduce:active:scale-100 max-lg:[@media(max-height:56rem)]:h-10 max-lg:[@media(max-height:56rem)]:w-10 lg:h-9 lg:w-9 lg:rounded-xl";
const SIDE_LINK = "relative isolate flex h-12 w-12 shrink-0 items-center justify-center gap-3 rounded-2xl text-sm font-medium text-sidebar-foreground transition-[color,background-color,transform] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:scale-95 motion-reduce:active:scale-100 max-lg:[@media(max-height:56rem)]:h-10 max-lg:[@media(max-height:56rem)]:w-10 lg:h-10 lg:w-full lg:justify-start lg:rounded-xl lg:px-3";
const ON = "text-sidebar-primary-foreground hover:bg-transparent hover:text-sidebar-primary-foreground";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { to: "/practice", label: "Practice", icon: Target },
  { to: "/review", label: "Review", icon: History },
  { to: "/roadmap", label: "Roadmap", icon: Map },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/tools", label: "Study tools", icon: BookOpen },
  { to: "/talk", label: "ACT Talk", icon: MessagesSquare },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;
/** The phone bar holds these four plus More; the rest of NAV lives in the More drawer. */
const BAR: readonly string[] = ["/dashboard", "/practice", "/review", "/analytics"];

const THEME_ICON = { light: Sun, dark: Moon, system: Monitor };

function ThemeButton({ className, label }: { className: string; label?: boolean }) {
  const { theme, setTheme } = useTheme();
  const Icon = THEME_ICON[theme];
  const next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length] ?? "system";
  const text = `Theme: ${theme}. Switch to ${next}`;
  return <button type="button" aria-label={text} title={text} onClick={() => setTheme(next)} className={className}><Icon className={label ? "h-4 w-4" : "h-[1.125rem] w-[1.125rem]"} />{label && `Theme: ${theme}`}</button>;
}

function SoundButton({ className, label }: { className: string; label?: boolean }) {
  const [muted, setMuted] = useMuted();
  const text = muted ? "Turn sounds on" : "Turn sounds off";
  const Icon = muted ? VolumeX : Volume2;
  // The labeled button's visible text is its name, so screen readers hear what sighted students read.
  return <button type="button" aria-label={label ? undefined : text} aria-pressed={!muted} title={text} onClick={() => { setMuted(!muted); if (muted) preview("chime"); }} className={className}><Icon className={label ? "h-4 w-4" : "h-[1.125rem] w-[1.125rem]"} />{label && (muted ? "Sound off" : "Sound on")}</button>;
}

const PILL = "inline-flex h-12 items-center gap-2.5 rounded-2xl bg-secondary px-4 text-sm font-medium transition-colors hover:bg-border";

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
  const [more, setMore] = useState(false);
  const active = (to: string) => path === to || path.startsWith(to + "/");
  const talk = useTalkMe();
  const nav = [...NAV.filter((n) => n.to !== "/talk" || talk !== null), ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: Shield } as const] : [])];
  const extra = [{ to: "/profile", label: "Your profile", icon: UserRound } as const, ...nav.filter((n) => !BAR.includes(n.to))];
  return (
    <div className="min-h-screen bg-background">
      <aside className="app-nav fixed inset-y-3 left-3 z-30 hidden w-20 flex-col items-center overflow-y-auto rounded-3xl bg-sidebar py-5 [scrollbar-width:none] md:flex max-lg:[@media(max-height:56rem)]:py-3 lg:w-56 lg:items-stretch lg:px-3 lg:py-4">
        {/* Short laptop screens can't fit every button at full size, so they shrink and the bar scrolls as a last resort. */}
        <Link to="/dashboard" aria-label={`${APP_NAME} home`} className="flex shrink-0 items-center gap-2.5 lg:px-1">
          <LogoMark className="h-10 w-10" />
          <span className="hidden font-bold tracking-tight text-sidebar-accent-foreground lg:inline">{APP_NAME}</span>
        </Link>
        <button type="button" onClick={() => setSearch(true)} className="mt-5 hidden h-10 shrink-0 items-center gap-3 rounded-xl bg-sidebar-accent px-3 text-sm text-sidebar-foreground transition-colors hover:text-sidebar-accent-foreground lg:flex">
          <Search className="h-4 w-4" />Search<kbd className="ml-auto font-sans text-xs opacity-70">Ctrl K</kbd>
        </button>
        <nav aria-label="Main" className="mt-8 flex flex-1 flex-col items-center gap-2 max-lg:[@media(max-height:56rem)]:mt-4 max-lg:[@media(max-height:56rem)]:gap-1 lg:mt-4 lg:items-stretch lg:gap-0.5">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} title={n.label} className={cn(SIDE_LINK, active(n.to) && ON)}>
              {active(n.to) && <SlideMark group="side-nav" className="bg-sidebar-primary" />}
              <n.icon className="h-5 w-5 shrink-0 lg:h-[1.125rem] lg:w-[1.125rem]" aria-hidden="true" />
              <span className="sr-only lg:not-sr-only">{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mb-3 mt-2 flex flex-col items-center gap-2 max-lg:[@media(max-height:56rem)]:gap-1 lg:flex-row lg:justify-between lg:gap-0 lg:px-1">
          <button type="button" aria-label="Quick search (Ctrl+K)" title="Quick search (Ctrl+K)" onClick={() => setSearch(true)} className={cn(SIDE_BUTTON, "lg:hidden")}><Search className="h-[1.125rem] w-[1.125rem]" /></button>
          <button type="button" aria-label="Study timer" title="Study timer" aria-pressed={timer} onClick={() => setTimer(!timer)} className={SIDE_BUTTON}><Timer className="h-[1.125rem] w-[1.125rem]" /></button>
          <SoundButton className={SIDE_BUTTON} />
          <ThemeButton className={SIDE_BUTTON} />
          <FeedbackDialog><button type="button" aria-label="Send feedback" title="Send feedback" className={SIDE_BUTTON}><MessageSquare className="h-[1.125rem] w-[1.125rem]" /></button></FeedbackDialog>
          <DonateDialog><button type="button" aria-label="Donate" title="Donate" className={SIDE_BUTTON}><Heart className="h-[1.125rem] w-[1.125rem]" /></button></DonateDialog>
        </div>
        <Link to="/profile" title="Your profile" className={cn("flex shrink-0 items-center gap-3 rounded-full lg:rounded-2xl lg:p-1 lg:hover:bg-sidebar-accent/60", active("/profile") && "ring-2 ring-sidebar-primary lg:bg-sidebar-accent/60")}>
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold text-sidebar-accent-foreground">{initials}</span>
          <span className="sr-only text-sm font-medium text-sidebar-foreground lg:not-sr-only">Your profile</span>
        </Link>
      </aside>

      <main id="main" tabIndex={-1} className="app-main outline-none px-4 pb-28 pt-6 sm:px-6 md:pb-10 md:pl-32 md:pr-8 md:pt-8 lg:pl-68">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>

      <Drawer open={more} onOpenChange={setMore}>
        <nav aria-label="Main" className="app-nav fixed inset-x-3 bottom-3 z-30 grid grid-cols-5 gap-0.5 rounded-3xl bg-sidebar p-1 md:hidden">
          {nav.filter((n) => BAR.includes(n.to)).map((n) => (
            <Link key={n.to} to={n.to} className={cn(BAR_ITEM, active(n.to) && "text-sidebar-primary-foreground")}>
              {active(n.to) && <SlideMark group="bar-nav" className="bg-sidebar-primary" />}
              <n.icon className="h-5 w-5" aria-hidden="true" />
              <span className="max-w-full truncate px-0.5">{n.label}</span>
            </Link>
          ))}
          <DrawerTrigger className={cn(BAR_ITEM, extra.some((n) => active(n.to)) && "text-sidebar-primary-foreground")}>
            {extra.some((n) => active(n.to)) && <SlideMark group="bar-nav" className="bg-sidebar-primary" />}
            <Menu className="h-5 w-5" aria-hidden="true" />More
          </DrawerTrigger>
        </nav>
        <DrawerContent className="max-h-[calc(100dvh-1rem)] rounded-t-3xl md:hidden">
          <DrawerTitle className="sr-only">More</DrawerTitle>
          <DrawerDescription className="sr-only">Other pages, search, the study timer and display settings.</DrawerDescription>
          <div className="mt-4 min-h-0 overflow-y-auto px-4 pb-6">
            <nav aria-label="More pages" className="grid gap-1">
              {extra.map((n) => (
                <DrawerClose asChild key={n.to}>
                  <Link to={n.to} className={cn("flex h-12 items-center gap-3 rounded-2xl px-4 font-medium transition-colors hover:bg-secondary", active(n.to) && "bg-secondary")}>
                    <n.icon className="h-5 w-5" aria-hidden="true" />{n.label}
                  </Link>
                </DrawerClose>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t pt-4">
              <button type="button" onClick={() => { setMore(false); setSearch(true); }} className={PILL}><Search className="h-4 w-4" />Search</button>
              <button type="button" aria-pressed={timer} onClick={() => { setMore(false); setTimer(!timer); }} className={PILL}><Timer className="h-4 w-4" />Study timer</button>
              <SoundButton className={PILL} label />
              <ThemeButton className={PILL} label />
              <FeedbackDialog><button type="button" className={PILL}><MessageSquare className="h-4 w-4" />Feedback</button></FeedbackDialog>
              <DonateDialog><button type="button" className={PILL}><Heart className="h-4 w-4" />Donate</button></DonateDialog>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
      <QuickSearch open={search} onOpenChange={setSearch} isAdmin={isAdmin} onTimer={() => setTimer(true)} />
      <StudyTimer open={timer} setOpen={setTimer} />
    </div>
  );
}

const BAR_ITEM = "relative isolate flex h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-[1.25rem] text-[0.6875rem] font-medium leading-none text-sidebar-foreground transition-transform active:scale-95 motion-reduce:active:scale-100";
