/** Explanations name choices as {A}–{E}; show them with the letters this question actually displays (F–K on even numbers). */
export const withLetters = (text: string, letters: string[]) => text.replace(/\{([A-E])\}/g, (m, l: string) => letters["ABCDE".indexOf(l)] ?? m);

/** Why each wrong choice tempts people, read from the "Why the others are wrong" part. Empty when an explanation doesn't have one. */
export function wrongReasons(text: string | null): { choice: number; reason: string }[] {
  const [, part = ""] = (text ?? "").split(/^Why the others are wrong:?\s*$/im);
  return [...part.matchAll(/^\s*\{([A-E])\}:\s+(.+)$/gm)].map((m) => ({ choice: "ABCDE".indexOf(m[1]!), reason: m[2]! }));
}
