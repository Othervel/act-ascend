import { describe, expect, it } from "vitest";
import { TOPICS, type Subject } from "@/config/app";
import { LESSONS, lessonFor } from "@/config/lessons";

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
    expect(lessonFor("math", "Number and Quantity", "Fractions")?.youtubeId).toBe("cU3Ey6daR8c");
    expect(lessonFor("english", null)?.youtubeId).toBe("TZUkkTvMelE");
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
