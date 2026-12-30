import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QUICK, TYPES, TYPE_CODES } from "@/content/act-types";
import { BAITS } from "@/content/baits";
import { LEDGES } from "@/content/climb";
import { CONFESSIONS, RANKS, rankFor } from "@/content/confessions";
import { TRAPS } from "@/content/traps";
import { practiceType, quickType } from "@/lib/act-type";
import { baitChoices, baitLink, checkBait, isCode, keep, newCode, readBait, chainLink, savedClimb } from "@/lib/games";
import type { LearnAttempt } from "@/lib/learning";

let user: { id: string } | null = null;
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user, loading: false }) }));
const chains = new Map<string, { people: number; saved: boolean }>();
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    rpc: (name: string, a: Record<string, string>) => {
      const chain = a["chain"] ?? "";
      if (name === "chain_move") {
        const r = chains.get(chain) ?? { people: 0, saved: false };
        chains.set(chain, a["how"] === "beat" ? { ...r, saved: true } : { ...r, people: r.people + (a["how"] === "fell" ? 1 : -1) });
      }
      return Promise.resolve({ data: name.startsWith("chain") ? chains.get(chain) ?? null : null, error: null });
    },
  },
}));
let search: Record<string, unknown> = {};
vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  createFileRoute: () => (o: object) => ({ options: o, useSearch: () => search }),
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
}));
vi.mock("@/lib/confetti", () => ({ confetti: () => undefined }));

beforeEach(() => { user = null; search = {}; chains.clear(); localStorage.clear(); keep("climb:v1", null); });
afterEach(cleanup);

const round = (n: number) => Math.round(n * 100) / 100;

describe("the questions", () => {
  it("each have four different choices, one right answer and a different trap", () => {
    expect(LEDGES).toHaveLength(30);
    expect(QUICK).toHaveLength(8);
    for (const t of [...LEDGES, ...QUICK]) {
      expect(new Set(t.choices).size, t.question).toBe(4);
      expect(t.choices[t.answer] && t.choices[t.trap], t.question).toBeTruthy();
      expect(t.answer, t.question).not.toBe(t.trap);
    }
    // Nobody should be able to climb by always picking, or never picking, the same letter.
    for (const k of [0, 1, 2, 3]) {
      expect(LEDGES.filter((t) => t.answer === k).length).toBeGreaterThanOrEqual(6);
      expect(LEDGES.filter((t) => t.trap === k).length).toBeGreaterThanOrEqual(4);
    }
    const seen = new Set(TRAPS.map((t) => t.question));
    expect([...LEDGES, ...QUICK].filter((t) => seen.has(t.question))).toEqual([]);
  });

  it("have the right answer to every ledge that can be calculated", () => {
    const answer = (start: string) => { const t = LEDGES.find((x) => x.question.startsWith(start))!; return t.choices[t.answer]; };
    expect(answer("A $40 shirt")).toBe(`$${40 * 0.75}`);
    expect(answer("If 3x + 4 = 19")).toBe(String(2 * ((19 - 4) / 3)));
    expect(answer("Buy 3 shirts")).toBe(`${(1 / 4) * 100}%`);
    expect(answer("What is 5 − 2(3 − x)")).toBe(String(5 - 2 * (3 - 1)));
    expect(answer("How many whole numbers")).toBe(String(Array.from({ length: 100 }, (_, n) => n).filter((n) => n >= 10 && n <= 50).length));
    expect(answer("What is 0.5% of 200")).toBe(String((0.5 / 100) * 200));
    expect(answer("A ticket goes from")).toBe(`${((100 - 50) / 50) * 100}%`);
    expect(answer("What is (2x)³")).toBe(`${2 ** 3}x³`);
    expect(answer("Cutting a log")).toBe(`${(12 / 3) * 7} minutes`);
    expect([-9, -3, 0, 3, 9].filter((x) => x * x === 9 * x)).toEqual([0, 9]);
    expect(answer("If x² = 9x")).toBe("0 and 9");
    expect(answer("You double every side of a cube")).toBe(String(2 ** 3));
    const dice = [1, 2, 3, 4, 5, 6].flatMap((a) => [1, 2, 3, 4, 5, 6].map((b) => [a, b] as const));
    expect(answer("You roll two dice")).toBe(`1/${36 / dice.filter(([a, b]) => a === b).length}`);
    expect(answer("You roll a die twice")).toBe(`${dice.filter(([a, b]) => a === 6 || b === 6).length}/36`);
    expect(2 ** 3 + 2 ** 3).toBe(2 ** 4);
    expect(answer("What is 2³ + 2³")).toBe("2⁴");
    expect(answer("5 numbers have an average")).toBe(String(5 * 10 - 4 * 9));
    expect(answer("Your phone cost 25% more")).toBe(`${round((1 - 1 / 1.25) * 100)}% less`);
    expect(answer("1 in 100 concert tickets")).toBe(`${round(((0.01 * 0.99) / (0.01 * 0.99 + 0.99 * 0.01)) * 100)}%`);
  });

  it("have the right answer to every quick question that can be calculated", () => {
    const answer = (start: string) => { const t = QUICK.find((x) => x.question.startsWith(start))!; return t.choices[t.answer]; };
    expect(answer("A $20 hat")).toBe(`$${20 * 0.1}`);
    expect(answer("What is the slope")).toBe(String(6 / 2));
    expect(answer("What is 9 to the power")).toBe(String(9 ** 0.5));
    expect(answer("If x + 7 = 10")).toBe(String(10 - 7 + 1));
  });

  it("have the right answer, and honest reasons for the wrong ones, in Set a Trap", () => {
    const q = (start: string) => BAITS.find((x) => x.question.startsWith(start))!;
    const right: [string, number, Record<string, number>][] = [
      ["A hoodie", 60 / 0.75, { 75: 60 * 1.25, 85: 60 + 25 }],
      ["What is 8 − 2 × 3 + 1", 8 - 2 * 3 + 1, { 19: (8 - 2) * 3 + 1, 1: 8 - (2 * 3 + 1) }],
      ["You drive 120 miles", 240 / (120 / 40 + 120 / 60), { 50: (40 + 60) / 2 }],
      ["You save 20%", round((1 - 0.8 * 0.8) * 100), { 40: 20 + 20 }],
      ["Your test average", 4 * 75 - 3 * 70, { 80: 75 + 5, 75: 75 }],
      ["A square has a side", (5 * 2) ** 2, { 50: 5 ** 2 * 2, 20: 5 * 4 }],
      ["3 cats", 3, { 9: 9, 1: 1 }],
      ["What is 10 − 2²", 10 - 2 ** 2, { 64: (10 - 2) ** 2, 14: 10 + 2 ** 2 }],
      ["If 4x − 3 = 17", 2 * ((17 + 3) / 4), { 5: (17 + 3) / 4, 7: 2 * ((17 - 3) / 4) }],
      ["A right triangle", Math.hypot(6, 8), { 14: 6 + 8, 100: 6 ** 2 + 8 ** 2 }],
      ["A bag has", (3 / 8) * 100, { 60: (3 / 5) * 100 }],
      ["How many hours", 24 - 21 + 6, { 3: 9 - 6, 15: 21 - 6 }],
    ];
    expect(right).toHaveLength(BAITS.length);
    for (const [start, answer, lures] of right) {
      expect(q(start).answer, start).toBe(answer);
      expect(Object.keys(q(start).lures).map(Number).sort(), start).toEqual(Object.values(lures).sort());
    }
    expect([(210 + 80) / 4, (210 + 75) / 4]).toEqual([72.5, 71.25]);
    for (const b of BAITS) for (const n of [...Object.keys(b.lures).map(Number), ...b.other, -7]) {
      const c = baitChoices(b, n);
      expect(new Set(c).size, `${b.question} ${n}`).toBe(4);
      expect(c).toEqual(expect.arrayContaining([b.answer, n]));
      expect(n).not.toBe(b.answer);
    }
  });

  it("has 36 confessions and a title for every score", () => {
    expect(new Set(CONFESSIONS).size).toBe(36);
    for (let s = 0; s <= 36; s++) expect(rankFor(s)).toBeTruthy();
    expect([rankFor(36), rankFor(35), rankFor(0)]).toEqual([RANKS[0], RANKS[1], RANKS[RANKS.length - 1]]);
  });
});

