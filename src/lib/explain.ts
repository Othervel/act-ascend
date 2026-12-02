/** Explanations name choices as {A}–{E}; show them with the letters this question actually displays (F–K on even numbers). */
export const withLetters = (text: string, letters: string[]) => text.replace(/\{([A-E])\}/g, (m, l: string) => letters["ABCDE".indexOf(l)] ?? m);
