import { describe, expect, it } from "vitest";
import { TOPICS, type Subject } from "@/config/app";
import { LESSONS, lessonFor } from "@/config/lessons";

describe("lessons", () => {
  it("falls back to the subject's overview lesson for any topic", () => {
    expect(lessonFor("english", "Punctuation")?.youtubeId).toBe("TZUkkTvMelE");
    expect(lessonFor("english", null)?.youtubeId).toBe("TZUkkTvMelE");
  });

  it("returns nothing for a subject without lessons", () => {
    expect(lessonFor("science", "Data Interpretation")).toBeUndefined();
  });

  it("uses valid video ids, real topics and a summary for every lesson", () => {
    for (const l of LESSONS) {
      expect(l.youtubeId).toMatch(/^[\w-]{11}$/);
      if (l.topic) expect(TOPICS[l.subject as Subject]).toContain(l.topic);
      expect(l.summary.length).toBeGreaterThan(0);
    }
  });
});
