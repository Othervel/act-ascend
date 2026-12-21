/**
 * Public FAQ at /faq. Questions come from what students search for (Google suggestions, People Also Ask,
 * r/ACT, prep forums); facts about the test come from act.org. Keep every answer true for the current
 * (2025+) ACT, and re-check the "Test facts" answers whenever ACT changes the test.
 */
import type { Subject } from "@/config/app";

export type FaqLink = { to: "/act-study-plan" | "/act-math-formulas" | "/act-grammar-rules" | "/auth" | "/schools"; label: string };
export type Faq = { id: string; q: string; a: string; link?: FaqLink };
/** `practice` links the group to that subject's public practice questions. */
export type FaqGroup = { id: string; title: string; practice?: Subject; items: Faq[] };

const START: FaqLink = { to: "/auth", label: "Take the free diagnostic" };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "basics",
    title: "The ACT basics",
    items: [
      { id: "what-is-the-act", q: "What is the ACT?", a: "The ACT is a standardized test that many U.S. colleges use in admissions and scholarships. It has English, Math and Reading sections, plus optional Science and Writing sections. It checks skills taught in high school, not memorized trivia." },
      { id: "how-does-it-work", q: "How does the ACT work?", a: "You take the sections in one sitting: English (50 questions, 35 minutes), Math (45 questions, 50 minutes), Reading (36 questions, 40 minutes) and, if you sign up for it, Science (40 questions, 40 minutes). Without Science the test takes about 2 hours and 5 minutes of testing time. Every question is multiple choice, except the optional Writing test, a 40-minute essay that gets its own score." },
      { id: "how-is-it-scored", q: "How is the ACT scored?", a: "Each section gets a score from 1 to 36. Your Composite score is the average of English, Math and Reading, rounded to the nearest whole number. Science is reported on its own and doesn't change your Composite." },
      { id: "wrong-answer-penalty", q: "Do wrong answers count against you?", a: "No. Only correct answers count, so never leave a question blank. If time is running out, pick an answer for every remaining question." },
      { id: "good-score", q: "What is a good ACT score?", a: "It depends on where you're applying. Look up the middle 50% ACT range for admitted students at each college on your list. A score inside that range makes you competitive there, and a score above it helps you stand out." },
      { id: "is-it-hard", q: "Is the ACT hard?", a: "The content is mostly what you've seen in class by junior year. What makes it hard is the pace: about 42 seconds per English question, and a little over a minute per question in Math and Reading. Timed practice and knowing the common question types make a big difference." },
      { id: "take-science", q: "Should I take the optional Science section?", a: "Check the colleges and scholarships you're aiming for. Some want it, and you need Science to get a STEM score. If you're planning a science, engineering or health major, taking it is usually the safer choice." },
      { id: "how-many-times", q: "How many times can you take the ACT?", a: "ACT doesn't set a limit. Taking it more than once is common, so leave time for a second try. ACT also creates a superscore from your best section scores across attempts, and many colleges accept it." },
    ],
  },
  {
    id: "studying",
    title: "Studying and improving your score",
    items: [
      { id: "how-long-to-study", q: "How long should I study for the ACT?", a: "Plan on about 8 weeks of steady practice, a few hours a week, and more if you're aiming for a big jump. Starting with a diagnostic tells you how big the gap to your goal is, which decides how long you'll need." },
      { id: "improve-score", q: "How can I improve my ACT score?", a: "Find your weakest topics, practice those first, and review every question you miss until you know why the right answer is right. Add timed sections as test day gets closer so the pace stops being a surprise.", link: START },
      { id: "weak-areas", q: "How do I find my weak areas?", a: "Take a mixed diagnostic, then look at your accuracy by topic rather than by section. A 60% in Geometry tells you far more than a 70% in Math. Keep a log of every miss with the reason: didn't know it, misread it, or ran out of time.", link: START },
      { id: "questions-per-day", q: "How many ACT practice questions should I do a day?", a: "There is no proven number. We suggest 20 to 30 focused questions with a full review of each mistake, spread over several days rather than saved for one long session. Reviewing why you missed a question raises your score more than doing extra questions without reviewing them." },
      { id: "study-schedule", q: "How do I make an ACT study schedule?", a: "Count the weeks until your test date. Spend the early weeks on your weakest topics, the middle weeks on mixed timed sections, and the last couple of weeks on a full practice test and review. Put specific days and times on a calendar so it actually happens.", link: { to: "/act-study-plan", label: "See the 4, 8 and 12-week plans" } },
      { id: "best-way-to-study", q: "What is the best way to study for the ACT?", a: "Practice with ACT-style questions, review every explanation, and come back to the questions you missed a few days later. Mix untimed practice for learning with timed sections for pacing." },
      { id: "raise-in-a-month", q: "Can I raise my ACT score in a month?", a: "Often, but expect a small gain. In ACT's own research, students who retested gained about 1 Composite point on average, with English rising the most, and results varied widely. In a month, put your time into grammar rules, key math formulas, reviewing your misses and answering every question." },
    ],
  },
  {
    id: "english",
    title: "ACT English",
    practice: "english",
    items: [
      { id: "improve-english", q: "How do I improve my ACT English score?", a: "Learn the small set of grammar and punctuation rules the test keeps reusing, then practice spotting them fast. Always read the whole sentence, not just the underlined part. When every choice is grammatically correct, the clearest and most concise one is usually right.", link: { to: "/act-grammar-rules", label: "ACT grammar rules" } },
      { id: "grammar-rules", q: "What grammar rules should I know for the ACT?", a: "Commas, semicolons, colons and dashes; apostrophes; subject-verb agreement; pronoun agreement and case; verb tense; modifier placement; parallel structure; and fixing fragments and run-ons. Those cover most of the grammar questions.", link: { to: "/act-grammar-rules", label: "See every rule with examples" } },
      { id: "punctuation", q: "How do I answer ACT punctuation questions?", a: "First find the complete sentences. A semicolon joins two complete sentences. A colon comes after a complete sentence and introduces a list or explanation. Commas around extra information come in pairs. If no rule calls for a comma, leave it out." },
      { id: "sentence-structure", q: "How do I get sentence structure questions right?", a: "Check that each sentence has a subject and a verb and expresses one complete thought. Two complete sentences joined by just a comma is a comma splice. Make sure a describing phrase sits next to the thing it describes." },
      { id: "rhetorical", q: "How do I answer the questions about adding or deleting a sentence?", a: "Ask what the paragraph is about and whether the sentence helps that point. Pick the answer whose reason matches the passage, not just the yes or no. Off-topic details should go, even if they're interesting." },
    ],
  },
  {
    id: "math",
    title: "ACT Math",
    practice: "math",
    items: [
      { id: "math-topics", q: "What math topics are on the ACT?", a: "Algebra, functions, geometry, trigonometry, statistics and probability, and number and quantity (exponents, ratios, percentages). Algebra, functions and geometry are the three biggest areas, so they're the best place to start." },
      { id: "improve-math", q: "How do I improve my ACT Math score?", a: "Memorize the formulas the test expects, practice the topics you miss most, and learn to check answers by plugging them back in. Do the easier questions quickly to save time for the hard ones." },
      { id: "formulas", q: "What formulas should I memorize for the ACT?", a: "The ACT doesn't give you a formula sheet. Know slope and the forms of a line, the quadratic formula, area and volume of common shapes, the Pythagorean theorem, SOH-CAH-TOA, exponent rules, and the basics of probability and averages.", link: { to: "/act-math-formulas", label: "ACT math formula sheet" } },
      { id: "algebra-faster", q: "How do I solve ACT algebra questions faster?", a: "Try the answer choices in the equation, or pick easy numbers for the variables and compare. Write the equation from the words step by step instead of doing it in your head. Both cut down on careless mistakes." },
      { id: "calculator", q: "Can I use a calculator on the ACT?", a: "Yes, on the Math section, as long as it follows ACT's calculator policy. Check the current list of banned models on act.org before test day. Practice with the same calculator you'll bring." },
    ],
  },
  {
    id: "reading",
    title: "ACT Reading",
    practice: "reading",
    items: [
      { id: "read-faster", q: "How do I read ACT passages faster?", a: "Read for the main idea of each paragraph instead of every detail, then go back to the passage to find the evidence for each question. Split your 40 minutes evenly between passages and move on when a passage's time is up." },
      { id: "reading-comprehension", q: "How do I improve my ACT Reading comprehension?", a: "After each paragraph, sum it up in a few words. Read a mix of articles, essays and fiction outside of practice. When you review, find the exact lines that prove the right answer." },
      { id: "inference", q: "How do I answer ACT inference questions?", a: "The right answer is something the passage strongly supports, not something that's merely possible. Be wary of extreme words like always or never, and of choices that bring in outside knowledge." },
      { id: "reading-time", q: "How do I manage time on ACT Reading?", a: "Pace yourself by passage, not by question. If a question is taking too long, guess, mark it and come back if there's time. Questions that point to specific lines are usually the fastest to answer." },
    ],
  },
  {
    id: "science",
    title: "ACT Science",
    practice: "science",
    items: [
      { id: "improve-science", q: "How do I improve my ACT Science score?", a: "ACT Science is mostly reading graphs, tables and experiments, not recalling science facts. Practice finding the right figure fast, reading its labels and units, and spotting trends." },
      { id: "graphs", q: "How do I read ACT Science graphs?", a: "Check the title, the axes and the units before reading any values. Say the trend out loud: as X goes up, Y goes down. Many questions only ask you to find a value or continue that trend." },
      { id: "experiments", q: "How do I answer questions about experiments?", a: "Figure out what was changed on purpose (the independent variable), what was measured, and what was kept the same. Questions about why a step was done almost always come back to that setup." },
      { id: "conflicting-viewpoints", q: "How do I answer conflicting viewpoints questions?", a: "Sum up each scientist's view in one short phrase before you look at the questions. Then note where they agree and where they disagree. Most questions test exactly those points." },
    ],
  },
  {
    id: "ascend",
    title: "About ACT Ascend",
    items: [
      { id: "is-it-free", q: "Is ACT Ascend free?", a: "Yes, it costs nothing. There's no trial, no paywall and no ads. Donations are optional and unlock nothing.", link: { to: "/auth", label: "Create a free account" } },
      { id: "is-it-official", q: "Are these official ACT questions?", a: "No. ACT Ascend is independent and isn't affiliated with or endorsed by ACT, Inc. Every question is original, written in the style of the real test with AI assistance and review." },
      { id: "devices", q: "Does it work on a Chromebook or phone?", a: "Yes. It runs in the browser on Chromebooks, laptops, tablets and phones, with nothing to install." },
      { id: "schools", q: "Can my school use it?", a: "Yes. Counselors and teachers can share it with every student for free.", link: { to: "/schools", label: "Information for schools" } },
    ],
  },
];
