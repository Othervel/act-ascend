import { SITE_URL } from "@/config/app";
import { BAITS, type BaitQuestion } from "@/content/baits";
import { supabase } from "@/integrations/supabase/client";
import { device } from "@/lib/trap-share";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

/** The counts come from the database (migration 0016). Null when it can't be reached: every game works without them. */
const ask = <T>(call: PromiseLike<{ data: unknown; error: unknown }>): Promise<T | null> => Promise.resolve(call).then(({ data, error }) => (error ? null : (data as T)), () => null);

export type Game = "climb" | "bait" | "type" | "unofficial";
const sent = new Set<string>();
/** Counts something once per visit to the site. */
export function gameEvent(game: Game, kind: "play" | "share" | "visit" | "start") {
  if (sent.has(game + kind)) return;
  sent.add(game + kind);
  void ask(supabase.rpc("game_event", { game, kind, device: device() }));
}

const ABC = "abcdefghjkmnpqrstuvwxyz23456789";
export const isCode = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9]{10}$/.test(v);
/** Ten random letters and numbers, made here so a link is ready the moment someone taps Send. Starts with a letter so it never reads as a number. */
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b, k) => ABC[b % (k ? ABC.length : 23)]).join("");

/** What this browser remembers about a game. Anything broken or missing comes back as null. */
export function recall<T>(key: string): T | null {
  try { return JSON.parse(readWelcomePreference(`act-ascend:${key}`) ?? "null") as T | null; } catch { return null; }
}
export const keep = (key: string, value: unknown) => writeWelcomePreference(`act-ascend:${key}`, JSON.stringify(value));

// ---------------------------------------------------------------- The Climb

export type Chain = { people: number; saved: boolean };
export const seeChain = (chain: string) => ask<Chain>(supabase.rpc("chain_see", { chain }));
export const moveChain = (chain: string, how: "fell" | "beat" | "left") => ask<Chain>(supabase.rpc("chain_move", { chain, how, device: device() }));
/** Counts a try at a ledge. Gives back the percent who fall there, once enough people have tried it. */
export const countStep = (step: number, fell: boolean) => ask<number>(supabase.rpc("climb_step", { step, fell, device: device() }));

/** `at` is how many ledges are behind them. `chain` is there while they wait to be pulled up. */
export type Climb = { at: number; falls: number; chain?: { code: string; pick: number } | undefined };
export function savedClimb(): Climb {
  const c = recall<Climb>("climb:v1");
  if (!c || !Number.isInteger(c.at) || c.at < 0 || c.at > 30 || !Number.isInteger(c.falls)) return { at: 0, falls: 0 };
  return { at: c.at, falls: c.falls, ...(c.at < 30 && isCode(c.chain?.code) ? { chain: c.chain } : {}) };
}
/** `up` marks the link a friend sends back after beating the trap, so it still works when the counts can't be reached. */
export const chainLink = (code: string, ledge: number, up = false) => `${SITE_URL}/climb?r=${code}&l=${ledge}${up ? "&up=1" : ""}`;

// ---------------------------------------------------------------- Set a Trap

export type Bait = { q: number; bait: number; code: string };
/** Scrambled so a friend can't just read the wrong number off the link. */
export const baitLink = ({ q, bait, code }: Bait) => `${SITE_URL}/set-a-trap?t=${btoa(`${code}|${q}|${bait}`).replaceAll("=", "")}`;
export function readBait(t: string): Bait | null {
  try {
    const [code, q, bait] = atob(t).split("|");
    const n = Number(q), found = BAITS[n];
    return isCode(code) && found && typeof checkBait(found, bait ?? "") === "number" ? { q: n, bait: Number(bait), code } : null;
  } catch { return null; }
}
/** The wrong number to use, or what's the matter with it. Only a number ever goes in the link, so nobody can type anything mean. */
export function checkBait(q: BaitQuestion, typed: string): number | string {
  const clean = typed.replace(/[$%,\s]|mph/gi, "").replace("−", "-");
  if (!clean) return "Type a number first.";
  if (!/^-?\d{1,5}(\.\d{1,2})?$/.test(clean) || /1488|8814/.test(clean)) return "Use a plain number, like 75 or 2.5.";
  return Number(clean) === q.answer ? "That's the right answer. Type a wrong one." : Number(clean);
}
export const baitChoices = (q: BaitQuestion, bait: number) => [q.answer, bait, ...q.other.filter((n) => n !== bait).slice(0, 2)].sort((a, b) => a - b);
export const showNumber = (q: BaitQuestion, n: number) => `${q.pre ?? ""}${String(n).replace("-", "−")}${q.post ?? ""}`;
export const countBait = (bait: string, got: boolean) => ask<null>(supabase.rpc("bait_try", { bait, got, device: device() }));
export const baitCounts = (codes: string[]) => ask<{ code: string; tries: number; caught: number }[]>(supabase.rpc("bait_counts", { codes }));

// ---------------------------------------------------------------- ACT types

/** Counts a type. Gives back the percent who got the same one, once enough people have. */
export const countType = (kind: string) => ask<number>(supabase.rpc("type_count", { kind, device: device() }));
