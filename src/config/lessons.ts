import type { Subject } from "@/config/app";

/**
 * YouTube lessons shown in practice, the roadmap and Study tools. Embedding uses YouTube's own player, which
 * credits and links the channel. `topic` matches a TOPICS name; leave it out for a whole-section lesson.
 * Summaries are our own words, so students who can't play the video still get the lesson.
 */
export type Lesson = { youtubeId: string; title: string; subject: Subject; topic?: string; summary: string[] };

export const LESSONS: Lesson[] = [
  {
    youtubeId: "TZUkkTvMelE",
    title: "How to master ACT English",
    subject: "english",
    summary: [
      "Know the format: 50 questions in 35 minutes, about 40 seconds each. Each question tests an underlined part of a passage.",
      "Most points come from a short list of rules: commas, semicolons, colons, apostrophes, subject-verb agreement, pronouns, verb tense, modifiers and parallel structure. Learn those first.",
      "Read the whole sentence, not just the underlined part. The error often depends on words before or after it.",
      "When several choices are grammatically correct, pick the shortest one that keeps the meaning. Wordy and repetitive choices are usually wrong.",
      "\"NO CHANGE\" is a real answer. Pick it when the original has no error, not as a guess.",
      "For questions about the writer's goal, transitions or whether to add a sentence, answer exactly what is asked and check it fits the paragraph's main point.",
      "After each practice set, write down the rule behind every miss. Patterns in your mistakes show what to study next.",
    ],
  },
];

/** The lesson for a topic, or else the subject's overview lesson. */
export function lessonFor(subject: string, topic?: string | null): Lesson | undefined {
  return LESSONS.find((l) => l.subject === subject && topic && l.topic === topic) ?? LESSONS.find((l) => l.subject === subject && !l.topic);
}