describe("links", () => {
  it("carry a trap without showing the wrong number, and refuse anything that isn't one", () => {
    const code = newCode();
    expect(isCode(code)).toBe(true);
    const link = baitLink({ q: 0, bait: 75, code }), t = link.split("?t=")[1]!;
    expect(decodeURIComponent(t)).toBe(t);
    expect(t).not.toContain("75");
    expect(readBait(t)).toEqual({ q: 0, bait: 75, code });
    for (const bad of ["", "%%%", btoa(`${code}|0|80`), btoa(`${code}|99|75`), btoa(`${code}|0|<b>hi`), btoa(`nope|0|75`)]) expect(readBait(bad), bad).toBeNull();
    expect(chainLink(code, 7)).toBe(`https://myactascend.com/climb?r=${code}&l=7`);
  });

  it("take only a wrong, plain number as bait", () => {
    const q = BAITS[0]!;
    expect(checkBait(q, " $75 ")).toBe(75);
    expect(checkBait(q, "−2.5")).toBe(-2.5);
    for (const bad of ["", "80", "80.0", "ha", "1488", "7 5 0 0 0 0", "1e5"]) expect(typeof checkBait(q, bad), bad).toBe("string");
  });
});

describe("types", () => {
  const answers = (miss: readonly number[], pace: number) => QUICK.map((q, k) => ({ pick: miss.includes(k) ? q.trap : q.answer, seconds: q.par * pace }));
  const find = (hard: boolean, numbers: boolean) => QUICK.findIndex((q) => q.hard === hard && (q.subject === "math") === numbers);

  it("come out of how the 8 questions were answered", () => {
    const got = [0.5, 1.5].flatMap((pace) => [false, true].flatMap((hard) => [true, false].map((numbers) => quickType(answers([find(hard, numbers)], pace)).type)));
    expect(got).toEqual(["ZOOM", "SKIM", "CCCC", "VIBE", "OOPS", "HMMM", "TICK", "WAIT"]);
    expect(quickType(answers([], 1.5)).type).toBe("BOSS");
    expect(quickType(answers([0], 0.5)).why.join(" ")).toContain("You missed 1 of the 4 easy ones and 0 of the 4 hard ones.");
  });

  it("each need their exact opposite, who needs them back", () => {
    for (const c of TYPE_CODES) expect(TYPES[TYPES[c].need].need).toBe(c);
  });

  const practice = (n: number, f: (k: number) => Partial<LearnAttempt>): LearnAttempt[] =>
    Array.from({ length: n }, (_, k) => ({ question_id: `q${k}`, correct: true, created_at: new Date(1.7e12 + k * 6e4).toISOString(), time: 30, selected: 0, subject: k % 2 ? "math" : "english", topic: "x", difficulty: k % 4 < 2 ? "easy" : "hard", ...f(k) }));

  it("come out of real practice once there's enough of it", () => {
    expect(practiceType([]).type).toBe("GONE");
    expect(practiceType(practice(19, () => ({}))).why[0]).toBe("You've answered 19 questions so far. 1 more and we'll know your real type.");
    expect(practiceType(practice(60, () => ({}))).type).toBe("BOSS");
    // Quick, misses easy and hard math alike: points slipping away.
    expect(practiceType(practice(60, (k) => ({ correct: k % 2 === 0 || k % 3 === 0 }))).type).toBe("ZOOM");
    // Slow, misses only hard English: things not learned yet.
    const r = practiceType(practice(60, (k) => ({ time: 90, correct: !(k % 4 === 2) })));
    expect(r.type).toBe("WAIT");
    expect(r.why).toEqual(["You use about 165% of the time the real test gives you.", "You miss 0% of easy questions and 50% of hard ones.", "You get 100% right in math and science, 50% in English and reading."]);
  });
});

