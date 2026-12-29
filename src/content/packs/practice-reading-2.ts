import type { Pack, PackQuestion } from "./types";

// Original passages and questions written for ACT Ascend in the style of the enhanced ACT Reading section.
const KID = "Key Ideas and Details";
const CS = "Craft and Structure";
const IKI = "Integration of Knowledge and Ideas";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceReading2: Pack = {
  id: "practice-reading-2",
  title: "Reading practice set 2",
  subject: "reading",
  description: "Six passages (fiction, social science, humanities and natural science with a chart) and 50 more questions.",
  passages: [
    {
      key: "r2a",
      title: "Literary Narrative: The Last Shift",
      body: `Abernathy Hardware closed on a Saturday in March, forty-one years after my grandfather first unlocked its front door. He told everyone it was time. He was seventy-three, his knees were bad, and a home-improvement center the size of an airplane hangar had opened out by the highway, where people could buy a hammer, a bag of mulch and a refrigerator without ever talking to anyone. "It's fine," he said whenever a customer asked. "It's time." I was fifteen, and I didn't believe him.

I worked the last shift with him. There wasn't much to do. Most of the shelves were already bare, and the few things left had orange clearance stickers on them. Around ten, Mrs. Petrakis came in and spent twenty minutes choosing two lightbulbs. She asked my grandfather which kind lasted longer, though she had been buying the same kind from him for thirty years. He explained it all again, patiently, as if she were a new customer. When she left, she held his hand for a long moment and didn't say anything.

"She didn't need lightbulbs," I said after the door closed.

"No," my grandfather said. "She didn't."

In the afternoon, a salvage dealer was coming to buy whatever was left, so we spent the slow hours sorting the screw drawers. There were hundreds of them, small wooden drawers in a wall of shelves behind the counter, each labeled in my grandfather's square handwriting. Some of the screws had ended up in the wrong drawers over the years, and he wanted them sorted before the dealer came. I didn't see why it mattered. The dealer would probably dump them all into a bucket. But I sat on the floor next to him and sorted anyway, holding each screw up to the light, and neither of us talked much.

Once, a man came in looking for a part for an old lawn mower. My grandfather took the broken piece, turned it over in his hands and went straight to a drawer near the bottom of the wall. "Everything that breaks," he told me after the man left, "has broken before. Somebody always needs the same part."

At six o'clock, he turned the sign on the door from OPEN to CLOSED for the last time. Then he took it down from its hook and handed it to me. I wasn't sure whether he meant it as a gift or as a job, something to take care of. I still have it. It hangs in my room, turned to CLOSED, and some days I still can't tell which he meant.`,
      questions: withType("Literary Narrative", [
        {
          key: "r2-01", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage mainly focuses on:",
          choices: [
            "the history of hardware stores in a small town.",
            "an argument between the narrator and his grandfather about closing the store.",
            "the narrator's plan to reopen the store when he grows up.",
            "a teenager's experience of the last day at his grandfather's hardware store.",
          ],
          answer: "D",
          explanation: "1. Trace the passage: it starts on the last Saturday, follows the last shift (Mrs. Petrakis, sorting screws, the lawn mower part) and ends with the sign at six o'clock.\n2. Everything happens on one day, seen by the teenage narrator.\nAnswer: {D}, a teenager's experience of the last day at his grandfather's hardware store.\nWhy the others are wrong:\n{A}: The store's 41 years are mentioned, but the town's hardware history isn't told.\n{B}: The narrator doubts the grandfather, but they never argue.\n{C}: The narrator never mentions reopening the store.\nTip: When a story covers one day, the main idea is usually that day and what it meant.",
        },
        {
          key: "r2-02", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "easy",
          question: "Based on the passage, one reason the store is closing is that:",
          choices: [
            "the salvage dealer offered to buy the building.",
            "a large home-improvement center opened nearby.",
            "the narrator refused to take over the business.",
            "Mrs. Petrakis stopped shopping there.",
          ],
          answer: "B",
          explanation: "1. Find the reasons in paragraph 1: the grandfather is 73, his knees are bad, and a huge home-improvement center opened by the highway.\n2. Match one of those reasons to the choices.\nAnswer: {B}, a large home-improvement center opened nearby.\nWhy the others are wrong:\n{A}: The dealer buys only leftover goods, not the building.\n{C}: Nothing says the narrator was asked to take over.\n{D}: Mrs. Petrakis has shopped there for thirty years and comes on the last day.\nTip: \"One reason\" questions: any reason the text states counts. Find the list and match.",
        },
        {
          key: "r2-03", topic: "Inferences", skill: "Characterization", category: KID, difficulty: "medium",
          question: "The narrator's statement \"I didn't believe him\" (paragraph 1) most strongly suggests that the narrator thinks his grandfather:",
          choices: [
            "is planning to open a new store as soon as this one has closed.",
            "is more upset about closing the store than he admits.",
            "is lying about his age.",
            "wants to work at the home-improvement center.",
          ],
          answer: "B",
          explanation: "1. Reread what the grandfather keeps saying: \"It's fine\" and \"It's time,\" again and again.\n2. The narrator says \"I didn't believe him.\" So the narrator thinks the calm words hide something.\n3. Later details (sorting screws carefully, the long silence) support that he's sad.\nAnswer: {B}, is more upset about closing the store than he admits.\nWhy the others are wrong:\n{A}: Nothing suggests a new store.\n{C}: His age isn't in doubt. The narrator doubts the \"It's fine.\"\n{D}: Nothing suggests he wants to work at the big store.\nTip: When a character repeats a reassuring phrase, the story is often hinting at the opposite feeling.",
        },
        {
          key: "r2-04", topic: "Inferences", skill: "Character Motivation", category: KID, difficulty: "medium",
          question: "The narrator and his grandfather agree that Mrs. Petrakis \"didn't need lightbulbs\" because she most likely:",
          choices: [
            "had already bought lightbulbs at the new store.",
            "wanted to get a discount on clearance items.",
            "was confused about which lightbulbs she usually bought and wanted to ask the grandfather.",
            "came in to say goodbye to the grandfather and the store.",
          ],
          answer: "D",
          explanation: "1. Reread her visit: she asks which bulbs last longer, though she has bought the same kind for thirty years.\n2. As she leaves, she holds his hand a long moment without speaking.\n3. The bulbs were an excuse. She came to say goodbye.\nAnswer: {D}, came in to say goodbye to the grandfather and the store.\nWhy the others are wrong:\n{A}: Nothing suggests she shopped at the new store.\n{B}: She takes twenty minutes over two bulbs, not hunting bargains.\n{C}: She has bought the same kind for thirty years, so she isn't confused.\nTip: Actions without words (holding a hand) often show a character's real reason.",
        },
        {
          key: "r2-05", topic: "Inferences", skill: "Interpreting Dialogue", category: CS, difficulty: "medium",
          question: "The grandfather's statement \"Everything that breaks has broken before\" mainly shows his:",
          choices: [
            "frustration with poorly made lawn mowers.",
            "worry that the store's shelves will break.",
            "long experience with the problems his customers bring in.",
            "belief that people should buy new tools instead of repairing old ones.",
          ],
          answer: "C",
          explanation: "1. Reread the scene: he takes the broken piece and goes straight to the right drawer.\n2. Then he says everything that breaks has broken before, and someone always needs the same part.\n3. That shows decades of seeing the same repairs.\nAnswer: {C}, long experience with the problems his customers bring in.\nWhy the others are wrong:\n{A}: He isn't frustrated. He finds the part calmly.\n{B}: The store's shelves aren't the subject.\n{D}: He sells the part for a repair, so he supports fixing old tools.\nTip: Read what the character does right before speaking. It explains the words.",
        },
        {
          key: "r2-06", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "In the context of the passage, the scene in which the narrator and his grandfather sort screws together mainly serves to:",
          choices: [
            "suggest a quiet way the two of them share the experience of the store's ending.",
            "show that the salvage dealer will pay more for sorted screws.",
            "explain how the store became so disorganized over the years that it had to be closed.",
            "reveal that the narrator plans to become a carpenter.",
          ],
          answer: "A",
          explanation: "1. Note what the narrator says: the sorting probably doesn't matter, since the dealer will dump the screws in a bucket.\n2. Note what happens anyway: the narrator sits beside him and sorts, \"and neither of us talked much.\"\n3. The task is a quiet way of sharing the ending together.\nAnswer: {A}, suggest a quiet way the two of them share the experience of the store's ending.\nWhy the others are wrong:\n{B}: The narrator guesses the dealer won't care.\n{C}: A few screws in the wrong drawers isn't the point of the scene.\n{D}: Nothing suggests a carpentry career.\nTip: When a narrator says a task doesn't matter but does it anyway, the scene is about the relationship, not the task.",
        },
        {
          key: "r2-07", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in the passage, the phrase \"salvage dealer\" most nearly refers to someone who:",
          choices: [
            "repairs broken lawn mowers.",
            "buys used or leftover goods.",
            "builds new hardware stores.",
            "manages a large home-improvement center.",
          ],
          answer: "B",
          explanation: "1. Reread: \"a salvage dealer was coming to buy whatever was left.\"\n2. So a salvage dealer buys leftover goods.\nAnswer: {B}, buys used or leftover goods.\nWhy the others are wrong:\n{A}: The lawn mower man is a different person.\n{C}: Nothing about building stores.\n{D}: The big store isn't connected to the dealer.\nTip: Unfamiliar terms are usually explained by the words in the same sentence.",
        },
        {
          key: "r2-08", topic: "Inferences", skill: "Interpreting Statements", category: IKI, difficulty: "hard",
          question: "The narrator's uncertainty about whether the sign was \"a gift or a job\" most strongly suggests that the sign represents:",
          choices: [
            "the narrator's dislike of the hardware store.",
            "both a keepsake of the store and a responsibility to remember it.",
            "a reward for working the last shift.",
            "a reminder that the grandfather plans to reopen the store in another place someday.",
          ],
          answer: "B",
          explanation: "1. Think about each word: a gift is a keepsake, and a job is something to take care of.\n2. The narrator still can't decide, so the sign seems to hold both meanings.\nAnswer: {B}, both a keepsake of the store and a responsibility to remember it.\nWhy the others are wrong:\n{A}: The narrator keeps the sign on the wall, so there's no dislike.\n{C}: The narrator doesn't see it as a simple reward.\n{D}: It's turned to CLOSED and the store is gone, so there's no reopening.\nTip: When a narrator can't choose between two meanings, the answer often includes both.",
        },
      ]),
    },
    {
      key: "r2b",
      title: "Social Science: The Psychology of Waiting",
      body: `Nobody likes to wait, but some waits feel much worse than others. Ten minutes in a doctor's office with nothing to do can feel longer than half an hour at a busy restaurant with friends. In a widely cited 1985 essay, the researcher David Maister argued that how long a wait feels depends less on the clock than on how the wait is experienced. Businesses have spent decades acting on that idea.

One of Maister's central points was that idle time feels longer than occupied time. That is why some hotels have placed mirrors near elevators: guests who are checking their hair or straightening their clothes are less likely to notice how long the elevator takes. Restaurants hand waiting customers menus, and amusement parks decorate their lines with videos, props and changing scenery, so that people have something to look at.

Uncertain waits also feel longer than known, finite waits. A passenger told that the bus will arrive "soon" may grow more anxious than one told it will arrive in twelve minutes, even if both wait the same amount of time. For this reason, many businesses post estimated wait times. Some theme parks have been reported to post estimates a little longer than the actual wait. When the line moves faster than promised, guests feel a small sense of relief rather than frustration.

Fairness matters too. People become angry when someone who arrived later is served first. A single line that feeds many cashiers, common in banks and some stores, may not be faster than several separate lines, but it guarantees that customers are served in the order in which they arrived, and customers tend to prefer it.

One story, often repeated in discussions of waiting, involves an airport whose passengers complained about long waits at baggage claim. According to the story, the airport hired more baggage handlers and cut the wait, but the complaints continued. Then it moved the arrival gates farther from baggage claim, so that passengers spent most of the time walking rather than standing. The complaints nearly stopped, even though the total time was about the same.

Not everyone is comfortable with these techniques. Critics point out that many of them change how a wait feels without making it any shorter. A business that spends money on mirrors and videos, they argue, might do better to spend it on more staff. Supporters reply that some waits cannot be shortened, and that making them less unpleasant is still worth doing. Both sides agree on one thing: the minutes on the clock are only part of the story.`,
      questions: withType("Social Science", [
        {
          key: "r2-09", topic: "Author's Purpose", skill: "Purpose of Passage", category: CS, difficulty: "medium",
          question: "The main purpose of the passage is to:",
          choices: [
            "explain why some waits feel longer than others and how businesses respond.",
            "argue that businesses should hire more workers instead of decorating lines.",
            "describe the history of the airport baggage industry.",
            "compare waiting times in different countries.",
          ],
          answer: "A",
          explanation: "1. Skim each paragraph: Maister's idea (1), idle time (2), uncertain waits (3), fairness (4), the airport story (5), critics and supporters (6).\n2. Together: why some waits feel longer and what businesses do about it.\nAnswer: {A}, explain why some waits feel longer than others and how businesses respond.\nWhy the others are wrong:\n{B}: That's the critics' view, reported but not argued by the author.\n{C}: The airport story is one example.\n{D}: Countries aren't compared.\nTip: When an author presents both sides, the purpose is to explain, not to argue.",
        },
        {
          key: "r2-10", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, some hotels have placed mirrors near elevators in order to:",
          choices: [
            "give guests something to occupy them while they wait.",
            "make the hallways look larger.",
            "help guests find the elevators more easily.",
            "discourage guests from taking the stairs when the elevators are crowded.",
          ],
          answer: "A",
          explanation: "1. Find the mirrors in paragraph 2.\n2. Read: guests checking their hair \"are less likely to notice how long the elevator takes.\"\n3. That's an example of occupied time feeling shorter.\nAnswer: {A}, give guests something to occupy them while they wait.\nWhy the others are wrong:\n{B}: Making hallways look larger isn't mentioned.\n{C}: Finding elevators isn't mentioned.\n{D}: Stairs aren't mentioned.\nTip: Connect each example to the paragraph's main point. Here, the point is idle vs. occupied time.",
        },
        {
          key: "r2-11", topic: "Inferences", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "Based on the passage, posting a wait time slightly longer than the actual wait is most likely intended to:",
          choices: [
            "discourage guests from joining the line when the park is already too crowded.",
            "make the line move faster.",
            "give workers more time to prepare rides.",
            "leave guests pleasantly surprised when the wait ends early.",
          ],
          answer: "D",
          explanation: "1. Reread paragraph 3: when the line moves faster than promised, guests \"feel a small sense of relief rather than frustration.\"\n2. So the longer estimate is meant to make the real wait feel like good news.\nAnswer: {D}, leave guests pleasantly surprised when the wait ends early.\nWhy the others are wrong:\n{A}: The goal isn't to drive guests away.\n{B}: A sign can't make the line move faster.\n{C}: Ride preparation isn't mentioned.\nTip: Look for the sentence that explains the result. It's often right after the example.",
        },
        {
          key: "r2-12", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 3, the word \"finite\" most nearly means:",
          choices: ["very short.", "pleasant.", "having a known end.", "carefully planned."],
          answer: "C",
          explanation: "1. Reread: \"Uncertain waits also feel longer than known, finite waits.\"\n2. \"Finite\" is paired with \"known\" and set against \"uncertain.\"\n3. The example: twelve minutes has a known end, unlike \"soon.\"\nAnswer: {C}, having a known end.\nWhy the others are wrong:\n{A}: A finite wait can be long. Twelve minutes is the example, not \"short.\"\n{B}: \"Pleasant\" doesn't fit the contrast with \"uncertain.\"\n{D}: \"Carefully planned\" doesn't fit either.\nTip: Words joined by \"and\" or set against \"not\" are clues to meaning.",
        },
        {
          key: "r2-13", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "medium",
          question: "According to the passage, customers tend to prefer a single line feeding many cashiers because it:",
          choices: [
            "is always faster than several separate lines, no matter how many cashiers are working.",
            "serves customers in the order in which they arrived.",
            "lets customers choose their cashier.",
            "allows them to wait while sitting down.",
          ],
          answer: "B",
          explanation: "1. Find the single line in paragraph 4.\n2. Read: it \"may not be faster\" but \"guarantees that customers are served in the order in which they arrived.\"\nAnswer: {B}, serves customers in the order in which they arrived.\nWhy the others are wrong:\n{A}: The passage says it may not be faster.\n{C}: In a single line, you can't choose a cashier.\n{D}: Sitting isn't mentioned.\nTip: Watch for choices that contradict a careful word like \"may not.\"",
        },
        {
          key: "r2-14", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The story about the airport baggage claim mainly illustrates the idea that:",
          choices: [
            "airports should hire more baggage handlers.",
            "passengers prefer to walk long distances.",
            "the baggage claim wait was shortened to almost nothing once the airport hired more workers.",
            "people mind waiting less when they are busy than when they are standing idle.",
          ],
          answer: "D",
          explanation: "1. Reread the story: more handlers cut the wait, but complaints continued. Then passengers walked longer, and complaints nearly stopped, with the same total time.\n2. The change was walking instead of standing idle.\n3. That illustrates Maister's point: idle time feels longer.\nAnswer: {D}, people mind waiting less when they are busy than when they are standing idle.\nWhy the others are wrong:\n{A}: Hiring more handlers didn't stop the complaints.\n{B}: Passengers don't prefer walking. Walking just keeps them busy.\n{C}: Hiring workers cut the wait, but the passage never says to almost nothing, and the complaints continued.\nTip: In a story, compare what changed and what didn't. The lesson is in the difference.",
        },
        {
          key: "r2-15", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "hard",
          question: "The author's use of the phrase \"According to the story\" in paragraph 5 most nearly suggests that the author:",
          choices: [
            "is presenting the story as it is commonly told without confirming every detail.",
            "has personally checked the airport's records.",
            "believes the story is completely false.",
            "heard the story directly from the airport's managers and is repeating what they said.",
          ],
          answer: "A",
          explanation: "1. Notice the wording: the story is \"often repeated,\" and the details come \"according to the story.\"\n2. That means the author is passing the story along without vouching for it.\nAnswer: {A}, is presenting the story as it is commonly told without confirming every detail.\nWhy the others are wrong:\n{B}: Nothing suggests the author checked any records.\n{C}: The author uses the story as an example, so they don't think it's false.\n{D}: No managers are mentioned as sources.\nTip: Phrases like \"according to,\" \"reportedly\" and \"the story goes\" mean \"this is what people say.\"",
        },
        {
          key: "r2-16", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "Based on the last paragraph, critics and supporters of these techniques would most likely agree that:",
          choices: [
            "mirrors and videos are a waste of money.",
            "businesses should never post estimated wait times.",
            "the techniques change how a wait feels even when they don't make it shorter.",
            "every wait can be shortened if a business tries hard enough.",
          ],
          answer: "C",
          explanation: "1. Read both sides: critics say the techniques change how a wait feels without making it shorter. Supporters say making unavoidable waits less unpleasant is worthwhile.\n2. Both accept that the techniques change the feeling, not the length.\n3. The last sentence confirms they agree: clock minutes are \"only part of the story.\"\nAnswer: {C}, the techniques change how a wait feels even when they don't make it shorter.\nWhy the others are wrong:\n{A}: Only the critics think so.\n{B}: Neither side says this.\n{D}: Supporters say some waits can't be shortened.\nTip: \"Both would agree\" answers are usually stated by one side and accepted by the other.",
        },
      ]),
    },
    {
      key: "r2c",
      title: "Humanities: The Puzzle That Became a Craze",
      body: `On December 21, 1913, readers of the New York World found something new in the newspaper's Sunday supplement. Arthur Wynne, an editor, had created a diamond-shaped grid of white squares with numbered clues. He called it a "word-cross." Within weeks, according to a story that has been told ever since, a typesetting mix-up flipped the name to "cross-word," and the new name stuck.

Wynne did not invent the idea of fitting words together. Word squares, in which the same words read across and down, had been popular puzzles for centuries. What made Wynne's puzzle different was that the words reading across were not the same as the words reading down. Each answer crossed several others, and each letter belonged to two words at once. A solver who was stuck on one clue could fill in a few crossing words and see a pattern emerge. The answers supported one another.

For about a decade, crosswords stayed a modest newspaper feature. Then, in 1924, a small new publishing company called Simon & Schuster released a book made entirely of crossword puzzles, sold with a pencil attached. It became a best seller, and the puzzle turned into a national craze. People solved crosswords on trains, in offices and at the dinner table. Dictionaries sold out in some stores.

Not everyone was pleased. Some critics called the craze a passing fad. Others worried that it would distract people from serious reading, or that grown adults were wasting hours on what amounted to a game. The New York Times, in an editorial, described crossword solving as a "sinful waste" of time.

The fad did not pass. Crosswords became a fixture of newspapers across the country, and in 1942 the same New York Times began publishing a crossword of its own. Some historians have suggested that the paper's editors thought a puzzle might offer readers a distraction from grim news during World War II. Whatever the reason, the Times puzzle went on to become one of the best known in the world.

Longtime solvers often describe the experience less as a test of knowledge than as a kind of conversation. Every clue is written by a person, the puzzle's constructor, who may hide a pun in a short phrase or use a familiar word in an unexpected way. To solve the puzzle, the solver has to figure out not only what a clue means but what the constructor intended it to mean. In that sense, a crossword is a puzzle about language and also a puzzle about another mind.`,
      questions: withType("Humanities", [
        {
          key: "r2-17", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage is primarily concerned with:",
          choices: [
            "how the crossword puzzle began and grew into a lasting part of popular culture.",
            "the life and career of Arthur Wynne.",
            "the reasons newspapers lost readers in the twentieth century and how puzzles won them back.",
            "the rules for constructing a crossword puzzle.",
          ],
          answer: "A",
          explanation: "1. Trace the passage: 1913 start, how it differed from word squares, the 1924 craze, critics, the Times puzzle, what solving is like.\n2. Together: how crosswords began and became lasting.\nAnswer: {A}, how the crossword puzzle began and grew into a lasting part of popular culture.\nWhy the others are wrong:\n{B}: Wynne appears only at the start.\n{C}: Newspapers losing readers isn't discussed.\n{D}: Rules for constructing puzzles aren't given.\nTip: A passage that moves through time is usually about how something developed.",
        },
        {
          key: "r2-18", topic: "Supporting Details", skill: "Comparisons", category: KID, difficulty: "medium",
          question: "According to the passage, Wynne's puzzle differed from earlier word squares in that it:",
          choices: [
            "was printed in a newspaper rather than a book.",
            "had no clues at all.",
            "was shaped like a square rather than a diamond.",
            "used different words across and down that shared letters where they crossed.",
          ],
          answer: "D",
          explanation: "1. Find the comparison in paragraph 2: word squares use the same words across and down.\n2. Wynne's puzzle used different words across and down, and each letter belonged to two words.\nAnswer: {D}, used different words across and down that shared letters where they crossed.\nWhy the others are wrong:\n{A}: Where earlier puzzles were printed isn't the stated difference.\n{B}: Wynne's puzzle had numbered clues.\n{C}: His was diamond-shaped.\nTip: \"What made X different\" usually appears right after a sentence about the older version.",
        },
        {
          key: "r2-19", topic: "Vocabulary in Context", skill: "Interpreting Statements", category: CS, difficulty: "medium",
          question: "In paragraph 2, the statement \"The answers supported one another\" most nearly means that:",
          choices: [
            "every clue in the puzzle had the same answer.",
            "solvers usually worked on puzzles in teams.",
            "the puzzle's answers were printed in the next day's paper.",
            "filling in some answers helped a solver figure out others.",
          ],
          answer: "D",
          explanation: "1. Read the sentence before: a stuck solver \"could fill in a few crossing words and see a pattern emerge.\"\n2. Since letters are shared, solving one answer gives letters to others.\nAnswer: {D}, filling in some answers helped a solver figure out others.\nWhy the others are wrong:\n{A}: Each clue has its own answer.\n{B}: Teams aren't mentioned.\n{C}: Printing answers isn't mentioned.\nTip: To interpret a short summary sentence, read the sentence before it. It usually explains it.",
        },
        {
          key: "r2-20", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, one concern critics had about the crossword craze was that it would:",
          choices: [
            "cause dictionaries to become more expensive.",
            "make newspapers too long.",
            "distract people from serious reading.",
            "be too difficult for most people.",
          ],
          answer: "C",
          explanation: "1. Find the critics in paragraph 4.\n2. Read: some \"worried that it would distract people from serious reading.\"\nAnswer: {C}, distract people from serious reading.\nWhy the others are wrong:\n{A}: Dictionaries selling out is in paragraph 3, not a critic's worry.\n{B}: Newspaper length isn't mentioned.\n{D}: Difficulty isn't a critic's concern.\nTip: Make sure the detail comes from the right paragraph and the right speaker.",
        },
        {
          key: "r2-21", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "The author most likely mentions that the New York Times once called crossword solving a \"sinful waste\" and later published its own puzzle in order to:",
          choices: [
            "suggest that the Times was the first newspaper to print crosswords.",
            "show how completely the crossword eventually won over even its critics.",
            "criticize the Times for changing its opinion.",
            "prove that crosswords were most popular during World War II, when paper was hard to find.",
          ],
          answer: "B",
          explanation: "1. Note the contrast: the Times once called crosswords a \"sinful waste,\" then later published one that became world famous.\n2. Even a harsh critic came around, which shows how completely crosswords won out.\nAnswer: {B}, show how completely the crossword eventually won over even its critics.\nWhy the others are wrong:\n{A}: The New York World printed the first one.\n{C}: The author doesn't criticize the change.\n{D}: The war is a possible reason for one puzzle, not proof of peak popularity.\nTip: When an author mentions a reversal, it usually shows how big a change was.",
        },
        {
          key: "r2-22", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 5, the word \"fixture\" most nearly means:",
          choices: [
            "a piece of hardware attached to a wall.",
            "a permanent, established part.",
            "a sporting event.",
            "a repaired object.",
          ],
          answer: "B",
          explanation: "1. Reread: \"The fad did not pass. Crosswords became a fixture of newspapers.\"\n2. The opposite of a passing fad is something permanent.\nAnswer: {B}, a permanent, established part.\nWhy the others are wrong:\n{A}: That's a literal fixture, like a light. It doesn't fit newspapers.\n{C}: \"Fixture\" can mean a sports match, but not here.\n{D}: Nothing is repaired.\nTip: Context contrasts (\"did not pass\") tell you which meaning fits.",
        },
        {
          key: "r2-23", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "The author presents the idea that the Times began its crossword to distract readers from wartime news as:",
          choices: [
            "a fact proven by the paper's records.",
            "a claim the author strongly rejects.",
            "the only reason any newspaper published crosswords.",
            "a possible explanation suggested by some historians.",
          ],
          answer: "D",
          explanation: "1. Find the wording: \"Some historians have suggested...\"\n2. The next sentence begins \"Whatever the reason,\" which shows the author isn't sure.\nAnswer: {D}, a possible explanation suggested by some historians.\nWhy the others are wrong:\n{A}: \"Suggested\" isn't \"proven.\"\n{B}: The author doesn't reject it.\n{C}: It's about the Times, not every newspaper.\nTip: Words like \"suggested,\" \"may\" and \"perhaps\" mark ideas as possibilities.",
        },
        {
          key: "r2-24", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on the last paragraph, solving a crossword most nearly involves:",
          choices: [
            "memorizing as many dictionary words as possible.",
            "interpreting the intentions of the person who wrote the clues.",
            "competing against other solvers to finish the whole grid in the fastest time.",
            "creating clues for other people to solve.",
          ],
          answer: "B",
          explanation: "1. Reread the last paragraph: the solver must figure out what the constructor \"intended\" a clue to mean.\n2. It's \"a puzzle about another mind.\"\nAnswer: {B}, interpreting the intentions of the person who wrote the clues.\nWhy the others are wrong:\n{A}: The paragraph says it's less a test of knowledge.\n{C}: Speed and competition aren't mentioned.\n{D}: The solver solves clues; the constructor writes them.\nTip: The final sentence of a passage often states the idea most directly.",
        },
      ]),
    },
    {
      key: "r2d",
      title: "Natural Science: When Lakes Turn Over",
      figure: "reading/pr2-lake.svg",
      body: `Most substances become denser as they get colder. Fresh water is an exception. As it cools, water grows denser until it reaches about 4°C (39°F). Below that temperature it becomes slightly less dense again, and when it freezes into ice it becomes light enough to float. This unusual property shapes life in lakes across much of the world.

In summer, the sun warms the surface of a deep lake. The warm water at the top is less dense than the cold water beneath it, so it floats there, forming a distinct upper layer. Below it lies a layer of cold, dense water that stays close to 4°C all year. Between them is a zone called the thermocline, where the temperature drops sharply over a short distance. The figure shows a temperature profile of the kind that might be measured in a deep lake in midsummer.

Because the layers have different densities, they mix very little. Wind stirs the warm upper layer, keeping it supplied with oxygen from the air, but that mixing rarely reaches the bottom. Meanwhile, bacteria in the deep water break down dead plants and animals that sink from above, using up oxygen as they do. By late summer, the bottom of some lakes holds so little oxygen that few fish can live there.

In autumn, the air cools and so does the lake's surface. As the surface water cools, it becomes denser. Eventually its temperature, and so its density, matches that of the water below, and the barrier between the layers disappears. Now even a moderate wind can mix the whole lake from top to bottom. This event, called fall turnover, carries oxygen down to the depths and brings nutrients from the bottom up toward the surface.

In winter, the surface water keeps cooling below 4°C. Now it is less dense than the water below, so it stays on top, and eventually it freezes. The ice acts as a lid, protecting the water beneath from the cold air. Under the ice, the water near the bottom remains close to 4°C, and fish can survive the winter there.

When spring comes, the ice melts and the surface water warms toward 4°C. Once again the whole lake reaches nearly the same density, and the wind mixes it in a spring turnover. Then the sun warms the surface further, the layers form again, and the yearly cycle begins anew.

If water behaved like most substances, the coldest water would always sink, and lakes in cold climates might freeze from the bottom up. Instead, a small quirk in how water's density changes allows lakes to stay liquid beneath the ice and to breathe twice a year.`,
      questions: withType("Natural Science", [
        {
          key: "r2-25", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The main idea of the passage is that:",
          choices: [
            "water's unusual density causes lakes to form layers and to mix at certain times of the year.",
            "most lakes freeze solid in winter.",
            "bacteria are the main cause of low oxygen in lakes.",
            "wind is the most important factor in a lake's temperature.",
          ],
          answer: "A",
          explanation: "1. List the paragraphs: water's densest point near 4°C, summer layers, low oxygen, fall turnover, winter ice, spring turnover, why the quirk matters.\n2. They all follow from water's unusual density.\nAnswer: {A}, water's unusual density causes lakes to form layers and to mix at certain times of the year.\nWhy the others are wrong:\n{B}: The passage says lakes stay liquid beneath the ice.\n{C}: Bacteria are one detail in one paragraph.\n{D}: Wind does the mixing, but density decides when it can.\nTip: Find the idea that explains every paragraph. Details explain only one.",
        },
        {
          key: "r2-26", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, fresh water is densest at a temperature of about:",
          choices: ["0°C.", "4°C.", "20°C.", "24°C."],
          answer: "B",
          explanation: "1. Find paragraph 1: water \"grows denser until it reaches about 4°C.\"\n2. Below that, it becomes less dense again.\nAnswer: {B}, 4°C.\nWhy the others are wrong:\n{A}: 0°C is freezing, and ice is less dense.\n{C}: 20°C is warm surface water.\n{D}: 24°C is the warmest surface water in the figure.\nTip: Densest means heaviest for its size: that water sinks to the bottom.",
        },
        {
          key: "r2-27", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "medium",
          question: "According to the figure, the water temperature drops most sharply between which depths?",
          choices: ["0 m and 4 m", "12 m and 16 m", "16 m and 20 m", "6 m and 10 m"],
          answer: "D",
          explanation: "1. Read the graph from 6 m to 10 m: about 20°C down to 7°C, a drop of 13 degrees.\n2. Compare: the other ranges change by only about a degree.\n3. The steepest drop is the thermocline.\nAnswer: {D}, 6 m and 10 m.\nWhy the others are wrong:\n{A}: The top 4 m stays warm, near 23–24°C.\n{B}: The deep water barely changes.\n{C}: The deep water barely changes here too.\nTip: On a graph, \"most sharply\" means the steepest part of the line.",
        },
        {
          key: "r2-28", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "easy",
          question: "According to the figure, the water temperature at a depth of 20 m is closest to:",
          choices: ["24°C.", "12°C.", "7°C.", "4°C."],
          answer: "D",
          explanation: "1. Find 20 m on the depth axis: the last point.\n2. Read across: about 4°C.\n3. That matches the passage: deep water stays near 4°C.\nAnswer: {D}, 4°C.\nWhy the others are wrong:\n{A}: 24°C is near the surface.\n{B}: 12°C is within the thermocline.\n{C}: 7°C is near 10 m.\nTip: Check your graph reading against the text when it gives the same number.",
        },
        {
          key: "r2-29", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, the bottom of some lakes holds little oxygen by late summer because:",
          choices: [
            "the deep water is cut off from mixing while bacteria use up its oxygen.",
            "the ice on the surface blocks oxygen from the air.",
            "fish in the deep water consume all the oxygen.",
            "the deep water warms up during the summer and loses its oxygen to the layers above it.",
          ],
          answer: "A",
          explanation: "1. Reread paragraph 3: wind mixing \"rarely reaches the bottom,\" so no new oxygen gets there.\n2. Meanwhile, bacteria use up oxygen as they break down dead material.\n3. Both together leave the bottom low on oxygen.\nAnswer: {A}, the deep water is cut off from mixing while bacteria use up its oxygen.\nWhy the others are wrong:\n{B}: Ice forms in winter, not summer.\n{C}: The passage says bacteria use the oxygen, and few fish live there.\n{D}: The deep water stays cold, near 4°C.\nTip: Cause questions often need two parts. Pick the choice that includes both.",
        },
        {
          key: "r2-30", topic: "Supporting Details", skill: "Sequence", category: KID, difficulty: "medium",
          question: "According to the passage, fall turnover happens when:",
          choices: [
            "the lake's surface freezes into ice.",
            "the surface water cools until its density matches that of the deeper water.",
            "bacteria release oxygen into the deep water.",
            "the sun warms the deep water to the same temperature as the surface.",
          ],
          answer: "B",
          explanation: "1. Reread paragraph 4: the surface cools until \"its temperature, and so its density, matches that of the water below.\"\n2. Then the barrier disappears and wind mixes the whole lake.\nAnswer: {B}, the surface water cools until its density matches that of the deeper water.\nWhy the others are wrong:\n{A}: Freezing happens later, in winter.\n{C}: Bacteria use up oxygen; they don't release it.\n{D}: The surface cools down. The deep water isn't warmed.\nTip: For sequence questions, find the trigger word: \"eventually,\" \"when,\" \"once.\"",
        },
        {
          key: "r2-31", topic: "Vocabulary in Context", skill: "Figurative Language", category: CS, difficulty: "medium",
          question: "In the last paragraph, the phrase \"to breathe twice a year\" most nearly refers to:",
          choices: [
            "fish rising to the surface for air.",
            "ice melting and refreezing.",
            "the spring and fall turnovers that carry oxygen through the lake.",
            "wind blowing across the lake each season.",
          ],
          answer: "C",
          explanation: "1. Recall the two turnovers: fall and spring, when the lake mixes top to bottom.\n2. Each turnover carries oxygen down to the depths, like taking a breath.\nAnswer: {C}, the spring and fall turnovers that carry oxygen through the lake.\nWhy the others are wrong:\n{A}: Fish rising for air isn't described.\n{B}: Ice melts once, in spring.\n{D}: Wind blows all year, not just twice.\nTip: \"Twice a year\" is a clue. Find the two events the passage describes.",
        },
        {
          key: "r2-32", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "hard",
          question: "Based on the passage, if fresh water were densest at 0°C instead of about 4°C, the water at the bottom of a deep lake in winter would most likely be:",
          choices: [
            "warmer than it is now, because the ice above it would trap heat all winter long.",
            "exactly the same temperature as it is now.",
            "filled with more oxygen than it is now.",
            "colder than it is now, because the coldest water would sink.",
          ],
          answer: "D",
          explanation: "1. Recall the last paragraph: if water behaved like most substances, \"the coldest water would always sink.\"\n2. So in winter the coldest water, near 0°C, would collect at the bottom.\n3. That's colder than today's 4°C.\nAnswer: {D}, colder than it is now, because the coldest water would sink.\nWhy the others are wrong:\n{A}: The densest water sinks. Ice on top doesn't change that.\n{B}: The densest temperature would change, so the bottom would too.\n{C}: Oxygen isn't connected to this change in the passage.\nTip: For \"what if\" questions, find where the passage describes the alternative and apply it.",
        },
        {
          key: "r2-33", topic: "Inferences", skill: "Text and Graphics", category: IKI, difficulty: "medium",
          question: "The figure most directly supports which statement from the passage?",
          choices: [
            "When it freezes into ice, water becomes light enough to float.",
            "Bacteria in the deep water break down dead plants and animals.",
            "In summer, a layer of cold, dense water lies beneath a warmer upper layer.",
            "In spring, the wind mixes the whole lake.",
          ],
          answer: "C",
          explanation: "1. Note what the figure shows: midsummer temperatures, warm at the top (about 23–24°C) and cold at depth (about 4–5°C).\n2. Match that to a statement about summer layers.\nAnswer: {C}, In summer, a layer of cold, dense water lies beneath a warmer upper layer.\nWhy the others are wrong:\n{A}: The figure shows no ice.\n{B}: The figure shows no bacteria.\n{D}: The figure is from midsummer, not spring.\nTip: A figure can only support claims about what it actually shows: here, summer temperatures by depth.",
        },
      ]),
    },
    {
      key: "r2e",
      title: "Social Science: The Day of Two Noons",
      body: `For most of human history, "noon" meant the moment the sun stood highest in the sky. Towns set their clocks by it. Because the sun reaches its highest point later the farther west you go, every town's noon was slightly different. When it was noon in Chicago, clocks in Pittsburgh, several hundred miles to the east, read about half past twelve.

For people who rarely traveled far, this local time worked well. The railroads changed that. A train could now cover hundreds of miles in a day, and every town it passed through kept its own time. To keep their schedules straight, railroad companies used their own times, often based on the clock in a major city on their route. Some large stations hung several clocks on the wall, one for each railroad that used the station, and each showed a different time. Travelers trying to make a connection could easily miss a train.

In the early 1880s, the major railroads agreed to a solution. They divided the country into a small number of time zones, each roughly fifteen degrees of longitude wide, in which every clock would show the same time. On November 18, 1883, the railroads switched to the new system. In many towns, clocks were stopped or reset when local noon arrived, so that some people heard church bells ring noon twice: once by the old local time and again by the new standard time. Newspapers called it "the day of two noons."

Not everyone was happy. Some towns refused to change their clocks for years. Critics complained that the sun, not a railroad company, should decide when it was noon, and some newspapers objected that private businesses had changed the nation's time without asking anyone. For a while, many towns kept two times at once, using local time for daily life and railroad time for catching trains.

Over time, the convenience of standard time won out, and more cities and states adopted it. The federal government did not make the time zones official until 1918, about thirty-five years after the railroads had begun using them. By then, the arrangement was so familiar that the law mostly confirmed what Americans were already doing.

Standard time is a compromise. Within a time zone, clocks no longer match the sun exactly. In a town near the western edge of a zone, the sun may reach its highest point well after the clocks say twelve. In exchange, everyone in the zone shares the same time, and a train schedule, a phone call or a television broadcast means the same thing to people hundreds of miles apart.`,
      questions: withType("Social Science", [
        {
          key: "r2-34", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage is mainly about:",
          choices: [
            "how the United States moved from local time to standard time zones.",
            "the history of railroad construction in the United States during the nineteenth century.",
            "how church bells were used to tell time.",
            "the effects of standard time on television broadcasts.",
          ],
          answer: "A",
          explanation: "1. Trace the passage: local noon, railroad confusion, the 1883 switch, critics, the 1918 law, the compromise.\n2. Together: how the country moved from local time to time zones.\nAnswer: {A}, how the United States moved from local time to standard time zones.\nWhy the others are wrong:\n{B}: Railroad construction isn't described.\n{C}: Church bells appear in one detail.\n{D}: Broadcasts appear in one sentence.\nTip: Choose the answer that covers the start (local time) and the end (time zones).",
        },
        {
          key: "r2-35", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "easy",
          question: "According to the passage, local noon was different in Chicago and Pittsburgh because:",
          choices: [
            "Pittsburgh used railroad time and Chicago did not.",
            "Chicago's clocks were less accurate.",
            "the sun reaches its highest point later in places farther west.",
            "the two cities were in different time zones before 1883.",
          ],
          answer: "C",
          explanation: "1. Reread paragraph 1: \"the sun reaches its highest point later the farther west you go.\"\n2. Chicago is west of Pittsburgh, so Chicago's noon comes later.\nAnswer: {C}, the sun reaches its highest point later in places farther west.\nWhy the others are wrong:\n{A}: Railroad time isn't the reason for local noon.\n{B}: Accuracy isn't the issue.\n{D}: Time zones didn't exist before 1883.\nTip: Watch for anachronisms: a choice that uses something that didn't exist yet.",
        },
        {
          key: "r2-36", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The detail about stations hanging several clocks on the wall mainly serves to:",
          choices: [
            "show that stations were well decorated.",
            "illustrate the confusion that separate railroad times caused.",
            "suggest that railroad companies were careless about running their trains on time.",
            "explain how clocks were manufactured.",
          ],
          answer: "B",
          explanation: "1. Reread: each clock showed a different time, one for each railroad.\n2. The next sentence: travelers \"could easily miss a train.\"\n3. So the clocks illustrate the confusion.\nAnswer: {B}, illustrate the confusion that separate railroad times caused.\nWhy the others are wrong:\n{A}: Decoration isn't the point.\n{C}: Each railroad kept its own time on purpose, not carelessly.\n{D}: Clock manufacturing isn't discussed.\nTip: A detail's purpose is often stated in the next sentence.",
        },
        {
          key: "r2-37", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "medium",
          question: "According to the passage, some people heard noon twice on November 18, 1883, because:",
          choices: [
            "churches rang their bells twice to celebrate the change.",
            "trains arrived at noon in two different time zones.",
            "towns reset their clocks to the new standard time after local noon.",
            "newspapers announced the time twice that day.",
          ],
          answer: "C",
          explanation: "1. Reread paragraph 3: clocks were stopped or reset at local noon.\n2. So bells rang noon once by local time, then again by the new standard time.\nAnswer: {C}, towns reset their clocks to the new standard time after local noon.\nWhy the others are wrong:\n{A}: The bells weren't a celebration.\n{B}: Trains aren't the reason.\n{D}: Newspapers named the day, but didn't cause two noons.\nTip: Find the exact sentence with the event named in the question.",
        },
        {
          key: "r2-38", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "Based on the passage, critics of standard time would most likely agree with which statement?",
          choices: [
            "Railroads should have used even more time zones.",
            "The time of day should be decided by the sun, not by a company.",
            "The federal government acted too quickly in 1918.",
            "Standard time made it harder for passengers in small towns to catch their trains.",
          ],
          answer: "B",
          explanation: "1. Find the critics in paragraph 4: they said \"the sun, not a railroad company, should decide when it was noon.\"\n2. Match that.\nAnswer: {B}, The time of day should be decided by the sun, not by a company.\nWhy the others are wrong:\n{A}: Critics wanted local sun time, not more zones.\n{C}: The government acted 35 years later, not quickly.\n{D}: Standard time made catching trains easier.\nTip: Opinion questions: find who said what and match their words.",
        },
        {
          key: "r2-39", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 5, the word \"arrangement\" most nearly means:",
          choices: ["decoration.", "musical piece.", "argument.", "agreed system."],
          answer: "D",
          explanation: "1. Reread: \"the arrangement was so familiar that the law mostly confirmed what Americans were already doing.\"\n2. The arrangement is the time-zone system people had agreed on.\nAnswer: {D}, agreed system.\nWhy the others are wrong:\n{A}: Decoration (flower arrangement) doesn't fit.\n{B}: A musical arrangement doesn't fit.\n{C}: \"Argument\" is the opposite of an agreed system.\nTip: Replace the word with each choice and read the sentence. Only one will make sense.",
        },
        {
          key: "r2-40", topic: "Inferences", skill: "Interpreting Statements", category: IKI, difficulty: "hard",
          question: "The author describes standard time as \"a compromise\" mainly because it:",
          choices: [
            "was agreed to by the railroads and the government together after years of difficult talks.",
            "allowed towns to keep two times at once.",
            "satisfied every critic in the end.",
            "gives up an exact match with the sun in exchange for shared clocks across a region.",
          ],
          answer: "D",
          explanation: "1. Reread the last paragraph: clocks \"no longer match the sun exactly.\"\n2. \"In exchange,\" everyone in the zone shares the same time.\n3. A compromise gives something up to gain something else.\nAnswer: {D}, gives up an exact match with the sun in exchange for shared clocks across a region.\nWhy the others are wrong:\n{A}: The railroads set it up first; the government came 35 years later.\n{B}: Keeping two times was a temporary habit, not the compromise.\n{C}: The passage says some towns refused for years.\nTip: \"In exchange\" signals the two sides of a trade-off.",
        },
        {
          key: "r2-41", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "hard",
          question: "Based on the passage, in a town near the western edge of a time zone, the sun would most likely be highest in the sky:",
          choices: [
            "exactly when the clocks read 12:00.",
            "well before the clocks read 12:00.",
            "after the clocks read 12:00.",
            "at a different time each day of the week.",
          ],
          answer: "C",
          explanation: "1. Recall paragraph 1: the sun peaks later farther west.\n2. The last paragraph says near a zone's western edge, the sun may peak \"well after the clocks say twelve.\"\nAnswer: {C}, after the clocks read 12:00.\nWhy the others are wrong:\n{A}: Only places at the zone's center match the clock.\n{B}: \"Before\" would be true near the eastern edge.\n{D}: The day of the week has nothing to do with it.\nTip: West = later sun. East = earlier sun.",
        },
      ]),
    },
    {
      key: "r2f",
      title: "Natural Science: Light in the Deep",
      body: `Sunlight fades quickly in the ocean. Below about 200 meters, too little light remains for plants to grow, and below about 1,000 meters the water is, for practical purposes, completely black. Yet the deep sea is not entirely dark. Many of the animals that live there make their own light, a process called bioluminescence.

Most bioluminescence comes from a chemical reaction. A light-producing molecule, often called luciferin, reacts with oxygen with the help of an enzyme, and the energy released appears as light rather than heat. Some animals make these chemicals themselves; others get them from their food or from glowing bacteria that live inside their bodies. In the deep ocean, most of this light is blue or blue-green. Those colors travel farthest through seawater, so they are the colors most useful for signaling across distance.

Animals use their light in different ways. Some use it to find food. The anglerfish dangles a glowing lure in front of its mouth, and small animals that swim toward the light are swallowed. Others use light for defense. Some deep-sea shrimp, when attacked, release a cloud of glowing fluid into the water, much as an octopus squirts ink. The startled predator may lunge at the bright cloud while the shrimp escapes into the dark.

A subtler defense is called counterillumination. Many animals in the dimly lit upper part of the deep sea have light-producing organs along their bellies. To a predator looking up from below, an animal's body would normally appear as a dark shape against the faint light coming from the surface. By glowing softly, an animal can match that light and erase its own silhouette.

Light may also help animals communicate. Some species appear to flash in particular patterns, perhaps to recognize members of their own species or to find mates. These signals are difficult to study, because the animals are rarely seen alive in their natural habitat, and the act of capturing them often disturbs their behavior.

One group of fish, called dragonfish, has found an unusual advantage. Most deep-sea animals cannot see red light, because red barely travels through seawater and there is little reason to detect it. Some dragonfish, however, produce red light and can see it. To them, it works like a private flashlight: they can light up their prey without being noticed.

Much of this world was unknown until recent decades. Today, remotely operated vehicles carry cameras and sensors far below the surface, and scientists continue to find species that have never been described before. Each dive adds to a picture that is still far from complete.`,
      questions: withType("Natural Science", [
        {
          key: "r2-42", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The main purpose of the passage is to:",
          choices: [
            "argue that deep-sea exploration should receive more funding.",
            "compare bioluminescence in the ocean with bioluminescence on land.",
            "explain how remotely operated vehicles are built.",
            "describe how and why deep-sea animals produce light.",
          ],
          answer: "D",
          explanation: "1. Skim the paragraphs: what bioluminescence is, its chemistry, hunting, defense, camouflage, communication, dragonfish, exploration.\n2. Together: how and why deep-sea animals make light.\nAnswer: {D}, describe how and why deep-sea animals produce light.\nWhy the others are wrong:\n{A}: Funding isn't argued.\n{B}: Land animals aren't discussed.\n{C}: Vehicles appear only in the last paragraph.\nTip: Look for \"how\" (chemistry) and \"why\" (uses). This passage covers both.",
        },
        {
          key: "r2-43", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, below about 1,000 meters the ocean is:",
          choices: [
            "lit mostly by red light.",
            "bright enough for plants to grow.",
            "effectively completely black.",
            "home to no living animals.",
          ],
          answer: "C",
          explanation: "1. Find paragraph 1: below about 1,000 meters, \"the water is, for practical purposes, completely black.\"\n2. \"For practical purposes\" means effectively: no useful sunlight reaches that depth.\nAnswer: {C}, effectively completely black.\nWhy the others are wrong:\n{A}: Most deep-sea light is blue.\n{B}: Plants stop growing below about 200 meters.\n{D}: The passage describes many animals living there.\nTip: Keep numbers straight: 200 m is where plants stop, 1,000 m is total darkness.",
        },
        {
          key: "r2-44", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, most deep-sea bioluminescence is blue or blue-green because those colors:",
          choices: [
            "are produced by every kind of bacteria.",
            "travel the farthest through seawater.",
            "release the most heat.",
            "are the only colors deep-sea animals can make.",
          ],
          answer: "B",
          explanation: "1. Reread paragraph 2: blue and blue-green \"travel farthest through seawater.\"\n2. So they're most useful for signaling across distance.\nAnswer: {B}, travel the farthest through seawater.\nWhy the others are wrong:\n{A}: Bacteria are one source, not the reason for the color.\n{C}: The reaction gives off light rather than heat.\n{D}: Dragonfish make red light, so blue isn't the only color.\nTip: Look for \"so\" or \"because\" in the text. It marks the reason.",
        },
        {
          key: "r2-45", topic: "Author's Purpose", skill: "Analogies", category: CS, difficulty: "medium",
          question: "The author compares the shrimp's glowing cloud to an octopus's ink mainly to show that the cloud:",
          choices: [
            "helps the shrimp escape from predators.",
            "is made of the same chemicals as ink.",
            "helps the shrimp find food.",
            "is used to attract mates.",
          ],
          answer: "A",
          explanation: "1. Note the paragraph's topic: defense.\n2. The predator lunges at the glowing cloud \"while the shrimp escapes,\" just as an octopus uses ink to escape.\nAnswer: {A}, helps the shrimp escape from predators.\nWhy the others are wrong:\n{B}: The chemicals aren't compared.\n{C}: Finding food is the anglerfish's example.\n{D}: Mating is a different paragraph.\nTip: An analogy's purpose matches the topic of the paragraph it's in.",
        },
        {
          key: "r2-46", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on the passage, counterillumination helps an animal mainly by:",
          choices: [
            "making it look larger to predators.",
            "attracting prey from above.",
            "warning other animals that it is poisonous and should be left alone.",
            "keeping it from being seen as a dark shape by predators below.",
          ],
          answer: "D",
          explanation: "1. Reread paragraph 4: from below, an animal looks like a dark shape against the faint surface light.\n2. Glowing softly matches that light and \"erase[s] its own silhouette.\"\nAnswer: {D}, keeping it from being seen as a dark shape by predators below.\nWhy the others are wrong:\n{A}: The point is to be harder to see, not bigger.\n{B}: The light hides the animal; it doesn't attract prey.\n{C}: Warnings aren't mentioned.\nTip: \"Counter\" means \"against.\" Counterillumination works against the dark outline.",
        },
        {
          key: "r2-47", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word \"silhouette\" most nearly means:",
          choices: ["glowing light.", "body temperature.", "dark outline.", "swimming path."],
          answer: "C",
          explanation: "1. Reread the sentence before: the animal appears \"as a dark shape against the faint light.\"\n2. A silhouette is that dark outline.\nAnswer: {C}, dark outline.\nWhy the others are wrong:\n{A}: The glow is what erases the silhouette, not the silhouette itself.\n{B}: Temperature isn't mentioned.\n{D}: A path isn't a shape seen from below.\nTip: When a word is new, the sentence just before often describes it in plain words.",
        },
        {
          key: "r2-48", topic: "Inferences", skill: "Cause and Effect", category: IKI, difficulty: "hard",
          question: "Based on the passage, red light gives some dragonfish an advantage because:",
          choices: [
            "red light travels farther through seawater than blue light.",
            "most of their prey cannot see red light.",
            "red light warms the water around their prey.",
            "red light attracts other dragonfish for mating.",
          ],
          answer: "B",
          explanation: "1. Reread paragraph 6: most deep-sea animals \"cannot see red light.\"\n2. Dragonfish make and see red light, so they light up prey \"without being noticed.\"\nAnswer: {B}, most of their prey cannot see red light.\nWhy the others are wrong:\n{A}: Red \"barely travels\" through seawater, the opposite.\n{C}: Warming isn't mentioned.\n{D}: Mating isn't the advantage described.\nTip: Check each choice against a stated fact. Here, A flatly contradicts the text.",
        },
        {
          key: "r2-49", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "The last paragraph most strongly suggests that:",
          choices: [
            "many deep-sea species have yet to be discovered.",
            "scientists have now described every deep-sea animal.",
            "remotely operated vehicles disturb deep-sea animals more than nets.",
            "bioluminescence is less common than once believed.",
          ],
          answer: "A",
          explanation: "1. Reread: scientists \"continue to find species that have never been described,\" and the picture is \"still far from complete.\"\n2. That suggests many species are still unknown.\nAnswer: {A}, many deep-sea species have yet to be discovered.\nWhy the others are wrong:\n{B}: That's the opposite of \"far from complete.\"\n{C}: Nets aren't compared.\n{D}: Nothing suggests it's less common.\nTip: \"Most strongly suggests\" means the closest, safest conclusion from the words.",
        },
        {
          key: "r2-50", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "hard",
          question: "The author's use of the words \"appear to\" and \"perhaps\" in paragraph 5 mainly serves to:",
          choices: [
            "indicate that scientists' understanding of light signals is still uncertain.",
            "show that the author doubts bioluminescence exists.",
            "suggest that the flashing patterns are random.",
            "emphasize that the signals have been fully explained by scientists in recent years.",
          ],
          answer: "A",
          explanation: "1. Notice the cautious words: \"appear to\" and \"perhaps.\"\n2. The paragraph then says the signals \"are difficult to study.\"\n3. So the author shows that scientists aren't sure yet.\nAnswer: {A}, indicate that scientists' understanding of light signals is still uncertain.\nWhy the others are wrong:\n{B}: The passage describes bioluminescence as real throughout.\n{C}: \"Perhaps to recognize\" suggests a purpose, not randomness.\n{D}: Cautious words show the opposite of \"fully explained.\"\nTip: Hedging words (may, might, perhaps, appear to) signal uncertainty.",
        },
      ]),
    },
  ],
};
