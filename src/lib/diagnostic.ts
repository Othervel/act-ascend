export type DiagItem = { difficulty: string; qtype: string | null; category: string | null; skill: string | null; topic: string; selected: number | null; correct: boolean };
export type Group = { key: string; correct: number; total: number; pct: number };

export const DIFFICULTY_LABEL: Record<string, string> = { easy: "Foundational", medium: "Intermediate", hard: "Advanced" };

function groupBy(items: DiagItem[], keyOf: (i: DiagItem) => string | null, order?: readonly string[]): Group[] {
  const map = new Map<string, { correct: number; total: number }>();
  for (const k of order ?? []) map.set(k, { correct: 0, total: 0 });
  for (const i of items) {
    const k = keyOf(i);
    if (!k) continue;
    const g = map.get(k) ?? { correct: 0, total: 0 };
    g.total++;
    if (i.correct) g.correct++;
    map.set(k, g);
  }
  return [...map].filter(([, g]) => g.total > 0).map(([key, g]) => ({ key, ...g, pct: Math.round((g.correct / g.total) * 100) }));
}

/** Everything the diagnostic score report shows, from the questions in test order and the student's answers. */
export function diagnosticBreakdown(items: DiagItem[], categories: readonly string[]) {
  const correct = items.filter((i) => i.correct).length;
  const skills = groupBy(items, (i) => i.skill ?? i.topic).sort((a, b) => a.pct - b.pct || b.total - a.total);
  return {
    correct,
    total: items.length,
    blank: items.filter((i) => i.selected === null).length,
    accuracy: items.length ? Math.round((correct / items.length) * 100) : 0,
    difficulty: groupBy(items, (i) => DIFFICULTY_LABEL[i.difficulty] ?? null, Object.values(DIFFICULTY_LABEL)),
    qtypes: groupBy(items, (i) => i.qtype),
    categories: groupBy(items, (i) => i.category, categories),
    /** Weakest first. */
    skills,
    studyNext: skills.filter((s) => s.pct < 100).slice(0, 3),
  };
}
