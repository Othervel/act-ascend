import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

/** Where each flashcard stands on this device: how many times in a row it was known, and the day it's next due. */
export type CardLog = Record<string, { box: number; due: number }>;
const DAY = 86_400_000;
const GAPS = [1, 3, 7, 16, 35];
const key = (userId: string) => `act-ascend:cards:v1:${userId}`;

export function readCards(userId: string): CardLog {
  try { const v: unknown = JSON.parse(readWelcomePreference(key(userId)) ?? "{}"); return v && typeof v === "object" && !Array.isArray(v) ? (v as CardLog) : {}; } catch { return {}; }
}
export const writeCards = (userId: string, log: CardLog) => writeWelcomePreference(key(userId), JSON.stringify(log));

/** Known: the next look moves further out. Missed: it's due again right away. */
export function markCard(log: CardLog, id: string, known: boolean, now = Date.now()): CardLog {
  const box = known ? Math.min((log[id]?.box ?? 0) + 1, GAPS.length) : 0;
  return { ...log, [id]: { box, due: known ? now + GAPS[box - 1]! * DAY : now } };
}

/** Missed cards first, then others that are due, then new ones. Known cards wait for their day. */
export function dueCards(ids: readonly string[], log: CardLog, now = Date.now()): string[] {
  const rank = (id: string) => (!log[id] ? 2 : log[id].box === 0 ? 0 : 1);
  return ids.filter((id) => !log[id] || log[id].due <= now).map((id, k) => ({ id, k })).sort((a, b) => rank(a.id) - rank(b.id) || a.k - b.k).map((x) => x.id);
}
/** A missed card comes back a few cards later instead of going to the end. */
export const comeBack = (queue: readonly string[]) => { const [first, ...rest] = queue; return first === undefined ? [] : [...rest.slice(0, 3), first, ...rest.slice(3)]; };
