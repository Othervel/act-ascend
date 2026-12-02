import { useSyncExternalStore } from "react";
import { readWelcomePreference, writeWelcomePreference, WELCOME_MUTE_KEY } from "@/lib/welcome-preferences";

/**
 * Site-wide sound effects, synthesized so there are no audio files to load.
 * Call play() only from user events: the AudioContext is created and resumed inside that gesture,
 * so nothing ever plays before the student interacts. One mute (shared with the welcome tour) covers all of it.
 */
export type Sound = "tick" | "pop" | "chime" | "fanfare" | "correct" | "wrong" | "combo" | "bell";

type Note = { f: number; at: number; len: number; type?: OscillatorType; vol?: number; slide?: number };
const SOUNDS: Record<Sound, Note[]> = {
  tick: [{ f: 640, at: 0, len: 0.05, vol: 0.025 }],
  pop: [{ f: 520, at: 0, len: 0.09, type: "triangle", vol: 0.05, slide: 880 }],
  chime: [{ f: 660, at: 0, len: 0.32 }, { f: 880, at: 0.09, len: 0.4 }],
  fanfare: [523.25, 659.25, 783.99, 1046.5].map((f, i) => ({ f, at: i * 0.11, len: i === 3 ? 0.7 : 0.25, type: "triangle" as const, vol: 0.05 })),
  correct: [{ f: 880, at: 0, len: 0.18, vol: 0.045 }, { f: 1318.5, at: 0.07, len: 0.3, vol: 0.04 }],
  wrong: [{ f: 220, at: 0, len: 0.22, type: "triangle", vol: 0.06, slide: 140 }],
  combo: [{ f: 784, at: 0, len: 0.12 }, { f: 988, at: 0.06, len: 0.12 }, { f: 1175, at: 0.12, len: 0.28 }],
  bell: [{ f: 1046.5, at: 0, len: 1.1, vol: 0.05 }, { f: 1568, at: 0, len: 0.8, vol: 0.02 }],
};
const VIBRATE: Partial<Record<Sound, number | number[]>> = { correct: 12, wrong: [30, 40, 30], combo: [10, 30, 10], fanfare: [20, 40, 20, 40, 60] };

let ctx: AudioContext | null = null;
let muted: boolean | null = null;
const listeners = new Set<() => void>();

function isMuted() {
  if (muted === null) muted = typeof window !== "undefined" && readWelcomePreference(WELCOME_MUTE_KEY) === "true";
  return muted;
}

export function play(sound: Sound) {
  if (typeof window === "undefined" || isMuted()) return;
  try {
    const v = VIBRATE[sound];
    if (v !== undefined) navigator.vibrate?.(v);
    ctx ??= new AudioContext();
    if (ctx.state !== "running") void ctx.resume().catch(() => {});
    const audio = ctx;
    for (const n of SOUNDS[sound]) {
      const start = audio.currentTime + n.at;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = n.type ?? "sine";
      osc.frequency.setValueAtTime(n.f, start);
      if (n.slide) osc.frequency.exponentialRampToValueAtTime(n.slide, start + n.len);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(n.vol ?? 0.04, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + n.len);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(start);
      osc.stop(start + n.len);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
    }
  } catch { /* Sound is optional. */ }
}

export function setMuted(next: boolean) {
  muted = next;
  writeWelcomePreference(WELCOME_MUTE_KEY, String(next));
  listeners.forEach((l) => l());
}

/** Mute state for UI. Reads storage only on the client, after hydration. */
export function useMuted(): [boolean, (m: boolean) => void] {
  const value = useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, isMuted, () => false);
  return [value, setMuted];
}
