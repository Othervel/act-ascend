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
          explanation: "1. Find what the pronoun refers to: the sign bears the name of the stall. The stall owns the name, so you need a possessive.\n2. Test \"it's\" by expanding it: \"bearing it is name\" makes no sense, so \"it's\" is wrong here.\n3. The possessive of \"it\" is \"its,\" with no apostrophe, just like \"his\" and \"hers.\"\nAnswer: {B}, \"its.\"\nWhy the others are wrong:\n{A}: \"It's\" always means \"it is\" or \"it has.\"\n{C}: \"Its'\" is never correct in English.\n{D}: \"Their\" is plural, but \"stall\" is singular.\nTip: Whenever you see \"it's,\" read it aloud as \"it is.\" If the sentence breaks, you need \"its.\"",
        },
        {
          key: "e02", topic: "Sentence Structure", skill: "Parallel Structure", category: CSE, difficulty: "easy",
          question: `[2] ${UNDERLINED}`, choices: ["NO CHANGE", "kept", "was keeping", "I kept"], answer: "B",
          explanation: "1. Notice the list: the narrator \"took orders, made change and ___ the napkin dispenser full.\"\n2. Items in a list must have the same form. The first two are simple past verbs: \"took,\" \"made.\"\n3. So the third must also be a simple past verb: \"kept.\"\nAnswer: {B}, \"kept.\"\nWhy the others are wrong:\n{A}: \"Keeping\" is an -ing form, so it breaks the pattern of \"took\" and \"made.\"\n{C}: \"Was keeping\" is a different tense and breaks the pattern too.\n{D}: \"I kept\" repeats the subject \"I,\" which already starts the list.\nTip: For any list, read each item right after the subject: \"I took,\" \"I made,\" \"I kept.\" Every item should fit that frame.",
        },
        {
          key: "e03", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[3] ${UNDERLINED}`, choices: ["NO CHANGE", "her hands moved so fast that", "and her hands moving so fast that", "her hands, they moved so fast that"], answer: "A",
          explanation: "1. Split the sentence at the comma. \"She folded each dumpling with three quick pinches\" is a complete sentence. \"Her hands moved so fast that customers often stopped to watch\" is also complete.\n2. Two complete sentences can be joined by a comma only if a FANBOYS conjunction (for, and, nor, but, or, yet, so) follows the comma.\n3. The original has \", and,\" so it is already correct.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Dropping \"and\" leaves two sentences joined by only a comma: a comma splice.\n{C}: \"Moving\" is not a main verb, so the second half is no longer a sentence and \"and\" has nothing to join.\n{D}: \"Her hands, they moved\" adds a needless pronoun and still creates a comma splice.\nTip: Comma plus FANBOYS joins two sentences. Comma alone does not.",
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
          explanation: "1. Identify the paragraph's focus: what the narrator and the grandmother each did at the stall.\n2. Read the proposed sentence: a general fact about dumplings across East Asia.\n3. Ask whether it serves that focus. It doesn't: it steps away from this family and this stall.\n4. Since the answer is No, pick the No choice with the right reason.\nAnswer: {D}, No, because it shifts the focus away from the narrator's experience at the stall.\nWhy the others are wrong:\n{A}: The sentence says nothing about this stall's line or its customers.\n{B}: The information is background on dumplings in general, not on this stall, so it distracts more than it helps.\n{C}: It is No, but the reason is wrong. Nothing in the sentence contradicts the stall being small.\nTip: For add-or-delete questions, decide Yes or No first, then check the reason. Half the choices usually fall away after the first step.",
        },
        {
          key: "e05", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "easy",
          question: `[5] ${UNDERLINED}`, choices: ["NO CHANGE", "said nothing; she simply", "said nothing, she simply", "said nothing she, simply"], answer: "B",
          explanation: "1. Split the underlined part: \"My grandmother said nothing\" is a complete sentence, and \"she simply handed me another tray\" is also complete.\n2. Two complete sentences need a period, a semicolon, or a comma plus FANBOYS between them.\n3. Only {B} uses one of those: a semicolon.\nAnswer: {B}, \"said nothing; she simply.\"\nWhy the others are wrong:\n{A}: With no punctuation, the two sentences run together: a run-on.\n{C}: A comma alone between two sentences is a comma splice.\n{D}: The comma lands in the wrong place, and the two sentences are still fused.\nTip: A semicolon works exactly like a period. If you could put a period there, you can put a semicolon there.",
        },
        {
          key: "e06", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[6] ${UNDERLINED}`, choices: ["NO CHANGE", "could of been telling", "would of told", "could have told"], answer: "D",
          explanation: "1. Spot the helping verb: \"could.\"\n2. A helping verb like could, would, should, might or must is followed by \"have,\" never \"of.\"\n3. \"Could've\" sounds like \"could of,\" which is where the mistake comes from. The written form is \"could have told.\"\nAnswer: {D}, \"could have told.\"\nWhy the others are wrong:\n{A}: \"Could of\" is never correct.\n{B}: \"Could of\" again, and \"been telling\" adds needless words.\n{C}: \"Would of\" is the same mistake with a different helping verb.\nTip: On the ACT, \"of\" right after could, would, should or might is always wrong. Cross out every such choice at once.",
        },
        {
          key: "e07", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[7] ${UNDERLINED}`, choices: ["NO CHANGE", "came each and every Friday of every week,", "came, every week on Fridays,", "came every week,"], answer: "D",
          explanation: "1. Look for repeated information: the essay already said the stall was open only on Fridays.\n2. So \"he always came on Fridays\" repeats what readers know.\n3. Keep only the new idea: he came every week.\nAnswer: {D}, \"came every week,\"\nWhy the others are wrong:\n{A}: \"Every week\" and \"always came on Fridays\" say the same thing twice.\n{B}: \"Each and every Friday of every week\" is even more repetitive.\n{C}: The commas split up \"came\" and its timing, and \"on Fridays\" is still redundant.\nTip: When the choices say the same thing in different lengths, the shortest one that keeps the meaning and grammar is usually right.",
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
          explanation: "1. Read the paragraph first: the narrator's first batch is lopsided, and the grandmother laughs and hands over her paddle.\n2. A good opening sentence sets up exactly that: the narrator folding dumplings alone.\n3. The original says the grandmother let the narrator fold a batch on their own. It leads straight into what follows.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: When the market closed is a detail, not the event the paragraph describes.\n{C}: The grandmother's own training is background that the paragraph never mentions.\n{D}: The weather has nothing to do with the dumplings or the paddle.\nTip: For \"introduce the paragraph\" questions, read the whole paragraph first, then pick the choice that names its main event.",
        },
        {
          key: "e09", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: "[9] Which choice best conveys that the grandmother considered this moment important?",
          choices: ["NO CHANGE", "tossed me", "handed over", "let me borrow"], answer: "A",
          explanation: "1. Note what the question asks for: a phrase showing the grandmother thought the moment was important.\n2. Look for a choice with care and weight in it. \"Carefully pressed into my hands\" is slow and deliberate.\n3. The ending supports this: the narrator still keeps the paddle as a meaningful reminder.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Tossed\" sounds careless, the opposite of important.\n{C}: \"Handed over\" is neutral. It shows no special meaning.\n{D}: \"Let me borrow\" means she wanted it back, which clashes with the narrator still having it.\nTip: When a question asks for a specific feeling or effect, choose the words that show it most strongly, not the ones that are merely correct.",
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
          explanation: "1. Restate the goal: an essay explaining how a small family business earns a profit.\n2. Summarize what the essay actually is: a memory about learning patience from a grandmother.\n3. Money and profit never come up, so the answer is No.\n4. Choose the No reason that names what the essay really focuses on.\nAnswer: {D}, No, because it focuses on the narrator's growth and bond with the grandmother rather than on earning money.\nWhy the others are wrong:\n{A}: A busy stall doesn't explain how it makes a profit.\n{B}: Naming regular customers says nothing about profit.\n{C}: It's true that prices never come up, but that is only one detail. The real reason is that the whole essay is about something else.\nTip: For \"did the essay meet this goal\" questions, sum up the essay in one sentence first. The right reason usually matches that summary.",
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
          explanation: "1. Find what the pronoun refers to: \"a forager.\"\n2. \"A forager\" is one bee, so it needs a singular pronoun.\n3. Check the rest of the sentence: \"its nectar\" already uses \"it,\" so \"it\" stays consistent.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"They\" is plural, but there is only one forager.\n{C}: \"You\" refers to the reader, not the bee.\n{D}: \"One\" is a general pronoun for any person, not this specific bee.\nTip: Draw an arrow from the pronoun back to its noun. Singular noun, singular pronoun.",
        },
        {
          key: "e12", topic: "Grammar and Usage", skill: "Idioms", category: CSE, difficulty: "medium",
          question: `[12] ${UNDERLINED}`, choices: ["NO CHANGE", "for deciphering", "deciphering", "and deciphered"], answer: "C",
          explanation: "1. Notice the expression \"spent years ___.\"\n2. In standard English, you spend time doing something: \"spent years deciphering.\"\n3. Plug it in: \"Von Frisch spent years deciphering the movements.\" That sounds natural.\nAnswer: {C}, \"deciphering.\"\nWhy the others are wrong:\n{A}: \"Spent years to decipher\" is not standard usage.\n{B}: \"Spent years for deciphering\" is not standard usage either.\n{D}: \"And deciphered\" makes it two separate actions, so \"spent years\" no longer says what he spent them on.\nTip: Idiom questions test fixed pairings. Say each choice in the sentence quietly and trust the one that sounds like normal speech.",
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
          explanation: "1. Note what the question asks for: a sentence that explains how the run shows direction.\n2. Read the next sentence: it gives examples (\"straight up\" means toward the sun).\n3. So this sentence must state the rule behind those examples: the angle from straight up shows the direction compared with the sun.\nAnswer: {D}, the angle measured from straight up shows the direction of the food relative to the sun.\nWhy the others are wrong:\n{A}: \"Very interesting to scientists\" doesn't explain anything.\n{B}: \"Matters a great deal\" is just as vague.\n{C}: Which part bees notice most is a different point. It never mentions direction.\nTip: When the question says \"most clearly explains,\" pick the most specific choice. Vague words like \"interesting\" and \"matters\" are warning signs.",
        },
        {
          key: "e14", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[14] ${UNDERLINED}`, choices: ["NO CHANGE", "A longer runs mean", "Longer runs mean", "Longer run's mean"], answer: "C",
          explanation: "1. Find the subject: \"runs.\" It is plural.\n2. A plural subject takes a plural verb: \"runs mean,\" not \"runs means.\"\n3. Remember the trick: a plural verb has no -s (\"they mean\"), and a singular verb has an -s (\"it means\").\nAnswer: {C}, \"Longer runs mean.\"\nWhy the others are wrong:\n{A}: \"Runs means\" pairs a plural subject with a singular verb.\n{B}: \"A longer runs\" puts the singular \"a\" before a plural noun.\n{D}: \"Run's\" is a possessive, but nothing belongs to the run here.\nTip: Cover the verb and ask: is the subject one thing or many? Then pick the verb that matches.",
        },
        {
          key: "e15", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "In contrast,", "As a result,", "For instance,"], answer: "C",
          explanation: "1. Read what comes before: the dance tells the distance and the direction.\n2. Read what comes after: other bees fly almost directly to the flowers.\n3. Decide how they connect. The second happens because of the first, so you need a cause-and-effect transition.\nAnswer: {C}, \"As a result,\"\nWhy the others are wrong:\n{A}: \"However\" signals a contrast, but nothing is being contrasted.\n{B}: \"In contrast\" also signals a contrast.\n{D}: \"For instance\" introduces an example, but this sentence is a result.\nTip: For transitions, cover the choices, name the relationship yourself (contrast, cause, example, addition), then find the word that matches.",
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
          explanation: "1. Read the rest of the paragraph: some researchers doubted the dance, and experiments tested it.\n2. So the first sentence should introduce that disagreement.\n3. \"Not every scientist was convinced at first\" sets up the debate directly.\nAnswer: {C}, \"Not every scientist was convinced at first.\"\nWhy the others are wrong:\n{A}: Ultraviolet vision is a true-sounding fact, but it has nothing to do with the debate.\n{B}: Von Frisch's teaching career is off topic.\n{D}: The history of eating honey is off topic.\nTip: A transition sentence must point toward what comes next. Read the next two sentences before you choose.",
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
          explanation: "1. Find the role of the deleted sentence: it tells what happened in the experiment. The recruits followed the dance, not the food's scent.\n2. That result answers the doubters' scent theory from earlier in the paragraph.\n3. Without it, the reader hears about the challenge but never learns how it ended.\nAnswer: {B}, the result that settled the debate in favor of the dance.\nWhy the others are wrong:\n{A}: The sentence never explains how flowers make scent.\n{C}: Distance was explained in the paragraph before. This sentence is about direction.\n{D}: The sentence shows bees ignore the scent, which is close to the opposite of this choice.\nTip: For \"what would be lost\" questions, say the sentence's job in a few words (here, \"gives the result\"), then match it.",
        },
        {
          key: "e18", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[18] ${UNDERLINED}`, choices: ["NO CHANGE", "shares", "has shared", "will share"], answer: "A",
          explanation: "1. Look for a time clue: \"in 1973.\"\n2. An event at a specific past date takes the simple past tense.\n3. \"Shared\" is the simple past, so the original works.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Shares\" is present tense, but 1973 is in the past.\n{C}: \"Has shared\" is used for a past without a specific time. A date calls for simple past.\n{D}: \"Will share\" is future tense.\nTip: Always scan the sentence for a date or time word. It decides the tense for you.",
        },
        {
          key: "e19", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[19] ${UNDERLINED}`, choices: ["NO CHANGE", "who study the dance use", ", who study the dance, use", "who study, the dance use"], answer: "B",
          explanation: "1. Find the subject and verb: \"scientists ... use.\"\n2. Ask whether \"who study the dance\" is essential: it tells which scientists, so it is needed and takes no commas.\n3. Remove the comma before \"use.\" A single comma should never separate a subject from its verb.\nAnswer: {B}, \"who study the dance use.\"\nWhy the others are wrong:\n{A}: The comma cuts the subject off from its verb \"use.\"\n{C}: The commas treat the clause as optional, but the sentence means the scientists who study the dance, not all scientists.\n{D}: The comma splits \"study\" from its object, \"the dance.\"\nTip: Try deleting the phrase. If the sentence's meaning changes, the phrase is essential and gets no commas.",
        },
        {
          key: "e20", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "medium",
          question: `[20] ${UNDERLINED}`,
          choices: ["NO CHANGE", "these pollinators, which are important and pollinate.", "these important pollinators who are pollinating.", "these important pollinators."],
          answer: "D",
          explanation: "1. Notice the meaning of \"pollinators\": things that pollinate plants.\n2. So \"which pollinate plants\" repeats what the word already says.\n3. Cut the repeat and keep \"these important pollinators.\"\nAnswer: {D}, \"these important pollinators.\"\nWhy the others are wrong:\n{A}: \"Which pollinate plants\" is redundant.\n{B}: \"Which are important and pollinate\" is redundant and also awkward.\n{C}: \"Who are pollinating\" is redundant, and \"who\" is for people, not bees.\nTip: Ask whether any word or phrase repeats an idea already in the sentence. If so, cut it.",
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
          explanation: "1. Read what comes before: \"Most garages hold a small museum of tools that rarely leave the shelf.\" That is a complete sentence.\n2. Read what comes after: a list of examples (a ladder, a tile saw, a post-hole digger). It is not a sentence.\n3. A colon introduces a list or explanation after a complete sentence. That's exactly this situation.\nAnswer: {C}, \": a.\"\nWhy the others are wrong:\n{A}: A semicolon needs a complete sentence on both sides, but the list is not a sentence.\n{B}: A period would leave the list standing alone as a fragment.\n{D}: \", and\" would join the list as if it were a second sentence, but it has no verb.\nTip: A colon means \"here's what I mean.\" The part before it must be a complete sentence.",
        },
        {
          key: "e22", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "simplistic", "simpleminded", "simplified"], answer: "A",
          explanation: "1. Figure out the writer's attitude: they like tool libraries and are praising the idea.\n2. You need a positive word meaning easy and straightforward: \"simple.\"\n3. Check the near-synonyms: some of them sound similar but are negative.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Simplistic\" means too simple in a bad way, which insults the idea.\n{C}: \"Simpleminded\" means foolish, also an insult.\n{D}: \"Simplified\" means made simpler from something more complicated, which isn't the point.\nTip: In word-choice questions, look for words that sound alike but carry a different tone. The ACT loves near-synonyms with a negative edge.",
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
          explanation: "1. Identify the opening modifier: \"Opened in 2019.\" It describes whatever opened.\n2. The thing that opened is the library, so \"library\" must come right after the comma.\n3. Check each choice for what follows the comma. Only {B} puts the library there.\nAnswer: {B}, \"Opened in 2019, our town's tool library has lent neighbors more than four thousand tools.\"\nWhy the others are wrong:\n{A}: It says the neighbors opened in 2019.\n{C}: The modifier now describes \"neighbors in my town.\"\n{D}: It says the tools opened in 2019.\nTip: For a sentence that starts with a descriptive phrase and a comma, ask \"who or what did this?\" The subject right after the comma must be the answer.",
        },
        {
          key: "e24", topic: "Organization", skill: "Sentence Order", category: POW, difficulty: "hard",
          question: "[24] For the sake of logic and cohesion, Sentence 2 of this paragraph should be placed:",
          choices: ["where it is now.", "after Sentence 3.", "after Sentence 4.", "before Sentence 1."], answer: "C",
          explanation: "1. Find what Sentence 2 is about: a carpenter teaching teenagers to fix a chair.\n2. Look for the sentence it gives an example of: Sentence 4 mentions free repair workshops.\n3. An example belongs right after the idea it illustrates, so move Sentence 2 after Sentence 4.\n4. Check the new order: 1 (more than money), 3 (less waste), 4 (workshops), 2 (example of a workshop). It flows.\nAnswer: {C}, after Sentence 4.\nWhy the others are wrong:\n{A}: Where it is now, it shows up before workshops are mentioned and breaks the link between Sentences 1 and 3.\n{B}: After Sentence 3, it still comes before the workshops it describes.\n{D}: Before Sentence 1, it would open the paragraph with an example before the main idea.\nTip: For sentence order, look for pointer words (\"these,\" \"also,\" \"workshops\") that tie one sentence to another.",
        },
        {
          key: "e25", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[25] ${UNDERLINED}`, choices: ["NO CHANGE", "is arguing", "argue", "has argued"], answer: "C",
          explanation: "1. Find the subject: \"Critics.\" It is plural.\n2. A plural subject needs a plural verb: \"critics argue.\"\n3. Every other choice is a singular form.\nAnswer: {C}, \"argue.\"\nWhy the others are wrong:\n{A}: \"Argues\" is singular (\"one critic argues\").\n{B}: \"Is arguing\" is singular.\n{D}: \"Has argued\" is singular.\nTip: Replace the subject with \"they\" or \"it.\" \"They argue\" sounds right, so the subject is plural.",
        },
        {
          key: "e26", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[26] ${UNDERLINED}`, choices: ["NO CHANGE", "but", "because", "since"], answer: "B",
          explanation: "1. Read both sides: \"These concerns are real\" and \"they are not unique.\"\n2. The writer admits a point, then pushes back. That is a contrast.\n3. \"But\" is the contrast word.\nAnswer: {B}, \"but.\"\nWhy the others are wrong:\n{A}: \"So\" means the second idea results from the first, which it doesn't.\n{C}: \"Because\" makes the first idea a result of the second, which makes no sense.\n{D}: \"Since\" also signals cause and effect.\nTip: \"Admit, then push back\" almost always needs a contrast word: but, yet, although or however.",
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
          explanation: "1. Find the problem the detail must solve: earlier, \"someone has to keep track of it all.\"\n2. Look for a choice about tracking tools.\n3. The online catalog shows volunteers exactly who has each tool, so it solves the tracking problem.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Opening hours don't help track tools.\n{C}: The most popular tool is unrelated to tracking.\n{D}: Who started the library is unrelated to tracking.\nTip: When the question states a goal, underline its key word (\"tracking\") and look for the choice that addresses it directly.",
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
          explanation: "1. Notice the essay's tone: clear, serious and persuasive, written for a town council.\n2. Spot the slang in the original: \"like\" and \"no-brainer.\"\n3. Choose the version that makes the same point in a formal voice: \"a natural next step.\"\nAnswer: {D}, \"Adding tools to that list is a natural next step.\"\nWhy the others are wrong:\n{A}: \"Like\" and \"no-brainer\" are casual slang.\n{B}: \"Totally obvious, duh\" is even more casual and a little rude.\n{C}: \"Honestly,\" \"super easy\" and \"you know\" are casual filler.\nTip: Keep the style consistent with the rest of the essay. On the ACT, slang is almost never the right answer.",
        },
        {
          key: "e29", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[29] ${UNDERLINED}`, choices: ["NO CHANGE", "next year, which it", "next year because it", "next year it"], answer: "C",
          explanation: "1. Split the sentence at the comma: \"Our town council should fund a tool library next year\" is complete, and \"it would cost less than repaving a single block\" is complete.\n2. A comma alone between two complete sentences is a comma splice, so the original is wrong.\n3. \"Because\" turns the second part into a reason attached to the first, which fixes the error.\nAnswer: {C}, \"next year because it.\"\nWhy the others are wrong:\n{A}: A comma splice: two sentences joined by only a comma.\n{B}: \"Which it would cost\" is ungrammatical: \"which\" and \"it\" both try to be the subject.\n{D}: With no punctuation, the two sentences run together.\nTip: Fix a comma splice with a period, a semicolon, a comma plus FANBOYS, or a word like \"because\" that makes one part depend on the other.",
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
          explanation: "1. Restate the purpose: persuade the town to support a tool library.\n2. Check what the essay does: gives benefits (money, waste, skills), answers critics, and ends by asking the council to fund one.\n3. That is a full persuasive argument, so the answer is Yes.\n4. Pick the Yes reason that sums up the whole essay.\nAnswer: {A}, Yes, because it presents several benefits, answers a common objection and ends with a specific call to action.\nWhy the others are wrong:\n{B}: The essay mentions book libraries briefly. It never gives their history in detail.\n{C}: The carpenter is one example in one paragraph, not the main focus.\n{D}: Admitting a weakness and then answering it makes an argument stronger, not weaker.\nTip: A persuasive essay usually has reasons, an answer to the other side, and a call to action. Check for all three.",
        },
      ]),
    },
  ],
};
