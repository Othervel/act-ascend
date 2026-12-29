import { expect, it } from "vitest";
import { checkProfile, profileDefaults } from "@/lib/profile-form";

const form = { name: "Quinn", test_date: "2026-06-13", target_score: "30", daily_goal: "20" };
const check = (change: Partial<typeof form>, saved = "") => checkProfile({ ...form, ...change }, saved, "2026-06-01");

it("saves good goals", () => expect(check({})).toEqual({ values: { ...form, target_score: 30, daily_goal: 20 } }));
it("asks for a date that hasn't passed, but keeps one saved earlier", () => {
  expect(check({ test_date: "2026-05-31" })).toEqual({ problem: expect.stringMatching(/has passed/) });
  expect(check({ test_date: "2026-05-31" }, "2026-05-31")).toHaveProperty("values");
  expect(check({ test_date: "2026-06-01" })).toHaveProperty("values");
});
it("explains whole numbers in plain words", () => {
  expect(check({ target_score: "30.5" })).toEqual({ problem: expect.stringMatching(/whole number/) });
  expect(check({ daily_goal: "7.5" })).toEqual({ problem: expect.stringMatching(/whole number/) });
  expect(check({ name: "x".repeat(61) })).toEqual({ problem: expect.stringMatching(/60 characters/) });
});
it("starts from the saved profile", () => {
  expect(profileDefaults(null)).toEqual({ name: "", test_date: "", target_score: "30", daily_goal: "20", weak_sections: [] });
});
