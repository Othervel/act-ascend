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

/** Drills to remember. Full tests don't count toward it and are never dropped for being old. */
const KEEP = 3;
const MAX_AGE = 14 * 86_400_000;
const key = (userId: string) => `act-ascend:unfinished:v1:${userId}`;
const DROPPED = 20;
const droppedKey = (userId: string) => `act-ascend:dropped:v1:${userId}`;
const isTest = (u: Unfinished) => u.s.mode === "full_test";
/** Today's set and the reviews due are only good for the day they were picked. */
const DAY_SETS = new Set(["smart", "review"]);
const current = (u: Unfinished, now: number) => isTest(u) || (now - u.at < MAX_AGE && (!DAY_SETS.has(u.s.mode) || new Date(u.at).toDateString() === new Date(now).toDateString()));
const same = (a: PracticeSearch, b: PracticeSearch) => JSON.stringify(a) === JSON.stringify(b);

function readList<T>(k: string): T[] {
  try {
    const list: unknown = JSON.parse(readWelcomePreference(k) ?? "[]");
    return Array.isArray(list) ? (list as T[]) : [];
  } catch {
    return [];
  }
}

/** Newest first. */
export function unfinishedSets(userId: string, now = Date.now()): Unfinished[] {
  return readList<Unfinished>(key(userId)).filter((u) => current(u, now));
}
export const findUnfinished = (userId: string, s: PracticeSearch) => unfinishedSets(userId).find((u) => same(u.s, s));

/** Forgets a finished or removed set for good: another tab that still has it open can't put it back. */
export function dropUnfinished(userId: string, s: PracticeSearch) {
  const id = findUnfinished(userId, s)?.sessionId;
  if (id) writeWelcomePreference(droppedKey(userId), JSON.stringify([id, ...readList<string>(droppedKey(userId))].slice(0, DROPPED)));
  writeWelcomePreference(key(userId), JSON.stringify(unfinishedSets(userId).filter((u) => !same(u.s, s))));
}
/** Starting something else keeps the others, so a few quick drills never wipe a half-done full test. */
export function saveUnfinished(userId: string, set: Unfinished) {
  if (set.sessionId && readList<string>(droppedKey(userId)).includes(set.sessionId)) return;
  let drills = 0;
  const list = [set, ...unfinishedSets(userId).filter((u) => !same(u.s, set.s))].filter((u) => isTest(u) || drills++ < KEEP);
  writeWelcomePreference(key(userId), JSON.stringify(list));
}
