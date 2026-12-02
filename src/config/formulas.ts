/** Math study-tool formulas, keyed by the Math topics in TOPICS. Text uses MathText ($...$ / $$...$$). */
export type Formula = { name: string; formula: string; note: string };

export const MATH_FORMULAS: Record<string, Formula[]> = {
  Algebra: [
    {
      name: "Quadratic formula",
      formula: "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
      note: "Solves any equation of the form $ax^2 + bx + c = 0$, where $a \\neq 0$.",
    },
  ],
};
