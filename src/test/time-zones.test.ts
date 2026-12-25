import { afterAll, beforeEach, expect, it, vi } from "vitest";

const ZONES = "act-ascend:zones:v1";
const home = process.env["TZ"];
beforeEach(() => { vi.resetModules(); localStorage.clear(); });
afterAll(() => { process.env["TZ"] = home; });

it("keeps a streak when the student moves to another time zone", async () => {
  process.env["TZ"] = "Asia/Tokyo";
  localStorage.setItem(ZONES, JSON.stringify([{ zone: "America/New_York", from: 0 }, { zone: "Asia/Tokyo", from: Date.parse("2026-06-05T12:00:00Z") }]));
  const { currentStreak, personalBests } = await import("@/lib/stats");
  // New York: Jun 2 at 8 am, Jun 3 at 10 pm, Jun 4 at 8 am. Read in Tokyo time, Jun 3 has nothing. Then Jun 6 at 9 am in Tokyo.
  const trip = ["2026-06-02T12:00:00Z", "2026-06-04T02:00:00Z", "2026-06-04T12:00:00Z", "2026-06-05T11:00:00Z", "2026-06-06T00:00:00Z"];
  expect(currentStreak(trip, new Date("2026-06-06T03:00:00Z"))).toBe(5);
  expect(personalBests(trip.map((created_at) => ({ created_at, correct: true }))).streak).toBe(5);
});

it("remembers each zone it has been in", async () => {
  process.env["TZ"] = "America/Chicago";
  localStorage.setItem(ZONES, JSON.stringify([{ zone: "America/New_York", from: 0 }]));
  const { dayNumber } = await import("@/lib/stats");
  dayNumber(new Date());
  expect((JSON.parse(localStorage.getItem(ZONES)!) as { zone: string }[]).map((z) => z.zone)).toEqual(["America/New_York", "America/Chicago"]);
});

it("keeps week edges and labels on the same weekday across a clock change", async () => {
  process.env["TZ"] = "America/New_York";
  const { lastWeeks } = await import("@/lib/stats");
  const { estimateHistory } = await import("@/lib/learning");
  // Clocks went forward on March 8 and went back on November 1.
  for (const [now, first] of [[new Date(2026, 2, 12, 12), "Feb 27"], [new Date(2026, 10, 5, 12), "Oct 23"]] as const) {
    expect(lastWeeks([], 2, now)[0]?.label).toBe(first);
    const ends = estimateHistory([], 4, now.getTime()).map((h) => new Date(h.end));
    expect(ends.map((d) => [d.getDay(), d.getHours()])).toEqual(Array(4).fill([4, 23]));
  }
});
