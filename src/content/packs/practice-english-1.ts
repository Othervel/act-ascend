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
          explanation: "\"Small,\" \"limited\" and \"few\" all say the same thing. \"Had few ways\" keeps the meaning without the repetition. The other choices are still wordy or awkward.",
        },
        {
          key: "pe02", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[2] ${UNDERLINED}`, choices: ["NO CHANGE", "might has", "might have", "might having"], answer: "C",
          explanation: "After a helping verb like \"might,\" use \"have\" plus the past participle: \"might have waited.\" \"Might of\" is a misspelling of how \"might've\" sounds.",
        },
        {
          key: "pe03", topic: "Grammar and Usage", skill: "Verb Tense", category: CSE, difficulty: "easy",
          question: `[3] ${UNDERLINED}`, choices: ["NO CHANGE", "loads", "has loaded", "will load"], answer: "A",
          explanation: "The paragraph describes an event in 1905, and the next verb (\"sent\") is in the past tense. \"Loaded\" matches. The other choices put the action in the present or future.",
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
          explanation: "The sentence explains where the wagon stopped and how families borrowed and returned books. Nothing in it is about Titcomb's career, the wagon's appearance or later spread.",
        },
        {
          key: "pe05", topic: "Punctuation", skill: "Commas", category: CSE, difficulty: "medium",
          question: `[5] ${UNDERLINED}`,
          choices: ["NO CHANGE", "launched book wagons of their own by the 1930s", "launched book wagons of their own; and by the 1930s", "launched book wagons of there own, and by the 1930s"],
          answer: "A",
          explanation: "Two complete clauses joined by \"and\" take a comma before the \"and.\" Choice {B} removes the break and changes the meaning. A semicolon shouldn't come before \"and\" here, and \"there\" should be the possessive \"their.\"",
        },
        {
          key: "pe06", topic: "Rhetorical Skills", skill: "Clarity", category: KLA, difficulty: "medium",
          question: "[6] Which choice most clearly identifies what traveled into the mountains?", choices: ["NO CHANGE", "They", "Some of these bookmobiles", "It"], answer: "C",
          explanation: "\"Some\" and \"They\" could refer to places, wagons or volumes. \"Some of these bookmobiles\" makes clear what drove into the mountains. \"It\" is singular and just as unclear.",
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
          explanation: "The paragraph lists other things bookmobiles carried and describes their role as a social event. \"Bookmobiles did more than deliver novels\" sets that up. Paint colors and road trouble aren't what the paragraph is about.",
        },
        {
          key: "pe08", topic: "Punctuation", skill: "Semicolons", category: CSE, difficulty: "medium",
          question: `[8] ${UNDERLINED}`, choices: ["NO CHANGE", ", neighbors gathered", " neighbors gathered", ". Neighbors, gathered"], answer: "A",
          explanation: "Both halves are complete sentences, and a semicolon correctly joins them. A comma alone makes a comma splice, and no punctuation makes a run-on. The last choice adds a comma that splits the subject from its verb.",
        },
        {
          key: "pe09", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: CSE, difficulty: "easy",
          question: `[9] ${UNDERLINED}`, choices: ["NO CHANGE", "serve", "serving", "has served"], answer: "B",
          explanation: "The subject \"bookmobiles\" is plural, so it takes \"serve.\" \"Serves\" and \"has served\" are singular, and \"serving\" leaves the sentence without a main verb.",
        },
        {
          key: "pe10", topic: "Sentence Structure", skill: "Run-ons & Comma Splices", category: CSE, difficulty: "medium",
          question: `[10] ${UNDERLINED}`, choices: ["NO CHANGE", ", and some", "; and some", " and, some"], answer: "B",
          explanation: "\"Many now carry laptops and wireless hotspots\" and \"some stop at schools\" are both complete sentences. Joining them with only a comma is a comma splice. A comma plus \"and\" fixes it.",
        },
        {
          key: "pe11", topic: "Organization", skill: "Transitions", category: POW, difficulty: "medium",
          question: `[11] ${UNDERLINED}`, choices: ["NO CHANGE", "Similarly,", "Still,", "As a result,"], answer: "C",
          explanation: "The sentence before lists modern changes, and this sentence says the basic idea is the same anyway. That is a contrast, so \"Still\" fits. What follows isn't an example, a similar point or a result.",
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
          explanation: "The essay ends on its main idea: the library goes to the people. A detail about fuel costs after that sentence would weaken the ending and pull focus away from it.",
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
          explanation: "The essay moves from the 1905 wagon to motorized bookmobiles, pack-horse librarians and today's laptops and hotspots. That is exactly a service adapting over time. The essay doesn't argue that towns should buy one.",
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
          explanation: "\"Blocks\" is a plain plural here and doesn't own anything, so it takes no apostrophe.",
        },
        {
          key: "pe15", topic: "Punctuation", skill: "Unnecessary Commas", category: CSE, difficulty: "medium",
          question: `[15] ${UNDERLINED}`, choices: ["NO CHANGE", "warned, us that", "warned us; that", "warned us that"], answer: "D",
          explanation: "\"That nothing had grown there in years\" is what she warned them about, so it flows straight from the verb with no punctuation. A comma or semicolon would wrongly break the sentence apart.",
        },
        {
          key: "pe16", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "easy",
          question: `[16] ${UNDERLINED}`, choices: ["NO CHANGE", "Him and me", "He and I", "Me and him"], answer: "C",
          explanation: "The pronouns are the subject of \"spent,\" so they must be subject pronouns: \"He and I.\" A quick test: you would say \"He spent\" and \"I spent,\" not \"Him spent\" or \"Me spent.\"",
        },
        {
          key: "pe17", topic: "Sentence Structure", skill: "Modifiers", category: CSE, difficulty: "medium",
          question: `[17] ${UNDERLINED}`, choices: ["NO CHANGE", ", we mixed it into the soil", ". Mixing it into the soil", "; mixing it into the soil"], answer: "A",
          explanation: "\"Mixing it into the soil\" is a phrase describing what they did while hauling, and a comma attaches it correctly. A period or semicolon would leave it as a fragment, and \"we mixed\" turns it into a second sentence joined with only a comma, which is a comma splice.",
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
          explanation: "The paragraph opens with the father being \"not discouraged\" and then describes the narrator's aching arms. The whistling father completes that contrast. The narrator clearly did not enjoy the work, so the first choice is wrong.",
        },
        {
          key: "pe19", topic: "Rhetorical Skills", skill: "Word Choice", category: KLA, difficulty: "medium",
          question: "[19] Which choice best conveys the narrator's impatience?",
          choices: ["NO CHANGE", "glancing", "looked", "strolling"], answer: "A",
          explanation: "\"Crouched over the dirt\" shows the narrator bent close and staring, which fits the picture of trying to pull the seedlings up by looking at them. \"Glancing\" and \"strolling\" are casual, and \"looked\" creates a comma splice.",
        },
        {
          key: "pe20", topic: "Grammar and Usage", skill: "Verb Forms", category: CSE, difficulty: "easy",
          question: `[20] ${UNDERLINED}`, choices: ["NO CHANGE", "began to give us advices", "begun giving us advice", "beginning to give us advice"], answer: "A",
          explanation: "\"Began\" is the correct past tense, and \"advice\" has no plural form. \"Begun\" needs a helping verb (\"had begun\"), and \"beginning\" leaves the sentence without a main verb.",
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
          explanation: "Only this choice shows what happened after the family took her advice. It also bridges to the next paragraph, where the garden is thriving.",
        },
        {
          key: "pe22", topic: "Rhetorical Skills", skill: "Tone & Style", category: KLA, difficulty: "easy",
          question: `[22] ${UNDERLINED}`, choices: ["NO CHANGE", "overflowing", "overflowing all over everywhere", "filled to the max, seriously"], answer: "B",
          explanation: "The essay's tone is thoughtful, not slangy. \"Overflowing\" is vivid and fits. The other choices use slang or repeat themselves (\"all over everywhere\").",
        },
        {
          key: "pe23", topic: "Grammar and Usage", skill: "Pronouns", category: CSE, difficulty: "medium",
          question: `[23] ${UNDERLINED}`, choices: ["NO CHANGE", "whom", "which", "whose"], answer: "A",
          explanation: "The pronoun is the subject of \"accepted,\" so the subject form \"who\" is correct. \"Whom\" is for objects, \"which\" is for things, and \"whose\" shows possession.",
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
          explanation: "Mrs. Delgado said the dirt only needed someone to believe in it. The last choice echoes that idea and ties the essay together. The original sentence is too vague to connect to anything.",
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
          explanation: "The plot starts as dirt where \"nothing had grown there in years\" and ends overflowing, with help from the narrator, the father and Mrs. Delgado. The tomato tips are details, not instructions.",
        },
      ]),
    },
  ],
};
