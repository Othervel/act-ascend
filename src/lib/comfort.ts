import { useSyncExternalStore } from "react";
import { readWelcomePreference, writeWelcomePreference } from "@/lib/welcome-preferences";

/** Reading comfort settings, kept on this device. Text size applies to <html> before first paint (see COMFORT_SCRIPT). */
export const TEXT_KEY = "act-ascend:text-size:v1";
export const FOCUS_KEY = "act-ascend:focus-practice:v1";
export const CONFIDENCE_KEY = "act-ascend:ask-confidence:v1";
export const PREDICT_KEY = "act-ascend:predict-first:v1";
export type TextSize = "md" | "lg" | "xl";
export const TEXT_SIZES: { value: TextSize; label: string }[] = [{ value: "md", label: "Normal" }, { value: "lg", label: "Large" }, { value: "xl", label: "Extra large" }];

export const COMFORT_SCRIPT = `try{var s=localStorage.getItem("${TEXT_KEY}");if(s==="lg"||s==="xl")document.documentElement.dataset["text"]=s}catch(e){}`;

const listeners = new Set<() => void>();
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };
const textSize = (): TextSize => { const v = readWelcomePreference(TEXT_KEY); return v === "lg" || v === "xl" ? v : "md"; };
const focusOn = () => readWelcomePreference(FOCUS_KEY) === "true";
const askConfidence = () => readWelcomePreference(CONFIDENCE_KEY) !== "false";
const predictFirst = () => readWelcomePreference(PREDICT_KEY) === "true";

export function setTextSize(v: TextSize) {
  writeWelcomePreference(TEXT_KEY, v);
  if (v === "md") delete document.documentElement.dataset["text"]; else document.documentElement.dataset["text"] = v;
  listeners.forEach((l) => l());
}
export function setFocusPractice(on: boolean) {
  writeWelcomePreference(FOCUS_KEY, String(on));
  listeners.forEach((l) => l());
}
/** Ask "how sure are you?" before each practice answer. On unless turned off. */
export function setAskConfidence(on: boolean) {
  writeWelcomePreference(CONFIDENCE_KEY, String(on));
  listeners.forEach((l) => l());
}
/** Cover the choices until the student has thought of an answer. */
export function setPredictFirst(on: boolean) {
  writeWelcomePreference(PREDICT_KEY, String(on));
  listeners.forEach((l) => l());
}
export const useAskConfidence = () => useSyncExternalStore(subscribe, askConfidence, () => true);
export const usePredictFirst = () => useSyncExternalStore(subscribe, predictFirst, () => false);
export const useTextSize = () => useSyncExternalStore(subscribe, textSize, () => "md" as TextSize);
export const useFocusPractice = () => useSyncExternalStore(subscribe, focusOn, () => false);
