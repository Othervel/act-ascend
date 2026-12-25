import { QueryClient } from "@tanstack/react-query";
import { expect, it, vi } from "vitest";
import { attemptsQuery } from "@/lib/queries";
import { learnAttempts } from "@/lib/learning";
import { currentStreak } from "@/lib/stats";

const noon = (daysAgo: number) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - daysAgo); return d.toISOString(); };
// 20 answers a day for 62 days, oldest first.
const rows = Array.from({ length: 1240 }, (_, k) => ({ id: `a${k}`, question_id: `q${k}`, correct: true, created_at: noon(61 - Math.floor(k / 20)), confidence: k === 0 ? 3 : null, mistake: null }));
const state = vi.hoisted(() => ({ signals: true }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => {
      let signals = false;
      const q = {
        select: () => q, eq: () => q, order: () => q,
        or: () => { signals = true; return q; },
        range: (from: number, to: number) => Promise.resolve(signals && !state.signals ? { data: null, error: { message: "no such column" } } : { data: (signals ? rows.filter((r) => r.confidence) : rows).slice(from, Math.min(to + 1, from + 1000)), error: null }),
      };
      return q;
    },
  },
}));

const load = () => new QueryClient().fetchQuery(attemptsQuery("u"));

it("loads every answer, newest first", async () => {
  const all = await load();
  expect(all).toHaveLength(1240);
  expect(all[0]?.id).toBe("a1239");
  expect(all.at(-1)).toMatchObject({ id: "a0", confidence: 3 });
  expect(currentStreak(learnAttempts(all).map((a) => a.created_at))).toBe(62);
});

it("still loads answers when confidence ratings can't be read", async () => {
  state.signals = false;
  expect((await load()).at(-1)).toMatchObject({ id: "a0", confidence: null });
});
