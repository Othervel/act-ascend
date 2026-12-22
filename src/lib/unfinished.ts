import type { PracticeSearch } from "@/lib/practice-search";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

/** An unfinished practice set on this device: which questions, how far along, and what was picked. */
export type Unfinished<E = unknown> = {
  s: PracticeSearch;
  ids: string[];
  pool: string[];
  i: number;
  floor: number;
  combo: number;
  followUps: number;
  sessionId: string | null;
  entries: Record<string, E>;
  /** Milliseconds left on each section's clock. The clock waits while the student is away. */
  left: Record<string, number>;
  answered: number;
  at: number;
};

const KEEP = 3;
const MAX_AGE = 14 * 86_400_000;
const key = (userId: string) => `act-ascend:unfinished:v1:${userId}`;
const same = (a: PracticeSearch, b: PracticeSearch) => JSON.stringify(a) === JSON.stringify(b);

/** Newest first. */
export function unfinishedSets(userId: string, now = Date.now()): Unfinished[] {
  try {
    const list: unknown = JSON.parse(readWelcomePreference(key(userId)) ?? "[]");
    return Array.isArray(list) ? (list as Unfinished[]).filter((u) => now - u.at < MAX_AGE) : [];
  } catch {
    return [];
  }
}
export const findUnfinished = (userId: string, s: PracticeSearch) => unfinishedSets(userId).find((u) => same(u.s, s));

export function dropUnfinished(userId: string, s: PracticeSearch) {
  writeWelcomePreference(key(userId), JSON.stringify(unfinishedSets(userId).filter((u) => !same(u.s, s))));
}
/** Starting something else keeps the others, so a quick drill never wipes a half-done full test. */
export function saveUnfinished(userId: string, set: Unfinished) {
  writeWelcomePreference(key(userId), JSON.stringify([set, ...unfinishedSets(userId).filter((u) => !same(u.s, set.s))].slice(0, KEEP)));
}
