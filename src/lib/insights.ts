import { COMPOSITE_SECTIONS, sectionScores } from "@/lib/sections";
import { compositeEstimate, freshTries, sectionEstimates, type LearnAttempt } from "@/lib/learning";
import { allRows } from "@/lib/queries";
import { supabase } from "@/integrations/supabase/client";
import { queryOptions } from "@tanstack/react-query";

// ---------------------------------------------------------------- "Should I change it?"

export type Changes = { helped: number; hurt: number; same: number };
type Changed = { first: number | null; selected: number | null; correct_index: number };

/** How switching away from the first pick turned out. Null when nothing was switched. */
export function changesOf(list: readonly Changed[]): Changes | null {
  const out: Changes = { helped: 0, hurt: 0, same: 0 };
  for (const x of list) {
    if (x.first === null || x.selected === null || x.first === x.selected) continue;
    if (x.selected === x.correct_index) out.helped++;
    else if (x.first === x.correct_index) out.hurt++;
    else out.same++;
  }
  return out.helped + out.hurt + out.same > 0 ? out : null;
}
export const addChanges = (list: readonly Changes[]) => list.reduce((a, b) => ({ helped: a.helped + b.helped, hurt: a.hurt + b.hurt, same: a.same + b.same }), { helped: 0, hurt: 0, same: 0 });
/** Below this many switches, a pattern is noise. */
export const CHANGES_MIN = 8;
export function changeAdvice({ helped, hurt, same }: Changes) {
  const n = helped + hurt + same;
  if (n < CHANGES_MIN) return `A verdict shows up after ${CHANGES_MIN} changed answers.`;
  if (helped >= hurt * 1.5) return "Changing usually helps you. When a second look gives you a reason to switch, switch.";
  if (hurt >= helped * 1.5) return "Changing usually costs you. Switch only when you can say what you got wrong the first time.";
  return "It comes out about even. Switch only when you have a clear reason.";
}

/** Every set that recorded a changed answer. */
export const changesQuery = (userId: string) =>
  queryOptions({
    queryKey: ["test-sessions", userId, "changes"], // Under test-sessions, so it reloads after every set.
    queryFn: async () => {
      const rows = await allRows((from, to) => supabase.from("sessions").select("id, score_json").eq("user_id", userId).not("score_json->changes", "is", null).order("id").range(from, to));
      return addChanges(rows.flatMap((r) => (r.score_json as { changes?: Changes } | null)?.changes ?? []));
    },
  });

// ---------------------------------------------------------------- two scores

type Scored = Parameters<typeof sectionScores>[0][number];
/** The same test scored twice: as finished on the clock, and with the untimed second tries in place. */
export function twoScores<T extends Scored & { id: string; selected: number | null }>(results: readonly T[], picks: ReadonlyMap<string, number | null>, key: ReadonlyMap<string, number>) {
  const untimed = results.map((r) => (picks.has(r.id) ? { ...r, selected: picks.get(r.id) ?? null, correct: picks.get(r.id) === key.get(r.id) } : r));
  const right = (l: readonly T[]) => l.filter((r) => r.correct).length;
  return { timed: { right: right(results), ...sectionScores([...results]) }, untimed: { right: right(untimed), ...sectionScores(untimed) }, total: results.length, tried: picks.size };
}
export type TwoScores = ReturnType<typeof twoScores>;

// ---------------------------------------------------------------- "Why this number?"

const DAY = 86_400_000;
export type Why = {
  now: number;
  before: number | null;
  sections: { label: string; before: number | null; now: number; counts: boolean; answered: number; right: number }[];
  up: string[];
  down: string[];
  added: number;
};

/** What moved the composite over the last week: each section then and now, and the topics that went well or badly. */
export function whyNumber(list: readonly LearnAttempt[], now = Date.now(), days = 7): Why | null {
  const sections = sectionEstimates(list);
  const composite = compositeEstimate(sections);
  if (!composite) return null;
  const cutoff = now - days * DAY;
  const old = sectionEstimates(list.filter((a) => Date.parse(a.created_at) < cutoff));
  const recent = freshTries(list).filter((a) => Date.parse(a.created_at) >= cutoff && a.topic);
  const topics = new Map<string, number>();
  for (const a of recent) topics.set(a.topic!, (topics.get(a.topic!) ?? 0) + (a.correct ? 1 : -1));
  const ranked = [...topics].sort((a, b) => b[1] - a[1]);
  return {
    now: composite.score,
    before: compositeEstimate(old)?.score ?? null,
    sections: sections.map((s) => {
      const mine = recent.filter((a) => a.subject === s.subject);
      return { label: s.label, now: s.score, before: old.find((o) => o.subject === s.subject)?.score ?? null, counts: COMPOSITE_SECTIONS.includes(s.subject), answered: mine.length, right: mine.filter((a) => a.correct).length };
    }),
    up: ranked.filter(([, n]) => n >= 2).slice(0, 3).map(([t]) => t),
    down: ranked.filter(([, n]) => n <= -2).slice(-3).reverse().map(([t]) => t),
    added: recent.length,
  };
}
