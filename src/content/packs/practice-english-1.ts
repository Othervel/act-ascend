import type { Pack, PackQuestion } from "./types";

// Original essays and questions written for ACT Ascend in the style of the enhanced ACT English section.
const POW = "Production of Writing";
const KLA = "Knowledge of Language";
const CSE = "Conventions of Standard English";
const UNDERLINED = "Which choice is best for the underlined portion?";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceEnglish1: Pack = {
  id: "practice-english-1",
  title: "English practice set 1",
  subject: "english",
  description: "Two essays and 25 questions on grammar, punctuation, sentence structure, organization and style.",
  passages: [
    {
      key: "pe1",
      title: "The Library on Wheels",
      body: `Long before audiobooks and e-readers, people in rural America [[1|had a small, limited number of few ways]] to get books. Public libraries were mostly in towns and cities, and a farm family living twenty miles away [[2|might of]] waited months for something new to read.

In 1905, a librarian in Washington County, Maryland, decided to bring the books to the readers. Mary Lemist Titcomb [[3|loaded]] a horse-drawn wagon with shelves of books and sent it along the county's dirt roads. The wagon stopped at farmhouses, general stores and crossroads, where families could borrow books and return them on the next visit.[[4]]

The idea spread. Over the following decades, many places [[5|launched book wagons of their own, and by the 1930s]] motorized "bookmobiles" were carrying thousands of volumes to remote towns. [[6|Some]] drove deep into the mountains of eastern Kentucky, where librarians on horseback carried books even farther, to homes the trucks could not reach.

[[7|Bookmobiles were usually painted bright colors.]] They carried newspapers, farming pamphlets and children's picture books. For many families, the bookmobile's arrival was a social event[[8|; neighbors gathered]] around it to trade news while they chose their books.

Today, bookmobiles still [[9|serves]] communities that have no library building nearby. Many now carry laptops and wireless hotspots[[10|, some]] stop at schools, nursing homes and parks. [[11|For example,]] the basic idea has not changed since Titcomb's wagon: if people cannot get to the library, the library can go to them.[[12]][[13]]`,
      questions: withType("Informative Essay", [
        {
          key: "pe01", topic: "Rhetorical Skills", skill: "Concision", category: KLA, difficulty: "easy",
          question: `[1] ${UNDERLINED}`, choices: ["NO CHANGE", "had few ways", "had a limited few number of ways", "had, in number, few ways"], answer: "B",
          explanation: "1. Look for words that mean the same thing: \"small,\" \"limited\" and \"few\" all describe a small amount.\n2. Saying the same idea three times is redundant, so keep just one word.\n3. \"Had few ways\" keeps the full meaning in the fewest words.\nAnswer: {B}, \"had few ways.\"\nWhy the others are wrong:\n{A}: \"Small,\" \"limited\" and \"few\" say the same thing three times.\n{C}: \"Limited few number\" is still redundant and awkward.\n{D}: \"In number\" adds nothing, and the commas break up the sentence.\nTip: On concision questions, the shortest choice is right whenever it's grammatical and keeps the meaning.",
        },
        {
          key: "pe02", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[2] ${UNDERLINED}`, choices: ["NO CHANGE", "might has", "might have", "might having"], answer: "C",
          explanation: "1. Find the helping verb: \"might.\"\n2. After might, could, would or should, the next word is \"have,\" never \"of.\"\n3. \"Might have waited\" is correct. \"Might of\" comes from how \"might've\" sounds.\nAnswer: {C}, \"might have.\"\nWhy the others are wrong:\n{A}: \"Might of\" is never correct.\n{B}: After a helping verb, the verb stays in its base form: \"have,\" not \"has.\"\n{D}: \"Might having\" isn't a verb form English uses.\nTip: If you see \"of\" right after a helping verb, it's wrong. Replace it with \"have.\"",
        },
        {
          key: "pe03", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[3] ${UNDERLINED}`, choices: ["NO CHANGE", "loads", "has loaded", "will load"], answer: "A",
          explanation: "1. Look for a time clue: the sentence before says \"In 1905.\"\n2. Check nearby verbs: \"sent\" in the same sentence is past tense.\n3. \"Loaded\" is past tense too, so it matches.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Loads\" is present tense, but this happened in 1905.\n{C}: \"Has loaded\" is used for a past without a specific time. A dated event uses simple past.\n{D}: \"Will load\" is future tense.\nTip: Match the tense to the other verbs in the sentence and to any date given.",
        },
        {
          key: "pe04", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[4] If the writer deleted the preceding sentence (beginning \"The wagon stopped\"), the paragraph would primarily lose:",
          choices: [
            "an explanation of why Titcomb became a librarian.",
            "a description of what the wagon looked like.",
            "evidence that the idea later spread to other states.",
            "details about how the wagon service actually worked for families.",
          ],
          answer: "D",
          explanation: "1. Read the sentence's content: the wagon stopped at farmhouses, stores and crossroads, and families borrowed and returned books.\n2. Name its job: it explains how the service worked for the people using it.\n3. Match that to the choices.\nAnswer: {D}, details about how the wagon service actually worked for families.\nWhy the others are wrong:\n{A}: The sentence never mentions Titcomb's career.\n{B}: It says where the wagon stopped, not what it looked like.\n{C}: The spread to other places comes in the next paragraph.\nTip: For \"what would be lost\" questions, sum up the sentence in a few words, then match.",
        },
        {
          key: "pe05", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[5] ${UNDERLINED}`,
          choices: ["NO CHANGE", "launched book wagons of their own by the 1930s", "launched book wagons of their own; and by the 1930s", "launched book wagons of there own, and by the 1930s"],
          answer: "A",
          explanation: "1. Split the sentence at \"and\": \"many places launched book wagons of their own\" is a complete sentence, and \"by the 1930s motorized bookmobiles were carrying...\" is also complete.\n2. Two complete sentences joined by \"and\" need a comma before the \"and.\"\n3. The original has that comma and uses the correct possessive \"their.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: Without the comma and \"and,\" nothing separates the two complete sentences, so it's a run-on.\n{C}: A semicolon should not come before \"and\" here. Use a comma or a semicolon alone, not both.\n{D}: \"There\" is a place word. The possessive is \"their.\"\nTip: Their (belongs to them), there (a place), they're (they are). Check every one you see.",
        },
        {
          key: "pe06", topic: "Rhetorical Skills", skill: "Clarity", category: KLA, difficulty: "medium",
          question: "[6] Which choice most clearly identifies what traveled into the mountains?", choices: ["NO CHANGE", "They", "Some of these bookmobiles", "It"], answer: "C",
          explanation: "1. Note what the question asks: which choice most clearly says what traveled into the mountains.\n2. Look at \"Some\": it could mean places, wagons or volumes. That's unclear.\n3. The thing that \"drove\" is the bookmobile, so name it: \"Some of these bookmobiles.\"\nAnswer: {C}, \"Some of these bookmobiles.\"\nWhy the others are wrong:\n{A}: \"Some\" doesn't say what it refers to.\n{B}: \"They\" could refer to the places, the wagons or the bookmobiles.\n{D}: \"It\" is singular and just as unclear.\nTip: When a question says \"most clearly,\" pick the choice that names the noun instead of using a vague pronoun.",
        },
        {
          key: "pe07", topic: "Organization", skill: "Topic Sentences", category: POW, difficulty: "medium",
          question: "[7] Which choice most effectively introduces the paragraph?",
          choices: [
            "NO CHANGE",
            "Bookmobiles did more than deliver novels.",
            "Many early bookmobiles had trouble on muddy roads.",
            "The first bookmobile was a horse-drawn wagon.",
          ],
          answer: "B",
          explanation: "1. Read the paragraph: bookmobiles carried newspapers, pamphlets and picture books, and their visit was a social event.\n2. A good opening sentence sums that up: bookmobiles offered more than just novels.\n3. \"Bookmobiles did more than deliver novels\" does exactly that.\nAnswer: {B}, \"Bookmobiles did more than deliver novels.\"\nWhy the others are wrong:\n{A}: Paint color isn't what the paragraph discusses.\n{C}: Muddy roads aren't mentioned in the paragraph.\n{D}: The horse-drawn wagon was covered earlier. This paragraph is about what bookmobiles offered.\nTip: A topic sentence should sum up the whole paragraph, so read the paragraph before choosing.",
        },
        {
          key: "pe08", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "medium",
          question: `[8] ${UNDERLINED}`, choices: ["NO CHANGE", ", neighbors gathered", " neighbors gathered", ". Neighbors, gathered"], answer: "A",
          explanation: "1. Split at the punctuation: \"the bookmobile's arrival was a social event\" is complete, and \"neighbors gathered around it to trade news\" is complete.\n2. Two complete sentences can be joined by a semicolon.\n3. The original uses one, so it's correct.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A comma alone between two sentences is a comma splice.\n{C}: No punctuation at all creates a run-on.\n{D}: The comma after \"Neighbors\" splits the subject from its verb, \"gathered.\"\nTip: A semicolon goes exactly where a period could go.",
        },
        {
          key: "pe09", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "serve", "serving", "has served"], answer: "B",
          explanation: "1. Find the subject: \"bookmobiles.\" It's plural.\n2. A plural subject takes a plural verb: \"bookmobiles serve.\"\n3. \"Today\" tells you the present tense, which \"serve\" is.\nAnswer: {B}, \"serve.\"\nWhy the others are wrong:\n{A}: \"Serves\" is singular (\"it serves\").\n{C}: \"Serving\" isn't a main verb, so the sentence would have none.\n{D}: \"Has served\" is singular.\nTip: Swap the subject for \"they\" or \"it.\" \"They serve\" sounds right, so the verb is \"serve.\"",
        },
        {
          key: "pe10", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[10] ${UNDERLINED}`, choices: ["NO CHANGE", ", and some", "; and some", " and, some"], answer: "B",
          explanation: "1. Split at the comma: \"Many now carry laptops and wireless hotspots\" is complete, and \"some stop at schools, nursing homes and parks\" is complete.\n2. A comma alone between two sentences is a comma splice.\n3. Add a FANBOYS word after the comma: \", and some.\"\nAnswer: {B}, \", and some.\"\nWhy the others are wrong:\n{A}: A comma splice: two sentences joined by only a comma.\n{C}: A semicolon followed by \"and\" is incorrect here. Use one or the other.\n{D}: The comma after \"and\" is in the wrong place, and the two sentences are still fused.\nTip: Comma + and/but/so joins two sentences. A comma alone never does.",
        },
        {
          key: "pe11", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[11] ${UNDERLINED}`, choices: ["NO CHANGE", "Similarly,", "Still,", "As a result,"], answer: "C",
          explanation: "1. Read what comes before: bookmobiles now carry laptops and hotspots and stop at many places. Things have changed.\n2. Read what comes after: the basic idea has not changed.\n3. Changed vs. not changed is a contrast, so you need a contrast word: \"Still.\"\nAnswer: {C}, \"Still,\"\nWhy the others are wrong:\n{A}: \"For example\" introduces an example, but this sentence is a contrast.\n{B}: \"Similarly\" introduces a similar point, but the ideas are opposite.\n{D}: \"As a result\" signals cause and effect, but the changes didn't cause the idea to stay the same.\nTip: Before reading the choices, decide the relationship: contrast, cause, example or addition.",
        },
        {
          key: "pe12", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "medium",
          question: "[12] At this point, the writer is considering adding the following sentence:\n\n\"Some modern bookmobiles run on electricity, which lowers their fuel costs.\"\n\nShould the writer make this addition here?",
          choices: [
            "Yes, because it shows how bookmobiles have kept up with new technology.",
            "Yes, because it explains how bookmobiles are paid for.",
            "No, because it contradicts the claim that bookmobiles carry laptops.",
            "No, because it distracts from the essay's closing point about the lasting idea behind bookmobiles.",
          ],
          answer: "D",
          explanation: "1. Find where the sentence would go: right after the essay's closing line about the library going to the people.\n2. Ask if a fuel-cost detail fits there. It doesn't: it would come after the main point and weaken the ending.\n3. So the answer is No. Pick the No reason about distracting from the closing point.\nAnswer: {D}, No, because it distracts from the essay's closing point about the lasting idea behind bookmobiles.\nWhy the others are wrong:\n{A}: The detail is related, but placing it after the final point pulls focus away from it.\n{B}: The sentence is about fuel costs, not funding.\n{C}: Electric power doesn't contradict carrying laptops.\nTip: Be wary of adding anything after an essay's last big idea. Endings should end on the main point.",
        },
        {
          key: "pe13", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[13] Suppose the writer's goal had been to describe how a service that began in the early 1900s has continued to adapt. Would this essay accomplish that goal?",
          choices: [
            "No, because it focuses mainly on Mary Lemist Titcomb's life.",
            "No, because it never explains how books were cataloged.",
            "Yes, because it traces the service from a horse-drawn wagon to modern vehicles that carry technology.",
            "Yes, because it argues that every town should buy a bookmobile.",
          ],
          answer: "C",
          explanation: "1. Restate the goal: show how a service from the early 1900s kept adapting.\n2. Check the essay: a horse-drawn wagon in 1905, motorized bookmobiles by the 1930s, laptops and hotspots today.\n3. That's exactly a service changing over time, so the answer is Yes.\nAnswer: {C}, Yes, because it traces the service from a horse-drawn wagon to modern vehicles that carry technology.\nWhy the others are wrong:\n{A}: Titcomb appears in one paragraph. The essay covers more than a century.\n{B}: Cataloging isn't part of the stated goal.\n{D}: The essay never argues that towns should buy bookmobiles.\nTip: Summarize the essay in one sentence, then compare it with the stated goal.",
        },
      ]),
    },
    {
      key: "pe2",
      title: "Plot 14",
      body: `When my family moved into an apartment with no yard, my father signed us up for a plot at the community garden [[14|three blocks']] away. Plot 14 was a four-by-eight rectangle of hard, gray dirt, and the woman in the next plot [[15|warned us, that]] nothing had grown there in years.

My father was not discouraged. [[16|Him and I]] spent the first Saturday in April hauling compost in heavy bags from the garden shed[[17|, mixing it into the soil]] with a borrowed shovel. By noon my arms ached and my sneakers were caked with mud.[[18]]

We planted tomatoes, beans and a row of marigolds that my father said would keep insects away. Then we waited. For two weeks, nothing happened. I checked the plot every day after school, [[19|crouched]] over the dirt as if I could pull the seedlings up just by staring at them.

The neighbor, whose name turned out to be Mrs. Delgado, [[20|began giving us advice]] whether we wanted it or not. She told us to water in the morning instead of the evening and to pinch off the small shoots that grew between the tomato stems. [[21|Her plot was always the neatest in the garden.]]

By July, Plot 14 was [[22|totally bursting at the seams, like, everywhere]]. The bean vines had climbed past the tops of their poles, and we had more tomatoes than three families could eat. We gave a basket to Mrs. Delgado, [[23|who]] accepted it with a smile and said she had known all along that the dirt only needed someone to believe in it.

[[24|I still think about that garden.]][[25]]`,
      questions: withType("Personal Narrative", [
        {
          key: "pe14", topic: "Punctuation", skill: "Apostrophes", category: CSE, difficulty: "easy",
          question: `[14] ${UNDERLINED}`, choices: ["NO CHANGE", "three blocks", "three block's", "three-blocks'"], answer: "B",
          explanation: "1. Ask whether \"blocks\" owns anything. It doesn't: the garden is three blocks away.\n2. A plain plural takes no apostrophe.\nAnswer: {B}, \"three blocks.\"\nWhy the others are wrong:\n{A}: \"Blocks'\" is a plural possessive, but nothing belongs to the blocks.\n{C}: \"Block's\" is a singular possessive.\n{D}: The hyphen and apostrophe are both wrong.\nTip: Test for ownership: \"the ___ of the blocks.\" If nothing fits, no apostrophe.",
        },
        {
          key: "pe15", topic: "Punctuation", skill: "Unnecessary Commas", category: CSE, difficulty: "medium",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "warned, us that", "warned us; that", "warned us that"], answer: "D",
          explanation: "1. Find what she warned them about: \"that nothing had grown there in years.\"\n2. That clause is the object of \"warned,\" so it flows straight from the verb.\n3. No punctuation is needed between \"warned us\" and \"that.\"\nAnswer: {D}, \"warned us that.\"\nWhy the others are wrong:\n{A}: The comma separates the verb from what she warned.\n{B}: The comma separates \"warned\" from \"us.\"\n{C}: A semicolon needs a complete sentence on each side, but \"that nothing had grown there in years\" isn't one.\nTip: Don't put a comma before \"that\" when it introduces what someone said, thought or warned.",
        },
        {
          key: "pe16", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[16] ${UNDERLINED}`, choices: ["NO CHANGE", "Him and me", "He and I", "Me and him"], answer: "C",
          explanation: "1. Find the role of the pronouns: they do the action \"spent,\" so they're the subject.\n2. Subjects use subject pronouns: I, he, she, we, they.\n3. Test each one alone: \"He spent\" and \"I spent.\" So \"He and I.\"\nAnswer: {C}, \"He and I.\"\nWhy the others are wrong:\n{A}: \"Him spent\" is wrong. \"Him\" is an object pronoun.\n{B}: \"Him\" and \"me\" are both object pronouns.\n{D}: \"Me\" and \"him\" are object pronouns, and it's polite to put yourself last.\nTip: With two pronouns, cover one and read the sentence with the other alone. Your ear will catch the error.",
        },
        {
          key: "pe17", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "medium",
          question: `[17] ${UNDERLINED}`, choices: ["NO CHANGE", ", we mixed it into the soil", ". Mixing it into the soil", "; mixing it into the soil"], answer: "A",
          explanation: "1. Check the phrase \"mixing it into the soil\": it has no subject, so it can't stand alone.\n2. It describes what they were doing, so it attaches to the sentence with a comma.\n3. The original does that.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"We mixed\" makes it a second sentence, so joining it with only a comma creates a comma splice.\n{C}: A period leaves \"Mixing it into the soil with a borrowed shovel\" as a fragment.\n{D}: A semicolon needs a complete sentence after it, and this phrase isn't one.\nTip: An -ing phrase without its own subject attaches with a comma. It can't follow a period or semicolon.",
        },
        {
          key: "pe18", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: POW, difficulty: "hard",
          question: "[18] At this point, the writer is considering adding the following sentence:\n\n\"My father, on the other hand, whistled the whole time, as if he were on vacation.\"\n\nShould the writer make this addition here?",
          choices: [
            "Yes, because it shows that the narrator also enjoyed the work.",
            "Yes, because it continues the contrast between the narrator's exhaustion and the father's optimism.",
            "No, because it repeats information given earlier in the paragraph.",
            "No, because it shifts the focus to the history of the garden.",
          ],
          answer: "B",
          explanation: "1. Read the paragraph: it starts with \"My father was not discouraged,\" then describes the narrator's aching arms and muddy sneakers.\n2. The new sentence shows the father whistling happily, which contrasts with the tired narrator.\n3. It fits the paragraph, so Yes. Pick the reason about the contrast.\nAnswer: {B}, Yes, because it continues the contrast between the narrator's exhaustion and the father's optimism.\nWhy the others are wrong:\n{A}: The narrator clearly didn't enjoy it: their arms ached. The whistling is the father's.\n{C}: Nothing earlier mentions the father whistling.\n{D}: The sentence is about the father, not the garden's history.\nTip: \"On the other hand\" signals a contrast. Ask what it's contrasting with in the paragraph.",
        },
        {
          key: "pe19", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: "[19] Which choice best conveys the narrator's impatience?",
          choices: ["NO CHANGE", "glancing", "looked", "strolling"], answer: "A",
          explanation: "1. Note what the question asks: show the narrator's impatience.\n2. \"Crouched over the dirt\" pictures someone bent close, staring hard, as if they could pull the seedlings up by looking.\n3. That's a strong picture of impatience.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Glancing\" is quick and casual, the opposite of impatient staring.\n{C}: \"Looked\" is a second main verb with no \"and\" joining it to \"checked,\" and it's too plain to show impatience.\n{D}: \"Strolling\" is relaxed, and you can't stroll over a patch of dirt while staring at it.\nTip: When a question asks for a feeling, choose the word that shows it most vividly.",
        },
        {
          key: "pe20", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "began to give us advices", "begun giving us advice", "beginning to give us advice"], answer: "A",
          explanation: "1. Check the verb: \"began\" is the simple past of \"begin,\" which fits the past-tense story.\n2. Check the noun: \"advice\" has no plural form. You never say \"advices.\"\n3. The original is correct on both.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Advices\" isn't standard English.\n{C}: \"Begun\" needs a helping verb: \"had begun.\"\n{D}: \"Beginning\" isn't a main verb, so the sentence would have none.\nTip: Know the forms: begin, began, (have) begun. The same pattern: swim, swam, swum.",
        },
        {
          key: "pe21", topic: "Organization", skill: "Supporting Details", category: POW, difficulty: "medium",
          question: "[21] Which choice best concludes the paragraph by showing the result of Mrs. Delgado's advice?",
          choices: [
            "NO CHANGE",
            "Mrs. Delgado had lived in the neighborhood for thirty years.",
            "We followed every suggestion, and within a week the first green shoots appeared.",
            "Tomatoes are actually a kind of fruit.",
          ],
          answer: "C",
          explanation: "1. Note the task: end the paragraph by showing what happened because of her advice.\n2. Look for a choice that describes a result: the family followed her suggestions, and green shoots appeared.\n3. It also leads into the next paragraph, where the garden is thriving.\nAnswer: {C}, \"We followed every suggestion, and within a week the first green shoots appeared.\"\nWhy the others are wrong:\n{A}: Her neat plot doesn't show what happened to the family's garden.\n{B}: How long she'd lived there isn't a result of her advice.\n{D}: A tomato fact is off topic.\nTip: When the question names a specific goal (\"show the result\"), the right choice does exactly that, even if others are true.",
        },
        {
          key: "pe22", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "overflowing", "overflowing all over everywhere", "filled to the max, seriously"], answer: "B",
          explanation: "1. Notice the essay's tone: reflective and clear, with no slang.\n2. \"Totally bursting at the seams, like, everywhere\" is slangy and wordy.\n3. \"Overflowing\" says the same thing vividly in one word.\nAnswer: {B}, \"overflowing.\"\nWhy the others are wrong:\n{A}: \"Totally\" and \"like\" are casual slang.\n{C}: \"All over everywhere\" is redundant.\n{D}: \"To the max, seriously\" is slang.\nTip: Match the essay's voice. On the ACT, slang and filler words are almost always wrong.",
        },
        {
          key: "pe23", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "medium",
          question: `[23] ${UNDERLINED}`, choices: ["NO CHANGE", "whom", "which", "whose"], answer: "A",
          explanation: "1. Find the pronoun's job: it's the subject of \"accepted\" (she accepted it).\n2. Subject pronoun for people: \"who.\"\n3. Test: replace with \"she\": \"she accepted it.\" \"She\" is a subject, so use \"who.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Whom\" is for objects, like \"him\" or \"her.\"\n{C}: \"Which\" is for things, not people.\n{D}: \"Whose\" shows possession, but nothing is owned here.\nTip: If \"he\" or \"she\" fits, use \"who.\" If \"him\" or \"her\" fits, use \"whom.\"",
        },
        {
          key: "pe24", topic: "Organization", skill: "Conclusions", category: POW, difficulty: "medium",
          question: "[24] Which choice most effectively ends the essay by connecting to Mrs. Delgado's comment in the previous paragraph?",
          choices: [
            "NO CHANGE",
            "Gardening can be an expensive hobby.",
            "Our new apartment had a small balcony.",
            "I still think about that garden, and about how much can grow when someone refuses to give up on it.",
          ],
          answer: "D",
          explanation: "1. Recall Mrs. Delgado's comment: the dirt \"only needed someone to believe in it.\"\n2. Look for an ending that echoes that idea.\n3. The last choice talks about what can grow \"when someone refuses to give up on it.\" That ties back to her words.\nAnswer: {D}, \"I still think about that garden, and about how much can grow when someone refuses to give up on it.\"\nWhy the others are wrong:\n{A}: It's too vague to connect to her comment.\n{B}: The cost of gardening is a new, unrelated topic.\n{C}: The balcony is unrelated, and it undercuts the garden story.\nTip: When asked to connect to an earlier point, look for a choice that repeats its key idea in new words.",
        },
        {
          key: "pe25", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: POW, difficulty: "hard",
          question: "[25] Suppose the writer's purpose had been to describe how a shared effort brought something neglected back to life. Would this essay accomplish that purpose?",
          choices: [
            "No, because it focuses mainly on the family's move to a new apartment.",
            "No, because Mrs. Delgado refuses to help the narrator's family.",
            "Yes, because it gives step-by-step instructions for growing tomatoes.",
            "Yes, because it shows the narrator, the father and Mrs. Delgado turning a neglected plot into a thriving garden.",
          ],
          answer: "D",
          explanation: "1. Restate the purpose: show how a shared effort brought something neglected back to life.\n2. Check the essay: a dead plot (\"nothing had grown there in years\") becomes overflowing, with work from the narrator, the father and Mrs. Delgado.\n3. It meets the purpose, so Yes. Pick the reason that names the shared effort and the change.\nAnswer: {D}, Yes, because it shows the narrator, the father and Mrs. Delgado turning a neglected plot into a thriving garden.\nWhy the others are wrong:\n{A}: The move is mentioned in one sentence. The garden is the focus.\n{B}: Mrs. Delgado does help, with advice.\n{C}: The essay is a story, not step-by-step instructions.\nTip: Eliminate choices that misstate what happens in the essay, then check the remaining reasons against the goal.",
        },
      ]),
    },
  ],
};
