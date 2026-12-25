import type { Pack } from "./types";

// Original questions written for ACT Ascend, one a day. Everyday practice leaves them out so they stay fresh for the daily.
export const dailyEnglish: Pack = {
  id: "daily-english",
  title: "Daily English questions",
  subject: "english",
  description: "Twenty short passages with one underlined portion each, one a day.",
  passages: [
    {
      key: "de01p", title: "Heat From the Ground",
      body: "Reykjavik, which warms most of its homes with [[1|geothermal water is]] one of the northernmost capital cities in the world. Hot water travels to the city through long pipes, so many streets smell faintly of the springs it came from.",
      questions: [
        { key: "de01", topic: "Punctuation", skill: "Commas", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "geothermal water, is", "geothermal, water is", "geothermal water; is"], answer: "B", explanation: "1. Find the extra information: \"which warms most of its homes with geothermal water.\"\n2. The sentence still works without it: \"Reykjavik is one of the northernmost capital cities.\"\n3. Extra information needs a comma on both sides, and the second one is missing.\nAnswer: {B}, geothermal water, is.\nWhy the others are wrong:\n{A}: The phrase opens with a comma after \"Reykjavik\" but never closes.\n{C}: A comma can't split \"geothermal\" from the noun it describes.\n{D}: A semicolon needs a complete sentence on each side.\nTip: A comma that opens an aside needs a partner that closes it." },
      ],
    },
    {
      key: "de02p", title: "Behind the Furnace",
      body: "The box of old photographs [[1|were]] tucked behind the furnace, wrapped in a flour sack. My grandfather had written a name and a year on the back of every one.",
      questions: [
        { key: "de02", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "are", "was", "have been"], answer: "C", explanation: "1. Find the subject. What was tucked behind the furnace? The box.\n2. \"Of old photographs\" only describes the box, so skip over it.\n3. \"Box\" is singular and the story is in the past, so use \"was.\"\nAnswer: {C}, was.\nWhy the others are wrong:\n{A}: \"Were\" matches \"photographs,\" but the subject is \"box.\"\n{B}: \"Are\" is plural and in the present tense.\n{D}: \"Have been\" is plural, and the box is singular.\nTip: Cross out the \"of\" phrase between the subject and the verb, then read the sentence again." },
      ],
    },
    {
      key: "de03p", title: "A Tight Squeeze",
      body: "An octopus has no bones, so it can slip through a gap barely larger than [[1|it's]] beak. Aquarium workers have learned to seal every lid.",
      questions: [
        { key: "de03", topic: "Punctuation", skill: "Apostrophes", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "its'", "their", "its"], answer: "D", explanation: "1. The beak belongs to the octopus, so the word has to show ownership.\n2. \"It's\" always means \"it is\" or \"it has.\" \"Larger than it is beak\" makes no sense.\n3. The possessive form is \"its,\" with no apostrophe.\nAnswer: {D}, its.\nWhy the others are wrong:\n{A}: \"It's\" means \"it is.\"\n{B}: \"Its'\" isn't a word.\n{C}: \"An octopus\" is singular, so \"their\" doesn't match \"it\" earlier in the sentence.\nTip: Read \"it's\" as \"it is\" every time. If that sounds wrong, you want \"its.\"" },
      ],
    },
    {
      key: "de04p", title: "First Garden",
      body: "The soil behind our house was mostly [[1|clay, I]] borrowed three library books and a shovel. By June the only thing thriving was the mint.",
      questions: [
        { key: "de04", topic: "Sentence Structure", skill: "Run-on Sentences", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "clay I", "clay and, I", "clay, so I"], answer: "D", explanation: "1. Test each side of the comma: \"The soil behind our house was mostly clay\" is a complete sentence, and so is \"I borrowed three library books and a shovel.\"\n2. A comma alone can't join two complete sentences.\n3. A comma plus a joining word such as \"so\" can, and \"so\" shows the cause.\nAnswer: {D}, clay, so I.\nWhy the others are wrong:\n{A}: This is a comma splice.\n{B}: With nothing between them, the two sentences run together.\n{C}: The comma belongs before \"and,\" not after it.\nTip: Two complete sentences need a period, a semicolon, or a comma with a joining word." },
      ],
    },
    {
      key: "de05p", title: "The Seed Swap",
      body: "The gardeners of Mill Street hold a seed swap [[1|annually each year]] in March. Neighbors trade envelopes of beans, squash and marigolds.",
      questions: [
        { key: "de05", topic: "Rhetorical Skills", skill: "Concision", category: "Knowledge of Language", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "once annually every year", "annually", "each and every year annually"], answer: "C", explanation: "1. \"Annually\" means \"each year.\"\n2. Using both says the same thing twice.\n3. Keep the one word that does the job.\nAnswer: {C}, annually.\nWhy the others are wrong:\n{A}: \"Annually\" and \"each year\" repeat each other.\n{B}: \"Once,\" \"annually\" and \"every year\" say it three times.\n{D}: This is the longest way to say one simple thing.\nTip: If two words mean the same thing, cut one. The shortest choice that keeps the meaning is usually right." },
      ],
    },
    {
      key: "de06p", title: "The Waggle Dance",
      body: "Honeybees share news by dancing inside the hive. [[1|For example,]] a bee that has found flowers will waggle in a line, and the angle of that line tells the others which way to fly.",
      questions: [
        { key: "de06", topic: "Organization", skill: "Transitions", category: "Production of Writing", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "However,", "Instead,", "Nevertheless,"], answer: "A", explanation: "1. Read the sentence before: bees share news by dancing.\n2. Read the sentence after: it describes one dance that shares news.\n3. A specific case that follows a general statement calls for \"For example.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"However\" signals a contrast, and these sentences agree.\n{C}: \"Instead\" would mean one thing replaced the other.\n{D}: \"Nevertheless\" also signals a contrast.\nTip: Name the link between the two sentences first (example, contrast, cause), then look at the choices." },
      ],
    },
    {
      key: "de07p", title: "Late Again",
      body: "Running for the bus, [[1|my backpack fell open and spilled]] onto the sidewalk. The driver waited while three strangers chased my homework down the street.",
      questions: [
        { key: "de07", topic: "Sentence Structure", skill: "Modifiers", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "my backpack, falling open, spilled", "the backpack I carried fell open and spilled", "I felt my backpack fall open and spill"], answer: "D", explanation: "1. Ask who was running for the bus. A person was, not a backpack.\n2. The word right after the opening phrase has to be the one doing the running.\n3. Only one choice puts \"I\" there.\nAnswer: {D}, I felt my backpack fall open and spill.\nWhy the others are wrong:\n{A}: This says the backpack was running for the bus.\n{B}: The backpack is still the one running.\n{C}: \"The backpack\" still comes right after the opening phrase.\nTip: After an opening \"-ing\" phrase, the very next noun has to be the one doing that action." },
      ],
    },
    {
      key: "de08p", title: "The Night Shift",
      body: "The night shift involves sorting packages, loading trucks and [[1|to answer]] the phone. Most workers say the hours fly by.",
      questions: [
        { key: "de08", topic: "Sentence Structure", skill: "Parallelism", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "answering", "you answer", "to be answering"], answer: "B", explanation: "1. List the items: \"sorting,\" \"loading\" and the underlined part.\n2. The first two end in \"-ing.\"\n3. The third has to match, so use \"answering.\"\nAnswer: {B}, answering.\nWhy the others are wrong:\n{A}: \"To answer\" breaks the pattern set by \"sorting\" and \"loading.\"\n{C}: \"You answer\" switches to a new subject.\n{D}: \"To be answering\" doesn't match the simple \"-ing\" forms.\nTip: Items in a list should share the same form. Match the last one to the first." },
      ],
    },
    {
      key: "de09p", title: "Game Day",
      body: "The coach asked Devon and [[1|I]] to carry the nets out to the field. We were halfway there before we noticed we had grabbed the volleyball nets.",
      questions: [
        { key: "de09", topic: "Grammar and Usage", skill: "Pronoun Case", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "me", "myself", "we"], answer: "B", explanation: "1. Take out the other person: \"The coach asked ___ to carry the nets.\"\n2. You would say \"The coach asked me,\" not \"The coach asked I.\"\n3. Adding Devon doesn't change the pronoun.\nAnswer: {B}, me.\nWhy the others are wrong:\n{A}: \"I\" is for the one doing the asking. Here the speaker is being asked.\n{C}: \"Myself\" only works when \"I\" is already the subject.\n{D}: \"We\" is also a subject form.\nTip: With \"someone and I\" or \"someone and me,\" remove the someone and listen again." },
      ],
    },
    {
      key: "de10p", title: "Three Things",
      body: "The village's daily bread needs only three [[1|ingredients: flour,]] water and salt. The hard part is waiting for it to rise.",
      questions: [
        { key: "de10", topic: "Punctuation", skill: "Colons", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "ingredients; flour,", "ingredients flour,", "ingredients. Flour,"], answer: "A", explanation: "1. The words before the mark form a complete sentence: \"The village's daily bread needs only three ingredients.\"\n2. A list of those ingredients follows.\n3. A colon is the mark that introduces a list after a complete sentence.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A semicolon needs a complete sentence after it, and a list isn't one.\n{C}: With no punctuation, the list crashes into the sentence.\n{D}: A period leaves \"Flour, water and salt\" as a fragment.\nTip: Use a colon only after a complete sentence. What follows can be a list, a word or an explanation." },
      ],
    },
    {
      key: "de11p", title: "The Slow Hiker",
      body: "Everyone [[1|accept]] Jonah reached the lake before noon. He arrived at two, with forty photographs of the same frog.",
      questions: [
        { key: "de11", topic: "Grammar and Usage", skill: "Commonly Confused Words", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "accepting", "except", "excepting for"], answer: "C", explanation: "1. The sentence means everyone but Jonah.\n2. \"Except\" means \"but not.\" \"Accept\" means \"to agree to receive.\"\n3. So \"except\" fits.\nAnswer: {C}, except.\nWhy the others are wrong:\n{A}: \"Accept\" is a verb that means \"to receive.\"\n{B}: \"Accepting\" means \"receiving,\" which makes no sense here.\n{D}: \"Excepting for\" isn't a standard phrase.\nTip: Except excludes. Both start with \"ex.\"" },
      ],
    },
    {
      key: "de12p", title: "The Keeper",
      body: "The lighthouse keeper—a retired sailor who played chess by [[1|mail, rarely]] left the island. His longest game lasted six years.",
      questions: [
        { key: "de12", topic: "Punctuation", skill: "Dashes", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "mail; rarely", "mail rarely", "mail—rarely"], answer: "D", explanation: "1. The description of the keeper opens with a dash.\n2. Whatever opens an aside in the middle of a sentence has to close it.\n3. So a second dash goes after \"mail.\"\nAnswer: {D}, mail—rarely.\nWhy the others are wrong:\n{A}: The aside opens with a dash and closes with a comma, which doesn't match.\n{B}: A semicolon needs a complete sentence on each side.\n{C}: With no mark, the aside never ends.\nTip: Dashes, commas and parentheses around an aside come in matching pairs." },
      ],
    },
    {
      key: "de13p", title: "A Heart Like No Other",
      body: "The blue whale is the largest animal on Earth, and its heart matches its size. [[1|It is really very big.]] Each beat pushes blood through a body about as long as two school buses.",
      questions: [
        { key: "de13", topic: "Rhetorical Skills", skill: "Supporting Details", category: "Production of Writing", qtype: "Informative Essay", difficulty: "medium", question: "[1] Which choice gives the most specific detail about the size of the whale's heart?", choices: ["NO CHANGE", "It can weigh around 400 pounds.", "It pumps blood, as all hearts do.", "Scientists have studied it closely."], answer: "B", explanation: "1. Underline what the question asks for: a specific detail about size.\n2. Look for a number or a measurement.\n3. Only one choice gives one: around 400 pounds.\nAnswer: {B}, It can weigh around 400 pounds.\nWhy the others are wrong:\n{A}: \"Really very big\" is vague.\n{C}: This is true of every heart and says nothing about size.\n{D}: This is about scientists, not about size.\nTip: When the question names a goal, pick the choice that meets that goal, even if another one sounds nice." },
      ],
    },
    {
      key: "de14p", title: "After the War",
      body: "The treaty ended the fighting in the valley, but by then many farming families had [[1|already lost their land.]] It took a generation for the orchards to return.",
      questions: [
        { key: "de14", topic: "Rhetorical Skills", skill: "Tone & Style", category: "Knowledge of Language", qtype: "Informative Essay", difficulty: "easy", question: "[1] Which choice best keeps the tone of the passage?", choices: ["NO CHANGE", "totally gotten wiped out.", "kissed their land goodbye, big time.", "been, like, ruined already."], answer: "A", explanation: "1. The passage is serious and plain.\n2. The underlined words should sound the same.\n3. \"Already lost their land\" is clear and direct.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Totally gotten wiped out\" is slang.\n{C}: \"Big time\" is too casual for a serious topic.\n{D}: \"Like\" as a filler belongs in speech, not in an essay.\nTip: Read the sentences around it out loud. The right choice sounds like the same writer." },
      ],
    },
    {
      key: "de15p", title: "The Long Way",
      body: "Because the bridge was closed for [[1|repairs. We]] drove twenty extra miles along the river. I was the only one who didn't mind.",
      questions: [
        { key: "de15", topic: "Sentence Structure", skill: "Fragments", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "easy", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "repairs, we", "repairs; we", "repairs, and we"], answer: "B", explanation: "1. Read the first part alone: \"Because the bridge was closed for repairs\" leaves you waiting for more.\n2. A group of words that starts with \"because\" needs a complete sentence attached.\n3. Join the two with a comma.\nAnswer: {B}, repairs, we.\nWhy the others are wrong:\n{A}: The period leaves the \"because\" part as a fragment.\n{C}: A semicolon needs a complete sentence before it.\n{D}: \"Because\" already joins the two parts, so \"and\" is one joining word too many.\nTip: If a sentence starts with because, although, when or if, check that a complete sentence follows the comma." },
      ],
    },
    {
      key: "de16p", title: "High Water",
      body: "By the time the rain stopped, the creek [[1|has risen]] above the road. We stood on the porch and counted the fence posts that were still showing.",
      questions: [
        { key: "de16", topic: "Grammar and Usage", skill: "Verb Tense", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "rises", "will have risen", "had risen"], answer: "D", explanation: "1. The story is in the past: \"stopped,\" \"stood,\" \"counted.\"\n2. The creek rose before the rain stopped, so it's the earlier of two past events.\n3. \"Had\" plus the verb marks the earlier one: \"had risen.\"\nAnswer: {D}, had risen.\nWhy the others are wrong:\n{A}: \"Has risen\" ties the action to the present.\n{B}: \"Rises\" is present tense.\n{C}: \"Will have risen\" is about the future.\nTip: \"By the time\" plus a past event is a clue for \"had.\"" },
      ],
    },
    {
      key: "de17p", title: "Sharp Defenses",
      body: "[[1|Cactus spines come in many colors.]] They shade the stem from the desert sun. They slow the dry wind that would carry water away. They also stop thirsty animals from biting into the soft flesh.",
      questions: [
        { key: "de17", topic: "Organization", skill: "Topic Sentences", category: "Production of Writing", qtype: "Informative Essay", difficulty: "medium", question: "[1] Which choice best introduces the paragraph?", choices: ["NO CHANGE", "Some cacti live for more than a hundred years.", "A cactus's spines help it survive in several ways.", "Deserts are often hot in the day and cold at night."], answer: "C", explanation: "1. Read the rest of the paragraph: shade, less wind, protection from animals.\n2. Each one is a way that spines help the plant live.\n3. Pick the sentence that covers all three.\nAnswer: {C}, A cactus's spines help it survive in several ways.\nWhy the others are wrong:\n{A}: Color never comes up again.\n{B}: Age never comes up either, and \"they\" would no longer mean the spines.\n{D}: This is about deserts, not spines.\nTip: Read the whole paragraph before you choose its first sentence." },
      ],
    },
    {
      key: "de18p", title: "Early Finishers",
      body: "The students who finished [[1|early were]] allowed to sit under the oak tree. I learned to check my work slowly, because the ants were worse than the test.",
      questions: [
        { key: "de18", topic: "Punctuation", skill: "Unnecessary Commas", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "early, were", "early; were", "early—were"], answer: "A", explanation: "1. Find the subject: \"The students who finished early.\"\n2. \"Who finished early\" tells us which students, so it's needed and takes no commas.\n3. Nothing should separate the subject from its verb, \"were.\"\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: One comma can't stand between a subject and its verb.\n{C}: A semicolon needs a complete sentence on each side.\n{D}: A single dash cuts the subject off from its verb.\nTip: Never put a single comma between a subject and its verb." },
      ],
    },
    {
      key: "de19p", title: "The Tangle",
      body: "All three [[1|dogs leashes]] were knotted together by the time we reached the park. The dogs looked proud of it.",
      questions: [
        { key: "de19", topic: "Punctuation", skill: "Apostrophes", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "dog's leashes", "dogs' leashes", "dogs leashes'"], answer: "C", explanation: "1. The leashes belong to the dogs, so \"dogs\" needs an apostrophe.\n2. There are three dogs, so start with the plural: \"dogs.\"\n3. For a plural that ends in \"s,\" the apostrophe goes after the \"s\": \"dogs'.\"\nAnswer: {C}, dogs' leashes.\nWhy the others are wrong:\n{A}: Without an apostrophe, nothing shows who the leashes belong to.\n{B}: \"Dog's\" means one dog, but there are three.\n{D}: This makes the leashes the owners.\nTip: Write the owner first (dogs), then add the apostrophe right after it (dogs')." },
      ],
    },
    {
      key: "de20p", title: "The Fossil Finder",
      body: "The student [[1|who]] found the fossil had only been looking for a shady place to eat lunch. The museum named the display after the sandwich.",
      questions: [
        { key: "de20", topic: "Grammar and Usage", skill: "Relative Pronouns", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "medium", question: "[1] Which choice is best for the underlined portion?", choices: ["NO CHANGE", "whom", "which", "whose"], answer: "A", explanation: "1. Look at what follows: \"___ found the fossil.\"\n2. That blank is doing the action, so it needs a subject form.\n3. \"Who\" is the subject form for a person.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: \"Whom\" receives an action. Here the student does the finding.\n{C}: \"Which\" is for things, not people.\n{D}: \"Whose\" shows ownership and needs a noun after it.\nTip: Try \"he\" or \"him\" in the blank. \"He found it\" works, so use \"who.\" If \"him\" works, use \"whom.\"" },
      ],
    },
  ],
};
