import type { Pack, PackQuestion } from "./types";

// Original essays and questions written for ACT Ascend in the style of the enhanced ACT English section.
const POW = "Production of Writing";
const KLA = "Knowledge of Language";
const CSE = "Conventions of Standard English";
const UNDERLINED = "Which choice is best for the underlined portion?";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceEnglish4: Pack = {
  id: "practice-english-4",
  title: "English practice set 4 (harder)",
  subject: "english",
  description: "Two essays and 25 questions, weighted toward the hardest skills: tricky agreement, modifiers, exact word choice and whole-essay purpose.",
  passages: [
    {
      key: "e4a",
      title: "The Clock That Found the Way",
      body: `For centuries, sailors could find their latitude, or north-south position, by measuring the height of the Sun or a star. Finding longitude, or east-west position, was [[1|much harder, ships]] that misjudged it sometimes ran aground. A British law, passed in 1714 after Isaac Newton and other experts testified, [[2|were the start]] of a search for a solution, with a prize of up to £20,000.

The principle was [[3|simple; because]] Earth turns fifteen degrees every hour, a navigator who knew the time at home could compare it with local noon and calculate how far east or west the ship had traveled. The trouble was the clock. [[4|Pendulums swung unevenly on a rolling deck, and metal parts shrank or swelled as the temperature changed.]]

[[5|Trained as a carpenter, the problem fascinated John Harrison.]] Over some three decades, he built a series of large sea clocks, each meant to be [[6|steadier then]] the one before it. None of them fully satisfied him. [[7|For instance,]] he set the large clocks aside and built something that looked more like an oversized pocket watch.

In 1761, Harrison's son William carried the watch on a voyage to Jamaica. When the ship arrived after eighty-one days, the watch, once its known daily error was taken into account, had lost [[8|only about five seconds]]. The officials judging the prize, [[9|whom suspected]] that the result was luck, demanded more tests. By 1773, when Harrison finally received a large payment from Parliament, he [[10|is]] eighty years old.

Navigators came to trust the new kind of timekeeper. [[11|Harrison had been born in Yorkshire in 1693.]] In time, sea clocks, called chronometers, became [[12|standard equipment that was normally and usually found]] on oceangoing ships.[[13]]`,
      questions: withType("Informative Essay", [
        {
          key: "e4-01", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[1] ${UNDERLINED}`, choices: ["NO CHANGE", "much harder; ships", "much harder ships", "much harder, and, ships"], answer: "B",
          explanation: "1. Check each side of the comma. \"Finding longitude ... was much harder\" is a complete sentence.\n2. \"Ships that misjudged it sometimes ran aground\" is also a complete sentence.\n3. A comma alone can't join two complete sentences, but a semicolon can.\nAnswer: {B}, \"much harder; ships\"\nWhy the others are wrong:\n{A}: This is a comma splice.\n{C}: With no punctuation, the two sentences run together.\n{D}: The comma after \"and\" doesn't belong; \"and\" should lead straight into the next sentence.\nTip: Test both sides of the punctuation. If each could stand alone, a comma by itself isn't enough.",
        },
        {
          key: "e4-02", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "hard",
          question: `[2] ${UNDERLINED}`, choices: ["NO CHANGE", "are the start", "have been the start", "was the start"], answer: "D",
          explanation: "1. Cross out the phrase between the commas: \"passed in 1714 after Isaac Newton and other experts testified.\"\n2. What is left is \"A British law ... the start of a search.\"\n3. The subject is \"law,\" which is singular, and the event is in the past, so use \"was.\"\nAnswer: {D}, \"was the start\"\nWhy the others are wrong:\n{A}: \"Were\" agrees with \"experts,\" which isn't the subject.\n{B}: \"Are\" is plural and also present tense.\n{C}: \"Have been\" is plural.\nTip: The noun closest to the verb is often a trap. Remove the interrupting phrase and match what remains.",
        },
        {
          key: "e4-03", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "hard",
          question: `[3] ${UNDERLINED}`, choices: ["NO CHANGE", "simple, because", "simple because", "simple because,"], answer: "A",
          explanation: "The question is which sentence \"because\" belongs to.\n1. Read what follows: \"because Earth turns fifteen degrees every hour, a navigator ... could compare.\" The \"because\" clause introduces the navigator's sentence.\n2. So \"The principle was simple\" stands alone, and so does everything after it.\n3. Two complete sentences need a semicolon between them.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: This ties \"because\" to \"simple,\" so the comma after \"hour\" becomes a comma splice.\n{C}: This has the same problem: only a comma would separate two complete sentences after \"hour.\"\n{D}: A comma should never split \"because\" from its own clause, and the splice remains.\nTip: \"Because\" can look backward or forward. Read to the end of the sentence before you choose the punctuation.",
        },
        {
          key: "e4-04", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[4] The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
          choices: [
            "Deleted, because it repeats information from the first paragraph.",
            "Deleted, because it shifts the focus away from navigation.",
            "Kept, because it explains why ordinary clocks were unreliable at sea.",
            "Kept, because it explains how Harrison solved the problem.",
          ],
          answer: "C",
          explanation: "1. Read the sentence before: \"The trouble was the clock.\" That raises a question: what was wrong with clocks?\n2. The underlined sentence answers it: the rolling deck and temperature changes upset them.\n3. Without it, the reader wouldn't know why the problem was hard.\nAnswer: {C}, Kept, because it explains why ordinary clocks were unreliable at sea.\nWhy the others are wrong:\n{A}: The first paragraph says nothing about how clocks work.\n{B}: Clocks are the center of the navigation problem, so the focus holds.\n{D}: Harrison hasn't been introduced yet, and this sentence gives no solution.\nTip: Decide what job the sentence does for its neighbors, then pick the choice that names that job.",
        },
        {
          key: "e4-05", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "hard",
          question: `[5] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "Trained as a carpenter, John Harrison's fascination with the problem grew.",
            "The problem, trained as a carpenter, fascinated John Harrison.",
            "Trained as a carpenter, John Harrison was fascinated by the problem.",
          ],
          answer: "D",
          explanation: "1. Ask who was \"trained as a carpenter\": John Harrison.\n2. An opening phrase describes the noun that comes right after its comma.\n3. So \"John Harrison\" himself has to come right after the comma.\nAnswer: {D}, \"Trained as a carpenter, John Harrison was fascinated by the problem.\"\nWhy the others are wrong:\n{A}: This says the problem was trained as a carpenter.\n{B}: The noun after the comma is \"fascination,\" so this says the fascination was trained.\n{C}: The phrase now sits beside \"The problem\" and describes it.\nTip: Watch for the possessive trap. \"Harrison's fascination\" is about the fascination, not about Harrison.",
        },
        {
          key: "e4-06", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[6] ${UNDERLINED}`, choices: ["NO CHANGE", "steadier than", "more steadier than", "steadiest than"], answer: "B",
          explanation: "1. The sentence compares two clocks: each one and the one before it.\n2. Comparisons use \"than.\" \"Then\" is about time.\n3. For two things, use the \"-er\" form: \"steadier.\"\nAnswer: {B}, \"steadier than\"\nWhy the others are wrong:\n{A}: \"Then\" means \"at that time\" or \"next.\"\n{C}: \"More steadier\" compares twice.\n{D}: \"Steadiest\" is for three or more things and doesn't pair with \"than.\"\nTip: Use \"than\" to compare and \"then\" for time.",
        },
        {
          key: "e4-07", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[7] ${UNDERLINED}`, choices: ["NO CHANGE", "Likewise,", "Eventually,", "In other words,"], answer: "C",
          explanation: "1. Read before: over three decades, none of the large clocks fully satisfied Harrison.\n2. Read after: he set them aside and built something different.\n3. The second event comes later, after long effort, so the link is time.\nAnswer: {C}, \"Eventually,\"\nWhy the others are wrong:\n{A}: Setting the clocks aside isn't an example of being unsatisfied with them.\n{B}: \"Likewise\" signals a similarity, but this is a change of direction.\n{D}: The second sentence gives a new event, not a restatement.\nTip: Name the link in your own words first (later, but, so, for example), then look for the match.",
        },
        {
          key: "e4-08", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "easy",
          question: "[8] Which choice gives the most specific evidence of how well the watch performed?",
          choices: ["NO CHANGE", "less time than some had expected", "a rather small amount of time", "some time, as watches often did"], answer: "A",
          explanation: "1. Note the goal: specific evidence of how well the watch performed.\n2. \"Only about five seconds\" over eighty-one days is an exact, impressive figure.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: This doesn't say how much was expected or how much was lost.\n{C}: \"Rather small\" is vague.\n{D}: This makes the watch sound ordinary.\nTip: When a question asks for specific evidence, look for a number, a name or a concrete detail.",
        },
        {
          key: "e4-09", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "medium",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "who suspected", "which suspected", "whom, suspecting"], answer: "B",
          explanation: "1. The pronoun starts a clause about the officials and is doing the action: ___ suspected.\n2. A pronoun that does the action is a subject, so use \"who.\"\n3. Test it: \"they suspected\" works and \"them suspected\" doesn't. \"They\" matches \"who.\"\nAnswer: {B}, \"who suspected\"\nWhy the others are wrong:\n{A}: \"Whom\" is for objects, like \"them.\"\n{C}: \"Which\" is for things, and officials are people.\n{D}: \"Whom\" is still wrong, and this leaves the clause without a complete verb.\nTip: Swap in they or them. They means who, and them means whom.",
        },
        {
          key: "e4-10", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[10] ${UNDERLINED}`, choices: ["NO CHANGE", "has been", "was", "will be"], answer: "C",
          explanation: "1. Find the time clue: \"By 1773.\"\n2. Match the nearby verb: \"finally received\" is past tense.\n3. So use the past tense: \"he was eighty years old.\"\nAnswer: {C}, \"was\"\nWhy the others are wrong:\n{A}: \"Is\" is present tense, but 1773 is long past.\n{B}: \"Has been\" connects to the present.\n{D}: \"Will be\" points to the future.\nTip: Dates and nearby verbs tell you the tense.",
        },
        {
          key: "e4-11", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[11] Which choice best supports the statement made in the sentence just before it?",
          choices: [
            "NO CHANGE",
            "The £20,000 prize would be worth far more in today's money.",
            "Captain James Cook took a copy of the watch on a long Pacific voyage and came to rely on it.",
            "Many clockmakers of the time worked mainly in brass and steel.",
          ],
          answer: "C",
          explanation: "1. Read the sentence before: \"Navigators came to trust the new kind of timekeeper.\"\n2. Support would be a navigator who trusted it.\n3. Captain Cook relying on a copy of the watch is exactly that.\nAnswer: {C}, the sentence about Captain James Cook.\nWhy the others are wrong:\n{A}: Harrison's birthplace has nothing to do with navigators.\n{B}: The value of the prize doesn't show that anyone trusted the watch.\n{D}: This is about clockmakers, not navigators.\nTip: Underline the key words in the claim (navigators, trust) and look for a choice that covers both.",
        },
        {
          key: "e4-12", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "medium",
          question: `[12] ${UNDERLINED}`,
          choices: ["NO CHANGE", "the usual standard equipment commonly found", "equipment that was standard, as was usual,", "standard equipment"], answer: "D",
          explanation: "1. \"Standard\" already means normal or usual.\n2. So \"normally,\" \"usually\" and \"commonly\" repeat the same idea.\n3. Keep the shortest choice that holds the full meaning.\nAnswer: {D}, \"standard equipment\"\nWhy the others are wrong:\n{A}: \"Normally\" and \"usually\" both repeat \"standard.\"\n{B}: \"Usual\" and \"commonly\" repeat \"standard.\"\n{C}: \"As was usual\" repeats \"standard.\"\nTip: If two words in a choice mean the same thing, look for a choice that uses just one.",
        },
        {
          key: "e4-13", topic: "Organization", skill: "Conclusions", category: POW, difficulty: "hard",
          question: "[13] The writer wants a final sentence that returns to the contrast introduced at the beginning of the essay. Which choice best does this?",
          choices: [
            "Longitude, once far harder to find than latitude, had become something any navigator with a good clock could work out.",
            "Harrison's watch showed that patience and careful work can matter more than formal training.",
            "Today, satellites tell sailors where they are within a few meters.",
            "The large prize had persuaded many inventors to work on the problem.",
          ],
          answer: "A",
          explanation: "1. Go back to the opening. Its contrast is latitude, which sailors could find, against longitude, which was much harder.\n2. The final sentence has to bring back both sides of that contrast.\n3. Only one choice names latitude and longitude, and it shows how the contrast changed.\nAnswer: {A}, the sentence about longitude once being far harder to find than latitude.\nWhy the others are wrong:\n{B}: This is a lesson about Harrison, not the opening contrast.\n{C}: This contrasts past and present, which isn't how the essay opened.\n{D}: The prize appears in the first paragraph, but it isn't the contrast.\nTip: The question tells you what the sentence must do. Several choices may sound like good endings, but only one does that job.",
        },
      ]),
    },
    {
      key: "e4b",
      title: "Listening to Bread",
      body: `My [[14|aunts' bakery]] opens at six, which means that her workday begins at two in the morning. Last July, I worked there for [[15|a month; and learned]] that bread keeps its own schedule.

On my first night, Tía Rosa handed me an apron, [[16|pointed to a sack of flour, and told me]] to weigh out ten kilos. I poured too quickly. She tipped the extra flour back into the sack [[17|without saying nothing]]. "The dough [[18|won't forgive you" she said later, "but]] it will wait."

What surprised me most was the listening. A finished loaf, tapped on the bottom, [[19|sounds hollow; an underbaked one, dull.]] Each of the loaves, even the ones that I had shaped badly, [[20|were given]] the same two taps before it went to the rack.

The bakery had a rhythm that included people, too. When our driver, Luis, argued with the florist next door, Marco, over a parking space, [[21|he]] ended the quarrel by handing over a warm roll. Tía Rosa was [[22|notorious]] for her patience, and new workers were always glad to be placed beside her. [[23|Similarly,]] she could be exacting: a tray of uneven rolls never reached the front window.[[24]]

I still can't shape a perfect loaf. But when I tap one, I know what I am listening for.[[25]]`,
      questions: withType("Personal Narrative", [
        {
          key: "e4-14", topic: "Punctuation", skill: "Apostrophes", category: CSE, difficulty: "easy",
          question: `[14] ${UNDERLINED}`, choices: ["NO CHANGE", "aunts bakery", "aunt's bakery", "aunts bakery's"], answer: "C",
          explanation: "1. The bakery belongs to someone, so you need a possessive.\n2. Count the owners: \"her workday\" shows there is one aunt.\n3. For one owner, add 's: \"aunt's.\"\nAnswer: {C}, \"aunt's bakery\"\nWhy the others are wrong:\n{A}: \"Aunts'\" means that two or more aunts own it.\n{B}: \"Aunts\" with no apostrophe is a plain plural, not a possessive.\n{D}: The bakery doesn't own anything here, and \"aunts\" still needs an apostrophe.\nTip: Look nearby for a pronoun such as \"her\" or \"their\" to learn how many owners there are.",
        },
        {
          key: "e4-15", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "medium",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "a month and learned", "a month, I learned", "a month. And learning"], answer: "B",
          explanation: "1. Check what follows the semicolon: \"and learned that bread keeps its own schedule.\" It has no subject of its own.\n2. \"I\" does both actions: I worked and learned.\n3. Two verbs that share a subject need no punctuation between them.\nAnswer: {B}, \"a month and learned\"\nWhy the others are wrong:\n{A}: A semicolon needs a complete sentence on both sides.\n{C}: This is a comma splice, because \"I learned ...\" is a complete sentence.\n{D}: \"And learning ...\" is a fragment.\nTip: If the words after \"and\" have no subject of their own, you usually don't need punctuation before \"and.\"",
        },
        {
          key: "e4-16", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[16] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "pointing to a sack of flour, and told me",
            "pointed to a sack of flour, and telling me",
            "she pointed to a sack of flour, told me",
          ],
          answer: "A",
          explanation: "1. The sentence lists three things Tía Rosa did.\n2. The first is \"handed,\" so the others should match: \"pointed\" and \"told.\"\n3. The list also needs \"and\" before the last item.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Pointing\" doesn't match \"handed\" and \"told.\"\n{C}: \"Telling\" doesn't match \"handed\" and \"pointed.\"\n{D}: The extra \"she\" breaks the list, and \"and\" is missing.\nTip: Write the verbs of a list in a column. They should all have the same form.",
        },
        {
          key: "e4-17", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[17] ${UNDERLINED}`, choices: ["NO CHANGE", "not saying nothing", "without no words", "without a word"], answer: "D",
          explanation: "1. The writer means that she didn't speak.\n2. \"Without\" is already negative, so a second negative word would cancel it.\n3. \"Without a word\" has just one negative.\nAnswer: {D}, \"without a word\"\nWhy the others are wrong:\n{A}: \"Without\" and \"nothing\" make a double negative.\n{B}: \"Not\" and \"nothing\" make a double negative.\n{C}: \"Without\" and \"no\" make a double negative.\nTip: Count the negative words. In standard English, one idea needs only one.",
        },
        {
          key: "e4-18", topic: "Punctuation", skill: "Quotation Punctuation", category: CSE, difficulty: "medium",
          question: `[18] ${UNDERLINED}`,
          choices: ["NO CHANGE", "won't forgive you,\" she said later, \"but", "won't forgive you,\" she said later \"but", "won't forgive you\", she said later, \"but"], answer: "B",
          explanation: "1. The words \"she said later\" interrupt one quoted sentence.\n2. An interruption needs a comma on each side: one before \"she\" and one after \"later.\"\n3. In American English, the first comma goes inside the closing quotation mark.\nAnswer: {B}, \"won't forgive you,\" she said later, \"but\nWhy the others are wrong:\n{A}: There is no comma after \"you.\"\n{C}: There is no comma after \"later.\"\n{D}: The comma after \"you\" is outside the quotation mark.\nTip: When a speaker tag splits a sentence, check for two commas, and keep the first one inside the quotation mark.",
        },
        {
          key: "e4-19", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "hard",
          question: `[19] ${UNDERLINED}`,
          choices: ["NO CHANGE", "sounds hollow, an underbaked one, dull.", "sounds hollow; an underbaked one; dull.", "sounds hollow an underbaked one, dull."], answer: "A",
          explanation: "The second half leaves out a repeated verb, which is allowed.\n1. The full idea is \"A finished loaf sounds hollow; an underbaked one sounds dull.\"\n2. The semicolon separates the two statements.\n3. The comma after \"one\" stands in for the missing verb \"sounds.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: With only commas, the two statements blur together like items in a list.\n{C}: The second semicolon cuts \"dull\" off from \"an underbaked one.\"\n{D}: Nothing separates the first statement from the second.\nTip: A comma can replace a repeated verb in the second of two matching statements. Put the verb back in to check the meaning.",
        },
        {
          key: "e4-20", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "hard",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "are given", "was given", "have been given"], answer: "C",
          explanation: "1. Cross out what sits between the subject and the verb: \"of the loaves\" and \"even the ones that I had shaped badly.\"\n2. What is left is \"Each ... given the same two taps.\"\n3. \"Each\" is singular, so use \"was.\" The words \"before it went\" confirm the singular.\nAnswer: {C}, \"was given\"\nWhy the others are wrong:\n{A}: \"Were\" agrees with \"loaves\" or \"ones,\" not with \"Each.\"\n{B}: \"Are\" is plural and present tense.\n{D}: \"Have been\" is plural.\nTip: Each, every, either and neither are singular when they are the subject, however many plural nouns follow.",
        },
        {
          key: "e4-21", topic: "Grammar and Usage", skill: "Pronoun Clarity", category: CSE, difficulty: "hard",
          question: `[21] ${UNDERLINED}`, choices: ["NO CHANGE", "they", "this person", "Luis"], answer: "D",
          explanation: "1. Ask who \"he\" is. The sentence names two people, Luis and Marco.\n2. \"He\" could be either one, and nothing in the sentence settles it.\n3. When a pronoun could mean two people, use a name.\nAnswer: {D}, \"Luis\"\nWhy the others are wrong:\n{A}: \"He\" could mean Luis or Marco.\n{B}: \"They\" would have both people handing a roll over, but to no one.\n{C}: \"This person\" is just as unclear as \"he.\"\nTip: If you can't point to exactly one noun for a pronoun, choose the noun itself, even though it's longer or repeats a name.",
        },
        {
          key: "e4-22", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "hard",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "admired", "suspected", "pardoned"], answer: "B",
          explanation: "All four words fit before \"for,\" so choose by meaning.\n1. The sentence is praise: she is patient, and new workers are glad to be beside her.\n2. So the word has to be positive.\n3. \"Admired for her patience\" is clear praise.\nAnswer: {B}, \"admired\"\nWhy the others are wrong:\n{A}: \"Notorious\" means well known for something bad.\n{C}: \"Suspected\" implies that she did something wrong.\n{D}: \"Pardoned\" means forgiven, as if patience were an offense.\nTip: Words can share a basic meaning and differ in feeling. Check whether the sentence is praise or criticism.",
        },
        {
          key: "e4-23", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[23] ${UNDERLINED}`, choices: ["NO CHANGE", "As a result,", "For example,", "Even so,"], answer: "D",
          explanation: "1. Read before: Tía Rosa was patient.\n2. Read after: she could be exacting, which means strict about quality.\n3. The second idea limits the first, so you need a contrast.\nAnswer: {D}, \"Even so,\"\nWhy the others are wrong:\n{A}: \"Similarly\" signals a likeness, but patient and strict pull in different directions.\n{B}: Patience doesn't cause strictness.\n{C}: Being strict isn't an example of being patient.\nTip: If you don't know a word like \"exacting,\" use the detail after it. Rejecting uneven rolls shows what it means.",
        },
        {
          key: "e4-24", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[24] At this point, the writer is considering adding the following sentence: \"Commercial yeast became widely available in the nineteenth century.\" Should the writer make this addition?",
          choices: [
            "Yes, because it explains why the rolls were uneven.",
            "Yes, because it gives the history of Tía Rosa's bakery.",
            "No, because it interrupts the description of Tía Rosa and the bakery with an unrelated fact.",
            "No, because it contradicts what the essay says about yeast.",
          ],
          answer: "C",
          explanation: "1. Name the paragraph's topic: the people in the bakery and what Tía Rosa was like.\n2. The new sentence is about the history of yeast sales.\n3. It doesn't connect to that topic, so leave it out.\nAnswer: {C}, No, because it interrupts the description with an unrelated fact.\nWhy the others are wrong:\n{A}: The sentence says nothing about why the rolls were uneven.\n{B}: It's about yeast in general, not this bakery.\n{D}: The essay never mentions yeast, so there is nothing to contradict.\nTip: True and interesting isn't enough. An added sentence has to help the paragraph it lands in.",
        },
        {
          key: "e4-25", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[25] Suppose the writer's main purpose had been to explain to readers how to bake bread at home. Would this essay accomplish that purpose?",
          choices: [
            "Yes, because it describes weighing flour and shaping loaves.",
            "Yes, because it tells how to know when a loaf is finished.",
            "No, because it argues that bread should be bought from bakeries.",
            "No, because it focuses on what the narrator noticed and learned while working at a bakery.",
          ],
          answer: "D",
          explanation: "1. State what the essay mostly does: it tells the story of a month at an aunt's bakery and what the narrator learned.\n2. Compare that with the purpose in the question: instructions for baking at home. An essay with that purpose would give ingredients and steps.\n3. The essay gives neither, so the answer is No. Then check the reason.\nAnswer: {D}, No, because it focuses on what the narrator noticed and learned.\nWhy the others are wrong:\n{A}: Those details are part of the story, not directions a reader could follow.\n{B}: One tip about tapping a loaf doesn't explain how to bake bread.\n{C}: The essay never argues that people should buy bread.\nTip: Judge the whole essay, not one detail. Sum it up in a sentence, then compare that with the purpose in the question.",
        },
      ]),
    },
  ],
};
