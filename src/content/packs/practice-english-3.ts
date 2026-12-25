import type { Pack, PackQuestion } from "./types";

// Original essays and questions written for ACT Ascend in the style of the enhanced ACT English section.
const POW = "Production of Writing";
const KLA = "Knowledge of Language";
const CSE = "Conventions of Standard English";
const UNDERLINED = "Which choice is best for the underlined portion?";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceEnglish3: Pack = {
  id: "practice-english-3",
  title: "English practice set 3",
  subject: "english",
  description: "Four essays and 50 more questions on grammar, punctuation, sentence structure, organization and style.",
  passages: [
    {
      key: "e3a",
      title: "A Sticky Disaster",
      body: `On January 15, 1919, the people of Boston's North End were enjoying an unusually warm winter day. Shortly after noon, a giant steel storage tank near the harbor [[1|bursted]] open. Its [[2|contents, more than two million gallons of molasses]] poured into the streets in a wave that, according to some accounts, stood [[3|about twenty-five feet high]].

Molasses may seem harmless. [[4|Therefore,]] the wave moved fast enough to knock buildings off their foundations. It swept up wagons, [[5|crushing part of an elevated railway, and trapped]] people and horses in thick, sticky syrup. As the molasses cooled in the winter air, it grew thicker, [[6|making]] rescue work slow and exhausting. Twenty-one people died, and about 150 were injured.[[7]]

Investigators soon asked why the tank had failed. They [[8|find]] that it had reportedly been built in a hurry and never properly tested, and neighbors said it had leaked for years. The company that owned the tank [[9|were]] eventually ordered to pay damages to the victims. The lawsuit, one of the largest in Massachusetts history at the time, [[10|helped lead to]] stricter rules for how such structures were designed and inspected.

Today, a small plaque marks the [[11|site; most]] people walking by have no idea what happened there. Some longtime residents [[12|swear up and down]] that on hot summer days, the neighborhood still smells faintly of molasses.[[13]]`,
      questions: withType("Informative Essay", [
        {
          key: "e3-01", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[1] ${UNDERLINED}`, choices: ["NO CHANGE", "bursts", "burst", "has bursted"], answer: "C",
          explanation: "1. Check the tense: the story happened in 1919, so you need the past tense.\n2. \"Burst\" is irregular: its present, past and past participle are all \"burst.\"\n3. So the past tense is \"burst.\"\nAnswer: {C}, \"burst.\"\nWhy the others are wrong:\n{A}: \"Bursted\" isn't standard English.\n{B}: \"Bursts\" is present tense.\n{D}: \"Has bursted\" uses the nonstandard form, and \"has\" doesn't fit a dated past event.\nTip: Some verbs never change form: burst, cut, put, set, hit.",
        },
        {
          key: "e3-02", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[2] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "contents, more than two million gallons of molasses,",
            "contents more than two million gallons of molasses,",
            "contents, more than two million gallons, of molasses",
          ],
          answer: "B",
          explanation: "1. Find the phrase that renames \"contents\": \"more than two million gallons of molasses.\"\n2. It interrupts the subject (\"Its contents\") and the verb (\"poured\"), so it needs a comma on each side.\n3. The original has the opening comma but not the closing one.\nAnswer: {B}, \"contents, more than two million gallons of molasses,\"\nWhy the others are wrong:\n{A}: Missing the closing comma, so the phrase runs into \"poured.\"\n{C}: Missing the opening comma.\n{D}: The second comma splits \"gallons\" from \"of molasses.\"\nTip: Remove the phrase and read: \"Its contents poured into the streets.\" If that works, the phrase needs two commas.",
        },
        {
          key: "e3-03", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "easy",
          question: "[3] Which choice most clearly emphasizes how dangerous the wave was?",
          choices: ["NO CHANGE", "fairly tall", "larger than usual", "visible from nearby"], answer: "A",
          explanation: "1. Note the goal: emphasize how dangerous the wave was.\n2. A specific, startling number makes the danger clear: about twenty-five feet high.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Fairly tall\" is vague and sounds mild.\n{C}: \"Larger than usual\" is vague. A wave of molasses has no usual size.\n{D}: \"Visible from nearby\" says nothing about danger.\nTip: Specific numbers beat vague descriptions when a question asks you to emphasize something.",
        },
        {
          key: "e3-04", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[4] ${UNDERLINED}`, choices: ["NO CHANGE", "For example,", "But", "Similarly,"], answer: "C",
          explanation: "1. Read before: \"Molasses may seem harmless.\"\n2. Read after: the wave knocked buildings off their foundations.\n3. Harmless vs. destructive is a contrast, so you need \"But.\"\nAnswer: {C}, \"But\"\nWhy the others are wrong:\n{A}: \"Therefore\" says the destruction happened because molasses seems harmless, which makes no sense.\n{B}: The destruction isn't an example of seeming harmless.\n{D}: \"Similarly\" signals a matching idea, but the ideas are opposite.\nTip: \"May seem\" usually sets up a contrast. Expect \"but\" or \"however\" next.",
        },
        {
          key: "e3-05", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "medium",
          question: `[5] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "crushed part of an elevated railway, and trapped",
            "crushes part of an elevated railway, and traps",
            "had crushing part of an elevated railway, and trapped",
          ],
          answer: "B",
          explanation: "1. Find the list of what the wave did: it \"swept up wagons, ___ part of an elevated railway, and trapped people.\"\n2. The first and last verbs are simple past: \"swept,\" \"trapped.\"\n3. The middle verb must match: \"crushed.\"\nAnswer: {B}, \"crushed part of an elevated railway, and trapped.\"\nWhy the others are wrong:\n{A}: \"Crushing\" breaks the pattern of past-tense verbs.\n{C}: \"Crushes\" and \"traps\" are present tense in a 1919 story.\n{D}: \"Had crushing\" isn't a correct verb form.\nTip: Read each verb right after the subject: \"It swept,\" \"It crushed,\" \"It trapped.\"",
        },
        {
          key: "e3-06", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[6] ${UNDERLINED}`, choices: ["NO CHANGE", "and making it", "it made", "which it made"], answer: "A",
          explanation: "1. Check \"making rescue work slow and exhausting\": it has no subject of its own, so it's a phrase, not a sentence.\n2. It describes the result of the molasses thickening, and a comma attaches it correctly.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"And making it\" adds a needless \"and\" and \"it,\" and the phrase no longer flows.\n{C}: \"It made\" creates a second sentence joined by only a comma: a comma splice.\n{D}: \"Which it made\" is ungrammatical here.\nTip: An -ing phrase showing a result attaches with a comma. Adding its own subject turns it into a comma splice.",
        },
        {
          key: "e3-07", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[7] The writer is considering adding the following sentence here: \"Molasses is a thick syrup made from sugarcane or sugar beets.\" Should the writer make this addition?",
          choices: [
            "Yes, because readers need to know what molasses is made from to understand the disaster.",
            "Yes, because it explains why the molasses cooled.",
            "No, because it repeats information given in the first paragraph.",
            "No, because it interrupts the account of the disaster's human toll with an unrelated detail.",
          ],
          answer: "D",
          explanation: "1. Find where the sentence would go: right after the deaths and injuries.\n2. A definition of molasses there breaks the focus on the human toll.\n3. Readers don't need it to understand the disaster, so No.\nAnswer: {D}, No, because it interrupts the account of the disaster's human toll with an unrelated detail.\nWhy the others are wrong:\n{A}: The disaster is clear without knowing what molasses is made from.\n{B}: The sentence says nothing about cooling.\n{C}: The first paragraph never says what molasses is made from, so it isn't repeated.\nTip: Even true, interesting facts are wrong to add if they interrupt the paragraph's point.",
        },
        {
          key: "e3-08", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[8] ${UNDERLINED}`, choices: ["NO CHANGE", "found", "have found", "will find"], answer: "B",
          explanation: "1. Check the paragraph's tense: \"asked,\" \"had failed.\" It's past tense.\n2. Match it: \"found.\"\nAnswer: {B}, \"found.\"\nWhy the others are wrong:\n{A}: \"Find\" is present tense.\n{C}: \"Have found\" doesn't fit events from over a century ago in a past-tense paragraph.\n{D}: \"Will find\" is future tense.\nTip: Look at the verbs right before and after. They tell you the tense to use.",
        },
        {
          key: "e3-09", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "are", "have been", "was"], answer: "D",
          explanation: "1. Find the subject: \"The company.\" The phrase \"that owned the tank\" just describes it.\n2. \"Company\" is singular, so it takes \"was.\"\nAnswer: {D}, \"was.\"\nWhy the others are wrong:\n{A}: \"Were\" is plural.\n{B}: \"Are\" is plural and present tense.\n{C}: \"Have been\" is plural.\nTip: A company, team or group is one thing, so it takes a singular verb.",
        },
        {
          key: "e3-10", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[10] ${UNDERLINED}`,
          choices: ["NO CHANGE", "helped lead and contribute to", "helped to lead, contributing, to", "helped in leading toward the direction of"], answer: "A",
          explanation: "1. Read the original: \"helped lead to stricter rules.\" It's clear and short.\n2. Check the others: each adds words without adding meaning.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Lead and contribute to\" says the same thing twice.\n{C}: The commas and \"contributing\" make it awkward and redundant.\n{D}: \"In leading toward the direction of\" is wordy.\nTip: When NO CHANGE is the shortest clear choice, it's often right.",
        },
        {
          key: "e3-11", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "medium",
          question: `[11] ${UNDERLINED}`, choices: ["NO CHANGE", "site, most", "site most", "site; and most"], answer: "A",
          explanation: "1. Split at the punctuation: \"a small plaque marks the site\" and \"most people walking by have no idea what happened there\" are both complete sentences.\n2. A semicolon correctly joins two complete sentences.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A comma alone creates a comma splice.\n{C}: No punctuation creates a run-on.\n{D}: A semicolon shouldn't be followed by \"and.\"\nTip: Semicolon = period. Use one or a comma plus \"and,\" never both.",
        },
        {
          key: "e3-12", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[12] ${UNDERLINED}`, choices: ["NO CHANGE", "totally swear", "claim", "are like"], answer: "C",
          explanation: "1. Notice the tone: informative and calm.\n2. \"Swear up and down\" is casual.\n3. \"Claim\" says the same thing plainly.\nAnswer: {C}, \"claim.\"\nWhy the others are wrong:\n{A}: \"Swear up and down\" is too casual.\n{B}: \"Totally swear\" is slang.\n{D}: \"Are like\" is slang and leaves the sentence incomplete.\nTip: Choose the plain, precise word over the colorful casual one.",
        },
        {
          key: "e3-13", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[13] Suppose the writer's goal had been to explain how molasses is produced. Would this essay accomplish that goal?",
          choices: [
            "Yes, because it describes how molasses thickens as it cools.",
            "Yes, because it explains where the storage tank stood.",
            "No, because it describes only the investigation after the flood.",
            "No, because it focuses on a 1919 disaster and its aftermath rather than on how molasses is made.",
          ],
          answer: "D",
          explanation: "1. Restate the goal: explain how molasses is produced.\n2. Check the essay: it tells the story of the 1919 flood, the investigation and the plaque. It never explains production.\n3. So No. Pick the reason that names the real focus.\nAnswer: {D}, No, because it focuses on a 1919 disaster and its aftermath rather than on how molasses is made.\nWhy the others are wrong:\n{A}: Molasses thickening as it cools isn't how it's produced.\n{B}: The tank's location has nothing to do with production.\n{C}: It's No, but the essay covers much more than the investigation.\nTip: The right reason describes the essay as a whole, not one part of it.",
        },
      ]),
    },
    {
      key: "e3b",
      title: "One Thing at a Time",
      body: `The summer I turned sixteen, I got my first job, working the snack bar at the town pool. On my first day, my manager, [[14|Mrs. Okafor handed]] me an apron and a laminated list of prices. "The lines get long around noon," she said. "[[15|You're]] job is to keep them moving."

By 12:15, the line stretched past the diving board. Kids [[16|waving]] dollar bills shouted their orders over one another. I mixed up two orders, dropped a tray of nachos[[17|, and]] forgot to give one girl her change.

[[18|The pool closed at six.]] She didn't take [[19|over, instead]] she showed me how to write down each [[20|customers']] order on a ticket and line the tickets up along the counter. "One thing at a time," she said.

By August, I could run the snack bar [[21|by myself alone without help]], and Mrs. Okafor even asked me to [[22|learn]] the new hires. On one hectic Saturday, I watched a new worker named Dev freeze as the line grew. [[23|Flustered, the orders piled up in front of him.]] I stepped in beside him and handed him a stack of blank tickets.

"One thing at a time[[24|,]]" I told him.

[[25|The snack bar sold a lot of nachos that day.]][[26]]`,
      questions: withType("Personal Narrative", [
        {
          key: "e3-14", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[14] ${UNDERLINED}`, choices: ["NO CHANGE", "Mrs. Okafor, handed", "Mrs. Okafor; handed", "Mrs., Okafor handed"], answer: "B",
          explanation: "1. Find the phrase that renames \"my manager\": \"Mrs. Okafor.\"\n2. It opens with a comma after \"manager,\" so it needs a closing comma before \"handed.\"\nAnswer: {B}, \"Mrs. Okafor, handed.\"\nWhy the others are wrong:\n{A}: Missing the closing comma.\n{C}: A semicolon would cut the subject off from the verb.\n{D}: The comma splits \"Mrs.\" from \"Okafor.\"\nTip: A name that renames a noun (\"my manager, Mrs. Okafor,\") gets commas on both sides.",
        },
        {
          key: "e3-15", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "Yours", "Your", "You are"], answer: "C",
          explanation: "1. Ask what the word does: the job belongs to \"you,\" so you need a possessive.\n2. Test \"You're\" by expanding: \"You are job\" makes no sense.\n3. The possessive is \"Your.\"\nAnswer: {C}, \"Your.\"\nWhy the others are wrong:\n{A}: \"You're\" means \"you are.\"\n{B}: \"Yours\" stands alone (\"the job is yours\"). It can't come before a noun.\n{D}: \"You are job\" makes no sense.\nTip: Expand every contraction to test it.",
        },
        {
          key: "e3-16", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "medium",
          question: `[16] ${UNDERLINED}`, choices: ["NO CHANGE", "waved", "who waving", "they waved"], answer: "A",
          explanation: "1. Find the main verb: \"Kids ... shouted.\"\n2. \"Waving dollar bills\" describes the kids. It isn't a second verb.\n3. So the -ing form is correct.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Waved\" makes two main verbs (\"waved\" and \"shouted\") with nothing joining them.\n{C}: \"Who waving\" needs a helping verb: \"who were waving.\"\n{D}: \"They waved\" adds a second subject and verb with no connection.\nTip: Find the main verb first. Everything else in the subject area should describe, not act.",
        },
        {
          key: "e3-17", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "easy",
          question: `[17] ${UNDERLINED}`, choices: ["NO CHANGE", "; and", ", and,", "and,"], answer: "A",
          explanation: "1. Find the list: \"mixed up two orders, dropped a tray of nachos, and forgot...\"\n2. In a list of three, commas separate the items. A comma before the last \"and\" is fine, but one never goes after it.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A semicolon doesn't belong in a simple list.\n{C}: No comma goes after \"and.\"\n{D}: No comma goes after \"and,\" with or without one before it.\nTip: List commas go between items, never after \"and.\"",
        },
        {
          key: "e3-18", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: "[18] Which choice most effectively introduces how Mrs. Okafor responded to the narrator's struggles?",
          choices: [
            "NO CHANGE",
            "Mrs. Okafor had worked at the pool for years.",
            "Mrs. Okafor wore a blue visor.",
            "Mrs. Okafor stepped in beside me without a word.",
          ],
          answer: "D",
          explanation: "1. Read the next sentence: \"She didn't take over, instead she showed me...\"\n2. That only makes sense if Mrs. Okafor has just come to help.\n3. Pick the choice that shows her stepping in.\nAnswer: {D}, \"Mrs. Okafor stepped in beside me without a word.\"\nWhy the others are wrong:\n{A}: Closing time doesn't show her responding.\n{B}: How long she'd worked there isn't a response.\n{C}: Her visor is an irrelevant detail.\nTip: Read the sentence after the underline. It usually tells you what the missing sentence must set up.",
        },
        {
          key: "e3-19", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[19] ${UNDERLINED}`, choices: ["NO CHANGE", "over; instead,", "over instead", "over, instead,"], answer: "B",
          explanation: "1. Split: \"She didn't take over\" and \"she showed me how...\" are both complete sentences.\n2. A comma alone between them is a comma splice.\n3. Use a semicolon before \"instead\" and a comma after it.\nAnswer: {B}, \"over; instead,\"\nWhy the others are wrong:\n{A}: A comma splice. \"Instead\" isn't a joining word.\n{C}: No punctuation creates a run-on.\n{D}: Commas around \"instead\" still leave a comma splice.\nTip: Words like however, instead and therefore need a semicolon (or period) before them when they join two sentences.",
        },
        {
          key: "e3-20", topic: "Punctuation", skill: "Apostrophes", category: CSE, difficulty: "medium",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "customer's", "customers", "customers's"], answer: "B",
          explanation: "1. Find the clue: \"each\" means one customer at a time.\n2. One customer owns the order, so use the singular possessive: \"customer's.\"\nAnswer: {B}, \"customer's.\"\nWhy the others are wrong:\n{A}: \"Customers'\" is plural possessive, but \"each\" means one.\n{C}: \"Customers\" has no apostrophe, so it doesn't show ownership.\n{D}: \"Customers's\" isn't a correct form.\nTip: \"Each\" and \"every\" point to a singular noun.",
        },
        {
          key: "e3-21", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[21] ${UNDERLINED}`, choices: ["NO CHANGE", "by myself, alone,", "alone without any help", "alone"], answer: "D",
          explanation: "1. Notice \"by myself,\" \"alone\" and \"without help\" all mean the same thing.\n2. Keep one word: \"alone.\"\nAnswer: {D}, \"alone.\"\nWhy the others are wrong:\n{A}: Three phrases with one meaning.\n{B}: \"By myself, alone\" still repeats.\n{C}: \"Without any help\" repeats \"alone.\"\nTip: If two phrases answer the same question, cut one.",
        },
        {
          key: "e3-22", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "teached", "train", "learned"], answer: "C",
          explanation: "1. Know the difference: you \"learn\" something yourself, and you \"train\" or \"teach\" someone else.\n2. Mrs. Okafor wants the narrator to help the new hires, so \"train.\"\nAnswer: {C}, \"train.\"\nWhy the others are wrong:\n{A}: \"Learn the new hires\" uses \"learn\" in the wrong direction.\n{B}: \"Teached\" isn't a word. The past of \"teach\" is \"taught.\"\n{D}: \"Learned\" has the same direction problem and the wrong tense.\nTip: Learn = take in knowledge. Teach or train = give it to someone.",
        },
        {
          key: "e3-23", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "medium",
          question: `[23] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "Flustered, he let the orders pile up in front of him.",
            "The orders, flustered, piled up in front of him.",
            "Flustered, piling up in front of him were the orders.",
          ],
          answer: "B",
          explanation: "1. Find the opening word: \"Flustered.\" It describes a person.\n2. The first noun after the comma must be that person.\n3. Dev was flustered, so \"he\" must come right after the comma.\nAnswer: {B}, \"Flustered, he let the orders pile up in front of him.\"\nWhy the others are wrong:\n{A}: It says the orders were flustered.\n{C}: It also makes the orders flustered.\n{D}: The orders still come right after \"Flustered.\"\nTip: Only people can be flustered, nervous or excited. Make sure a person follows the comma.",
        },
        {
          key: "e3-24", topic: "Punctuation", skill: "Quotation Punctuation", category: CSE, difficulty: "medium",
          question: `[24] ${UNDERLINED}`, choices: ["NO CHANGE", ";", ".", ":"], answer: "A",
          explanation: "1. The quotation is followed by a speaker tag: \"I told him.\"\n2. When a tag follows, a comma goes inside the closing quotation mark.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A semicolon doesn't connect a quotation to its tag.\n{C}: A period leaves \"I told him\" as a fragment.\n{D}: A colon doesn't fit before a tag.\nTip: \"Words,\" she said. Words with a tag get a comma inside the quotes.",
        },
        {
          key: "e3-25", topic: "Organization", skill: "Conclusions", category: POW, difficulty: "medium",
          question: "[25] Which choice most effectively concludes the essay by reflecting on what the narrator learned?",
          choices: [
            "NO CHANGE",
            "Dev quit the following week.",
            "It was only then that I realized Mrs. Okafor had taught me more than how to make change.",
            "Pools are popular in the summer.",
          ],
          answer: "C",
          explanation: "1. Note the goal: reflect on what the narrator learned.\n2. The narrator just repeated Mrs. Okafor's advice to Dev, passing on her lesson.\n3. The choice about realizing she taught more than making change reflects on that.\nAnswer: {C}, \"It was only then that I realized Mrs. Okafor had taught me more than how to make change.\"\nWhy the others are wrong:\n{A}: Nacho sales are an unrelated detail.\n{B}: Dev quitting undercuts the story and shows no lesson.\n{D}: Pools being popular is off topic.\nTip: A reflective ending names the lesson. Facts about the setting aren't reflection.",
        },
        {
          key: "e3-26", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[26] Suppose the writer's goal had been to write an essay about how a mentor's guidance can be passed on to someone else. Would this essay accomplish that goal?",
          choices: [
            "Yes, because it shows the narrator learning from Mrs. Okafor and then guiding Dev the same way.",
            "Yes, because it lists the prices at the snack bar.",
            "No, because it focuses mainly on the narrator's mistakes.",
            "No, because Mrs. Okafor takes over the narrator's job.",
          ],
          answer: "A",
          explanation: "1. Restate the goal: show a mentor's guidance being passed on.\n2. Check the essay: Mrs. Okafor helps the narrator with \"One thing at a time,\" and later the narrator helps Dev with the same words.\n3. Yes, for that reason.\nAnswer: {A}, Yes, because it shows the narrator learning from Mrs. Okafor and then guiding Dev the same way.\nWhy the others are wrong:\n{B}: The prices aren't listed, and they wouldn't show guidance.\n{C}: The mistakes are only the beginning. The essay shows growth.\n{D}: The essay says she \"didn't take over.\"\nTip: Repeated words in an essay (here, \"One thing at a time\") often point to its purpose.",
        },
      ]),
    },
    {
      key: "e3c",
      title: "Clever Arms",
      body: `Octopuses have no bones, three [[27|hearts, and, blue]] blood. What surprises many scientists most, though, is how clever they are. In laboratories, octopuses have learned to unscrew jar lids to reach food inside, and some [[28|has]] been observed turning off lights by squirting water at them. Others have escaped from their tanks at night, [[29|squeezing]] through gaps barely wider than their eyes.

What makes this intelligence especially puzzling is how different an octopus's body is from [[30|ours, most]] of its nerve cells are in its arms, not its head. Each arm can [[31|taste, touch and moving]] on its own, even exploring a crevice while the octopus looks somewhere else.

[[32|Octopuses live in every ocean.]] Special cells called chromatophores let an octopus change the color and pattern of its skin in [[33|less than a second]], so that it seems to vanish against rocks or coral. [[34|Therefore,]] most octopuses are thought to be colorblind. Scientists are still studying how [[35|they]] match colors they may not be able to see.[[36]]

Most octopuses live only one or two [[37|years. Which]] makes their abilities even more remarkable. In that short time, without parents to teach them, they learn to hunt, hide and solve problems on their own.[[38]]`,
      questions: withType("Informative Essay", [
        {
          key: "e3-27", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "easy",
          question: `[27] ${UNDERLINED}`, choices: ["NO CHANGE", "hearts and, blue", "hearts, and blue", "hearts; and blue"], answer: "C",
          explanation: "1. Find the list: \"no bones, three hearts, and blue blood.\"\n2. Commas separate the items. A comma before the last \"and\" is fine.\n3. No comma comes after \"and.\"\nAnswer: {C}, \"hearts, and blue.\"\nWhy the others are wrong:\n{A}: The comma after \"and\" is wrong.\n{B}: The comma after \"and\" splits \"and\" from \"blue blood.\"\n{D}: A semicolon doesn't belong in a simple list.\nTip: Commas go between list items, never right after \"and.\"",
        },
        {
          key: "e3-28", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[28] ${UNDERLINED}`, choices: ["NO CHANGE", "is", "was", "have"], answer: "D",
          explanation: "1. Find the subject: \"some\" (some octopuses). It's plural.\n2. Plural subjects take \"have.\"\nAnswer: {D}, \"have.\"\nWhy the others are wrong:\n{A}: \"Has\" is singular.\n{B}: \"Is\" is singular.\n{C}: \"Was\" is singular.\nTip: \"Some,\" \"many\" and \"several\" referring to countable things are plural.",
        },
        {
          key: "e3-29", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[29] ${UNDERLINED}`, choices: ["NO CHANGE", "squeezes", "they squeezed", "to squeeze"], answer: "A",
          explanation: "1. Check \"squeezing through gaps\": it has no subject, so it's a describing phrase.\n2. It explains how they escaped and attaches with a comma.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Squeezes\" is a present-tense verb with no subject, so the sentence breaks.\n{C}: \"They squeezed\" makes a second sentence joined by only a comma: a comma splice.\n{D}: \"To squeeze\" means \"in order to squeeze,\" which changes the meaning.\nTip: An -ing phrase after a comma can describe how something happened.",
        },
        {
          key: "e3-30", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[30] ${UNDERLINED}`, choices: ["NO CHANGE", "ours. Most", "ours most", "ours, and, most"], answer: "B",
          explanation: "1. Split at the comma: \"...how different an octopus's body is from ours\" is complete, and \"most of its nerve cells are in its arms\" is complete.\n2. A comma alone is a comma splice.\n3. A period separates them correctly.\nAnswer: {B}, \"ours. Most.\"\nWhy the others are wrong:\n{A}: A comma splice.\n{C}: No punctuation creates a run-on.\n{D}: The comma after \"and\" is wrong.\nTip: When both sides of a comma could stand alone, the comma needs help: a period, semicolon, or \"and.\"",
        },
        {
          key: "e3-31", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "easy",
          question: `[31] ${UNDERLINED}`, choices: ["NO CHANGE", "tasting, touching and move", "taste, touching and moving", "taste, touch and move"], answer: "D",
          explanation: "1. After \"can,\" every verb uses the base form: can taste, can touch, can move.\n2. All three must match: \"taste, touch and move.\"\nAnswer: {D}, \"taste, touch and move.\"\nWhy the others are wrong:\n{A}: \"Moving\" breaks the pattern.\n{B}: \"Tasting, touching\" break the pattern with \"move.\"\n{C}: \"Touching and moving\" break the pattern with \"taste.\"\nTip: Put \"can\" in front of each list item: can taste, can touch, can move.",
        },
        {
          key: "e3-32", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "medium",
          question: "[32] Which choice most effectively introduces the main topic of the paragraph?",
          choices: [
            "NO CHANGE",
            "Many people keep fish as pets.",
            "Octopuses also use their skin in remarkable ways.",
            "Some octopuses are very small.",
          ],
          answer: "C",
          explanation: "1. Read the paragraph: chromatophores, changing color, camouflage, possibly colorblind.\n2. Its topic is the octopus's skin.\n3. \"Octopuses also use their skin in remarkable ways\" introduces that and links to the arms paragraph with \"also.\"\nAnswer: {C}, \"Octopuses also use their skin in remarkable ways.\"\nWhy the others are wrong:\n{A}: Living in every ocean isn't the paragraph's topic.\n{B}: Pet fish are off topic.\n{D}: Size isn't discussed.\nTip: Find the paragraph's key noun (here, skin) and pick the choice that names it.",
        },
        {
          key: "e3-33", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "easy",
          question: "[33] Which choice most clearly emphasizes how quickly an octopus can change color?",
          choices: ["NO CHANGE", "time", "a while", "some way"], answer: "A",
          explanation: "1. Note the goal: emphasize how quickly the color changes.\n2. \"Less than a second\" gives a specific, very short time.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"In time\" says nothing about speed.\n{C}: \"In a while\" suggests slowness.\n{D}: \"In some way\" is about method, not speed.\nTip: For \"emphasize how quickly,\" look for a specific short time.",
        },
        {
          key: "e3-34", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[34] ${UNDERLINED}`, choices: ["NO CHANGE", "Strangely,", "Similarly,", "For example,"], answer: "B",
          explanation: "1. Read before: octopuses blend in perfectly with their surroundings.\n2. Read this sentence: most are thought to be colorblind.\n3. That's surprising, not a result, so you need a word showing surprise: \"Strangely.\"\nAnswer: {B}, \"Strangely,\"\nWhy the others are wrong:\n{A}: \"Therefore\" says camouflage causes colorblindness.\n{C}: \"Similarly\" signals a matching idea.\n{D}: Colorblindness isn't an example of camouflage.\nTip: When a fact seems to clash with the one before, look for a word like \"surprisingly\" or \"however.\"",
        },
        {
          key: "e3-35", topic: "Grammar and Usage", skill: "Pronoun Clarity", category: CSE, difficulty: "medium",
          question: `[35] ${UNDERLINED}`, choices: ["NO CHANGE", "it", "one", "these animals"], answer: "D",
          explanation: "1. Look at \"they\": the sentence mentions \"Scientists,\" so \"they\" could mean scientists or octopuses.\n2. It's the octopuses that match colors, so name them clearly: \"these animals.\"\nAnswer: {D}, \"these animals.\"\nWhy the others are wrong:\n{A}: \"They\" could mean the scientists.\n{B}: \"It\" is singular and doesn't match \"octopuses.\"\n{C}: \"One\" is vague.\nTip: When two plural nouns are nearby, replace \"they\" with a noun so readers know which one.",
        },
        {
          key: "e3-36", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[36] The writer is considering adding the following sentence here: \"Chameleons can also change color.\" Should the writer make this addition?",
          choices: [
            "Yes, because it shows that octopuses are related to chameleons.",
            "Yes, because it explains how chromatophores work.",
            "No, because it shifts the focus away from octopuses without making a clear point.",
            "No, because it contradicts the claim that octopuses are colorblind.",
          ],
          answer: "C",
          explanation: "1. Note the essay's focus: octopuses.\n2. \"Chameleons can also change color\" adds a different animal without making a point about octopuses.\n3. So No.\nAnswer: {C}, No, because it shifts the focus away from octopuses without making a clear point.\nWhy the others are wrong:\n{A}: The sentence says nothing about the two being related, and they aren't.\n{B}: It doesn't explain chromatophores.\n{D}: It doesn't contradict colorblindness.\nTip: A new fact needs to support the paragraph's point, not just relate to its topic.",
        },
        {
          key: "e3-37", topic: "Sentence Structure", skill: "Fragments", category: CSE, difficulty: "medium",
          question: `[37] ${UNDERLINED}`, choices: ["NO CHANGE", "years, which", "years which,", "years; which"], answer: "B",
          explanation: "1. Check what follows the period: \"Which makes their abilities even more remarkable.\" That's a fragment.\n2. It describes the short lifespan, so attach it with a comma.\nAnswer: {B}, \"years, which.\"\nWhy the others are wrong:\n{A}: A period leaves a fragment.\n{C}: The comma is after \"which\" instead of before.\n{D}: A semicolon needs a complete sentence after it.\nTip: A clause starting with \"which\" always attaches to another sentence.",
        },
        {
          key: "e3-38", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[38] Suppose the writer's goal had been to describe some of the abilities that make octopuses unusual. Would this essay accomplish that goal?",
          choices: [
            "No, because it focuses on what octopuses eat.",
            "No, because it mainly compares octopuses to fish.",
            "Yes, because it explains how to care for a pet octopus.",
            "Yes, because it describes their problem solving, independently acting arms and color-changing skin.",
          ],
          answer: "D",
          explanation: "1. Restate the goal: describe abilities that make octopuses unusual.\n2. Check the essay: problem solving, escapes, independent arms, color change, learning without parents.\n3. Yes, for those reasons.\nAnswer: {D}, Yes, because it describes their problem solving, independently acting arms and color-changing skin.\nWhy the others are wrong:\n{A}: Diet isn't discussed.\n{B}: Fish aren't compared.\n{C}: Pet care isn't discussed.\nTip: The right reason lists what the essay actually covers.",
        },
      ]),
    },
    {
      key: "e3d",
      title: "Check Out a Drill",
      body: `When most people think of a public library, they picture shelves of books. But a growing number of libraries [[39|has]] begun lending items that have nothing to do with reading: power drills, sewing machines, telescopes, cake [[40|pans, and]] even ukuleles. These collections, often called "libraries of things," [[41|makes]] sense for several reasons.

First, they save money. [[42|Power drills come in many sizes.]] Borrowing one for a [[43|weekend on the other hand, costs]] nothing.

Second, sharing is better for the environment. Every item that is shared [[44|rather then]] bought new means one less product that must be manufactured, shipped and eventually [[45|thrown away]].

Some critics worry that borrowed items will be damaged or never returned. [[46|As a result,]] libraries have handled the same problem with books for over a [[47|century, they]] track who has borrowed each item, set due dates and charge [[48|fees, when]] items come back broken. Many libraries also [[49|take some steps]] before checking out power tools.

[[50|A library has always been a place to share what one household can't easily own alone; tools are simply the next chapter.]]`,
      questions: withType("Persuasive Essay", [
        {
          key: "e3-39", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[39] ${UNDERLINED}`, choices: ["NO CHANGE", "is", "have", "was"], answer: "C",
          explanation: "1. Find the subject: \"a growing number of libraries.\" The real subject is the libraries, so it's plural.\n2. Plural takes \"have.\"\nAnswer: {C}, \"have.\"\nWhy the others are wrong:\n{A}: \"Has\" is singular.\n{B}: \"Is\" is singular.\n{D}: \"Was\" is singular.\nTip: \"A number of\" means \"many,\" so it takes a plural verb. \"The number of\" takes a singular verb.",
        },
        {
          key: "e3-40", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "easy",
          question: `[40] ${UNDERLINED}`, choices: ["NO CHANGE", "pans; and", "pans, and,", "pans and,"], answer: "A",
          explanation: "1. Find the list: drills, sewing machines, telescopes, cake pans, and ukuleles.\n2. Items are separated by commas. A comma before the last \"and\" is fine, but none goes after it.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A semicolon doesn't belong in a simple list.\n{C}: No comma goes after \"and.\"\n{D}: No comma goes after \"and,\" with or without one before it.\nTip: Same rule every time: commas between items, none after \"and.\"",
        },
        {
          key: "e3-41", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[41] ${UNDERLINED}`, choices: ["NO CHANGE", "is making", "has made", "make"], answer: "D",
          explanation: "1. Find the subject: \"These collections.\" The phrase in quotation marks just names them.\n2. \"Collections\" is plural, so \"make.\"\nAnswer: {D}, \"make.\"\nWhy the others are wrong:\n{A}: \"Makes\" is singular.\n{B}: \"Is making\" is singular.\n{C}: \"Has made\" is singular.\nTip: Skip over interrupting phrases to find the subject.",
        },
        {
          key: "e3-42", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[42] Which choice best supports the claim that libraries of things save money?",
          choices: [
            "NO CHANGE",
            "A drill that a family might use only a few times a year can cost a hundred dollars or more to buy.",
            "Many people enjoy building things.",
            "Electric drills were invented more than a century ago.",
          ],
          answer: "B",
          explanation: "1. Note the goal: support the claim that libraries of things save money.\n2. The next sentence says borrowing costs nothing, so this sentence should show the cost of buying.\n3. A rarely used drill that costs a hundred dollars or more does that.\nAnswer: {B}, \"A drill that a family might use only a few times a year can cost a hundred dollars or more to buy.\"\nWhy the others are wrong:\n{A}: Drill sizes say nothing about cost.\n{C}: Enjoying building is off topic.\n{D}: The drill's history is off topic.\nTip: When the question names a claim to support, the answer must mention that claim's key idea (here, money).",
        },
        {
          key: "e3-43", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[43] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "weekend on the other hand costs",
            "weekend, on the other hand, costs",
            "weekend, on the other hand costs",
          ],
          answer: "C",
          explanation: "1. Find the interrupter: \"on the other hand.\"\n2. It interrupts the subject (\"Borrowing one for a weekend\") and verb (\"costs\"), so it needs commas on both sides.\nAnswer: {C}, \"weekend, on the other hand, costs.\"\nWhy the others are wrong:\n{A}: Missing the opening comma.\n{B}: No commas at all.\n{D}: Missing the closing comma.\nTip: Transition words in the middle of a sentence (however, on the other hand) need two commas.",
        },
        {
          key: "e3-44", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[44] ${UNDERLINED}`, choices: ["NO CHANGE", "rather then,", "more then", "rather than"], answer: "D",
          explanation: "1. Know the difference: \"than\" compares or chooses, and \"then\" refers to time.\n2. \"Shared rather than bought\" is a choice, so \"than.\"\nAnswer: {D}, \"rather than.\"\nWhy the others are wrong:\n{A}: \"Then\" is about time.\n{B}: \"Then\" is wrong, and the comma is unnecessary.\n{C}: \"More then\" uses \"then\" and changes the meaning.\nTip: Than = comparison. Then = time. The phrase is always \"rather than,\" never \"rather then.\"",
        },
        {
          key: "e3-45", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[45] ${UNDERLINED}`, choices: ["NO CHANGE", "tossed in the trash, like, forever", "chucked", "gotten rid of somehow"], answer: "A",
          explanation: "1. Notice the tone: serious and informative.\n2. \"Thrown away\" is clear and fits.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Like, forever\" is slang.\n{C}: \"Chucked\" is slang.\n{D}: \"Somehow\" is vague.\nTip: Formal essays need standard words, not slang.",
        },
        {
          key: "e3-46", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[46] ${UNDERLINED}`, choices: ["NO CHANGE", "However,", "Similarly,", "For example,"], answer: "B",
          explanation: "1. Read before: critics worry items will be damaged or not returned.\n2. Read after: libraries have handled this problem with books for a century.\n3. That answers the worry, which is a contrast: \"However.\"\nAnswer: {B}, \"However,\"\nWhy the others are wrong:\n{A}: \"As a result\" says the worry caused libraries to handle the problem, which isn't the logic.\n{C}: \"Similarly\" signals agreement, not a response.\n{D}: The sentence isn't an example of the worry.\nTip: When a writer answers an objection, look for a contrast word.",
        },
        {
          key: "e3-47", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[47] ${UNDERLINED}`, choices: ["NO CHANGE", "century they", "century. They", "century, and, they"], answer: "C",
          explanation: "1. Split at the comma: \"libraries have handled the same problem with books for over a century\" and \"they track who has borrowed each item...\" are both complete.\n2. A comma alone is a comma splice.\n3. A period separates them.\nAnswer: {C}, \"century. They.\"\nWhy the others are wrong:\n{A}: A comma splice.\n{B}: No punctuation creates a run-on.\n{D}: The comma after \"and\" is wrong.\nTip: Two complete sentences need more than a comma.",
        },
        {
          key: "e3-48", topic: "Punctuation", skill: "Unnecessary Commas", category: CSE, difficulty: "medium",
          question: `[48] ${UNDERLINED}`, choices: ["NO CHANGE", "fees; when", "fees, and when", "fees when"], answer: "D",
          explanation: "1. Ask what \"when items come back broken\" does: it tells when the fees are charged.\n2. It's essential, so no comma.\nAnswer: {D}, \"fees when.\"\nWhy the others are wrong:\n{A}: The comma separates the fees from the condition that defines them.\n{B}: A semicolon would leave the \"when\" clause as a fragment.\n{C}: \"And when\" adds a word that breaks the meaning.\nTip: A \"when\" clause at the end of a sentence usually takes no comma.",
        },
        {
          key: "e3-49", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[49] Which choice gives the most specific example of how libraries protect their equipment?",
          choices: ["NO CHANGE", "require borrowers to watch a short safety video", "do various things", "try their best"], answer: "B",
          explanation: "1. Note the goal: the most specific example of how libraries protect equipment.\n2. Requiring a safety video is a concrete step.\nAnswer: {B}, \"require borrowers to watch a short safety video.\"\nWhy the others are wrong:\n{A}: \"Take some steps\" is vague.\n{C}: \"Do various things\" is vague.\n{D}: \"Try their best\" is vague.\nTip: \"Most specific\" means a detail you could picture or check.",
        },
        {
          key: "e3-50", topic: "Organization", skill: "Conclusions", category: POW, difficulty: "medium",
          question: "[50] Which choice most effectively concludes the essay by restating its main argument?",
          choices: [
            "NO CHANGE",
            "Ukuleles are fun to play.",
            "Some libraries are open on Sundays.",
            "Books will always be popular.",
          ],
          answer: "A",
          explanation: "1. Recall the main argument: lending tools fits a library's purpose.\n2. The original connects sharing books to sharing tools.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Ukuleles being fun doesn't restate the argument.\n{C}: Opening hours are off topic.\n{D}: Books' popularity doesn't restate the argument.\nTip: A conclusion that restates the argument should echo the essay's main claim.",
        },
      ]),
    },
  ],
};
