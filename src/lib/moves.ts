type Q = { id: string; subject: string; topic: string; skill: string | null };
export type Move<T> = { q: T; options: string[]; answer: string };

/** A kind of problem needs this many questions behind it, so one-off labels never show up as choices. */
const COMMON = 3;
const shuffle = <T,>(l: readonly T[], rnd: () => number) => l.map((v) => ({ v, r: rnd() })).sort((a, b) => a.r - b.r).map((x) => x.v);

/**
 * "What kind of problem is this?" rounds. The other choices come from different topics than the right one,
 * so two of them can't both be fair answers.
 */
export function moveRounds<T extends Q>(list: readonly T[], count: number, rnd: () => number = Math.random): Move<T>[] {
  const topics = new Map<string, Set<string>>(), size = new Map<string, number>();
  for (const q of list) {
    if (!q.skill) continue;
    size.set(q.skill, (size.get(q.skill) ?? 0) + 1);
    topics.set(q.skill, (topics.get(q.skill) ?? new Set()).add(q.topic));
  }
  const common = [...size].filter(([, n]) => n >= COMMON).map(([s]) => s);
  const out: Move<T>[] = [];
  const used = new Set<string>();
  for (const q of shuffle(list.filter((x) => x.skill && common.includes(x.skill)), rnd)) {
    if (out.length >= count) break;
    if (used.has(q.skill!)) continue; // Each kind once, so a round can't be answered by repetition.
    const mine = topics.get(q.skill!)!;
    const others = shuffle(common.filter((s) => s !== q.skill && ![...topics.get(s)!].some((t) => mine.has(t))), rnd).slice(0, 3);
    if (others.length < 3) continue;
    used.add(q.skill!);
    out.push({ q, answer: q.skill!, options: shuffle([q.skill!, ...others], rnd) });
  }
  return out;
}
