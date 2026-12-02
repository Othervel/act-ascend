import { describe, expect, it } from "vitest";
import { addRange, parsePassage, pieces } from "@/lib/passage";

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
