import { expect, it } from "vitest";
import { rememberPage, takeNextPage } from "@/lib/next-page";

it("goes back once to the page a student asked for, and only on this site", () => {
  rememberPage("/practice/session?subject=math");
  expect(takeNextPage()).toBe("/practice/session?subject=math");
  expect(takeNextPage()).toBe("/dashboard");
  for (const bad of ["//evil.example", "/\\evil.example", "https://evil.example", "javascript:alert(1)"]) {
    rememberPage(bad);
    expect(takeNextPage()).toBe("/dashboard");
  }
});
