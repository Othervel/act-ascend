import type { Pack, PackQuestion } from "./types";

// Original essays and questions written for ACT Ascend in the style of the enhanced ACT English section.
const POW = "Production of Writing";
const KLA = "Knowledge of Language";
const CSE = "Conventions of Standard English";
const UNDERLINED = "Which choice is best for the underlined portion?";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceEnglish2: Pack = {
  id: "practice-english-2",
  title: "English practice set 2",
  subject: "english",
  description: "Four essays and 50 more questions on grammar, punctuation, sentence structure, organization and style.",
  passages: [
    {
      key: "e2a",
      title: "The Ice King",
      body: `In the early 1800s, keeping food cold in a hot climate [[1|was a problem, that]] seemed impossible to solve. Frederic Tudor, a young Boston businessman, thought he had an answer: ship ice from frozen New England ponds to places where it never snowed.

Each winter, crews went out onto the frozen ponds near Boston. [[2|Using long saws and teams of horses, the ice was cut into blocks and hauled]] to icehouses, where the blocks were packed in sawdust to slow their melting.

Tudor's first shipment, sent to the Caribbean island of Martinique in 1806, was a disaster. Much of the ice melted before it could be sold, and Tudor lost money.[[3]] Tudor did not give up. He improved his icehouses, experimented with better insulation and [[4|convincing]] doctors and hotel owners that cold drinks were worth paying for. [[5|Nevertheless,]] his ice was reaching ports in the American South, Cuba and, by the 1830s, as far away as India.

The business grew. Other companies [[6|harvested ice each winter during the cold winter months]], and ice became an ordinary part of American life. Families bought blocks for wooden iceboxes[[7|. Which]] kept milk and meat fresh for days.

[[8|The ice trade did not last.]] By the early 1900s, machines could make ice in any city at any time of year. [[9|Natural ice which]] had to be cut, stored and shipped hundreds of miles, [[10|didn't stand a chance, no way]]. Later, electric refrigerators let families make their own ice at home. Still, for nearly a century, ice [[11|shipped across oceans]] had cooled drinks and preserved food in places that had never seen a frozen pond.[[12]][[13]]`,
      questions: withType("Informative Essay", [
        {
          key: "e2-01", topic: "Punctuation", skill: "Unnecessary Commas", category: CSE, difficulty: "easy",
          question: `[1] ${UNDERLINED}`, choices: ["NO CHANGE", "was, a problem that", "was a problem; that", "was a problem that"], answer: "D",
          explanation: "1. Find what \"that seemed impossible to solve\" describes: the problem. It tells which problem, so it's essential.\n2. Essential clauses, especially ones starting with \"that,\" take no commas.\n3. So \"was a problem that\" flows with no punctuation.\nAnswer: {D}, \"was a problem that.\"\nWhy the others are wrong:\n{A}: The comma wrongly separates \"problem\" from the clause that describes it.\n{B}: The comma separates the verb \"was\" from its complement.\n{C}: A semicolon would leave \"that seemed impossible to solve\" as a fragment.\nTip: Never put a comma before \"that\" when it starts a describing clause.",
        },
        {
          key: "e2-02", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "medium",
          question: `[2] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "Using long saws and teams of horses, the crews cut the ice into blocks and hauled them",
            "Using long saws and teams of horses, blocks of ice were cut and hauled",
            "The ice, using long saws and teams of horses, was cut into blocks and hauled",
          ],
          answer: "B",
          explanation: "1. Find the opening phrase: \"Using long saws and teams of horses.\" It describes whoever did the using.\n2. The first noun after the comma must be that person or group.\n3. Only the crews could use saws and horses, so \"the crews\" must come right after the comma.\nAnswer: {B}, \"Using long saws and teams of horses, the crews cut the ice into blocks and hauled them.\"\nWhy the others are wrong:\n{A}: It says the ice used the saws and horses.\n{C}: It says the blocks of ice used the saws and horses.\n{D}: It still makes the ice do the using.\nTip: After an opening -ing phrase and a comma, ask \"who was doing that?\" That noun must come next.",
        },
        {
          key: "e2-03", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[3] The writer is considering deleting the preceding sentence. Should the sentence be kept or deleted?",
          choices: [
            "Kept, because it explains why the shipment was a disaster and sets up the statement that Tudor did not give up.",
            "Kept, because it describes how the ice was packed for the voyage.",
            "Deleted, because it repeats information given in the first paragraph.",
            "Deleted, because it shifts the focus to the climate of Martinique.",
          ],
          answer: "A",
          explanation: "1. Read the sentence: much of the ice melted and Tudor lost money.\n2. Name its job: it explains why the shipment was \"a disaster.\"\n3. It also sets up the next sentence, \"Tudor did not give up,\" which only makes sense after a failure.\n4. So keep it, for that reason.\nAnswer: {A}, Kept, because it explains why the shipment was a disaster and sets up the statement that Tudor did not give up.\nWhy the others are wrong:\n{B}: The sentence says nothing about how the ice was packed.\n{C}: The first paragraph never mentions the melted ice or the lost money.\n{D}: The sentence doesn't discuss Martinique's climate.\nTip: A sentence is worth keeping if the sentences around it depend on it.",
        },
        {
          key: "e2-04", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[4] ${UNDERLINED}`, choices: ["NO CHANGE", "he convinced", "was convincing", "convinced"], answer: "D",
          explanation: "1. Find the list: Tudor \"improved his icehouses, experimented with better insulation and ___ doctors.\"\n2. The first two items are simple past verbs: \"improved,\" \"experimented.\"\n3. The third must match: \"convinced.\"\nAnswer: {D}, \"convinced.\"\nWhy the others are wrong:\n{A}: \"Convincing\" is an -ing form, which breaks the pattern.\n{B}: \"He convinced\" adds the subject again. The list already shares \"He.\"\n{C}: \"Was convincing\" is a different verb form.\nTip: Read each list item right after the subject: \"He improved,\" \"He experimented,\" \"He convinced.\"",
        },
        {
          key: "e2-05", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[5] ${UNDERLINED}`, choices: ["NO CHANGE", "In contrast,", "Eventually,", "For instance,"], answer: "C",
          explanation: "1. Read the sentence before: Tudor kept improving and convincing customers.\n2. Read this sentence: his ice was reaching faraway ports. That came later, after years of effort.\n3. You need a time transition: \"Eventually.\"\nAnswer: {C}, \"Eventually,\"\nWhy the others are wrong:\n{A}: \"Nevertheless\" signals a contrast, but success follows naturally from his hard work.\n{B}: \"In contrast\" also signals a contrast.\n{D}: Reaching distant ports isn't an example of the sentence before.\nTip: When one event follows another after a long time, look for a time word like \"eventually,\" \"later\" or \"by then.\"",
        },
        {
          key: "e2-06", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[6] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "harvested ice each winter",
            "harvested ice each winter, in the cold season",
            "harvested, each cold winter, ice during winter",
          ],
          answer: "B",
          explanation: "1. Look for repeated ideas: \"each winter\" and \"during the cold winter months\" both say when.\n2. Keep one: \"harvested ice each winter.\"\nAnswer: {B}, \"harvested ice each winter.\"\nWhy the others are wrong:\n{A}: It says \"winter\" twice.\n{C}: \"In the cold season\" still repeats \"winter.\"\n{D}: It's redundant and the word order is awkward.\nTip: Scan for words that mean the same thing. If two phrases answer the same question (when?), cut one.",
        },
        {
          key: "e2-07", topic: "Sentence Structure", skill: "Fragments", category: CSE, difficulty: "easy",
          question: `[7] ${UNDERLINED}`, choices: ["NO CHANGE", ", these", "which,", ", which"], answer: "D",
          explanation: "1. Check the part after the period: \"Which kept milk and meat fresh for days.\" It has no main clause, so it's a fragment.\n2. It describes the iceboxes, so attach it to the sentence before with a comma.\n3. \", which\" does that.\nAnswer: {D}, \", which.\"\nWhy the others are wrong:\n{A}: A period leaves the \"which\" clause as a fragment.\n{B}: \", these\" makes it a second complete sentence, so it creates a comma splice.\n{C}: Removing the comma before \"which\" and adding one after puts it in the wrong place.\nTip: A clause starting with \"which\" can never stand alone as a sentence.",
        },
        {
          key: "e2-08", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "easy",
          question: "[8] Which choice most effectively introduces the main idea of the paragraph?",
          choices: [
            "NO CHANGE",
            "Tudor's ships also carried fruit on their return voyages.",
            "Ice harvesting was dangerous work.",
            "Boston was a busy port in the 1800s.",
          ],
          answer: "A",
          explanation: "1. Read the paragraph: machines made ice anywhere, natural ice couldn't compete, and refrigerators came later.\n2. The main idea is that the ice trade ended.\n3. \"The ice trade did not last\" announces that directly.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Return cargo isn't discussed in the paragraph.\n{C}: The danger of the work isn't discussed.\n{D}: Boston's port isn't the topic.\nTip: A good opening sentence names what the whole paragraph is about.",
        },
        {
          key: "e2-09", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "Natural ice, which", "Natural ice; which", "Natural, ice which"], answer: "B",
          explanation: "1. Find the extra information: \"which had to be cut, stored and shipped hundreds of miles.\"\n2. It ends with a comma before \"could not compete,\" so it needs a matching comma at the start.\n3. \"Natural ice, which\" opens the pair.\nAnswer: {B}, \"Natural ice, which.\"\nWhy the others are wrong:\n{A}: There's a closing comma but no opening one, so the pair is broken.\n{C}: A semicolon would cut the subject \"Natural ice\" off from its verb.\n{D}: The comma splits \"Natural\" from \"ice.\"\nTip: Extra information in the middle of a sentence gets two commas, one on each side, like parentheses.",
        },
        {
          key: "e2-10", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[10] ${UNDERLINED}`, choices: ["NO CHANGE", "totally lost, big time", "was, like, done", "could not compete"], answer: "D",
          explanation: "1. Notice the tone: the essay is informative and straightforward.\n2. \"Didn't stand a chance, no way\" is casual slang.\n3. \"Could not compete\" says the same thing in a fitting style.\nAnswer: {D}, \"could not compete.\"\nWhy the others are wrong:\n{A}: \"No way\" is casual slang.\n{B}: \"Big time\" is slang.\n{C}: \"Like\" is filler.\nTip: Keep the style consistent with the rest of the essay.",
        },
        {
          key: "e2-11", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: "[11] Which choice best emphasizes how unusual the ice trade was?",
          choices: ["NO CHANGE", "sold in stores", "that was cold", "from a supplier"], answer: "A",
          explanation: "1. Note the goal: show how unusual the ice trade was.\n2. \"Shipped across oceans\" stresses the long, surprising journey, which pairs with \"places that had never seen a frozen pond.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Sold in stores\" sounds ordinary.\n{C}: \"That was cold\" says nothing unusual. All ice is cold.\n{D}: \"From a supplier\" sounds ordinary.\nTip: When the question names an effect (unusual, important, impatient), pick the most vivid and specific choice.",
        },
        {
          key: "e2-12", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[12] The writer is considering adding the following sentence here: \"Modern freezers use chemicals called refrigerants to remove heat.\" Should the writer make this addition?",
          choices: [
            "Yes, because it explains how ice is made today.",
            "Yes, because it shows that ice is still important.",
            "No, because it shifts the focus away from the history of the ice trade.",
            "No, because it contradicts the paragraph's claim about refrigerators.",
          ],
          answer: "C",
          explanation: "1. Note the essay's focus: the history of the ice trade.\n2. The new sentence explains how modern freezers work. That's a different topic.\n3. So the answer is No. Pick the reason about shifting focus.\nAnswer: {C}, No, because it shifts the focus away from the history of the ice trade.\nWhy the others are wrong:\n{A}: It explains how freezers work, not how ice is made, and it's off topic either way.\n{B}: Ice's importance today isn't the essay's point.\n{D}: It doesn't contradict anything. It simply doesn't belong.\nTip: For add questions, ask \"does this stay on the paragraph's topic?\" Off topic means No.",
        },
        {
          key: "e2-13", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[13] Suppose the writer's goal had been to write an essay describing one way people kept food cold before modern refrigeration. Would this essay accomplish that goal?",
          choices: [
            "Yes, because it explains in detail how refrigerators work.",
            "No, because it focuses only on Tudor's early failures.",
            "No, because it describes ice harvesting only in New England.",
            "Yes, because it shows how the ice trade supplied ice that kept food and drinks cold before refrigeration.",
          ],
          answer: "D",
          explanation: "1. Restate the goal: describe one way people kept food cold before modern refrigeration.\n2. Check the essay: ice was harvested, shipped worldwide and used in iceboxes to keep food fresh.\n3. It meets the goal, so Yes. Pick the reason that names the ice trade.\nAnswer: {D}, Yes, because it shows how the ice trade supplied ice that kept food and drinks cold before refrigeration.\nWhy the others are wrong:\n{A}: The essay never explains how refrigerators work.\n{B}: Tudor's failures are one paragraph. The essay continues to his success.\n{C}: Harvesting happened in New England, but the ice was used worldwide, and the essay still fits the goal.\nTip: Check that both parts of a choice are true: the Yes/No and the reason.",
        },
      ]),
    },
    {
      key: "e2b",
      title: "Eleven Moves",
      body: `In seventh grade, my friend Priya [[14|dared me too]] join the chess club. I figured it would be easy. I knew how all the pieces moved, and I had beaten my little brother dozens of times.

My first opponent was Theo, a quiet sixth grader [[15|who's feet]] didn't reach the floor when he sat. He [[16|beat me in eleven moves]]. [[17|It was frustrating, it was also confusing]], because I could not figure out what I had done wrong.

Ms. Brandt, the club's [[18|adviser,]] suggested that I stop playing so many games and [[19|instead study]] the ones I had lost. So every night that week, I [[20|replays]] my games on a board in my room, moving the pieces one at a time.

[[21|Slowly, I started to notice patterns.]] I brought my queen out too early. I left pieces where they could be captured for free. [[22|I never, ever, not once looked]] at what my opponent was threatening before I made my own move.

Two weeks later, I played Theo again. Halfway through the game, I noticed that his rook was [[23|unprotected, I took it.]] He still won, but this time the game lasted almost an hour. When it was over, Theo looked at the board for a long time[[24|. As if]] he were seeing something he had not expected.

I have not beaten Theo yet. [[25|But chess can be played online now.]][[26]]`,
      questions: withType("Personal Narrative", [
        {
          key: "e2-14", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[14] ${UNDERLINED}`, choices: ["NO CHANGE", "dares me to", "dared me to", "dared, me to"], answer: "C",
          explanation: "1. \"To join\" is an infinitive: \"to\" plus a verb. So you need \"to,\" not \"too\" (which means \"also\" or \"very\").\n2. Check the tense: the story is in the past (\"I figured\"), so \"dared.\"\n3. No comma belongs between \"dared\" and \"me.\"\nAnswer: {C}, \"dared me to.\"\nWhy the others are wrong:\n{A}: \"Too\" means \"also.\"\n{B}: \"Dares\" is present tense in a past-tense story.\n{D}: The comma separates the verb from its object.\nTip: To (direction or infinitive), too (also or very), two (the number).",
        },
        {
          key: "e2-15", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "who", "whom", "whose"], answer: "D",
          explanation: "1. Ask what the pronoun does: the feet belong to Theo, so you need a possessive.\n2. The possessive of \"who\" is \"whose.\"\n3. Test \"who's\" by expanding it: \"who is feet\" makes no sense.\nAnswer: {D}, \"whose.\"\nWhy the others are wrong:\n{A}: \"Who's\" means \"who is.\"\n{B}: \"Who\" doesn't show possession.\n{C}: \"Whom\" is an object pronoun and doesn't show possession.\nTip: Expand every contraction. If \"who is\" doesn't fit, you need \"whose.\"",
        },
        {
          key: "e2-16", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "easy",
          question: "[16] Which choice most clearly emphasizes how quickly the narrator lost?",
          choices: ["NO CHANGE", "beat me in the end", "won the game", "eventually beat me"], answer: "A",
          explanation: "1. Note the goal: show how quickly the narrator lost.\n2. \"In eleven moves\" gives a specific, very short game length.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"In the end\" suggests a long game.\n{C}: \"Won the game\" says nothing about speed.\n{D}: \"Eventually\" suggests a long game.\nTip: Specific details (numbers, names) usually beat vague ones when the question asks you to emphasize something.",
        },
        {
          key: "e2-17", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "easy",
          question: `[17] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "It was frustrating, and it was also confusing",
            "It was frustrating it was also confusing",
            "It was frustrating, also it was confusing",
          ],
          answer: "B",
          explanation: "1. Split at the comma: \"It was frustrating\" and \"it was also confusing\" are both complete sentences.\n2. A comma alone between them is a comma splice.\n3. Add \"and\" after the comma to join them correctly.\nAnswer: {B}, \"It was frustrating, and it was also confusing.\"\nWhy the others are wrong:\n{A}: A comma splice.\n{C}: No punctuation creates a run-on.\n{D}: \"Also\" isn't a joining word, so it's still a comma splice.\nTip: Only for, and, nor, but, or, yet, so can join two sentences with a comma. \"Also\" and \"however\" can't.",
        },
        {
          key: "e2-18", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[18] ${UNDERLINED}`, choices: ["NO CHANGE", "adviser", "adviser;", "adviser—"], answer: "A",
          explanation: "1. Find the interrupting phrase: \"the club's adviser\" renames Ms. Brandt.\n2. It opens with a comma after \"Brandt,\" so it needs a closing comma before \"suggested.\"\n3. The original has that closing comma.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Without the closing comma, the phrase runs into the verb.\n{C}: A semicolon would cut the subject off from its verb.\n{D}: A dash can't close a phrase opened by a comma.\nTip: Interrupters come in matched pairs: two commas, two dashes or two parentheses.",
        },
        {
          key: "e2-19", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[19] ${UNDERLINED}`, choices: ["NO CHANGE", "instead studying", "instead studied", "instead to studying"], answer: "A",
          explanation: "1. Find the structure: \"suggested that I stop ... and ___ study.\"\n2. After \"suggested that,\" verbs use the base form: \"stop.\"\n3. The second verb must match: \"study.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Studying\" breaks the pattern with \"stop.\"\n{C}: \"Studied\" is past tense, which doesn't match \"stop.\"\n{D}: \"To studying\" isn't a correct verb form.\nTip: Verbs joined by \"and\" should be in the same form.",
        },
        {
          key: "e2-20", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "replaying", "replayed", "will replay"], answer: "C",
          explanation: "1. Check the story's tense: \"suggested,\" \"had lost.\" It's told in the past.\n2. Match it: \"replayed.\"\n3. Also, \"replays\" doesn't fit the subject \"I\" (\"I replays\" is wrong).\nAnswer: {C}, \"replayed.\"\nWhy the others are wrong:\n{A}: \"Replays\" is present tense and doesn't agree with \"I.\"\n{B}: \"Replaying\" isn't a main verb, so the sentence would have none.\n{D}: \"Will replay\" is future tense.\nTip: Keep the tense consistent unless the sentence gives a reason to shift.",
        },
        {
          key: "e2-21", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "easy",
          question: "[21] Which choice most effectively introduces the paragraph?",
          choices: [
            "NO CHANGE",
            "My room was small but quiet.",
            "Chess was invented centuries ago.",
            "Priya had joined the drama club instead.",
          ],
          answer: "A",
          explanation: "1. Read the paragraph: it lists mistakes the narrator kept repeating.\n2. Repeated mistakes are patterns, so a sentence about noticing patterns introduces the list.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: The size of the room has nothing to do with the list.\n{C}: The history of chess is off topic.\n{D}: Priya's choice of club is off topic.\nTip: The first sentence should match what the rest of the paragraph actually does.",
        },
        {
          key: "e2-22", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "I never, not once, looked", "Never ever did I look", "I never looked"], answer: "D",
          explanation: "1. Look for repeated meaning: \"never,\" \"ever\" and \"not once\" all say the same thing.\n2. \"I never looked\" says it clearly once.\nAnswer: {D}, \"I never looked.\"\nWhy the others are wrong:\n{A}: It says \"never\" three ways.\n{B}: \"Never\" and \"not once\" still repeat.\n{C}: \"Never ever\" repeats, and the inverted order is awkward.\nTip: One strong word beats three that mean the same thing.",
        },
        {
          key: "e2-23", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[23] ${UNDERLINED}`, choices: ["NO CHANGE", "unprotected, so I took it.", "unprotected I took it.", "unprotected, taking it."], answer: "B",
          explanation: "1. Split at the comma: \"his rook was unprotected\" and \"I took it\" are both complete sentences.\n2. A comma alone between them is a comma splice.\n3. Adding \"so\" fixes it and shows the cause: he took it because it was unprotected.\nAnswer: {B}, \"unprotected, so I took it.\"\nWhy the others are wrong:\n{A}: A comma splice.\n{C}: No punctuation creates a run-on.\n{D}: \"Taking it\" makes it sound like the rook did the taking.\nTip: Choose the joining word that shows the relationship: \"so\" for a result, \"but\" for a contrast.",
        },
        {
          key: "e2-24", topic: "Sentence Structure", skill: "Fragments", category: CSE, difficulty: "medium",
          question: `[24] ${UNDERLINED}`, choices: ["NO CHANGE", ", as if", "; as if", ". As though"], answer: "B",
          explanation: "1. Check what follows the period: \"As if he were seeing something he had not expected.\" It has no main clause, so it's a fragment.\n2. It describes how Theo looked at the board, so attach it with a comma.\nAnswer: {B}, \", as if.\"\nWhy the others are wrong:\n{A}: A period leaves a fragment.\n{C}: A semicolon needs a complete sentence after it.\n{D}: \"As though\" is still a fragment after a period.\nTip: Words like \"as if,\" \"because\" and \"although\" start clauses that can't stand alone.",
        },
        {
          key: "e2-25", topic: "Organization", skill: "Conclusions", category: POW, difficulty: "medium",
          question: "[25] Which choice most effectively concludes the essay by showing what the narrator learned?",
          choices: [
            "NO CHANGE",
            "But Theo is still better than me.",
            "But I have learned that every loss holds a lesson, if you are willing to look for it.",
            "But I quit the club the next year.",
          ],
          answer: "C",
          explanation: "1. Recall the essay's arc: the narrator loses, studies the lost games and improves.\n2. The question asks for an ending that shows what the narrator learned.\n3. \"Every loss holds a lesson\" sums that up.\nAnswer: {C}, \"But I have learned that every loss holds a lesson, if you are willing to look for it.\"\nWhy the others are wrong:\n{A}: Online chess is unrelated to what was learned.\n{B}: Theo being better repeats a fact. It shows no lesson.\n{D}: Quitting contradicts the narrator's growth.\nTip: An ending about a lesson should name the lesson, not just a fact.",
        },
        {
          key: "e2-26", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[26] Suppose the writer's goal had been to write a personal essay about how a setback led to growth. Would this essay accomplish that goal?",
          choices: [
            "No, because the narrator never beats Theo.",
            "No, because it focuses mainly on the rules of chess.",
            "Yes, because it explains how school chess clubs are organized.",
            "Yes, because it shows how losing to Theo pushed the narrator to study and improve.",
          ],
          answer: "D",
          explanation: "1. Restate the goal: a personal essay about a setback leading to growth.\n2. Check the essay: a quick loss (setback), studying lost games, then a much longer, closer game (growth).\n3. It meets the goal, so Yes.\nAnswer: {D}, Yes, because it shows how losing to Theo pushed the narrator to study and improve.\nWhy the others are wrong:\n{A}: Growth doesn't require a win. The narrator clearly improves.\n{B}: The rules of chess aren't explained.\n{C}: Club organization isn't described.\nTip: Read the goal word by word. \"Growth\" means improvement, not necessarily victory.",
        },
      ]),
    },
    {
      key: "e2c",
      title: "Pink by Diet",
      body: `Flamingo chicks are not pink. They hatch with soft [[27|gray or white feathers, and it takes]] two to three years for their adult color to appear.

Flamingos get their color from [[28|they're food]]. They eat algae and tiny brine shrimp that contain natural pigments called carotenoids. As a flamingo digests these foods, the pigments are deposited in its growing feathers, skin and beak. Carotenoids are the same pigments that make carrots orange.[[29]] A flamingo's shade can even reveal what it [[30|has been eating]]. Birds that eat many shrimp tend to be deeper pink, while birds with a poorer diet [[31|seems to]] fade.

[[32|This connection between food and color creates a challenge for zoos.]] In the wild, flamingos find carotenoid-rich food on their own. In captivity, their diet must be planned carefully, or the birds slowly turn pale. To keep them pink, many zoos add carotenoid supplements [[33|to there feed]].

Color is not the only flamingo mystery. Flamingos often stand on one leg, sometimes for hours. [[34|Scientists are not sure why.]] One idea is that tucking one leg against the body [[35|help]] the bird save heat in cold water. Another is that standing on one leg takes less muscle effort than standing on two. [[36|Therefore,]] researchers have not settled the question.

What scientists do know is that a flamingo's appearance tells a story about [[37|it's surroundings]]: the water it wades through and the food it finds there.[[38]]`,
      questions: withType("Informative Essay", [
        {
          key: "e2-27", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[27] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "gray or white feathers, it takes",
            "gray or white feathers and, it takes",
            "gray, or white feathers and it takes",
          ],
          answer: "A",
          explanation: "1. Split at the comma: \"They hatch with soft gray or white feathers\" and \"it takes two to three years...\" are both complete sentences.\n2. Comma plus \"and\" correctly joins two sentences.\n3. The original does that.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Dropping \"and\" leaves a comma splice.\n{C}: The comma should come before \"and,\" not after.\n{D}: The comma after \"gray\" splits a pair, and the two sentences are run together.\nTip: The comma goes before the joining word, not after it.",
        },
        {
          key: "e2-28", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[28] ${UNDERLINED}`, choices: ["NO CHANGE", "there", "their", "its"], answer: "C",
          explanation: "1. Ask what the pronoun does: the food belongs to the flamingos, so you need a possessive.\n2. \"Flamingos\" is plural, so the possessive is \"their.\"\nAnswer: {C}, \"their.\"\nWhy the others are wrong:\n{A}: \"They're\" means \"they are.\"\n{B}: \"There\" refers to a place.\n{D}: \"Its\" is singular, but \"flamingos\" is plural.\nTip: Match the pronoun to its noun in number: flamingos (many) take \"their.\"",
        },
        {
          key: "e2-29", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[29] The writer is considering deleting the preceding sentence. Should the sentence be kept or deleted?",
          choices: [
            "Kept, because it explains why flamingos eat brine shrimp.",
            "Kept, because it gives a familiar example that helps readers understand carotenoids.",
            "Deleted, because it contradicts the earlier claim about algae.",
            "Deleted, because it repeats the previous sentence.",
          ],
          answer: "B",
          explanation: "1. Read the sentence: carotenoids also make carrots orange.\n2. Name its job: it ties an unfamiliar word to something everyone knows.\n3. That helps readers, so keep it.\nAnswer: {B}, Kept, because it gives a familiar example that helps readers understand carotenoids.\nWhy the others are wrong:\n{A}: It's about carrots, not why flamingos eat shrimp.\n{C}: It doesn't mention algae, so it can't contradict that claim.\n{D}: The previous sentence is about pigments in feathers. This one adds a new example.\nTip: A comparison to something familiar is often worth keeping because it makes a hard term clear.",
        },
        {
          key: "e2-30", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "medium",
          question: `[30] ${UNDERLINED}`, choices: ["NO CHANGE", "have been eating", "has ate", "eaten"], answer: "A",
          explanation: "1. Find the subject: \"it\" (one flamingo). Singular subjects take \"has.\"\n2. \"Has been eating\" is a correct form: something that has been happening over time.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Have\" is for plural subjects.\n{C}: \"Has ate\" uses the wrong form. The correct form would be \"has eaten.\"\n{D}: \"Eaten\" needs a helping verb like \"has.\"\nTip: After has/have/had, use the past participle: eaten, gone, written, not ate, went, wrote.",
        },
        {
          key: "e2-31", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[31] ${UNDERLINED}`, choices: ["NO CHANGE", "seeming to", "seem to", "has seemed to"], answer: "C",
          explanation: "1. Find the real subject: \"birds.\" The phrase \"with a poorer diet\" just describes them.\n2. \"Birds\" is plural, so the verb is \"seem.\"\n3. Don't be fooled by \"diet\" right before the verb.\nAnswer: {C}, \"seem to.\"\nWhy the others are wrong:\n{A}: \"Seems\" is singular.\n{B}: \"Seeming\" isn't a main verb.\n{D}: \"Has seemed\" is singular.\nTip: Cross out describing phrases (\"with a poorer diet\") to find the true subject.",
        },
        {
          key: "e2-32", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "medium",
          question: "[32] Which choice most effectively introduces the paragraph?",
          choices: [
            "NO CHANGE",
            "Flamingos live in large groups called flocks.",
            "Some flamingos live for more than fifty years.",
            "Zoos are popular places to visit.",
          ],
          answer: "A",
          explanation: "1. Read the paragraph: in the wild, flamingos find colorful food themselves, but zoos must plan their diet or they turn pale.\n2. The main idea is the challenge zoos face because color depends on food.\n3. The original sentence links food and color to that challenge.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Flocks aren't discussed.\n{C}: Lifespan isn't discussed.\n{D}: The popularity of zoos isn't the point.\nTip: A good opener also links back to the previous paragraph. This one picks up \"food and color.\"",
        },
        {
          key: "e2-33", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[33] ${UNDERLINED}`, choices: ["NO CHANGE", "to their feed", "to they're feed", "to its' feed"], answer: "B",
          explanation: "1. Ask what the pronoun does: the feed belongs to the flamingos, so it's a possessive.\n2. Plural possessive: \"their.\"\nAnswer: {B}, \"to their feed.\"\nWhy the others are wrong:\n{A}: \"There\" refers to a place.\n{C}: \"They're\" means \"they are.\"\n{D}: \"Its'\" is never correct.\nTip: Read \"they're\" as \"they are\" to test it.",
        },
        {
          key: "e2-34", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: "[34] Which choice best connects the previous sentence to the ideas that follow?",
          choices: ["NO CHANGE", "Flamingos are excellent swimmers.", "Their legs are long and thin.", "This is easy for them."],
          answer: "A",
          explanation: "1. Read the next sentences: \"One idea is...\" and \"Another is...\" They offer possible explanations.\n2. The connecting sentence must set up that uncertainty.\n3. \"Scientists are not sure why\" does exactly that.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Swimming is off topic.\n{C}: Leg shape doesn't set up the theories.\n{D}: \"This is easy for them\" doesn't lead into competing ideas.\nTip: When later sentences give theories, the setup sentence usually says the answer is unknown.",
        },
        {
          key: "e2-35", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[35] ${UNDERLINED}`, choices: ["NO CHANGE", "helping", "helps", "have helped"], answer: "C",
          explanation: "1. Find the subject: \"tucking one leg against the body.\" It's one action, so it's singular.\n2. A singular subject takes \"helps.\"\n3. Don't be fooled by \"body,\" which comes right before the verb.\nAnswer: {C}, \"helps.\"\nWhy the others are wrong:\n{A}: \"Help\" is plural.\n{B}: \"Helping\" isn't a main verb.\n{D}: \"Have helped\" is plural.\nTip: An -ing phrase used as a subject (\"Tucking one leg...\") is always singular.",
        },
        {
          key: "e2-36", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[36] ${UNDERLINED}`, choices: ["NO CHANGE", "For example,", "For now,", "As a result,"], answer: "C",
          explanation: "1. Read the paragraph: there are two ideas, and neither is proven.\n2. This sentence says the question isn't settled yet, at present.\n3. \"For now\" fits that time meaning.\nAnswer: {C}, \"For now,\"\nWhy the others are wrong:\n{A}: \"Therefore\" means the theories cause the question to be unsettled, which isn't the logic.\n{B}: The sentence isn't an example.\n{D}: \"As a result\" is also cause and effect.\nTip: Cause-and-effect words (therefore, as a result, thus) need a real cause right before them.",
        },
        {
          key: "e2-37", topic: "Punctuation", skill: "Apostrophes", category: CSE, difficulty: "easy",
          question: `[37] ${UNDERLINED}`, choices: ["NO CHANGE", "its'", "their", "its"], answer: "D",
          explanation: "1. Ask what the word does: the surroundings belong to one flamingo, so you need a singular possessive.\n2. The possessive of \"it\" is \"its,\" with no apostrophe.\n3. Test \"it's\" by expanding: \"it is surroundings\" makes no sense.\nAnswer: {D}, \"its.\"\nWhy the others are wrong:\n{A}: \"It's\" means \"it is.\"\n{B}: \"Its'\" isn't a word.\n{C}: \"Their\" is plural, but the flamingo is singular.\nTip: \"Its\" works like \"his\": possessive, no apostrophe.",
        },
        {
          key: "e2-38", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[38] Suppose the writer's goal had been to write an essay about how flamingos migrate. Would this essay accomplish that goal?",
          choices: [
            "Yes, because it describes where flamingos find food.",
            "Yes, because it explains how flamingos stay warm in cold water.",
            "No, because it focuses on flamingos' color and posture rather than their travels.",
            "No, because it focuses only on flamingos that live in zoos.",
          ],
          answer: "C",
          explanation: "1. Restate the goal: an essay about how flamingos migrate.\n2. Check the essay: it covers their pink color and standing on one leg. Migration never comes up.\n3. So the answer is No. Pick the reason about the actual focus.\nAnswer: {C}, No, because it focuses on flamingos' color and posture rather than their travels.\nWhy the others are wrong:\n{A}: Finding food is not migration.\n{B}: Staying warm is one theory about posture, not migration.\n{D}: The essay covers wild flamingos too, not only zoo birds.\nTip: If the goal names a topic the essay never mentions, the answer is No.",
        },
      ]),
    },
    {
      key: "e2d",
      title: "Let Teenagers Sleep",
      body: `Most teenagers are not lazy; they are on a different clock. During puberty, the body begins releasing the sleep hormone melatonin later at night. [[39|As a result, many]] teenagers can't fall asleep until 11 p.m. or later, no matter how early they go to bed. When school starts at 7:30 a.m., these students [[40|felt]] tired through their first classes. The problem [[41|gets]] worse each year of high school.

[[42|Doctors have many opinions about many things.]] In 2014, the American Academy of Pediatrics recommended that middle and high schools start no earlier than 8:30 a.m. [[43|Some districts that have followed this advice]] report that students are more alert and attend class more often.

Later start times are not without drawbacks. Changing bus schedules can be [[44|a real pain]] for districts, and after-school sports may end later in the evening. Some [[45|parents especially those who drop their children off on the way to work]] worry that a later start would not fit their schedules.

[[46|Critics are wrong about everything.]] Districts that have made the change have found solutions, such as staggering bus routes and moving some games to weekends. Many more schools [[47|could of made]] this change. Students who sleep more are more rested, [[48|focusing more, and more likely]] to pay attention in class. [[49|It is time for more schools to let teenagers sleep.]][[50]]`,
      questions: withType("Persuasive Essay", [
        {
          key: "e2-39", topic: "Organization", skill: "Transitions", category: POW, difficulty: "easy",
          question: `[39] ${UNDERLINED}`, choices: ["NO CHANGE", "However, many", "For instance, many", "In contrast, many"], answer: "A",
          explanation: "1. Read the sentence before: melatonin is released later at night.\n2. Read this sentence: teens can't fall asleep until 11 or later.\n3. The second is caused by the first, so you need a cause-and-effect word: \"As a result.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"However\" signals a contrast.\n{C}: \"For instance\" signals an example, but this is a result.\n{D}: \"In contrast\" signals a contrast.\nTip: Ask \"did the first thing cause the second?\" If yes, use as a result, so, or therefore.",
        },
        {
          key: "e2-40", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[40] ${UNDERLINED}`, choices: ["NO CHANGE", "feel", "feeling", "will have felt"], answer: "B",
          explanation: "1. Check the paragraph's tense: \"starts,\" \"can't fall asleep.\" It's present tense, describing what generally happens.\n2. Match it: \"feel.\"\nAnswer: {B}, \"feel.\"\nWhy the others are wrong:\n{A}: \"Felt\" is past tense, but the paragraph describes what happens now.\n{C}: \"Feeling\" isn't a main verb.\n{D}: \"Will have felt\" is an odd future form that doesn't fit.\nTip: Look at the verbs around the underline. Match their tense unless there's a reason to change.",
        },
        {
          key: "e2-41", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[41] ${UNDERLINED}`, choices: ["NO CHANGE", "get", "getting", "have gotten"], answer: "A",
          explanation: "1. Find the subject: \"The problem.\" It's singular.\n2. Singular subjects take \"gets.\"\n3. The present tense matches the rest of the paragraph.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Get\" is plural.\n{C}: \"Getting\" isn't a main verb.\n{D}: \"Have gotten\" is plural.\nTip: \"It gets\" vs. \"they get.\" Replace the subject with \"it\" or \"they\" to check.",
        },
        {
          key: "e2-42", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "medium",
          question: "[42] Which choice most effectively introduces the recommendation described in the next sentence?",
          choices: [
            "NO CHANGE",
            "Some doctors also work at schools.",
            "Doctors have taken this problem seriously.",
            "Pediatrics is the branch of medicine that cares for children.",
          ],
          answer: "C",
          explanation: "1. Read the next sentence: a doctors' group recommended later start times.\n2. The introducing sentence should set that up: doctors responding to the problem.\n3. \"Doctors have taken this problem seriously\" leads right into it.\nAnswer: {C}, \"Doctors have taken this problem seriously.\"\nWhy the others are wrong:\n{A}: \"Many opinions about many things\" is vague.\n{B}: Doctors working at schools is off topic.\n{D}: A definition of pediatrics doesn't introduce the recommendation.\nTip: Choose the sentence that bridges the paragraph before and the sentence after.",
        },
        {
          key: "e2-43", topic: "Punctuation", skill: "Unnecessary Commas", category: CSE, difficulty: "medium",
          question: `[43] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "Some districts, that have followed this advice,",
            "Some districts that have followed this advice,",
            "Some districts, that have followed this advice",
          ],
          answer: "A",
          explanation: "1. Ask whether \"that have followed this advice\" is essential: it tells which districts report better results, so yes.\n2. Essential clauses take no commas, and \"that\" clauses never take them.\n3. No comma should split the subject from its verb, \"report.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Commas around a \"that\" clause treat essential information as extra.\n{C}: The comma separates the subject from the verb \"report.\"\n{D}: The comma before \"that\" is wrong.\nTip: \"That\" = essential = no commas. \"Which\" = extra = commas.",
        },
        {
          key: "e2-44", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[44] ${UNDERLINED}`, choices: ["NO CHANGE", "super annoying", "costly and complicated", "a total drag"], answer: "C",
          explanation: "1. Notice the tone: serious and persuasive.\n2. \"A real pain\" is casual slang.\n3. \"Costly and complicated\" fits the tone and is more precise about the problem.\nAnswer: {C}, \"costly and complicated.\"\nWhy the others are wrong:\n{A}: \"A real pain\" is slang.\n{B}: \"Super annoying\" is slang.\n{D}: \"A total drag\" is slang.\nTip: In formal essays, choose precise words over casual ones.",
        },
        {
          key: "e2-45", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "hard",
          question: `[45] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "parents, especially those who drop their children off on the way to work,",
            "parents, especially those who drop their children off on the way to work",
            "parents especially, those who drop their children off on the way to work,",
          ],
          answer: "B",
          explanation: "1. Find the main sentence: \"Some parents ... worry.\"\n2. \"Especially those who drop their children off on the way to work\" interrupts the subject and verb. It's extra.\n3. Extra information gets a comma on both sides.\nAnswer: {B}, \"parents, especially those who drop their children off on the way to work,\"\nWhy the others are wrong:\n{A}: No commas, so the phrase runs into the sentence.\n{C}: Missing the closing comma, so the phrase runs into \"worry.\"\n{D}: The first comma is in the wrong place, after \"especially.\"\nTip: Try removing the phrase. If \"Some parents worry\" still works, the phrase needs two commas.",
        },
        {
          key: "e2-46", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: "[46] Which choice most effectively transitions from the drawbacks to the solutions that follow?",
          choices: ["NO CHANGE", "Buses are expensive.", "Sports are popular.", "These concerns are understandable."],
          answer: "D",
          explanation: "1. Read before: the drawbacks (buses, sports, parents' schedules).\n2. Read after: solutions districts have found.\n3. A fair transition acknowledges the concerns before answering them: \"These concerns are understandable.\"\nAnswer: {D}, \"These concerns are understandable.\"\nWhy the others are wrong:\n{A}: \"Wrong about everything\" is an overstatement that weakens the argument.\n{B}: \"Buses are expensive\" doesn't lead to solutions.\n{C}: \"Sports are popular\" doesn't lead to solutions.\nTip: Strong persuasive writing admits the other side's point, then answers it.",
        },
        {
          key: "e2-47", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[47] ${UNDERLINED}`, choices: ["NO CHANGE", "could made", "could making", "could make"], answer: "D",
          explanation: "1. Find the helping verb: \"could.\"\n2. After \"could,\" use the base form: \"make.\"\n3. \"Could of\" is never correct.\nAnswer: {D}, \"could make.\"\nWhy the others are wrong:\n{A}: \"Could of\" is never correct.\n{B}: \"Could made\" uses the past form after a helping verb.\n{C}: \"Could making\" uses the -ing form after a helping verb.\nTip: Helping verbs (can, could, will, would, should, might) take the plain verb: could make, might go.",
        },
        {
          key: "e2-48", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[48] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "more focused, and more likely",
            "focus more, and more likely",
            "with more focus, and are more likely",
          ],
          answer: "B",
          explanation: "1. Find the list after \"are\": \"more rested, ___, and more likely.\"\n2. Each item follows the pattern \"more + describing word.\"\n3. The middle item must match: \"more focused.\"\nAnswer: {B}, \"more focused, and more likely.\"\nWhy the others are wrong:\n{A}: \"Focusing more\" is an -ing phrase that breaks the pattern.\n{C}: \"Focus more\" is a verb.\n{D}: \"With more focus\" is a different pattern, and \"are\" repeats the verb.\nTip: List items should all be the same type of word: all adjectives, all verbs, all -ing phrases.",
        },
        {
          key: "e2-49", topic: "Organization", skill: "Conclusions", category: POW, difficulty: "easy",
          question: "[49] Which choice most effectively concludes the essay by restating its main argument?",
          choices: [
            "NO CHANGE",
            "Sleep is important for adults too.",
            "Some teenagers like to stay up late.",
            "Bus drivers also need sleep.",
          ],
          answer: "A",
          explanation: "1. Recall the essay's argument: schools should start later so teenagers can sleep.\n2. The conclusion should restate that.\n3. \"It is time for more schools to let teenagers sleep\" does exactly that.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Adult sleep is a new topic.\n{C}: Teens liking late nights undercuts the biology argument.\n{D}: Bus drivers' sleep is off topic.\nTip: A conclusion that restates the main argument should match the essay's first claim.",
        },
        {
          key: "e2-50", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[50] Suppose the writer's goal had been to write an essay persuading readers that schools should start later. Would this essay accomplish that goal?",
          choices: [
            "No, because it admits that later start times have drawbacks.",
            "No, because it focuses mainly on bus schedules.",
            "Yes, because it proves that every school has already changed its start time.",
            "Yes, because it explains the biology of teen sleep, cites a medical recommendation and responds to objections.",
          ],
          answer: "D",
          explanation: "1. Restate the goal: persuade readers that schools should start later.\n2. Check the essay: it explains the biology, cites the doctors' recommendation and answers objections.\n3. Those are the parts of a persuasive essay, so Yes.\nAnswer: {D}, Yes, because it explains the biology of teen sleep, cites a medical recommendation and responds to objections.\nWhy the others are wrong:\n{A}: Admitting drawbacks and answering them makes an argument stronger.\n{B}: Bus schedules are one detail, not the focus.\n{C}: The essay says some districts have changed, not every school.\nTip: Watch for choices with \"every\" or \"proves.\" They usually overstate what the essay says.",
        },
      ]),
    },
  ],
};