describe("The Climb", () => {
  const open = async () => { const { Route } = await import("@/routes/climb"); const Page = (Route as unknown as { options: { component: React.ComponentType } }).options.component; return render(<Page />); };
  const choose = (n: number, k: number) => fireEvent.click(screen.getByRole("button", { name: new RegExp(`^[A-D] ?${LEDGES[n]!.choices[k]!.replace(/[$.?()+]/g, "\\$&")}$`) }));

  it("leaves whoever slips waiting, keeps the answer hidden, and lets a friend pull them up", async () => {
    await open();
    choose(0, LEDGES[0]!.answer);
    expect(await screen.findByText("Right.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Next ledge/ }));
    choose(1, LEDGES[1]!.trap);
    expect(await screen.findByText("You slipped.")).toBeInTheDocument();
    expect(screen.queryByText(LEDGES[1]!.how)).toBeNull();
    const code = savedClimb().chain!.code;
    expect(savedClimb()).toMatchObject({ at: 1, falls: 1 });
    await waitFor(() => expect(chains.get(code)).toEqual({ people: 1, saved: false }));

    chains.set(code, { people: 3, saved: true });
    fireEvent(document, new Event("visibilitychange"));
    fireEvent.click(await screen.findByRole("button", { name: /Climb up/ }));
    expect(await screen.findByText("You're back up.")).toBeInTheDocument();
    expect(screen.getByText(LEDGES[1]!.how)).toBeInTheDocument();
    expect(savedClimb()).toEqual({ at: 2, falls: 1 });
  });

  it("adds a friend who misses to the same chain, with one try", async () => {
    const code = "abcdefghjk";
    chains.set(code, { people: 2, saved: false });
    search = { r: code, l: 3 };
    await open();
    expect(await screen.findByText("2 people are holding on.")).toBeInTheDocument();
    choose(2, LEDGES[2]!.trap);
    expect(await screen.findByText("You slipped too.")).toBeInTheDocument();
    await screen.findByText(/3 of you need/);
    cleanup();
    await open();
    expect(await screen.findByText("You slipped too.")).toBeInTheDocument();
    expect(screen.queryByText(LEDGES[2]!.question)).toBeNull();
    expect(savedClimb()).toEqual({ at: 0, falls: 0 }); // Their own climb hasn't started.
  });

  it("shows students who are signed in the way back to their dashboard", async () => {
    await open();
    expect(screen.getByRole("link", { name: "Sign in" })).toBeInTheDocument();
    cleanup();
    user = { id: "u" };
    await open();
    expect(screen.queryByRole("link", { name: "Sign in" })).toBeNull();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("href", "/dashboard");
  });

  it("starts over when what's saved makes no sense", () => {
    for (const bad of [null, { at: 99, falls: 0 }, { at: 2 }, "x"]) { keep("climb:v1", bad); expect(savedClimb()).toEqual({ at: 0, falls: 0 }); }
  });
});
