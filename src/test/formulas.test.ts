import { describe, expect, it } from "vitest";
import katex from "katex";
import { TOPICS } from "@/config/app";
import { MATH_FORMULAS } from "@/config/formulas";
import { GRAMMAR_RULES } from "@/config/grammar";

// Same split as MathText.
const mathParts = (text: string) => text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).filter((p) => p.startsWith("$") && p.length > 2);

describe("study tool data", () => {
  it("keys formulas and grammar rules by the TOPICS names, with none empty", () => {
    expect(Object.keys(MATH_FORMULAS).sort()).toEqual([...TOPICS.math].sort());
    expect(Object.keys(GRAMMAR_RULES).sort()).toEqual([...TOPICS.english].sort());
    for (const list of Object.values(MATH_FORMULAS)) expect(list.length).toBeGreaterThan(0);
  });

  it("renders every formula and note in KaTeX without errors", () => {
    for (const f of Object.values(MATH_FORMULAS).flat()) {
      expect(mathParts(f.formula).length, f.name).toBeGreaterThan(0);
      for (const part of [...mathParts(f.formula), ...mathParts(f.note)]) {
        const tex = part.replace(/^\$\$?|\$\$?$/g, "");
        expect(() => katex.renderToString(tex, { throwOnError: true }), `${f.name}: ${tex}`).not.toThrow();
      }
    }
  });

  it("uses unique names within each topic", () => {
    for (const list of Object.values(MATH_FORMULAS)) expect(new Set(list.map((f) => f.name)).size).toBe(list.length);
  });
});
