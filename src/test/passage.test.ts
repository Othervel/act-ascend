import { describe, expect, it } from "vitest";
import { PACKS } from "@/content/packs";
import { addRange, parsePassage, pieces, sentenceAround } from "@/lib/passage";

describe("passage", () => {
  it("parses paragraphs, underlined boxes and markers", () => {
    const p = parsePassage("One [[1|two]] three.[[2]]\n\nFour.");
    expect(p).toEqual([[{ text: "One " }, { text: "two", box: 1 }, { text: " three." }, { text: "", marker: 2 }], [{ text: "Four." }]]);
  });
  it("merges overlapping highlights", () => {
    expect(addRange([[0, 3], [10, 12]], [2, 5])).toEqual([[0, 5], [10, 12]]);
    expect(addRange([[0, 3]], [5, 5])).toEqual([[0, 3]]);
    expect(addRange([[0, 3], [5, 8]], [2, 6])).toEqual([[0, 8]]);
  });
  it("finds the sentence around an underlined portion", () => {
    const body = "First one. Then [[1|he go]] to the [[2|store, and]] left. Last.[[3]] After it. End.\n\nOther [[4|para.]] More.";
    expect(sentenceAround(body, 1)).toEqual({ before: "Then ", text: "he go", after: " to the store, and left." });
    expect(sentenceAround(body, 3)).toBeNull();
    expect(sentenceAround(body, 4)).toEqual({ before: "Other ", text: "para.", after: "" });
    expect(sentenceAround(body, 9)).toBeNull();
  });
  it("gives every boxed English question in the packs a readable sentence", () => {
    for (const p of PACKS.flatMap((x) => (x.subject === "english" ? (x.passages ?? []) : []))) {
      for (const m of p.body.matchAll(/\[\[(\d+)\|/g)) {
        const s = sentenceAround(p.body, Number(m[1]));
        const full = s ? s.before + s.text + s.after : "";
        expect(full.trim().length, `${p.title} ${m[1]}`).toBeGreaterThan(15);
        expect(full).not.toMatch(/\[\[|\]\]/);
      }
    }
  });
  it("cuts text at highlight edges", () => {
    expect(pieces("hello world", 4, [[0, 6], [9, 30]])).toEqual([{ text: "he", hl: 0 }, { text: "llo", hl: -1 }, { text: " world", hl: 1 }]);
  });
});

describe("withLetters", () => {
  it("maps choice tokens to the displayed letters", async () => {
    const { withLetters } = await import("@/lib/explain");
    expect(withLetters("Choice {B} and ({D}) fail; {A} wins.", ["F", "G", "H", "J"])).toBe("Choice G and (J) fail; F wins.");
  });
});
