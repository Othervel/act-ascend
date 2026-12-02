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

/** Per-section scale scores, and a composite averaged over the sections taken. */
export function sectionScores(results: { subject: string; correct: boolean }[]) {
  const sections = SUBJECTS.flatMap((s) => {
    const r = results.filter((x) => x.subject === s.id);
    if (r.length === 0) return [];
    const correct = r.filter((x) => x.correct).length;
    return [{ subject: s.id, label: s.label, correct, total: r.length, score: scaleScore(correct, r.length) }];
  });
  const composite = sections.length ? Math.round(sections.reduce((sum, s) => sum + s.score, 0) / sections.length) : null;
  return { sections, composite };
}

export const formatClock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
