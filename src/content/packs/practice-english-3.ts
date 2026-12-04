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
          explanation: "The past tense of \"burst\" is \"burst.\" \"Bursted\" is not standard English, and \"bursts\" is present tense in a story about 1919.",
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
          explanation: "\"More than two million gallons of molasses\" renames \"contents\" and needs a comma on each side. Leaving out the second comma runs the phrase into the verb \"poured.\"",
        },
        {
          key: "e3-03", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "easy",
          question: "[3] Which choice most clearly emphasizes how dangerous the wave was?",
          choices: ["NO CHANGE", "fairly tall", "larger than usual", "visible from nearby"], answer: "A",
          explanation: "A specific height of about twenty-five feet shows the wave's size and danger. The other choices are vague.",
        },
        {
          key: "e3-04", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[4] ${UNDERLINED}`, choices: ["NO CHANGE", "For example,", "But", "Similarly,"], answer: "C",
          explanation: "The sentence contrasts the harmless image of molasses with its destructive force, so \"But\" fits. \"Therefore\" wrongly suggests the destruction resulted from molasses seeming harmless.",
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
          explanation: "The wave \"swept,\" \"crushed\" and \"trapped\": three past-tense verbs in a parallel list. \"Crushing\" breaks the pattern, and present tense doesn't fit the story.",
        },
        {
          key: "e3-06", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[6] ${UNDERLINED}`, choices: ["NO CHANGE", "and making it", "it made", "which it made"], answer: "A",
          explanation: "\"Making rescue work slow and exhausting\" is a phrase describing the result of the molasses thickening, joined correctly with a comma. \"It made\" creates a comma splice.",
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
          explanation: "The paragraph has just described deaths and injuries. A definition of molasses would break that focus, and understanding the disaster doesn't depend on knowing what molasses is made from.",
        },
        {
          key: "e3-08", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[8] ${UNDERLINED}`, choices: ["NO CHANGE", "found", "have found", "will find"], answer: "B",
          explanation: "The paragraph describes events after 1919 in the past tense (\"asked,\" \"had failed\"), so \"found\" fits.",
        },
        {
          key: "e3-09", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "medium",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "are", "have been", "was"], answer: "D",
          explanation: "The subject is \"company,\" which is singular, so the verb is \"was.\" The plural \"tank\" phrase in between isn't the subject.",
        },
        {
          key: "e3-10", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[10] ${UNDERLINED}`,
          choices: ["NO CHANGE", "helped lead and contribute to", "helped to lead, contributing, to", "helped in leading toward the direction of"], answer: "A",
          explanation: "\"Helped lead to\" says the idea clearly and briefly. The other choices repeat the idea or add awkward words.",
        },
        {
          key: "e3-11", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "medium",
          question: `[11] ${UNDERLINED}`, choices: ["NO CHANGE", "site, most", "site most", "site; and most"], answer: "A",
          explanation: "A semicolon correctly joins two complete sentences. A comma alone creates a comma splice, and no punctuation creates a run-on. A semicolon shouldn't be followed by \"and.\"",
        },
        {
          key: "e3-12", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[12] ${UNDERLINED}`, choices: ["NO CHANGE", "totally swear", "claim", "are like"], answer: "C",
          explanation: "The essay is informative, so the plain word \"claim\" fits its tone. The other choices are casual or slang.",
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
          explanation: "The essay tells the story of the flood and what followed. It never explains how molasses is produced, and it covers much more than the investigation.",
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
          explanation: "\"Mrs. Okafor\" renames \"my manager\" and is set off by a comma before it, so it needs a closing comma too.",
        },
        {
          key: "e3-15", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "Yours", "Your", "You are"], answer: "C",
          explanation: "The job belongs to the narrator, so the possessive \"Your\" is needed. \"You're\" means \"you are.\"",
        },
        {
          key: "e3-16", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "medium",
          question: `[16] ${UNDERLINED}`, choices: ["NO CHANGE", "waved", "who waving", "they waved"], answer: "A",
          explanation: "\"Waving dollar bills\" describes the kids, and the sentence's verb is \"shouted.\" \"Waved\" would create two main verbs with nothing joining them.",
        },
        {
          key: "e3-17", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "easy",
          question: `[17] ${UNDERLINED}`, choices: ["NO CHANGE", "; and", ", and,", "and,"], answer: "A",
          explanation: "In a list of three actions, a comma before \"and\" is correct. A semicolon or an extra comma after \"and\" breaks the list.",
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
          explanation: "The next sentence begins \"She didn't take over,\" which only makes sense after Mrs. Okafor has stepped in to help. The other choices don't show her responding.",
        },
        {
          key: "e3-19", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[19] ${UNDERLINED}`, choices: ["NO CHANGE", "over; instead,", "over instead", "over, instead,"], answer: "B",
          explanation: "\"She didn't take over\" and \"she showed me...\" are both complete sentences, so a comma alone creates a comma splice. A semicolon before \"instead\" joins them correctly.",
        },
        {
          key: "e3-20", topic: "Punctuation", skill: "Apostrophes", category: CSE, difficulty: "medium",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "customer's", "customers", "customers's"], answer: "B",
          explanation: "\"Each\" refers to one customer at a time, so the singular possessive \"customer's\" is needed.",
        },
        {
          key: "e3-21", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[21] ${UNDERLINED}`, choices: ["NO CHANGE", "by myself, alone,", "alone without any help", "alone"], answer: "D",
          explanation: "\"Alone\" already means \"by myself\" and \"without help.\" Using one word avoids the repetition.",
        },
        {
          key: "e3-22", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "teached", "train", "learned"], answer: "C",
          explanation: "You learn something yourself; you train or teach someone else. \"Teached\" is not a word.",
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
          explanation: "\"Flustered\" must describe a person. Only the second choice puts \"he\" right after the modifier. Orders can't be flustered.",
        },
        {
          key: "e3-24", topic: "Punctuation", skill: "Quotation Punctuation", category: CSE, difficulty: "medium",
          question: `[24] ${UNDERLINED}`, choices: ["NO CHANGE", ";", ".", ":"], answer: "A",
          explanation: "When a quotation is followed by a tag like \"I told him,\" a comma goes inside the closing quotation mark. A period would cut the tag off as a fragment.",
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
          explanation: "The narrator repeats Mrs. Okafor's advice to Dev. Realizing she taught more than snack-bar skills ties the story together. The other choices are unrelated details.",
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
          explanation: "The narrator receives Mrs. Okafor's help and advice, then gives the same help and the same words to Dev. Mrs. Okafor specifically doesn't take over.",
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
          explanation: "In a list of three items, commas separate the items, and no comma belongs after \"and.\" A semicolon doesn't belong in a simple list.",
        },
        {
          key: "e3-28", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[28] ${UNDERLINED}`, choices: ["NO CHANGE", "is", "was", "have"], answer: "D",
          explanation: "\"Some\" refers to some octopuses, which is plural, so the verb is \"have.\"",
        },
        {
          key: "e3-29", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[29] ${UNDERLINED}`, choices: ["NO CHANGE", "squeezes", "they squeezed", "to squeeze"], answer: "A",
          explanation: "\"Squeezing through gaps\" describes how they escaped and attaches correctly with a comma. \"They squeezed\" creates a comma splice, and \"squeezes\" doesn't fit the sentence.",
        },
        {
          key: "e3-30", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[30] ${UNDERLINED}`, choices: ["NO CHANGE", "ours. Most", "ours most", "ours, and, most"], answer: "B",
          explanation: "Two complete sentences are joined only by a comma, which is a comma splice. A period separates them correctly.",
        },
        {
          key: "e3-31", topic: "Sentence Structure", skill: "Parallelism", category: CSE, difficulty: "easy",
          question: `[31] ${UNDERLINED}`, choices: ["NO CHANGE", "tasting, touching and move", "taste, touching and moving", "taste, touch and move"], answer: "D",
          explanation: "After \"can,\" all three verbs should take the same base form: \"taste, touch and move.\"",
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
          explanation: "The paragraph is about color-changing skin. Saying octopuses use their skin in remarkable ways introduces that topic.",
        },
        {
          key: "e3-33", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "easy",
          question: "[33] Which choice most clearly emphasizes how quickly an octopus can change color?",
          choices: ["NO CHANGE", "time", "a while", "some way"], answer: "A",
          explanation: "\"Less than a second\" gives a specific, very short time. The other choices say nothing about speed.",
        },
        {
          key: "e3-34", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[34] ${UNDERLINED}`, choices: ["NO CHANGE", "Strangely,", "Similarly,", "For example,"], answer: "B",
          explanation: "It is surprising that an animal that matches its surroundings so well may be colorblind. \"Strangely\" signals that surprise; \"Therefore\" wrongly suggests a cause.",
        },
        {
          key: "e3-35", topic: "Grammar and Usage", skill: "Pronoun Clarity", category: CSE, difficulty: "medium",
          question: `[35] ${UNDERLINED}`, choices: ["NO CHANGE", "it", "one", "these animals"], answer: "D",
          explanation: "\"They\" could refer to scientists or octopuses. \"These animals\" makes clear that octopuses match the colors.",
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
          explanation: "The essay is about octopuses. A passing mention of chameleons adds nothing to that focus. It doesn't explain chromatophores or contradict anything.",
        },
        {
          key: "e3-37", topic: "Sentence Structure", skill: "Fragments", category: CSE, difficulty: "medium",
          question: `[37] ${UNDERLINED}`, choices: ["NO CHANGE", "years, which", "years which,", "years; which"], answer: "B",
          explanation: "\"Which makes their abilities even more remarkable\" can't stand alone. A comma attaches it to the sentence it describes.",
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
          explanation: "The essay covers puzzle solving, escapes, arms that act on their own and camouflage. It doesn't discuss diet, fish or pet care.",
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
          explanation: "The subject is \"libraries\" (a number of libraries), which is plural, so the verb is \"have.\"",
        },
        {
          key: "e3-40", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "easy",
          question: `[40] ${UNDERLINED}`, choices: ["NO CHANGE", "pans; and", "pans, and,", "pans and,"], answer: "A",
          explanation: "Items in a list are separated by commas, and no comma follows \"and.\" A semicolon doesn't belong in this simple list.",
        },
        {
          key: "e3-41", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[41] ${UNDERLINED}`, choices: ["NO CHANGE", "is making", "has made", "make"], answer: "D",
          explanation: "The subject is \"collections,\" which is plural, so the verb is \"make.\" The phrase in quotation marks doesn't change the subject.",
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
          explanation: "Showing that a rarely used drill is expensive to buy sets up the next sentence, that borrowing one costs nothing. The other choices don't involve cost.",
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
          explanation: "\"On the other hand\" interrupts the sentence, so it needs a comma on both sides.",
        },
        {
          key: "e3-44", topic: "Grammar and Usage", skill: "Word Choice", category: CSE, difficulty: "easy",
          question: `[44] ${UNDERLINED}`, choices: ["NO CHANGE", "rather then,", "more then", "rather than"], answer: "D",
          explanation: "\"Than\" is used for comparisons and choices (\"rather than\"). \"Then\" refers to time.",
        },
        {
          key: "e3-45", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[45] ${UNDERLINED}`, choices: ["NO CHANGE", "tossed in the trash, like, forever", "chucked", "gotten rid of somehow"], answer: "A",
          explanation: "\"Thrown away\" is clear and matches the essay's serious tone. The other choices are slang or vague.",
        },
        {
          key: "e3-46", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[46] ${UNDERLINED}`, choices: ["NO CHANGE", "However,", "Similarly,", "For example,"], answer: "B",
          explanation: "The sentence answers the critics' worry, so a contrast word fits. Libraries handling the problem isn't a result of the worry.",
        },
        {
          key: "e3-47", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[47] ${UNDERLINED}`, choices: ["NO CHANGE", "century they", "century. They", "century, and, they"], answer: "C",
          explanation: "Two complete sentences are joined only by a comma, which is a comma splice. A period separates them correctly.",
        },
        {
          key: "e3-48", topic: "Punctuation", skill: "Unnecessary Commas", category: CSE, difficulty: "medium",
          question: `[48] ${UNDERLINED}`, choices: ["NO CHANGE", "fees; when", "fees, and when", "fees when"], answer: "D",
          explanation: "\"When items come back broken\" tells when the fees are charged, so it is essential and takes no comma.",
        },
        {
          key: "e3-49", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[49] Which choice gives the most specific example of how libraries protect their equipment?",
          choices: ["NO CHANGE", "require borrowers to watch a short safety video", "do various things", "try their best"], answer: "B",
          explanation: "A required safety video is a concrete step. The other choices are vague.",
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
          explanation: "The essay argues that lending tools fits a library's purpose. The original sentence connects sharing books to sharing tools. The others are unrelated details.",
        },
      ]),
    },
  ],
};
