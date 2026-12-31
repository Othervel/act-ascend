import { describe, expect, it } from "vitest";
import { TOPICS, type Subject } from "@/config/app";
import { LESSONS, lessonFor } from "@/config/lessons";
import { PACKS } from "@/content/packs";

describe("lessons", () => {
  it("picks the lesson for the question's skill", () => {
    expect(lessonFor("math", "Algebra", "Polynomials")?.youtubeId).toBe("Kayk83FxXqA");
    expect(lessonFor("english", "Punctuation", "Semicolons")?.youtubeId).toBe("6VCqmpv2lFY");
  });

  it("prefers the skill lesson in the question's own topic", () => {
    expect(lessonFor("english", "Grammar and Usage", "Word Choice")?.topic).toBe("Grammar and Usage");
    expect(lessonFor("english", "Rhetorical Skills", "Word Choice")?.topic).toBe("Rhetorical Skills");
  });

  it("falls back to a topic strategy lesson, then the subject overview", () => {
    expect(lessonFor("reading", "Inferences", "Characterization")?.youtubeId).toBe("RC0nNTPfu_I");
    expect(lessonFor("science", "Scientific Reasoning", "Predictions")?.youtubeId).toBe("QPLlwe-gGmU");
    expect(lessonFor("math", "Number and Quantity", "Number Patterns")?.youtubeId).toBe("cU3Ey6daR8c");
    expect(lessonFor("english", null)?.youtubeId).toBe("TZUkkTvMelE");
  });

  it("splits a skill that covers several rules by what the question asks", () => {
    expect(lessonFor("english", "Grammar and Usage", "Pronouns", "who / whom / whose")?.youtubeId).toBe("XPdr9W-V1zk");
    expect(lessonFor("english", "Grammar and Usage", "Pronouns", "He and I / Him and me")?.youtubeId).toBe("HC5GVNcKo2E");
    expect(lessonFor("math", "Algebra", "Inequalities", "Solve |2x - 3| < 7")?.youtubeId).toBe("5BdHT60StHM");
    expect(lessonFor("math", "Algebra", "Inequalities", "Solve 2x - 3 < 7")?.youtubeId).toBe("rIl2USa8XPY");
    expect(lessonFor("english", "Grammar and Usage", "Relative Pronouns", "that / which")?.youtubeId).toBe("XPdr9W-V1zk");
  });

  it("has a video for every English and math skill in the question bank, except the ones listed", () => {
    // Shows the section overview until a video that teaches exactly this is found.
    const without = ["Arithmetic Series", "Average Rate of Change", "Double Negatives", "Exponential Equations", "Least Common Multiple", "Number Patterns", "Order of Operations", "Radian Measure", "Radians", "Similar Solids", "Weighted Mean"];
    const missing = new Set<string>();
    for (const pack of PACKS) if (pack.subject === "english" || pack.subject === "math") {
      for (const q of [...(pack.questions ?? []), ...(pack.passages ?? []).flatMap((p) => p.questions)]) {
        if (!lessonFor(pack.subject, q.topic, q.skill, [q.question, ...q.choices].join("\n"))?.skills?.includes(q.skill)) missing.add(q.skill);
      }
    }
    expect([...missing].sort()).toEqual(without);
  });

  it("uses valid unique video ids, real topics and a summary for every lesson", () => {
    expect(new Set(LESSONS.map((l) => l.youtubeId)).size).toBe(LESSONS.length);
    for (const l of LESSONS) {
      expect(l.youtubeId).toMatch(/^[\w-]{11}$/);
      if (l.topic) expect(TOPICS[l.subject as Subject]).toContain(l.topic);
      expect(l.summary.length).toBeGreaterThan(0);
    }
  });
});
