import type { Pack } from "./types";

// Original questions written for ACT Ascend in the style of the enhanced ACT English section.
export const practiceEnglish5: Pack = {
  id: "practice-english-5",
  title: "English practice set 5 (colons, dashes and order)",
  subject: "english",
  description: "Two essays and 25 questions on colons, dashes, quotations, sentence placement and essay goals.",
  passages: [
    {
      key: "e5a",
      title: "The Woman Who Mapped the Seafloor",
      body: `In the early 1950s, most people pictured the ocean floor as [[1|flat, and empty, like]] a muddy plain. Marie Tharp suspected otherwise. A geologist at an observatory in New York, she spent her days turning columns of depth readings into [[2|drawings: and the]] drawings showed mountains.

The readings came from ships that measured depth with [[3|sound, a ping]] was sent down, and the time it took to echo back showed how deep the water was. Tharp could not collect the data [[4|herself—women]] were not allowed on the research ships at that time, so her partner, Bruce Heezen, gathered readings at sea while she worked on land.

By matching up thousands of readings, Tharp noticed something odd. [[5|A deep valley, running along the center of the Mid-Atlantic Ridge.]] A valley like that could form where the seafloor was pulling apart, [[6|a kind of movement that takes a very long time]]. Heezen called her theory "girl talk" and [[7|asks]] her to check her work.

[[8|Heezen was finally convinced.]] [[9|For instance,]] another researcher at the observatory was plotting the locations of undersea earthquakes. When the two maps were compared, the earthquakes [[10|lined up in a line that was aligned with]] the valley.

In 1977, Tharp and Heezen's map of the whole ocean floor was [[11|published; showing]] a ridge system that winds around the planet. Painted by the artist Heinrich Berann, [[12|the map made the hidden mountains easy for anyone to see.]] [[13|Berann also painted maps of mountains on land.]]`,
      questions: [
        {
          key: "e5-01", topic: "Punctuation", skill: "Unnecessary Commas", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "medium",
          question: "[1] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "flat and empty like,",
            "flat and empty, like",
            "flat, and empty like",
          ],
          answer: "C",
          explanation: "1. \"Flat and empty\" is a pair joined by \"and.\" A pair of two needs no comma.\n2. The comparison \"like a muddy plain\" is extra description, so a comma before \"like\" sets it off.\nAnswer: {C}, \"flat and empty, like\".\nWhy the others are wrong:\n{A}: The comma after \"flat\" splits a simple pair of adjectives.\n{B}: \"Like\" leads into \"a muddy plain,\" so a comma can't come between them.\n{D}: This keeps the comma that splits the pair.\nTip: With only two items, \"X and Y\" takes no comma. Save commas for lists of three or more.",
        },
        {
          key: "e5-02", topic: "Punctuation", skill: "Commas", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "medium",
          question: "[2] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "drawings, and the",
            "drawings and, the",
            "drawings; and, the",
          ],
          answer: "B",
          explanation: "1. Test the first half: \"she spent her days turning columns ... into drawings\" is a complete sentence.\n2. Test the second half: \"the drawings showed mountains\" is also complete.\n3. Join two complete sentences with a comma plus \"and.\"\nAnswer: {B}, \"drawings, and the\".\nWhy the others are wrong:\n{A}: A colon can't come right before \"and\" when the sentence simply continues.\n{C}: The comma belongs before \"and,\" not after it.\n{D}: The comma after \"and\" cuts it off from the sentence it starts.\nTip: Comma + \"and\" can join two complete sentences. The comma always goes before the \"and.\"",
        },
        {
          key: "e5-03", topic: "Punctuation", skill: "Colons", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "hard",
          question: "[3] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "sound a ping",
            "sound and, a ping",
            "sound: a ping",
          ],
          answer: "D",
          explanation: "1. \"The readings came from ships that measured depth with sound\" is a complete sentence.\n2. What follows, \"a ping was sent down ...,\" is also complete, and it explains how sound measures depth.\n3. A colon can follow a complete sentence to introduce an explanation of it.\nAnswer: {D}, \"sound: a ping\".\nWhy the others are wrong:\n{A}: This is a comma splice: a comma alone joins two complete sentences.\n{B}: With no punctuation, the two sentences run together.\n{C}: The comma is on the wrong side of \"and.\"\nTip: Before a colon you need a complete sentence. After it can come a list, an explanation or an example.",
        },
        {
          key: "e5-04", topic: "Punctuation", skill: "Dashes", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "hard",
          question: "[4] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "herself, women",
            "herself women",
            "herself—because, women",
          ],
          answer: "A",
          explanation: "1. \"Tharp could not collect the data herself\" is a complete sentence.\n2. \"Women were not allowed on the research ships at that time\" is complete too, and it gives the reason.\n3. A single dash can introduce an explanation, much like a colon, so the sentence is already correct.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: A comma alone can't join two complete sentences.\n{C}: With no punctuation, the two sentences run together.\n{D}: A comma should never split \"because\" from the words it introduces.\nTip: A single dash works like a colon. If a colon would fit and a dash is there, the dash is probably fine.",
        },
        {
          key: "e5-05", topic: "Sentence Structure", skill: "Fragments", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "medium",
          question: "[5] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "A deep valley that ran along the center of the Mid-Atlantic Ridge.",
            "Along the center of the Mid-Atlantic Ridge, a deep valley running.",
            "A deep valley ran along the center of the Mid-Atlantic Ridge.",
          ],
          answer: "D",
          explanation: "1. Look for a main verb. \"Running\" is an -ing word with no helper such as \"was,\" so it doesn't count.\n2. A sentence needs a subject and a verb that can stand alone: \"A deep valley ran.\"\nAnswer: {D}, \"A deep valley ran along the center of the Mid-Atlantic Ridge\".\nWhy the others are wrong:\n{A}: \"Running\" can't be the main verb by itself, so this is a fragment.\n{B}: \"That ran\" only describes the valley. The sentence still has no main verb.\n{C}: The order changed, but there is still no main verb.\nTip: An -ing word needs a helper (\"was running\") to be a verb. A \"that\" clause can't be the whole sentence either.",
        },
        {
          key: "e5-06", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: "Production of Writing", qtype: "Informative Essay", difficulty: "hard",
          question: "[6] Which choice best shows that Tharp's idea would have been difficult for other scientists of the time to accept?",
          choices: [
            "NO CHANGE",
            "an idea that many geologists of the day rejected",
            "an idea that she recorded carefully in her notes",
            "which is also how some valleys on land are formed",
          ],
          answer: "B",
          explanation: "1. Underline the goal: \"difficult for other scientists ... to accept.\"\n2. Look for a choice about other scientists and their doubt. Only one says they \"rejected\" the idea.\n3. It also prepares for the next sentence, in which Heezen dismisses the theory.\nAnswer: {B}, \"an idea that many geologists of the day rejected\".\nWhy the others are wrong:\n{A}: This tells how slow the movement is, not how scientists felt about the idea.\n{C}: This is about Tharp's habits, not about other scientists.\n{D}: This adds a fact about valleys but doesn't mention any doubt.\nTip: When a question states a goal, ignore which choice sounds nicest. Pick the one that does exactly that job.",
        },
        {
          key: "e5-07", topic: "Grammar and Usage", skill: "Verb Tense", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "easy",
          question: "[7] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "has asked",
            "asked",
            "asking",
          ],
          answer: "C",
          explanation: "1. \"And\" joins two things Heezen did, so the two verbs must match.\n2. The first verb is \"called,\" which is past tense, so the second is \"asked.\"\nAnswer: {C}, \"asked\".\nWhy the others are wrong:\n{A}: \"Asks\" is present tense, but the story is in the past.\n{B}: This shifts to the present perfect, which doesn't match \"called.\"\n{D}: \"Asking\" can't pair with \"called\" after \"and.\"\nTip: When \"and\" joins two verbs with one subject, put them in the same tense.",
        },
        {
          key: "e5-08", topic: "Organization", skill: "Sentence Order", category: "Production of Writing", qtype: "Informative Essay", difficulty: "hard",
          question: "[8] For the sake of the logic of the essay, the best placement for the underlined sentence is:",
          choices: [
            "where it is now.",
            "at the end of the second paragraph (after \"on land\").",
            "at the end of the third paragraph (after \"her work\").",
            "at the end of this paragraph (after \"the valley\").",
          ],
          answer: "D",
          explanation: "1. Ask what has to happen before Heezen can be \"finally convinced\": he must see strong evidence.\n2. The evidence is the match between the earthquakes and the valley, which comes at the end of this paragraph.\n3. The sentence belongs right after that evidence.\nAnswer: {D}, at the end of this paragraph (after \"the valley\").\nWhy the others are wrong:\n{A}: Here he is convinced before the essay gives any reason that would convince him.\n{B}: Tharp hasn't found the valley yet, so there is nothing to be convinced of.\n{C}: He has only just dismissed the theory, and no new evidence has appeared.\nTip: For placement questions, look for words such as \"finally\" that depend on something earlier, and make sure that thing comes first.",
        },
        {
          key: "e5-09", topic: "Organization", skill: "Transitions", category: "Production of Writing", qtype: "Informative Essay", difficulty: "medium",
          question: "[9] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "Therefore,",
            "In other words,",
            "Meanwhile,",
          ],
          answer: "D",
          explanation: "1. Read what comes before and after: Tharp was checking her work, and another researcher was plotting earthquakes.\n2. Two separate activities were going on at the same time, so use a time transition.\nAnswer: {D}, \"Meanwhile,\".\nWhy the others are wrong:\n{A}: The earthquake work isn't an example of anything in the sentence before it.\n{B}: The earthquake work wasn't a result of Heezen's request.\n{C}: This sentence adds new information. It doesn't restate anything.\nTip: Name the relationship first (result, contrast, example, same time), then choose the word that matches it.",
        },
        {
          key: "e5-10", topic: "Rhetorical Skills", skill: "Concision", category: "Knowledge of Language", qtype: "Informative Essay", difficulty: "easy",
          question: "[10] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "lined up together in alignment with",
            "lined up with",
            "were in a line that lined up with",
          ],
          answer: "C",
          explanation: "1. All four choices mean the same thing, so compare the extra words.\n2. \"Lined up with\" says it once. The others say it two or three times.\nAnswer: {C}, \"lined up with\".\nWhy the others are wrong:\n{A}: \"Lined up,\" \"in a line\" and \"aligned\" all say the same thing.\n{B}: \"Together\" and \"in alignment\" repeat \"lined up.\"\n{D}: \"In a line\" repeats \"lined up.\"\nTip: If the choices all mean the same thing, the shortest one that is still clear is usually right.",
        },
        {
          key: "e5-11", topic: "Punctuation", skill: "Semicolons", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "medium",
          question: "[11] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "published, showing",
            "published. Showing",
            "published, it showed",
          ],
          answer: "B",
          explanation: "1. Test the second part alone: \"showing a ridge system that winds around the planet.\" It isn't a complete sentence.\n2. An extra -ing phrase at the end of a sentence is joined with a comma.\nAnswer: {B}, \"published, showing\".\nWhy the others are wrong:\n{A}: A semicolon needs a complete sentence after it, and \"showing a ridge system ...\" isn't one.\n{C}: This turns the second part into a fragment.\n{D}: This is a comma splice.\nTip: Use a semicolon only where a period would also work.",
        },
        {
          key: "e5-12", topic: "Sentence Structure", skill: "Modifiers", category: "Conventions of Standard English", qtype: "Informative Essay", difficulty: "hard",
          question: "[12] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "anyone could easily see the hidden mountains.",
            "the hidden mountains became easy for anyone to see.",
            "it was easy for anyone to see the hidden mountains.",
          ],
          answer: "A",
          explanation: "1. The opening phrase is \"Painted by the artist Heinrich Berann.\" Ask what was painted: the map.\n2. The noun right after the comma must be the thing described, so \"the map\" has to come first.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: This says that \"anyone\" was painted by Berann.\n{C}: This says that Berann painted the mountains themselves.\n{D}: \"It\" doesn't name the thing that was painted.\nTip: An opening description attaches to the first noun after the comma. Check that the noun makes sense with it.",
        },
        {
          key: "e5-13", topic: "Organization", skill: "Conclusions", category: "Production of Writing", qtype: "Informative Essay", difficulty: "hard",
          question: "[13] Which choice best concludes the essay by returning to the contrast drawn in its opening sentences?",
          choices: [
            "NO CHANGE",
            "Ships still use sound to measure the depth of the water today.",
            "Where people had once pictured a muddy plain, the map showed Earth's longest mountain range.",
            "Today, both Tharp and Heezen are remembered for their many years of work.",
          ],
          answer: "C",
          explanation: "1. Go back to the opening. People pictured \"a muddy plain,\" but Tharp's drawings showed mountains.\n2. The ending must bring back both sides of that contrast: the plain and the mountains.\n3. Only one choice mentions both.\nAnswer: {C}, \"Where people had once pictured a muddy plain, the map showed Earth's longest mountain range.\"\nWhy the others are wrong:\n{A}: This adds a detail about the artist, not about the seafloor or the opening.\n{B}: This recalls the second paragraph, not the opening contrast.\n{D}: This is a general ending with no link to the opening picture.\nTip: When a question says \"returning to the opening,\" reread the first lines and look for the choice that repeats their key image.",
        },
      ],
    },
    {
      key: "e5b",
      title: "The Repair Table",
      body: `On the first Saturday of every month, the back room of our library fills with broken [[14|things; lamps,]] toasters, a music box that has forgotten its song. I started volunteering at the repair table when I was fifteen, mostly because my [[15|neighbor, Mr. Okafor needed]] someone with small hands.

My first job was a toaster that [[16|should of worked]] but didn't. Mr. Okafor would not tell me what was wrong. Instead, he told me to look, to listen and [[17|that I should smell]] for anything burnt. [[18|He had once worked for an airline in Lagos.]] I turned the toaster over and found a crumb tray packed so tightly that the lever could not drop.

Not every repair went that well. [[19|For example,]] I once spent two hours on a radio, only to make it quieter. Mr. Okafor shrugged. "A broken thing can't get much more [[20|broken" he said, "so]] you might as well try."

The stories surprised me most. Each of the visitors [[21|bring]] a broken object and a reason it matters. One woman carried in a lamp [[22|that looked fairly old]]. She did not need it, she told us. She [[23|simply possessed a desire to observe its illumination once more]].

When the bulb came on, nobody at the table [[24|said anything]]. I think about that quiet whenever I am tempted to throw something away.[[25]]`,
      questions: [
        {
          key: "e5-14", topic: "Punctuation", skill: "Colons", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium",
          question: "[14] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "things: lamps,",
            "things, lamps",
            "things lamps,",
          ],
          answer: "B",
          explanation: "1. \"The back room of our library fills with broken things\" is a complete sentence.\n2. What follows is a list of those things: lamps, toasters, a music box.\n3. A colon after a complete sentence introduces a list. The items still need commas between them.\nAnswer: {B}, \"things: lamps,\".\nWhy the others are wrong:\n{A}: A semicolon needs a complete sentence after it, and this is only a list.\n{C}: This drops the comma between the first two items in the list.\n{D}: Nothing separates the word \"things\" from the list of examples.\nTip: To choose between a semicolon and a colon, look at what comes after. A list takes a colon.",
        },
        {
          key: "e5-15", topic: "Punctuation", skill: "Commas", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium",
          question: "[15] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "neighbor Mr. Okafor, needed",
            "neighbor, Mr. Okafor, needed",
            "neighbor, Mr. Okafor, needed,",
          ],
          answer: "C",
          explanation: "1. Take out the name and read the rest: \"my neighbor needed someone with small hands.\" It still works.\n2. So the name is extra information, and extra information in the middle needs a comma on both sides.\nAnswer: {C}, \"neighbor, Mr. Okafor, needed\".\nWhy the others are wrong:\n{A}: This opens the extra information with a comma but never closes it.\n{B}: A single comma here separates the subject from its verb, \"needed.\"\n{D}: The last comma cuts \"needed\" off from \"someone.\"\nTip: Think of two commas as handles. If you can lift the words out and the sentence still works, you need both.",
        },
        {
          key: "e5-16", topic: "Grammar and Usage", skill: "Verb Forms", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "easy",
          question: "[16] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "should have work",
            "should has worked",
            "should have worked",
          ],
          answer: "D",
          explanation: "1. After \"should,\" \"could\" or \"would,\" the helper verb is \"have.\"\n2. Then use the past form: \"should have worked.\"\nAnswer: {D}, \"should have worked\".\nWhy the others are wrong:\n{A}: \"Should of\" is how \"should've\" sounds, but it isn't correct.\n{B}: After \"have,\" use the past form, \"worked.\"\n{C}: After \"should,\" the helper is always \"have.\"\nTip: \"Of\" is never a verb. If you hear \"should've,\" write \"should have.\"",
        },
        {
          key: "e5-17", topic: "Sentence Structure", skill: "Parallelism", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium",
          question: "[17] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "to smell",
            "smelling",
            "I should smell",
          ],
          answer: "B",
          explanation: "1. Find the list: \"to look, to listen and ...\"\n2. Every item in a list needs the same form, so the third is \"to smell.\"\nAnswer: {B}, \"to smell\".\nWhy the others are wrong:\n{A}: \"That I should smell\" breaks the pattern of \"to look, to listen.\"\n{C}: \"Smelling\" doesn't match the \"to\" form of the other two verbs.\n{D}: This starts a new clause in the middle of a list.\nTip: When you see a list, line the items up in your head. The form of the first two tells you the third.",
        },
        {
          key: "e5-18", topic: "Rhetorical Skills", skill: "Adding & Deleting", category: "Production of Writing", qtype: "Personal Narrative", difficulty: "hard",
          question: "[18] The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
          choices: [
            "Kept, because it proves that Mr. Okafor knew how to fix the toaster.",
            "Kept, because it explains why the narrator began to volunteer at the library.",
            "Deleted, because it interrupts the account of how the narrator found the problem.",
            "Deleted, because it contradicts an earlier description of Mr. Okafor.",
          ],
          answer: "C",
          explanation: "1. Read the sentences around it: he tells the narrator to look, listen and smell, and then the narrator turns the toaster over.\n2. Those two sentences belong together. A line about an old job comes between the instructions and the action.\n3. An interesting fact still goes if it breaks the flow of the paragraph.\nAnswer: {C}, Deleted, because it interrupts the account of how the narrator found the problem.\nWhy the others are wrong:\n{A}: Working for an airline doesn't prove that, and the paragraph doesn't need proof.\n{B}: The first paragraph already gives that reason.\n{D}: Nothing earlier conflicts with it. It is simply off topic here.\nTip: First decide keep or delete by reading without the sentence. Then check that the reason is true.",
        },
        {
          key: "e5-19", topic: "Organization", skill: "Transitions", category: "Production of Writing", qtype: "Personal Narrative", difficulty: "easy",
          question: "[19] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "Therefore,",
            "In other words,",
            "Likewise,",
          ],
          answer: "A",
          explanation: "1. The sentence before makes a general claim: \"Not every repair went that well.\"\n2. The radio is one case that shows the claim is true, so \"For example\" fits.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: The radio wasn't a result of other repairs going badly.\n{C}: The radio story is new information, not a restatement.\n{D}: \"Likewise\" would compare it to a similar case, but the toaster went well.\nTip: General statement first, then one specific case? The link is \"For example.\"",
        },
        {
          key: "e5-20", topic: "Punctuation", skill: "Quotation Punctuation", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "hard",
          question: "[20] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "broken,\" he said, \"so",
            "broken,\" he said \"so",
            "broken\", he said, \"so",
          ],
          answer: "B",
          explanation: "1. \"He said\" interrupts one spoken sentence, so it needs a comma on each side.\n2. The first comma goes inside the closing quotation mark: broken,\"\n3. The second goes after \"said,\" before the quotation starts again: he said, \"so\nAnswer: {B}, broken,\" he said, \"so.\nWhy the others are wrong:\n{A}: There is no comma between the spoken words and \"he said.\"\n{C}: The second comma is missing, so nothing leads back into the quotation.\n{D}: In American English, the comma goes inside the closing quotation mark.\nTip: Commas and periods go inside the quotation marks. An interrupting \"he said\" needs a comma before and after it.",
        },
        {
          key: "e5-21", topic: "Grammar and Usage", skill: "Subject-Verb Agreement", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "medium",
          question: "[21] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "have brought",
            "brings",
            "are bringing",
          ],
          answer: "C",
          explanation: "1. Cross out \"of the visitors.\" The subject is \"Each.\"\n2. \"Each\" means each one, so it is always singular: \"Each ... brings.\"\nAnswer: {C}, \"brings\".\nWhy the others are wrong:\n{A}: \"Bring\" matches \"visitors,\" but \"visitors\" isn't the subject.\n{B}: \"Have\" is plural too.\n{D}: \"Are\" is plural too.\nTip: Cross out phrases that start with \"of\" before you match the verb. \"Each,\" \"every\" and \"one\" are singular.",
        },
        {
          key: "e5-22", topic: "Rhetorical Skills", skill: "Supporting Details", category: "Production of Writing", qtype: "Personal Narrative", difficulty: "medium",
          question: "[22] Which choice gives the most specific support for the idea that visitors have a reason their objects matter?",
          choices: [
            "NO CHANGE",
            "with a green shade and a short cord",
            "that she had found some time ago",
            "her late brother used to read by",
          ],
          answer: "D",
          explanation: "1. The goal has two parts: be specific, and show why the object matters to her.\n2. Check each choice for a personal connection. Only the brother gives the lamp a meaning.\nAnswer: {D}, \"her late brother used to read by\".\nWhy the others are wrong:\n{A}: Its age is a vague detail, and it doesn't say why the lamp matters to her.\n{B}: This is specific, but it only tells how the lamp looks.\n{C}: This is vague, and finding a lamp isn't a reason to care about it.\nTip: \"Specific\" alone isn't enough. The detail has to support the exact idea in the question.",
        },
        {
          key: "e5-23", topic: "Rhetorical Skills", skill: "Tone & Style", category: "Knowledge of Language", qtype: "Personal Narrative", difficulty: "medium",
          question: "[23] Which choice best matches the style and tone of the essay?",
          choices: [
            "NO CHANGE",
            "just wanted to see it lit again",
            "was totally dying to get that thing glowing",
            "had an objective of restoring its function",
          ],
          answer: "B",
          explanation: "1. Notice how the narrator talks: short, plain sentences such as \"I once spent two hours on a radio.\"\n2. The moment is quiet and personal, so the words should be simple and warm.\nAnswer: {B}, \"just wanted to see it lit again\".\nWhy the others are wrong:\n{A}: \"Possessed a desire\" and \"observe its illumination\" are far too formal for this essay.\n{C}: This slang is too casual and spoils a gentle moment.\n{D}: This sounds like a business report.\nTip: Match the voice of the sentences around it. Be wary of the fanciest choice and the slangiest one.",
        },
        {
          key: "e5-24", topic: "Grammar and Usage", skill: "Double Negatives", category: "Conventions of Standard English", qtype: "Personal Narrative", difficulty: "easy",
          question: "[24] Which choice is best for the underlined portion?",
          choices: [
            "NO CHANGE",
            "didn't say nothing",
            "said nothing",
            "said not a thing",
          ],
          answer: "A",
          explanation: "1. \"Nobody\" already makes the sentence negative.\n2. A second negative would cancel the first, so \"anything\" is right and the sentence needs no change.\nAnswer: {A}, NO CHANGE.\nWhy the others are wrong:\n{B}: This stacks up three negatives.\n{C}: \"Nobody\" and \"nothing\" together make a double negative.\n{D}: \"Nobody ... not a thing\" is still a double negative.\nTip: One negative word per idea. After \"nobody,\" \"never\" or \"hardly,\" use \"any\" words.",
        },
        {
          key: "e5-25", topic: "Rhetorical Skills", skill: "Writer's Purpose", category: "Production of Writing", qtype: "Personal Narrative", difficulty: "hard",
          question: "[25] Suppose the writer's main goal had been to teach readers how to repair common household items. Would this essay accomplish that goal?",
          choices: [
            "Yes, because it describes how the narrator repaired a toaster and a radio.",
            "Yes, because Mr. Okafor gives clear directions for finding a problem.",
            "No, because it focuses on the history of the library's repair program.",
            "No, because it focuses on what the narrator learned from volunteering.",
          ],
          answer: "D",
          explanation: "1. Sum up the essay in one sentence: a volunteer learns patience, and learns why people care about old things.\n2. Compare that with the goal, \"teach readers how to repair.\" They don't match, so the answer is no.\n3. Now check the reasons. Only one describes the essay correctly.\nAnswer: {D}, No, because it focuses on what the narrator learned from volunteering.\nWhy the others are wrong:\n{A}: The radio wasn't really fixed, and the toaster is described in one sentence, not taught.\n{B}: \"Look, listen and smell\" isn't enough to teach someone a repair.\n{C}: The essay never tells how the program began.\nTip: Decide yes or no first. Then make sure the reason describes what the essay really does.",
        },
      ],
    },
  ],
};
