import { supabase } from "@/integrations/supabase/client";
import { SITE_URL } from "@/config/app";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

export type TrapResult = { total: number | null; picks: number[] | null };

const DEVICE = "act-ascend:trap-device:v1";
const pickKey = (day: string) => `act-ascend:trap:v1:${day}`;

/** A random id for this browser, only so one person can't answer the same trap many times. It isn't tied to anyone. */
function device() {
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
export async function trapPicture(headline: string, pct: number | null): Promise<File | null> {
  await document.fonts?.ready;
  const c = document.createElement("canvas");
  c.width = c.height = 1080;
  const x = c.getContext("2d");
  if (!x) return null;
  const font = (size: number, weight = 800) => { x.font = `${weight} ${size}px "Archivo Variable", "Inter Variable", system-ui, sans-serif`; };
  x.fillStyle = "#141414";
  x.fillRect(0, 0, 1080, 1080);
  x.strokeStyle = "rgba(234,242,122,.16)";
  x.lineWidth = 4;
  // Rings closing in on the corner, like the inside of a trap.
  for (let r = 120; r < 1100; r += 90) { x.beginPath(); x.arc(1080, 0, r, 0, Math.PI * 2); x.stroke(); }
  x.fillStyle = "#eaf27a";
  font(44);
  x.fillText("Trap of the Day", 80, 140);
  x.fillStyle = "#fff";
  font(150);
  const lines = headline.length > 11 ? headline.split(/ (?=for )/) : [headline];
  lines.forEach((l, k) => x.fillText(l, 76, 480 + k * 150));
  font(48, 600);
  x.fillStyle = "rgba(255,255,255,.8)";
  x.fillText(pct === null ? "This ACT question looks easy. It isn't." : `${pct}% of people fell for this one.`, 80, 500 + lines.length * 150);
  x.fillStyle = "#eaf27a";
  x.beginPath();
  x.roundRect(80, 880, 920, 120, 60);
  x.fill();
  x.fillStyle = "#141414";
  font(46);
  x.textAlign = "center";
  x.fillText("Your turn: myactascend.com/trap", 540, 956);
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/png"));
  return blob && new File([blob], "trap-of-the-day.png", { type: "image/png" });
}
