import type { Subject } from "@/config/app";

/** One is shown each day beside the daily question, for the section the student picked. */
export const DAILY_TIPS: Record<Subject, readonly string[]> = {
  english: [
    "Read the whole sentence, not only the underlined part. The clue is often at the other end.",
    "When two choices mean the same thing, the shorter one is usually right.",
    "NO CHANGE is a real answer. Don't avoid it because it feels too easy.",
    "Look at what changes between the choices. If it's only commas, it's a comma question.",
    "Two complete sentences can't be joined with a comma alone.",
    "For transitions, cover the choices and name the link yourself: example, contrast or cause.",
    "When the question states a goal, pick the choice that meets that goal, not the one that sounds nicest.",
  ],
  math: [
    "Circle what the question asks for. Many wrong choices are the right answer to a different step.",
    "Stuck on the algebra? Try the answer choices in the problem, starting with a middle one.",
    "If the choices have variables, pick a small number for the variable and test each choice.",
    "Draw it. A quick sketch often shows a right triangle you can use.",
    "Questions tend to get harder as you go, so bank the early points before you wrestle with a late one.",
    "Check units before you mark an answer: feet or inches, minutes or hours.",
    "Estimate first. If the answer has to be around 50, two of the choices may already be gone.",
  ],
  reading: [
    "Point to the line that proves your answer. If you can't, keep looking.",
    "Read the first and last sentence of each paragraph with extra care. That's where the ideas turn.",
    "One wrong word makes the whole choice wrong. Be strict with \"always,\" \"only\" and \"never.\"",
    "For a vocabulary question, put your own word in the blank before you read the choices.",
    "Start with the passage type you like best. The points are worth the same.",
    "Jot a three-word note beside each paragraph so you can find details fast.",
    "The answer to \"the author would agree\" is on the page, not in what you already know.",
  ],
  science: [
    "Go to the questions quickly. Most answers come straight from a figure or a table.",
    "Read the axis labels and units before you read the lines.",
    "Say the trend out loud: as this goes up, that goes down.",
    "Find what was changed on purpose and what was measured. Half the questions build on that.",
    "For two scientists, write a two-word label for each view before you answer.",
    "You rarely need outside facts. When in doubt, trust the data in front of you.",
    "For a value that wasn't tested, look at the two points on either side of it.",
  ],
};
