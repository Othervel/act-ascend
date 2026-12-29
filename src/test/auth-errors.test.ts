import { describe, expect, it } from "vitest";
import { friendlyAuthError, linkError } from "@/lib/auth-errors";

describe("friendlyAuthError", () => {
  it("rewrites the errors students hit", () => {
    expect(friendlyAuthError("email rate limit exceeded")).toMatch(/Too many emails/);
    expect(friendlyAuthError("Invalid login credentials")).toMatch(/don't match/);
    expect(friendlyAuthError("Email not confirmed")).toMatch(/confirm your email/);
    expect(friendlyAuthError("User already registered")).toMatch(/already exists/);
  });
  it("uses plain words for the rest", () => {
    expect(friendlyAuthError("For security purposes, you can only request this after 42 seconds.")).toMatch(/Wait a minute/);
    expect(friendlyAuthError("New password should be different from the old password.")).toMatch(/already your password/);
    expect(friendlyAuthError("Auth session missing!")).toMatch(/link has expired/);
    expect(friendlyAuthError("Error sending confirmation email")).toMatch(/couldn't send the email/);
    expect(friendlyAuthError("AuthApiError: unexpected_failure 500")).toBe("Something went wrong. Please try again.");
  });
});

describe("linkError", () => {
  it("tells an old email link from another problem", () => {
    expect(linkError("https://x.test/auth#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired")).toBe("expired");
    expect(linkError("https://x.test/auth?error=server_error&error_description=Unable+to+exchange+external+code")).toBe("other");
    expect(linkError("https://x.test/auth#access_token=a&type=signup")).toBeNull();
    expect(linkError("https://x.test/auth?mode=signup")).toBeNull();
  });
});
