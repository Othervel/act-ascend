import { supabase } from "@/integrations/supabase/client";
import { SITE_URL } from "@/config/app";
import { poster } from "@/lib/share";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

export type TrapResult = { total: number | null; picks: number[] | null };

const DEVICE = "act-ascend:trap-device:v1";
const pickKey = (day: string) => `act-ascend:trap:v1:${day}`;

/** A random id for this browser, only so one person can't answer the same trap many times. It isn't tied to anyone. */
export function device() {
  const old = readWelcomePreference(DEVICE);
  if (old) return old;
  const id = crypto.randomUUID();
  writeWelcomePreference(DEVICE, id);
  return id;
}

export function savedPick(day: string): number | null {
  const v = readWelcomePreference(pickKey(day));
  return v !== null && /^[0-3]$/.test(v) ? Number(v) : null;
}

/** Counts the answer. Null when the numbers can't be reached; the page works without them. */
export async function answerTrap(day: string, pick: number): Promise<TrapResult | null> {
  writeWelcomePreference(pickKey(day), String(pick));
  const { data, error } = await supabase.rpc("trap_answer", { d: day, pick, device: device() });
  return error ? null : (data as TrapResult);
}
export async function trapResult(day: string): Promise<TrapResult | null> {
  const { data, error } = await supabase.rpc("trap_result", { d: day });
  return error ? null : (data as TrapResult);
}
/** Counts a share, a visit from one, or a sign-up click. Never holds anything up. */
export const trapEvent = (kind: "share" | "visit" | "start") => void supabase.rpc("trap_event", { kind, device: device() }).then(() => undefined, () => undefined);

export const fellPct = (r: TrapResult | null | undefined, trap: number) => (r?.total && r.picks ? Math.round(((r.picks[trap] ?? 0) / r.total) * 100) : null);

/** The link a friend gets: the same day's question, and whether the sender fell for it. Never a name or the answer. */
export const shareLink = (day: string, fell: boolean) => `${SITE_URL}/trap?d=${day}&c=${fell ? 1 : 0}`;

/** The picture to send: the result and the real percentage, without the question or the answer. */
export const trapPicture = (headline: string, pct: number | null) =>
  poster({ file: "trap-of-the-day", bg: "#83dcd3", kicker: "Trap of the Day", big: headline, title: pct === null ? "This ACT question looks easy." : `${pct}% of people fell for this one.`, line: pct === null ? "It isn't." : "", foot: "Your turn: myactascend.com/trap", pose: headline === "I got out." ? "up" : "WAIT" });
