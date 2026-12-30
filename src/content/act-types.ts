import type { Trap } from "@/content/traps";

export type ActType = "ZOOM" | "SKIM" | "CCCC" | "VIBE" | "OOPS" | "HMMM" | "TICK" | "WAIT" | "BOSS" | "GONE";
/** `need` is the type that's good at what this one isn't. `line` is the roast, `cost` is where the points go, `fix` is the one thing to do. */
export type TypeInfo = { name: string; line: string; cost: string; fix: string; need: ActType; color: string };

/** Fast or slow, misses easy ones or hard ones, and loses more points in numbers or words: that makes eight. Then one for nearly perfect and one for barely there. */
export const TYPES: Record<ActType, TypeInfo> = {
  ZOOM: { name: "The Speedrunner", line: "Done with 20 minutes left. Never read the question.", cost: "You know how to do the ones you miss. You just answer something nobody asked.", fix: "Before you pick, reread the last line of the question. It takes two seconds.", need: "WAIT", color: "#ff8a65" },
  SKIM: { name: "The Skimmer", line: "Read the first line. Felt confident. Was wrong.", cost: "The answer you pick is usually in the passage. It's just not what they asked.", fix: "Point at the words that prove your answer before you pick it.", need: "TICK", color: "#8ecbff" },
  CCCC: { name: "The Gambler", line: "C. C. C. C. One of these has to hit.", cost: "You're fast because you're guessing. Those are points somebody else learned how to get.", fix: "Pick one math topic and learn it for real this week. Gamble on the rest.", need: "HMMM", color: "#7be0a3" },
  VIBE: { name: "The Vibe Checker", line: "Picks whatever sounds right. It never is.", cost: "English is rules, not vibes. The wrong answers are written to sound good.", fix: "Learn one grammar rule at a time, starting with commas. Then say the rule, not the vibe.", need: "OOPS", color: "#c3adff" },
  OOPS: { name: "The Double-Checker", line: "Checks the math three times. Solved for the wrong letter.", cost: "All that checking goes into the math. The mistake is in the reading.", fix: "Circle what the question wants before you do any math.", need: "VIBE", color: "#ffb0cf" },
  HMMM: { name: "The Overthinker", line: "Had it right. Then had a think.", cost: "You take ages on the easy ones and miss them anyway. They weren't hiding anything.", fix: "The first answer you can prove wins. Pick it and move on.", need: "CCCC", color: "#eaf27a" },
  TICK: { name: "The Scenic Route", line: "Shows every step. The bell shows up first.", cost: "You fight the hard ones the long way and run out of time for the ones you'd get.", fix: "Stuck after a minute? Skip it. Come back with whatever time is left.", need: "SKIM", color: "#e6c08a" },
  WAIT: { name: "The Rereader", line: "Has read paragraph two six times. Couldn't tell you what it says.", cost: "The time goes into rereading, and the hard questions still win.", fix: "Look at the questions first. Then read once, hunting for the answers.", need: "ZOOM", color: "#83dcd3" },
  BOSS: { name: "The Final Boss", line: "Barely misses. Nobody wants to sit next to you.", cost: "Almost nothing. What gets you is the clock, or getting cocky.", fix: "Practice on the clock. Being right fast is the last few points.", need: "GONE", color: "#ffeab0" },
  GONE: { name: "The Ghost", line: "Signed up. Vanished. Legend.", cost: "It's hard to score points from the shadows.", fix: "Answer a few more questions and find out what you really are.", need: "BOSS", color: "#d6d6d1" },
};
export const TYPE_CODES = Object.keys(TYPES) as ActType[];
export const isType = (v: unknown): v is ActType => typeof v === "string" && v in TYPES;

/**
 * The two-minute version. Half are easy questions with a trap in them (`hard: false`), half need something you had to learn.
 * shortcut: `par` is a guess at a normal reading time in seconds. Adjust it once the counts in Admin lean one way.
 */
export type QuickQuestion = Trap & { hard: boolean; par: number };
export const QUICK: readonly QuickQuestion[] = [
  { subject: "math", hard: false, par: 10, question: "A $20 hat is 10% off. How much do you save?", choices: ["$2", "$10", "$18", "$22"], answer: 0, trap: 2, how: "10% of $20 is $2.", why: "$18 is what you pay. The question asks what you save." },
  { subject: "english", hard: true, par: 12, question: "The movie, ___ came out in May, is already streaming.", choices: ["that", "which", "who", "what"], answer: 1, trap: 0, how: "Extra information between commas takes \"which.\"", why: "\"That\" works when the part is needed, and then there are no commas." },
  { subject: "reading", hard: false, par: 14, question: "Dev's sister is older than his brother but younger than Dev. Who is the oldest?", choices: ["His sister", "His brother", "Dev", "You can't tell"], answer: 2, trap: 0, how: "She's younger than Dev, and the brother is younger than her. Dev is the oldest.", why: "\"Sister\" and \"older\" come first, and it's easy to stop reading there." },
  { subject: "math", hard: true, par: 18, question: "What is the slope of the line 2y = 6x + 4?", choices: ["2", "3", "4", "6"], answer: 1, trap: 3, how: "Divide everything by 2 first: y = 3x + 2. The slope is 3.", why: "6 is sitting in front of the x, but y has a 2 in front of it." },
  { subject: "english", hard: false, par: 10, question: "Everybody in the stands ___ cheering.", choices: ["were", "have been", "are", "was"], answer: 3, trap: 0, how: "\"Everybody\" is singular: everybody was cheering.", why: "It means a lot of people, and \"stands\" is plural, so \"were\" sounds right." },
  { subject: "math", hard: true, par: 10, question: "What is 9 to the power of 1/2 ?", choices: ["3", "4.5", "18", "81"], answer: 0, trap: 1, how: "A power of 1/2 means square root, and the square root of 9 is 3.", why: "4.5 is half of 9. The 1/2 is an exponent, not something you multiply by." },
  { subject: "math", hard: false, par: 12, question: "If x + 7 = 10, what is x + 1?", choices: ["3", "4", "8", "11"], answer: 1, trap: 0, how: "x is 3, so x + 1 is 4.", why: "3 is x. The question asks for x + 1." },
  { subject: "reading", hard: true, par: 8, question: "\"Her speech was succinct.\" Her speech was:", choices: ["Successful", "Boring", "Short and clear", "Loud"], answer: 2, trap: 0, how: "Succinct means short and clear.", why: "It starts like \"success,\" but they aren't related." },
];
