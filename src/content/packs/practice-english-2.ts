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
          explanation: "\"That seemed impossible to solve\" is a restrictive clause describing the problem, so no comma should separate it from \"problem.\" A semicolon would leave \"that seemed impossible to solve\" as a fragment.",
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
          explanation: "The opening phrase \"Using long saws and teams of horses\" must describe whoever did the using. Only the crews could use saws and horses. The other choices make the ice or the blocks do the using.",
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
          explanation: "Without this sentence, readers would not know what went wrong, and \"Tudor did not give up\" would have nothing to respond to. The sentence says nothing about packing or Martinique's climate.",
        },
        {
          key: "e2-04", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[4] ${UNDERLINED}`, choices: ["NO CHANGE", "he convinced", "was convincing", "convinced"], answer: "D",
          explanation: "The sentence lists three things Tudor did: \"improved,\" \"experimented\" and a third past-tense verb. \"Convinced\" keeps the list parallel. Adding \"he\" breaks the pattern of the list.",
        },
        {
          key: "e2-05", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[5] ${UNDERLINED}`, choices: ["NO CHANGE", "In contrast,", "Eventually,", "For instance,"], answer: "C",
          explanation: "The sentence describes what happened after years of effort, so a time transition fits. \"Nevertheless\" and \"In contrast\" signal a contrast that isn't there, and the sentence is not an example of the one before it.",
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
          explanation: "\"Each winter\" already says when the ice was harvested. Adding \"during the cold winter months\" or \"in the cold season\" repeats the same idea.",
        },
        {
          key: "e2-07", topic: "Sentence Structure", skill: "Fragments", category: CSE, difficulty: "easy",
          question: `[7] ${UNDERLINED}`, choices: ["NO CHANGE", ", these", "which,", ", which"], answer: "D",
          explanation: "\"Which kept milk and meat fresh for days\" can't stand alone as a sentence, so it must attach to the sentence before it with a comma. \", these\" creates a comma splice.",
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
          explanation: "The paragraph explains how machines and refrigerators replaced natural ice. \"The ice trade did not last\" announces that idea. The other sentences are about topics the paragraph never discusses.",
        },
        {
          key: "e2-09", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "Natural ice, which", "Natural ice; which", "Natural, ice which"], answer: "B",
          explanation: "\"Which had to be cut, stored and shipped hundreds of miles\" is extra information set off by a comma at its end, so it needs a matching comma at its start. A semicolon would cut the subject off from its verb.",
        },
        {
          key: "e2-10", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[10] ${UNDERLINED}`, choices: ["NO CHANGE", "totally lost, big time", "was, like, done", "could not compete"], answer: "D",
          explanation: "The essay uses a straightforward, informative tone. \"Could not compete\" matches it, while the other choices are slang.",
        },
        {
          key: "e2-11", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: "[11] Which choice best emphasizes how unusual the ice trade was?",
          choices: ["NO CHANGE", "sold in stores", "that was cold", "from a supplier"], answer: "A",
          explanation: "Ice carried across oceans to places that \"had never seen a frozen pond\" highlights how surprising the business was. The other choices describe ordinary ice.",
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
          explanation: "The essay is about the history of the ice trade. How modern freezers work is a different topic. The sentence doesn't contradict anything, but it doesn't belong.",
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
          explanation: "The essay traces the natural ice trade from harvesting to iceboxes in homes, which is one way people kept food cold. It never explains how refrigerators work, and it goes well beyond Tudor's first failure.",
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
          explanation: "\"To join\" is an infinitive, so it needs \"to,\" not \"too\" (which means \"also\"). The essay is in the past tense, so \"dared\" is correct, and no comma belongs between a verb and its object.",
        },
        {
          key: "e2-15", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "who", "whom", "whose"], answer: "D",
          explanation: "The feet belong to Theo, so the possessive \"whose\" is needed. \"Who's\" means \"who is,\" which makes no sense here.",
        },
        {
          key: "e2-16", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "easy",
          question: "[16] Which choice most clearly emphasizes how quickly the narrator lost?",
          choices: ["NO CHANGE", "beat me in the end", "won the game", "eventually beat me"], answer: "A",
          explanation: "\"In eleven moves\" gives a specific, very short length for the game. \"In the end\" and \"eventually\" suggest a long game, and \"won the game\" says nothing about speed.",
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
          explanation: "Two complete sentences joined only by a comma form a comma splice. Adding \"and\" after the comma fixes it. Removing the comma entirely creates a run-on.",
        },
        {
          key: "e2-18", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[18] ${UNDERLINED}`, choices: ["NO CHANGE", "adviser", "adviser;", "adviser—"], answer: "A",
          explanation: "\"The club's adviser\" renames Ms. Brandt and is set off by a comma before it, so it needs a matching comma after it. A dash can't close a phrase that a comma opened.",
        },
        {
          key: "e2-19", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[19] ${UNDERLINED}`, choices: ["NO CHANGE", "instead studying", "instead studied", "instead to studying"], answer: "A",
          explanation: "Ms. Brandt suggested that the narrator \"stop\" and \"study\": both verbs use the same base form after \"suggested that I.\" The other forms break that pattern.",
        },
        {
          key: "e2-20", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "replaying", "replayed", "will replay"], answer: "C",
          explanation: "The story is told in the past tense (\"suggested,\" \"had lost\"), so \"replayed\" fits. \"Replays\" also doesn't agree with the subject \"I.\"",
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
          explanation: "The paragraph lists the mistakes the narrator kept making, which are the patterns the first sentence announces. The other sentences don't connect to that list.",
        },
        {
          key: "e2-22", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "I never, not once, looked", "Never ever did I look", "I never looked"], answer: "D",
          explanation: "\"Never\" already means \"not once.\" \"I never looked\" says it clearly without repetition.",
        },
        {
          key: "e2-23", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[23] ${UNDERLINED}`, choices: ["NO CHANGE", "unprotected, so I took it.", "unprotected I took it.", "unprotected, taking it."], answer: "B",
          explanation: "\"I took it\" is a complete sentence, so it can't follow \"unprotected\" with only a comma. Adding \"so\" joins the two ideas and shows cause and effect.",
        },
        {
          key: "e2-24", topic: "Sentence Structure", skill: "Fragments", category: CSE, difficulty: "medium",
          question: `[24] ${UNDERLINED}`, choices: ["NO CHANGE", ", as if", "; as if", ". As though"], answer: "B",
          explanation: "\"As if he were seeing something he had not expected\" is not a complete sentence, so it must attach to the sentence before it. A comma does that; a period or semicolon leaves it as a fragment.",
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
          explanation: "The essay is about studying lost games to improve. The sentence about every loss holding a lesson sums up that change. The others either repeat a fact or contradict the narrator's growth.",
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
          explanation: "The narrator loses badly, studies the lost games and plays a much closer game later. Growth doesn't require a win, and the essay never explains the rules or how clubs are organized.",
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
          explanation: "Two complete sentences are joined by a comma plus \"and,\" which is correct. Dropping \"and\" creates a comma splice, and the other choices put the comma in the wrong place.",
        },
        {
          key: "e2-28", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[28] ${UNDERLINED}`, choices: ["NO CHANGE", "there", "their", "its"], answer: "C",
          explanation: "The food belongs to the flamingos, so the plural possessive \"their\" is correct. \"They're\" means \"they are,\" and \"its\" is singular.",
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
          explanation: "Most readers have never heard of carotenoids but know carrots. The comparison makes the term easier to picture. It doesn't explain the birds' diet, contradict anything or repeat a sentence.",
        },
        {
          key: "e2-30", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "medium",
          question: `[30] ${UNDERLINED}`, choices: ["NO CHANGE", "have been eating", "has ate", "eaten"], answer: "A",
          explanation: "The singular subject \"it\" takes \"has,\" and \"has been eating\" is a correct verb form. \"Has ate\" uses the wrong past form, and \"eaten\" can't stand alone without a helping verb.",
        },
        {
          key: "e2-31", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[31] ${UNDERLINED}`, choices: ["NO CHANGE", "seeming to", "seem to", "has seemed to"], answer: "C",
          explanation: "The subject is \"birds,\" which is plural, so the verb is \"seem.\" The singular word \"diet\" sits right before the verb, but it isn't the subject.",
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
          explanation: "The paragraph explains why zoos must plan flamingos' diets to keep them pink. The original sentence links the previous paragraph's idea about diet to that problem.",
        },
        {
          key: "e2-33", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[33] ${UNDERLINED}`, choices: ["NO CHANGE", "to their feed", "to they're feed", "to its' feed"], answer: "B",
          explanation: "The feed belongs to the flamingos (\"them\"), so the possessive \"their\" is correct. \"There\" refers to a place, and \"its'\" is never correct.",
        },
        {
          key: "e2-34", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: "[34] Which choice best connects the previous sentence to the ideas that follow?",
          choices: ["NO CHANGE", "Flamingos are excellent swimmers.", "Their legs are long and thin.", "This is easy for them."],
          answer: "A",
          explanation: "The next sentences offer possible explanations (\"One idea,\" \"Another\"). Saying scientists aren't sure why sets up those theories.",
        },
        {
          key: "e2-35", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[35] ${UNDERLINED}`, choices: ["NO CHANGE", "helping", "helps", "have helped"], answer: "C",
          explanation: "The subject is the action \"tucking one leg against the body,\" which is singular, so the verb is \"helps.\" The nearby word \"body\" isn't the subject.",
        },
        {
          key: "e2-36", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[36] ${UNDERLINED}`, choices: ["NO CHANGE", "For example,", "For now,", "As a result,"], answer: "C",
          explanation: "The sentence says the debate is still open at present, so \"For now\" fits. The theories don't cause the question to stay unsettled, so \"Therefore\" and \"As a result\" are wrong, and the sentence isn't an example.",
        },
        {
          key: "e2-37", topic: "Punctuation", skill: "Apostrophes", category: CSE, difficulty: "easy",
          question: `[37] ${UNDERLINED}`, choices: ["NO CHANGE", "its'", "their", "its"], answer: "D",
          explanation: "The surroundings belong to one flamingo, so a singular possessive is needed. \"It's\" means \"it is,\" \"its'\" isn't a word and \"their\" is plural. The correct form is \"its,\" with no apostrophe.",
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
          explanation: "The essay covers why flamingos are pink and why they stand on one leg. It never discusses migration. It also covers wild flamingos, not only zoo birds.",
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
          explanation: "Teenagers falling asleep late is the result of melatonin being released later, so \"As a result\" fits. \"However\" and \"In contrast\" signal a contrast that isn't there.",
        },
        {
          key: "e2-40", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[40] ${UNDERLINED}`, choices: ["NO CHANGE", "feel", "feeling", "will have felt"], answer: "B",
          explanation: "The paragraph describes what generally happens now (\"starts,\" \"can't fall asleep\"), so the present tense \"feel\" is correct.",
        },
        {
          key: "e2-41", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[41] ${UNDERLINED}`, choices: ["NO CHANGE", "get", "getting", "have gotten"], answer: "A",
          explanation: "The subject \"problem\" is singular, so \"gets\" is correct. \"Getting\" leaves the sentence without a main verb.",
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
          explanation: "The next sentence describes a doctors' group responding to teen sleep. Saying doctors have taken the problem seriously leads straight into it. The other choices are vague or off topic.",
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
          explanation: "\"That have followed this advice\" tells which districts are meant, so it is essential and takes no commas. A comma also can't separate the subject from its verb, \"report.\"",
        },
        {
          key: "e2-44", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[44] ${UNDERLINED}`, choices: ["NO CHANGE", "super annoying", "costly and complicated", "a total drag"], answer: "C",
          explanation: "The essay uses a serious, persuasive tone. \"Costly and complicated\" fits it and is more precise. The other choices are slang.",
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
          explanation: "\"Especially those who drop their children off on the way to work\" is an extra phrase that interrupts the subject \"Some parents\" and its verb \"worry,\" so it needs a comma on both sides. Leaving out the closing comma runs the phrase into the verb.",
        },
        {
          key: "e2-46", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: "[46] Which choice most effectively transitions from the drawbacks to the solutions that follow?",
          choices: ["NO CHANGE", "Buses are expensive.", "Sports are popular.", "These concerns are understandable."],
          answer: "D",
          explanation: "Acknowledging the concerns and then describing solutions makes the argument fair and convincing. Saying critics are wrong about everything is an overstatement, and the other choices don't lead to solutions.",
        },
        {
          key: "e2-47", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[47] ${UNDERLINED}`, choices: ["NO CHANGE", "could made", "could making", "could make"], answer: "D",
          explanation: "After a helping verb like \"could,\" use the base form: \"could make.\" \"Could of\" is a misspelling of how \"could've\" sounds.",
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
          explanation: "The list after \"are\" should use the same pattern: \"more rested, more focused, and more likely.\" The other choices mix verbs or phrases into the list.",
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
          explanation: "The essay argues that schools should start later so teenagers can sleep. The original sentence restates that argument directly.",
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
          explanation: "The essay gives reasons, evidence and answers to concerns, which is what persuasion needs. Admitting drawbacks makes it stronger, not weaker, and it never claims every school has changed.",
        },
      ]),
    },
  ],
};
