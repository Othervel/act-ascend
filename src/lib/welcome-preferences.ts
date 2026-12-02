import { z } from "zod";

export const WELCOME_GOALS_KEY = "act-ascend:welcome-goals:v1";
export const WELCOME_MUTE_KEY = "act-ascend:welcome-muted:v1";
export const welcomeGoalsSchema = z.object({
  target_score: z.coerce.number().int().min(1).max(36),
  test_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(`${value}T12:00:00`);
    return !Number.isNaN(date.getTime()) && date.getFullYear() === Number(value.slice(0, 4)) && date.getMonth() + 1 === Number(value.slice(5, 7)) && date.getDate() === Number(value.slice(8, 10));
  }, "Pick a valid test date"),
});
export type WelcomeGoals = z.infer<typeof welcomeGoalsSchema>;
const fallback = new Map<string, string>();

// Call only after hydration or from user events. Storage denial must not block the tour.
export function readWelcomePreference(key: string): string | null {
  for (const getStorage of [() => window.localStorage, () => window.sessionStorage]) {
    try { const value = getStorage().getItem(key); if (value !== null) return value; } catch { /* Try next storage. */ }
  }
  return fallback.get(key) ?? null;
}
export function writeWelcomePreference(key: string, value: string) {
  fallback.set(key, value);
  for (const getStorage of [() => window.localStorage, () => window.sessionStorage]) {
    try { getStorage().setItem(key, value); } catch { /* In-memory fallback remains available. */ }
  }
}
export function readWelcomeGoals(): WelcomeGoals | null {
  try {
    const result = welcomeGoalsSchema.safeParse(JSON.parse(readWelcomePreference(WELCOME_GOALS_KEY) ?? "null"));
    return result.success ? result.data : null;
  } catch { return null; }
}