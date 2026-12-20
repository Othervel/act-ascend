import { describe, expect, it } from "vitest";
import { DEFAULT_PREFS, parsePrefs } from "@/lib/sfx";

describe("sound preferences", () => {
  it("starts with taps and vibration off", () => {
    expect(parsePrefs(null)).toEqual(DEFAULT_PREFS);
    expect(DEFAULT_PREFS).toMatchObject({ interface: false, vibration: false, answers: true });
  });

  it("keeps saved booleans and ignores anything else", () => {
    expect(parsePrefs('{"interface":true,"answers":"yes","extra":1}')).toEqual({ ...DEFAULT_PREFS, interface: true });
    expect(parsePrefs("not json")).toEqual(DEFAULT_PREFS);
  });
});
