import { describe, expect, it } from "vitest";
import { readWelcomeGoals, readWelcomePreference, welcomeGoalsSchema, WELCOME_GOALS_KEY, WELCOME_MUTE_KEY, writeWelcomePreference } from "@/lib/welcome-preferences";

describe("Welcome preferences", () => {
  it("saves the chosen target score and test date for onboarding", () => {
    writeWelcomePreference(WELCOME_GOALS_KEY, JSON.stringify({ target_score: 32, test_date: "2027-04-10" }));
    expect(readWelcomeGoals()).toEqual({ target_score: 32, test_date: "2027-04-10" });
  });
  it("remembers mute across reads", () => {
    writeWelcomePreference(WELCOME_MUTE_KEY, "true");
    expect(readWelcomePreference(WELCOME_MUTE_KEY)).toBe("true");
    writeWelcomePreference(WELCOME_MUTE_KEY, "false");
    expect(readWelcomePreference(WELCOME_MUTE_KEY)).toBe("false");
  });
  it("rejects invalid goals instead of saving them", () => {
    expect(welcomeGoalsSchema.safeParse({ target_score: 37, test_date: "2027-02-30" }).success).toBe(false);
    expect(welcomeGoalsSchema.safeParse({ target_score: 32, test_date: "2027-02-30" }).success).toBe(false);
  });
});