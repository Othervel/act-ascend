import { expect, it } from "vitest";
import { TRAPS, trapDay, trapFor, trapToday } from "@/content/traps";
import { fellPct, shareLink } from "@/lib/trap-share";

it("has 30 traps, each with a different right answer and trap", () => {
  expect(TRAPS).toHaveLength(30);
  for (const t of TRAPS) {
    expect(new Set(t.choices).size, t.question).toBe(4);
    expect(t.answer, t.question).not.toBe(t.trap);
    expect(t.choices[t.answer] && t.choices[t.trap], t.question).toBeTruthy();
  }
  expect(new Set(TRAPS.map((t) => t.question)).size).toBe(30);
});

it("has the right answer to every trap that can be calculated", () => {
  const answer = (start: string) => { const t = TRAPS.find((x) => x.question.startsWith(start))!; return t.choices[t.answer]; };
  expect(answer("A jacket's")).toBe(`${Math.round((1 - 1.2 * 0.8) * 100)}% lower`);
  expect(answer("You drive 60")).toBe(`${120 / (60 / 30 + 60 / 60)} mph`);
  expect(answer("A burger")).toBe(`$${((11 - 10) / 2).toFixed(2)}`);
  expect(answer("What is −3²")).toBe(`−${3 ** 2}`);
  expect(8 ** 2).toBeGreaterThan(2 * 5.5 ** 2);
  expect(answer("Pizzas")).toBe("One 16-inch pizza");
  expect(answer("A straight fence")).toBe(String(10 / 2 + 1));
  expect(answer("A store takes")).toBe(`${Math.round((1 - 0.5 * 0.8) * 100)}%`);
  expect(answer("You triple")).toBe(`${3 ** 2} times`);
  expect(answer("What is the square root")).toBe(String(Math.sqrt(9 + 16)));
  expect(answer("A game costs $60")).toBe(`$${60 / 0.75}`);
  expect(answer("10 students")).toBe(String((10 * 80 + 30 * 90) / 40));
  expect(answer("What is 3x⁰")).toBe(String(3 * 5 ** 0));
  expect(answer("On a map")).toBe(`${(2 * 5) ** 2} square miles`);
});

it("changes at midnight Central, once a day, in order", () => {
  expect(trapToday(new Date("2026-12-29T05:59:00Z"))).toBe("2026-12-28");
  expect(trapToday(new Date("2026-12-29T06:00:00Z"))).toBe("2026-12-29");
  expect(trapFor("2026-12-28")).toBe(TRAPS[0]);
  expect(trapFor("2026-12-29")).toBe(TRAPS[1]);
  expect(trapFor("2027-01-27")).toBe(TRAPS[0]);
  expect(trapFor("2027-03-15")).toBe(TRAPS[77 % 30]); // Across the clock change.
});

it("opens a friend's day, but never a future or very old one", () => {
  expect(trapDay("2026-12-28", "2026-12-30")).toBe("2026-12-28");
  expect(trapDay("2026-12-31", "2026-12-30")).toBe("2026-12-30");
  expect(trapDay("2026-10-01", "2026-12-30")).toBe("2026-12-30");
  expect(trapDay("2026-99-99", "2026-12-30")).toBe("2026-12-30");
  expect(trapDay(undefined, "2026-12-30")).toBe("2026-12-30");
});

it("shows a percentage only when there are real numbers, and never puts the answer in a link", () => {
  expect(fellPct(null, 0)).toBeNull();
  expect(fellPct({ total: null, picks: null }, 0)).toBeNull();
  expect(fellPct({ total: 60, picks: [35, 15, 5, 5] }, 0)).toBe(58);
  expect(shareLink("2026-12-28", true)).toBe("https://myactascend.com/trap?d=2026-12-28&c=1");
});
