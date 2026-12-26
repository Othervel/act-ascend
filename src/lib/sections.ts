import { SUBJECTS } from "@/config/app";

/** Questions per section in the quick check, and the fewest answers a section estimate needs, so finishing the check always gives a composite. */
export const DIAGNOSTIC_PER_SECTION = 5;

const section = (subject: string) => SUBJECTS.find((s) => s.id === subject);

/** Real ACT pace: section minutes spread evenly over its questions. */
export const perQuestionSeconds = (subject: string) => {
  const s = section(subject);
  return s ? Math.round((s.minutes * 60) / s.questions) : 60;
};

export const sectionSeconds = (subject: string) => (section(subject)?.minutes ?? 0) * 60;

/** Fraction right to a 1–36 scale score. The points follow the shape of published ACT conversion tables (which vary by form): chance-level guessing lands near 12, half right near 20. */
const CURVE: readonly (readonly [number, number])[] = [[0, 1], [0.25, 12], [0.5, 20], [0.75, 26], [0.9, 31], [1, 36]];
export function rawToScale(fraction: number) {
  const f = Math.max(0, Math.min(1, fraction));
  for (let k = 1; k < CURVE.length; k++) {
    const [x0, y0] = CURVE[k - 1]!;
    const [x1, y1] = CURVE[k]!;
    if (f <= x1) return Math.round(y0 + ((f - x0) / (x1 - x0)) * (y1 - y0));
  }
  return 36;
}

export const scaleScore = (correct: number, total: number) => rawToScale(total > 0 ? correct / total : 0);

/** Since 2025 the ACT composite averages English, Math and Reading; Science is scored on its own. */
export const COMPOSITE_SECTIONS: readonly string[] = ["english", "math", "reading"];

/** Science is optional on the ACT, so plans and full tests include it only when a student picks it in their profile. */
export const takesScience = (weakSections: readonly string[] | null | undefined) => weakSections?.includes("science") ?? false;

/** Per-section scale scores, and a composite averaged over the core sections taken. */
export function sectionScores(results: { subject: string; correct: boolean }[]) {
  const sections = SUBJECTS.flatMap((s) => {
    const r = results.filter((x) => x.subject === s.id);
    if (r.length === 0) return [];
    const correct = r.filter((x) => x.correct).length;
    return [{ subject: s.id, label: s.label, correct, total: r.length, score: scaleScore(correct, r.length) }];
  });
  const core = sections.filter((s) => COMPOSITE_SECTIONS.includes(s.subject));
  const composite = core.length ? Math.round(core.reduce((sum, s) => sum + s.score, 0) / core.length) : null;
  return { sections, composite };
}

export const formatClock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

type Placed = { id: string; passage_id: string | null; position?: number | null };

/** Each passage's questions in order, passages shuffled. A question without a passage is a group of its own. */
function passageGroups<T extends Placed>(list: readonly T[]): T[][] {
  const groups = new Map<string, T[]>();
  for (const q of list) {
    const key = q.passage_id ?? `q:${q.id}`;
    groups.set(key, [...(groups.get(key) ?? []), q]);
  }
  return [...groups.values()].sort(() => Math.random() - 0.5).map((g) => g.sort((a, b) => (a.position ?? 0) - (b.position ?? 0)));
}

/** Exactly `count` random questions (or all there are), one passage at a time. The last passage may stop partway. */
export const practicePassages = <T extends Placed>(list: readonly T[], count: number): T[] => passageGroups(list).flat().slice(0, count);

/** Random whole passages whose questions add up closest to `count`, like a real test section. A tie goes to the shorter set. */
export function wholePassages<T extends Placed>(list: readonly T[], count: number): T[] {
  const groups = passageGroups(list);
  const longest = Math.max(0, ...groups.map((g) => g.length));
  // byTotal[n] is the first mix of passages found that has exactly n questions.
  const byTotal: (T[][] | undefined)[] = [[]];
  for (const g of groups) {
    for (let n = count; n >= 0; n--) {
      const mix = byTotal[n];
      if (mix) byTotal[n + g.length] ??= [...mix, g];
    }
  }
  let best = 0;
  for (let n = 1; n < count + longest; n++) if (byTotal[n] && (best === 0 || Math.abs(n - count) < Math.abs(best - count))) best = n;
  return byTotal[best]!.flat();
}
