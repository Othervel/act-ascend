import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BarChart3, Gamepad2, Printer, Shapes, Skull, BookOpen, Bookmark, ClipboardCheck, History, Layers, LayoutGrid, Map, MessagesSquare, Moon, PenLine, PlayCircle, RotateCcw, Settings, Shield, Sigma, Target, Timer, Volume2, UserRound } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SUBJECTS, TOPICS, subjectLabel } from "@/config/app";
import { MATH_FORMULAS } from "@/config/formulas";
import { GRAMMAR_RULES } from "@/config/grammar";
import { useReturnFocus } from "@/hooks/focus";
import { useTalkMe } from "@/lib/talk";
import { THEMES, useTheme } from "@/lib/theme";
import { play, useMuted } from "@/lib/sfx";

const PAGES = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { to: "/practice", label: "Practice", icon: Target },
  { to: "/review", label: "Review", icon: History },
  { to: "/roadmap", label: "Roadmap", icon: Map },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/tools", label: "Study tools", icon: BookOpen },
  { to: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;
const SET = { subject: "all", topic: "all", difficulty: "mixed", count: 10 };
// Formula text is LaTeX; strip the markup so it can still be matched by words like "pi" or "sqrt".
const plain = (s: string) => s.replace(/[\\${}^_]/g, " ");

export function QuickSearch({ open, onOpenChange, isAdmin, onTimer }: { open: boolean; onOpenChange: (o: boolean) => void; isAdmin: boolean; onTimer: () => void }) {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [muted, setMuted] = useMuted();
  const talk = useTalkMe();
  const returnFocus = useReturnFocus();

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        // Never on top of another open box.
        if (open || !document.querySelector('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]')) onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [open, onOpenChange]);

  const run = (fn: () => void) => () => { onOpenChange(false); play("tick"); fn(); };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent {...returnFocus} className="top-[12vh] w-[calc(100%-2rem)] translate-y-0 overflow-hidden rounded-3xl p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Quick search</DialogTitle>
        <DialogDescription className="sr-only">Jump to a page, topic, formula or grammar rule.</DialogDescription>
        {/* Every word has to appear, in any order. cmdk's default fuzzy match let "alg" hit "full length test" and Enter started it. */}
        <Command filter={(value, search) => (search.toLowerCase().split(/\s+/).every((w) => value.toLowerCase().includes(w)) ? 1 : 0)} className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-input]]:h-14 [&_[cmdk-item]]:rounded-xl [&_[cmdk-item]]:px-3 [&_[cmdk-item]]:py-2.5">
          <CommandInput placeholder="Search pages, topics, formulas, grammar…" />
          <CommandList className="max-h-[60vh] px-2 pb-2">
            <CommandEmpty>Nothing found. Try a topic like "Geometry" or a word like "slope".</CommandEmpty>
            <CommandGroup heading="Go to">
              {PAGES.map((p) => <CommandItem key={p.to} value={`page ${p.label}`} onSelect={run(() => navigate({ to: p.to }))}><p.icon />{p.label}</CommandItem>)}
              <CommandItem value="page flashcards flash cards study tools" onSelect={run(() => navigate({ to: "/tools", search: { tool: "cards" } }))}><Layers />Flashcards</CommandItem>
              <CommandItem value="page lessons videos study tools" onSelect={run(() => navigate({ to: "/tools", search: { tool: "lessons" } }))}><PlayCircle />Lessons</CommandItem>
              <CommandItem value="page name that move kind of problem game" onSelect={run(() => navigate({ to: "/moves" }))}><Shapes />Name That Move</CommandItem>
              <CommandItem value="page paper pack print reviews" onSelect={run(() => navigate({ to: "/paper" }))}><Printer />Paper pack</CommandItem>
              <CommandItem value="page games play friends climb act type set a trap unofficial" onSelect={run(() => navigate({ to: "/play" }))}><Gamepad2 />Games</CommandItem>
              <CommandItem value="page trap of the day" onSelect={run(() => navigate({ to: "/trap" }))}><Skull />Trap of the Day</CommandItem>
              {talk && <CommandItem value="page act talk discussion" onSelect={run(() => navigate({ to: "/talk" }))}><MessagesSquare />ACT Talk</CommandItem>}
              {isAdmin && <CommandItem value="page admin" onSelect={run(() => navigate({ to: "/admin" }))}><Shield />Admin</CommandItem>}
            </CommandGroup>
            <CommandGroup heading="Start">
              <CommandItem value="start diagnostic quick check" onSelect={run(() => navigate({ to: "/practice/session", search: { ...SET, mode: "diagnostic" } }))}><ClipboardCheck />Diagnostic</CommandItem>
              <CommandItem value="start full-length full length practice test" onSelect={run(() => navigate({ to: "/practice/session", search: { ...SET, mode: "full_test" } }))}><Timer />Full-length test</CommandItem>
              <CommandItem value="start review my mistakes missed" onSelect={run(() => navigate({ to: "/practice/session", search: { ...SET, mode: "missed" } }))}><RotateCcw />Review my mistakes</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Practice a topic">
              {SUBJECTS.flatMap((s) => TOPICS[s.id].map((t) => (
                <CommandItem key={s.id + t} value={`practice ${t} ${s.label}`} onSelect={run(() => navigate({ to: "/practice/session", search: { ...SET, subject: s.id, topic: t, mode: "untimed" } }))}>
                  <Target />{t}<span className="ml-auto text-xs text-muted-foreground">{s.label}</span>
                </CommandItem>
              )))}
            </CommandGroup>
            <CommandGroup heading="Formulas">
              {Object.entries(MATH_FORMULAS).flatMap(([topic, fs]) => fs.map((f) => (
                <CommandItem key={topic + f.name} value={`formula math ${f.name} ${topic} ${plain(f.formula)}`} onSelect={run(() => navigate({ to: "/tools", search: { tool: "math", topic } }))}>
                  <Sigma />{f.name}<span className="ml-auto text-xs text-muted-foreground">{topic}</span>
                </CommandItem>
              )))}
            </CommandGroup>
            <CommandGroup heading="Grammar rules">
              {Object.entries(GRAMMAR_RULES).flatMap(([topic, rs]) => rs.map((r) => (
                <CommandItem key={topic + r.name} value={`grammar ${r.name} ${topic}`} onSelect={run(() => navigate({ to: "/tools", search: { tool: "grammar", topic } }))}>
                  <PenLine />{r.name}<span className="ml-auto text-xs text-muted-foreground">{subjectLabel("english")}</span>
                </CommandItem>
              )))}
            </CommandGroup>
            <CommandGroup heading="Actions">
              <CommandItem value="action study timer focus pomodoro" onSelect={run(onTimer)}><Timer />Open study timer</CommandItem>
              <CommandItem value="action theme dark light mode" onSelect={run(() => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length] ?? "system"))}><Moon />Switch theme (now {theme})</CommandItem>
              <CommandItem value="action sound mute unmute" onSelect={run(() => setMuted(!muted))}><Volume2 />{muted ? "Turn sounds on" : "Turn sounds off"}</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
