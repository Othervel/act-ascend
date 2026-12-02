import { useCallback, useEffect, useRef, useState } from "react";
import { readWelcomePreference, writeWelcomePreference, WELCOME_MUTE_KEY } from "@/lib/welcome-preferences";

export function useIntroSound() {
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  const context = useRef<AudioContext | null>(null);
  const unlocked = useRef(false);
  useEffect(() => {
    mutedRef.current = readWelcomePreference(WELCOME_MUTE_KEY) === "true";
    setMuted(mutedRef.current);
    return () => { void context.current?.close(); context.current = null; unlocked.current = false; };
  }, []);
  const unlock = useCallback(() => {
    if (unlocked.current) return;
    try {
      context.current ??= new AudioContext();
      void context.current.resume().then(() => { unlocked.current = true; }).catch(() => {});
    } catch { /* Audio is optional. */ }
  }, []);
  const play = useCallback((kind: "tick" | "chime" | "success") => {
    const audio = context.current;
    if (!audio || !unlocked.current || mutedRef.current || audio.state !== "running") return;
    const notes = kind === "tick" ? [640] : kind === "chime" ? [660, 880] : [523.25, 659.25, 783.99];
    notes.forEach((frequency, index) => {
      const start = audio.currentTime + index * 0.09;
      const length = kind === "tick" ? 0.055 : 0.32;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(kind === "tick" ? 0.025 : 0.04, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
      oscillator.connect(gain); gain.connect(audio.destination);
      oscillator.start(start); oscillator.stop(start + length);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    });
  }, []);
  const toggleMute = () => {
    unlock();
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    writeWelcomePreference(WELCOME_MUTE_KEY, String(mutedRef.current));
  };
  return { muted, unlock, play, toggleMute };
}