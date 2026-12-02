import { describe, expect, it } from "vitest";
import { friendlyAuthError } from "@/lib/auth-errors";

describe("friendlyAuthError", () => {
  it("rewrites the errors students hit", () => {
    expect(friendlyAuthError("email rate limit exceeded")).toMatch(/Too many emails/);
    expect(friendlyAuthError("Invalid login credentials")).toMatch(/don't match/);
    expect(friendlyAuthError("Email not confirmed")).toMatch(/confirm your email/);
    expect(friendlyAuthError("User already registered")).toMatch(/already exists/);
  });
  it("passes unknown errors through", () => {
    expect(friendlyAuthError("Something odd")).toBe("Something odd");
  });
});
