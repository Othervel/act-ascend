import { useEffect, useState } from "react";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

export type Theme = "light" | "dark" | "system";
export const THEME_KEY = "act-ascend:theme:v1";
export const THEMES: Theme[] = ["light", "dark", "system"];

const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme);

/** Runs in <head> before paint so a dark-mode page never flashes light. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

function apply(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

/** Theme choice, read only after hydration; storage falls back to session and memory. */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme | null>(null);
  useEffect(() => {
    // Re-read on THEME_KEY events so the sidebar and Settings toggles stay in sync.
    const load = () => { const saved = readWelcomePreference(THEME_KEY); setThemeState(isTheme(saved) ? saved : "system"); };
    load();
    window.addEventListener(THEME_KEY, load);
    return () => window.removeEventListener(THEME_KEY, load);
  }, []);
  useEffect(() => {
    if (!theme) return;
    apply(theme);
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);
  const setTheme = (t: Theme) => {
    writeWelcomePreference(THEME_KEY, t);
    window.dispatchEvent(new Event(THEME_KEY));
  };
  return { theme: theme ?? "system", setTheme };
}
