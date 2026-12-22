/** A run of passage text; `box` marks ACT English underlined portion n, `marker` a numbered spot with no text. */
export type Token = { text: string; box?: number } | { text: ""; marker: number };
export type Range = [start: number, end: number];

/** Splits a passage into paragraphs (blank-line separated) of tokens. [[n|text]] is underlined portion n, [[n]] a spot. */
export function parsePassage(body: string): Token[][] {
  return body
    .split(/\n\s*\n/)
    .map((para) => para.trim())
    .filter(Boolean)
    .map((para) => {
      const tokens: Token[] = [];
      let last = 0;
      for (const m of para.matchAll(/\[\[(\d+)(?:\|([^\]]+))?\]\]/g)) {
        if (m.index > last) tokens.push({ text: para.slice(last, m.index) });
        const n = Number(m[1]);
        tokens.push(m[2] === undefined ? { text: "", marker: n } : { text: m[2], box: n });
        last = m.index + m[0].length;
      }
      if (last < para.length) tokens.push({ text: para.slice(last) });
      return tokens;
    });
}

/** Adds a highlight, merging it with any it touches. */
export function addRange(ranges: Range[], [s, e]: Range): Range[] {
  if (e <= s) return ranges;
  const out: Range[] = [];
  let cur: Range = [s, e];
  for (const r of [...ranges].sort((a, b) => a[0] - b[0])) {
    if (r[1] < cur[0] || r[0] > cur[1]) out.push(r);
    else cur = [Math.min(r[0], cur[0]), Math.max(r[1], cur[1])];
  }
  return [...out, cur].sort((a, b) => a[0] - b[0]);
}

/** Cuts text that starts at `offset` in its paragraph into pieces, each inside one highlight (index) or none (-1). */
export function pieces(text: string, offset: number, ranges: Range[]): { text: string; hl: number }[] {
  const cuts = new Set([0, text.length]);
  for (const [s, e] of ranges) for (const c of [s - offset, e - offset]) if (c > 0 && c < text.length) cuts.add(c);
  const sorted = [...cuts].sort((a, b) => a - b);
  return sorted.slice(0, -1).map((start, k) => {
    const mid = offset + start;
    return { text: text.slice(start, sorted[k + 1]), hl: ranges.findIndex(([s, e]) => mid >= s && mid < e) };
  });
}

/** The sentence around English underlined portion n, split at the underline. Null when the passage has no such box. */
export function sentenceAround(body: string, n: number): { before: string; text: string; after: string } | null {
  for (const tokens of parsePassage(body)) {
    const k = tokens.findIndex((t) => ("box" in t ? t.box : undefined) === n);
    if (k < 0) continue;
    const join = (list: Token[]) => list.map((t) => t.text).join("");
    const text = tokens[k]?.text ?? "";
    const left = join(tokens.slice(0, k));
    const right = join(tokens.slice(k + 1));
    const start = [...left.matchAll(/[.!?]["”’')]*\s+/g)].at(-1);
    const end = /[.!?]["”’')]*(?=\s|$)/.exec(right);
    return {
      before: start ? left.slice(start.index + start[0].length) : left,
      text,
      after: /[.!?]["”’')]*$/.test(text) ? "" : end ? right.slice(0, end.index + end[0].length) : right,
    };
  }
  return null;
}
