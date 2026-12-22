import { describe, expect, it } from "vitest";
import { reminderEmail } from "@/lib/reminders";

const r = { email: "a@b.test", first_name: "Sam", token: "11111111-1111-4111-8111-111111111111", days_left: 12 };

describe("reminderEmail", () => {
  it("goes to one student, with a way to stop it in the body and for mail apps", () => {
    const m = reminderEmail(r);
    expect(m.to).toEqual(["a@b.test"]);
    expect(m.text).toContain("12 days to your test");
    for (const s of [m.text, m.html, m.headers["List-Unsubscribe"]]) expect(s).toContain(`/stop-emails?t=${r.token}`);
  });
  it("escapes the name a student typed", () => {
    expect(reminderEmail({ ...r, first_name: "<img src=x>" }).html).not.toContain("<img");
  });
  it("leaves the countdown out without a test date", () => {
    expect(reminderEmail({ ...r, days_left: null }).text).not.toContain("your test");
  });
});
