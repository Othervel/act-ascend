import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { speakable } from "@/lib/speak";

/** Reads text with the device's own voice. Nothing is sent anywhere, and nothing shows on a browser that can't speak. */
export function ReadAloud({ text, label }: { text: string; label: string }) {
  const [on, setOn] = useState(false);
  const can = typeof window !== "undefined" && "speechSynthesis" in window;
  // A new question, or leaving the page, stops the voice.
  useEffect(() => () => { if (can) window.speechSynthesis.cancel(); }, [can, text]);
  if (!can) return null;
  function toggle() {
    window.speechSynthesis.cancel();
    if (on) { setOn(false); return; }
    const u = new SpeechSynthesisUtterance(speakable(text));
    u.lang = "en-US";
    u.rate = 0.95;
    u.onend = u.onerror = () => setOn(false);
    setOn(true);
    window.speechSynthesis.speak(u);
  }
  return <Button type="button" variant="ghost" size="icon" aria-pressed={on} aria-label={on ? "Stop reading" : label} title={on ? "Stop reading" : label} onClick={toggle} className="rounded-full">{on ? <Square className="fill-current" /> : <Volume2 />}</Button>;
}
