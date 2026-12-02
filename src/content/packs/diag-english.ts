import type { Pack, PackQuestion } from "./types";

// Original essays and questions written for ACT Ascend, modeled on the enhanced ACT English section.
// [[n|text]] is underlined portion n; [[n]] marks a spot or the end of the essay.
const POW = "Production of Writing";
const KLA = "Knowledge of Language";
const CSE = "Conventions of Standard English";
const UNDERLINED = "Which choice is best for the underlined portion?";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const diagEnglish: Pack = {
  id: "diag-english",
  title: "English diagnostic",
  subject: "english",
  description: "Three essays and 30 questions on grammar, punctuation, sentence structure, organization and style.",
  passages: [
    {
      key: "e1",
      title: "Mei's Kitchen",
      body: `Every Friday from June to August, my grandmother and I sold dumplings at the night market on Calloway Street. Our stall was nothing more than a folding table, two steamers and a hand-painted sign bearing [[1|it's]] name, "Mei's Kitchen." By six o'clock the line usually stretched past the flower vendor next door.

My job was simple, at least in theory. I took orders, made change and [[2|keeping]] the napkin dispenser full. My grandmother did everything else. She folded each dumpling with three quick pinches, [[3|and her hands moved so fast that]] customers often stopped to watch.[[4]]

The first few weeks, I made mistakes constantly. I gave a man in a blue cap twenty dollars too much in change, and I mixed up two orders so badly that a vegetarian customer bit into pork. Each time, my grandmother [[5|said nothing she simply]] handed me another tray and nodded toward the line.

By July, though, something had shifted. I [[6|could of told]] you which regulars wanted extra chili oil and which ones would ask about the weather in Taipei. A retired teacher named Mr. Okafor [[7|came every week, and he always came on Fridays,]] ordering the same six pork dumplings and a cup of jasmine tea.

[[8|On the last night of the season, my grandmother let me fold a batch on my own.]] My dumplings were lopsided, and one of them burst open in the steamer. She laughed, ate the broken one herself and [[9|carefully pressed into my hands]] the bamboo paddle she had used for forty years.

I still have that paddle. It hangs above my desk now, a reminder that skill is mostly patience, folded over and over again.[[10]]`,
      questions: withType("Personal Narrative", [
        {
          key: "e01", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[1] ${UNDERLINED}`, choices: ["NO CHANGE", "its", "its'", "their"], answer: "B",
          explanation: "The sign bears the stall's name, so you need the possessive pronoun \"its.\" \"It's\" always means \"it is,\" \"its'\" is never correct, and \"their\" is plural while \"stall\" is singular.",
        },
        {
          key: "e02", topic: "Sentence Structure", skill: "Parallel Structure", category: CSE, difficulty: "easy",
          question: `[2] ${UNDERLINED}`, choices: ["NO CHANGE", "kept", "was keeping", "I kept"], answer: "B",
          explanation: "The sentence lists three things the narrator did: \"took,\" \"made\" and the third verb. To stay parallel, the third must also be a simple past verb: \"kept.\" \"Keeping\" and \"was keeping\" break the pattern, and \"I kept\" adds an unneeded subject to the list.",
        },
        {
          key: "e03", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[3] ${UNDERLINED}`, choices: ["NO CHANGE", "her hands moved so fast that", "and her hands moving so fast that", "her hands, they moved so fast that"], answer: "A",
          explanation: "Two independent clauses joined by a comma need a conjunction, and the original has one: \", and her hands moved.\" Choice {B} and Choice {D} drop the \"and,\" which creates a comma splice. Choice {C} leaves the second half without a main verb.",
        },
        {
          key: "e04", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[4] At this point, the writer is considering adding the following sentence:\n\n\"Steamed dumplings are popular in many parts of East Asia, where they are often eaten during holidays.\"\n\nShould the writer make this addition here?",
          choices: [
            "Yes, because it explains why so many customers lined up at the stall.",
            "Yes, because it gives useful background on the food the stall sold.",
            "No, because it contradicts the earlier claim that the stall was small.",
            "No, because it shifts the focus away from the narrator's experience at the stall.",
          ],
          answer: "D",
          explanation: "The paragraph is about the jobs the narrator and grandmother did at the stall. A general fact about dumplings in East Asia drifts away from that focus. It doesn't explain the line ({A}), and it doesn't say anything about the stall's size ({C}).",
        },
        {
          key: "e05", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "easy",
          question: `[5] ${UNDERLINED}`, choices: ["NO CHANGE", "said nothing; she simply", "said nothing, she simply", "said nothing she, simply"], answer: "B",
          explanation: "\"My grandmother said nothing\" and \"she simply handed me another tray\" are both complete sentences. A semicolon can join them. With no punctuation ({A}) it is a run-on, and a comma alone ({C}) is a comma splice.",
        },
        {
          key: "e06", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[6] ${UNDERLINED}`, choices: ["NO CHANGE", "could of been telling", "would of told", "could have told"], answer: "D",
          explanation: "\"Could of\" is a mistake that comes from how \"could've\" sounds when spoken. The correct form is \"could have told.\" Any choice with \"of\" after a helping verb is wrong.",
        },
        {
          key: "e07", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[7] ${UNDERLINED}`, choices: ["NO CHANGE", "came each and every Friday of every week,", "came, every week on Fridays,", "came every week,"], answer: "D",
          explanation: "The essay already says the stall was open only on Fridays, so \"he always came on Fridays\" repeats information. \"Came every week\" says everything needed. Choice {B} is even wordier, and Choice {C} adds commas that break up the verb.",
        },
        {
          key: "e08", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "medium",
          question: "[8] Which choice most effectively introduces the paragraph?",
          choices: [
            "NO CHANGE",
            "The night market closed for the season at the end of August.",
            "My grandmother had learned to make dumplings from her own mother.",
            "The last night of the season was cooler than usual.",
          ],
          answer: "A",
          explanation: "The paragraph describes the narrator's first batch of dumplings and the grandmother's response. Only the original sentence sets that up by saying the grandmother let the narrator fold a batch. The other choices give true-sounding details that don't lead into what follows.",
        },
        {
          key: "e09", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: "[9] Which choice best conveys that the grandmother considered this moment important?",
          choices: ["NO CHANGE", "tossed me", "handed over", "let me borrow"], answer: "A",
          explanation: "\"Carefully pressed into my hands\" shows a deliberate, meaningful gesture. \"Tossed\" is careless, \"handed over\" is flat and neutral, and \"let me borrow\" suggests she wanted the paddle back, which clashes with the narrator still having it.",
        },
        {
          key: "e10", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[10] Suppose the writer's goal had been to write an essay explaining how a small family business earns a profit. Would this essay accomplish that goal?",
          choices: [
            "Yes, because it describes how busy the stall was on Friday nights.",
            "Yes, because it names specific customers who returned each week.",
            "No, because it never explains how the stall's prices were set.",
            "No, because it focuses on the narrator's growth and bond with the grandmother rather than on earning money.",
          ],
          answer: "D",
          explanation: "The essay is about learning patience from the grandmother, not about money. Choice {C} is true but too narrow: the real reason is that profit is never the essay's subject at all.",
        },
      ]),
    },
    {
      key: "e2",
      title: "The Language of Bees",
      body: `About a century ago, the Austrian scientist Karl von Frisch noticed something strange about the honeybees he studied. When a forager returned to the hive after finding food, [[11|it]] did not simply drop off its nectar and leave. Instead, it performed a looping, shaking dance on the honeycomb while other bees crowded around it.

Von Frisch spent years [[12|to decipher]] the movements. He discovered that the most important part of the dance, called the waggle run, is a short straight line during which the bee shakes its body from side to side. [[13|The angle of this run is very interesting to scientists.]] If the bee waggles straight up the comb, the food lies in the direction of the sun; if it waggles to the right of vertical, the food lies to the right of the sun.

The length of the waggle run carries information too. [[14|Longer runs means]] the food is farther away. [[15|However,]] other bees can follow the dancer, learn both the direction and the distance, and fly almost directly to a patch of flowers they have never seen.

[[16|Bees can also see ultraviolet light.]] Some researchers argued that bees simply followed the scent of the flowers on the dancer's body. In later experiments, scientists tricked dancers into signaling the wrong location. The recruits flew to the spot the dance described, even though the food was somewhere else.[[17]]

Von Frisch [[18|shared]] the Nobel Prize in Physiology or Medicine in 1973 for his work. Today, scientists [[19|who study the dance, use]] it to learn which landscapes provide the best food for bees, information that helps farmers and conservationists protect [[20|these important pollinators, which pollinate plants.]]`,
      questions: withType("Informative Essay", [
        {
          key: "e11", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[11] ${UNDERLINED}`, choices: ["NO CHANGE", "they", "you", "one"], answer: "A",
          explanation: "The pronoun refers to \"a forager,\" which is singular, so \"it\" is correct. It also matches \"its nectar\" later in the sentence. \"They\" is plural, and \"you\" and \"one\" don't refer to the bee.",
        },
        {
          key: "e12", topic: "Grammar and Usage", skill: "Idioms", category: CSE, difficulty: "medium",
          question: `[12] ${UNDERLINED}`, choices: ["NO CHANGE", "for deciphering", "deciphering", "and deciphered"], answer: "C",
          explanation: "The standard expression is \"spent [time] doing something,\" so \"spent years deciphering\" is correct. \"Spent years to decipher\" and \"spent years for deciphering\" aren't idiomatic, and \"and deciphered\" changes the meaning.",
        },
        {
          key: "e13", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[13] Which choice most clearly explains how the waggle run communicates direction?",
          choices: [
            "NO CHANGE",
            "The angle of this run matters a great deal.",
            "This run is the part of the dance that other bees notice most.",
            "The angle of this run, measured from straight up, shows the direction of the food relative to the sun.",
          ],
          answer: "D",
          explanation: "The next sentence gives examples (\"straight up\" means toward the sun), so this sentence needs to state the rule those examples illustrate. Only {D} explains that the angle from vertical shows the direction relative to the sun. The other choices are vague.",
        },
        {
          key: "e14", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[14] ${UNDERLINED}`, choices: ["NO CHANGE", "A longer runs mean", "Longer runs mean", "Longer run's mean"], answer: "C",
          explanation: "The subject \"runs\" is plural, so it takes the plural verb \"mean.\" Choice {B} mixes the singular \"a\" with plural \"runs,\" and Choice {D} uses a possessive where no ownership is shown.",
        },
        {
          key: "e15", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "In contrast,", "As a result,", "For instance,"], answer: "C",
          explanation: "Because the dance shows both direction and distance, other bees can find the food. That is cause and effect, so \"As a result\" fits. \"However\" and \"In contrast\" signal a contrast, and \"For instance\" signals an example.",
        },
        {
          key: "e16", topic: "Organization", skill: "Transitions", category: POW, difficulty: "easy",
          question: "[16] Which choice provides the most effective transition to the debate described in this paragraph?",
          choices: [
            "NO CHANGE",
            "Von Frisch taught at a university for many years.",
            "Not every scientist was convinced at first.",
            "People have eaten honey for thousands of years.",
          ],
          answer: "C",
          explanation: "The paragraph describes researchers who doubted the dance and the experiments that tested it. \"Not every scientist was convinced at first\" sets up that disagreement. The other choices are off-topic details.",
        },
        {
          key: "e17", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[17] If the writer deleted the preceding sentence (ending \"the food was somewhere else\"), the paragraph would primarily lose:",
          choices: [
            "a description of how flowers produce scent.",
            "the result that settled the debate in favor of the dance.",
            "an explanation of how the waggle run shows distance.",
            "a detail showing that bees prefer scented food.",
          ],
          answer: "B",
          explanation: "That sentence reports what happened in the experiment: recruits followed the dance, not the scent. Without it, the reader learns about the challenge but never learns how it was answered.",
        },
        {
          key: "e18", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[18] ${UNDERLINED}`, choices: ["NO CHANGE", "shares", "has shared", "will share"], answer: "A",
          explanation: "The sentence describes a completed event in 1973, so the simple past \"shared\" is correct. Present, present perfect and future tenses don't fit a dated past event.",
        },
        {
          key: "e19", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[19] ${UNDERLINED}`, choices: ["NO CHANGE", "who study the dance use", ", who study the dance, use", "who study, the dance use"], answer: "B",
          explanation: "\"Who study the dance\" tells which scientists, so it is essential and takes no commas. A single comma between the subject (\"scientists\") and its verb (\"use\") is never correct. Choice {C} treats the clause as extra information, but the sentence needs it.",
        },
        {
          key: "e20", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "medium",
          question: `[20] ${UNDERLINED}`,
          choices: ["NO CHANGE", "these pollinators, which are important and pollinate.", "these important pollinators who are pollinating.", "these important pollinators."],
          answer: "D",
          explanation: "A pollinator is by definition something that pollinates plants, so \"which pollinate plants\" is redundant. \"These important pollinators\" says it all in the fewest words.",
        },
      ]),
    },
    {
      key: "e3",
      title: "Borrow the Drill",
      body: `Most garages hold a small museum of tools that rarely leave the shelf[[21|; a]] ladder that comes out twice a year, a tile saw bought for one bathroom, a post-hole digger used for a single fence. Multiply that garage by every house on the street, and the waste becomes hard to ignore.

A tool library offers a [[22|simple]] solution. Like a book library, it lends items to members for free or for a small yearly fee. Members borrow what they need and return it when the job is done. [[23|Opened in 2019, neighbors in my town have borrowed more than four thousand tools from our library.]]

[1] The benefits go beyond saving money. [2] Last spring, a retired carpenter showed a group of teenagers how to fix a wobbly chair, and several of them came back the next week to repair their own furniture. [3] When neighbors share, fewer tools need to be manufactured, shipped and eventually thrown away. [4] Volunteers at our library also teach free workshops on basic repairs.[[24]]

Critics [[25|argues]] that tool libraries are hard to run. Tools break, borrowers forget to return them, and someone has to keep track of it all. These concerns are real, [[26|so]] they are not unique. Public book libraries solved the same problems long ago with due dates, sign-out cards and dedicated staff. [[27|Our library uses a free online catalog, which lets members reserve a tool from home and shows volunteers exactly who has it.]]

Every town already shares roads, parks and books. [[28|Adding tools to that list is, like, a no-brainer.]] Our town council should fund a tool library [[29|next year, it]] would cost less than repaving a single block.[[30]]`,
      questions: withType("Persuasive Essay", [
        {
          key: "e21", topic: "Punctuation", skill: "Colons", category: CSE, difficulty: "medium",
          question: `[21] ${UNDERLINED}`, choices: ["NO CHANGE", ". A", ": a", ", and a"], answer: "C",
          explanation: "A colon can introduce a list that explains what came before it: the tools that rarely leave the shelf. A semicolon needs a complete sentence on both sides, and a period would leave the list as a fragment.",
        },
        {
          key: "e22", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "simplistic", "simpleminded", "simplified"], answer: "A",
          explanation: "The writer is praising the idea, so \"simple\" (easy and straightforward) fits. \"Simplistic\" and \"simpleminded\" are insults that mean too simple, which undercuts the argument. \"Simplified\" means made simpler from something more complex.",
        },
        {
          key: "e23", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "hard",
          question: `[23] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "Opened in 2019, our town's tool library has lent neighbors more than four thousand tools.",
            "Neighbors in my town, opened in 2019, have borrowed more than four thousand tools.",
            "Opening in 2019, more than four thousand tools have been borrowed by neighbors.",
          ],
          answer: "B",
          explanation: "\"Opened in 2019\" must sit right next to the thing that opened: the library. In {A} and {C} it describes the neighbors, and in {D} it describes the tools. Only {B} places the library right after the modifier.",
        },
        {
          key: "e24", topic: "Organization", skill: "Sentence Order", category: POW, difficulty: "hard",
          question: "[24] For the sake of logic and cohesion, Sentence 2 of this paragraph should be placed:",
          choices: ["where it is now.", "after Sentence 3.", "after Sentence 4.", "before Sentence 1."], answer: "C",
          explanation: "Sentence 2 describes a carpenter teaching teenagers, which is an example of the workshops mentioned in Sentence 4. It belongs right after Sentence 4. Where it is now, it interrupts the link between saving money and the environmental benefit in Sentence 3.",
        },
        {
          key: "e25", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[25] ${UNDERLINED}`, choices: ["NO CHANGE", "is arguing", "argue", "has argued"], answer: "C",
          explanation: "\"Critics\" is plural, so it needs the plural verb \"argue.\" \"Argues,\" \"is arguing\" and \"has argued\" are all singular forms.",
        },
        {
          key: "e26", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[26] ${UNDERLINED}`, choices: ["NO CHANGE", "but", "because", "since"], answer: "B",
          explanation: "The writer admits the concerns are real and then pushes back: they've been solved before. That is a contrast, so \"but\" fits. \"So,\" \"because\" and \"since\" all signal cause and effect, which makes no sense here.",
        },
        {
          key: "e27", topic: "Rhetorical Skills", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[27] The writer wants to add a detail showing how a tool library can solve the tracking problem mentioned earlier in this paragraph. Which choice best accomplishes this goal?",
          choices: [
            "NO CHANGE",
            "Our library is open on Saturdays from nine to noon.",
            "Our library's most popular tool is a pressure washer.",
            "Our library was started by a group of neighbors.",
          ],
          answer: "A",
          explanation: "The paragraph raised the concern that \"someone has to keep track of it all.\" Only the online catalog, which shows who has each tool, answers that concern. The other details are true-sounding but unrelated.",
        },
        {
          key: "e28", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[28] ${UNDERLINED}`,
          choices: [
            "NO CHANGE",
            "Adding tools to that list is totally obvious, duh.",
            "Adding tools to that list is, honestly, super easy, you know.",
            "Adding tools to that list is a natural next step.",
          ],
          answer: "D",
          explanation: "The essay uses a clear, serious tone. Slang like \"like,\" \"no-brainer,\" \"duh\" and \"you know\" doesn't match it. \"A natural next step\" makes the same point in a fitting style.",
        },
        {
          key: "e29", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[29] ${UNDERLINED}`, choices: ["NO CHANGE", "next year, which it", "next year because it", "next year it"], answer: "C",
          explanation: "The original joins two complete sentences with only a comma, which is a comma splice. \"Because\" turns the second part into a reason and fixes the error. Choice {D} has no punctuation at all, and {B} is ungrammatical.",
        },
        {
          key: "e30", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[30] Suppose the writer's purpose had been to persuade readers that their town should support a tool library. Would this essay accomplish that purpose?",
          choices: [
            "Yes, because it presents several benefits, answers a common objection and ends with a specific call to action.",
            "Yes, because it describes the history of public book libraries in detail.",
            "No, because it focuses mostly on one carpenter's repair workshop.",
            "No, because it admits that tool libraries can be hard to run.",
          ],
          answer: "A",
          explanation: "The essay gives reasons (money, waste, skills), answers the critics and asks the council to act. Admitting a weakness ({D}) actually strengthens an argument when the writer answers it, as this one does.",
        },
      ]),
    },
  ],
};
