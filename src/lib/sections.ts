import { SUBJECTS } from "@/config/app";

export const DIAGNOSTIC_PER_SECTION = 5;

const section = (subject: string) => SUBJECTS.find((s) => s.id === subject);

/** Real ACT pace: section minutes spread evenly over its questions. */
export const perQuestionSeconds = (subject: string) => {
  const s = section(subject);
  return s ? Math.round((s.minutes * 60) / s.questions) : 60;
};

export const sectionSeconds = (subject: string) => (section(subject)?.minutes ?? 0) * 60;

/** Same rough 1–36 scale as estimateComposite. */
export const scaleScore = (correct: number, total: number) => Math.max(1, Math.min(36, Math.round(1 + 35 * (correct / total))));

/** Since 2025 the ACT composite averages English, Math and Reading; Science is scored on its own. */
export const COMPOSITE_SECTIONS: readonly string[] = ["english", "math", "reading"];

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

/**
 * Random questions, keeping a passage's questions together and in order, like the real test.
 * Takes whole groups until at least `count` questions, so a set can run a few over.
 */
export function wholePassages<T extends { id: string; passage_id: string | null; position?: number | null }>(list: T[], count: number): T[] {
  const groups = new Map<string, T[]>();
  for (const q of list) {
    const key = q.passage_id ?? `q:${q.id}`;
    groups.set(key, [...(groups.get(key) ?? []), q]);
  }
  const out: T[] = [];
  for (const g of [...groups.values()].sort(() => Math.random() - 0.5)) {
    if (out.length >= count) break;
    out.push(...g.sort((a, b) => (a.position ?? 0) - (b.position ?? 0)));
  }
  return out;
}
