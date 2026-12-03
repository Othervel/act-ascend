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
          explanation: "The passage follows the narrator through the final shift, from Mrs. Petrakis's visit to the sign being handed over. There is no argument, town history or plan to reopen.",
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
          explanation: "Paragraph 1 mentions the grandfather's age and bad knees, and \"a home-improvement center the size of an airplane hangar\" that opened by the highway. The dealer only buys leftover stock, and Mrs. Petrakis is a loyal customer.",
        },
        {
          key: "r2-03", topic: "Inferences", skill: "Characterization", category: KID, difficulty: "medium",
          question: "The narrator's statement \"I didn't believe him\" (paragraph 1) most strongly suggests that the narrator thinks his grandfather:",
          choices: [
            "is planning to open a new store.",
            "is more upset about closing the store than he admits.",
            "is lying about his age.",
            "wants to work at the home-improvement center.",
          ],
          answer: "B",
          explanation: "The grandfather keeps repeating \"It's fine\" and \"It's time.\" The narrator doubts the calm words and senses the grandfather is hiding his feelings. Nothing suggests a new store or a new job.",
        },
        {
          key: "r2-04", topic: "Inferences", skill: "Character Motivation", category: KID, difficulty: "medium",
          question: "The narrator and his grandfather agree that Mrs. Petrakis \"didn't need lightbulbs\" because she most likely:",
          choices: [
            "had already bought lightbulbs at the new store.",
            "wanted to get a discount on clearance items.",
            "was confused about which lightbulbs she usually bought.",
            "came in to say goodbye to the grandfather and the store.",
          ],
          answer: "D",
          explanation: "She asks a question she has known the answer to for thirty years and holds his hand silently before leaving. The lightbulbs were an excuse to visit one last time.",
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
          explanation: "He finds the right part immediately and explains that the same parts are always needed. The remark reflects decades of seeing the same repairs, not frustration or a preference for new tools.",
        },
        {
          key: "r2-06", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "In the context of the passage, the scene in which the narrator and his grandfather sort screws together mainly serves to:",
          choices: [
            "suggest a quiet way the two of them share the experience of the store's ending.",
            "show that the salvage dealer will pay more for sorted screws.",
            "explain how the store became disorganized over time.",
            "reveal that the narrator plans to become a carpenter.",
          ],
          answer: "A",
          explanation: "The narrator admits the sorting probably doesn't matter, but sits with his grandfather anyway, \"and neither of us talked much.\" The task is a silent way of being together at the end. The narrator even guesses the dealer will dump the screws in a bucket.",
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
          explanation: "The dealer is \"coming to buy whatever was left,\" so the word refers to someone who buys leftover goods.",
        },
        {
          key: "r2-08", topic: "Inferences", skill: "Interpreting Statements", category: IKI, difficulty: "hard",
          question: "The narrator's uncertainty about whether the sign was \"a gift or a job\" most strongly suggests that the sign represents:",
          choices: [
            "the narrator's dislike of the hardware store.",
            "both a keepsake of the store and a responsibility to remember it.",
            "a reward for working the last shift.",
            "a reminder that the grandfather plans to reopen.",
          ],
          answer: "B",
          explanation: "A gift is a keepsake, and a job is something to take care of. The narrator still can't decide, which suggests the sign holds both meanings. Nothing hints at reopening or dislike.",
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
          explanation: "The passage presents Maister's ideas about how waits are experienced and gives examples of businesses using them. Hiring more staff is one critics' view, not the passage's purpose.",
        },
        {
          key: "r2-10", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, some hotels have placed mirrors near elevators in order to:",
          choices: [
            "give guests something to occupy them while they wait.",
            "make the hallways look larger.",
            "help guests find the elevators more easily.",
            "discourage guests from taking the stairs.",
          ],
          answer: "A",
          explanation: "Paragraph 2 says guests checking their hair or clothes \"are less likely to notice how long the elevator takes,\" an example of occupied time feeling shorter.",
        },
        {
          key: "r2-11", topic: "Inferences", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "Based on the passage, posting a wait time slightly longer than the actual wait is most likely intended to:",
          choices: [
            "discourage guests from joining the line.",
            "make the line move faster.",
            "give workers more time to prepare rides.",
            "leave guests pleasantly surprised when the wait ends early.",
          ],
          answer: "D",
          explanation: "The passage says that when the line moves faster than promised, guests \"feel a small sense of relief rather than frustration.\" The posted time doesn't change the line's actual speed.",
        },
        {
          key: "r2-12", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 3, the word \"finite\" most nearly means:",
          choices: ["very short.", "pleasant.", "having a known end.", "carefully planned."],
          answer: "C",
          explanation: "\"Finite\" is contrasted with \"uncertain\": a wait of twelve minutes has a known end, unlike one that will end \"soon.\" The wait doesn't have to be short.",
        },
        {
          key: "r2-13", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "medium",
          question: "According to the passage, customers tend to prefer a single line feeding many cashiers because it:",
          choices: [
            "is always faster than several separate lines.",
            "serves customers in the order in which they arrived.",
            "lets customers choose their cashier.",
            "allows them to wait while sitting down.",
          ],
          answer: "B",
          explanation: "Paragraph 4 says a single line \"may not be faster\" but \"guarantees that customers are served in the order in which they arrived.\"",
        },
        {
          key: "r2-14", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The story about the airport baggage claim mainly illustrates the idea that:",
          choices: [
            "airports should hire more baggage handlers.",
            "passengers prefer to walk long distances.",
            "the baggage claim wait was shortened to almost nothing.",
            "people mind waiting less when they are busy than when they are standing idle.",
          ],
          answer: "D",
          explanation: "Passengers spent the same total time but walked instead of standing, and complaints nearly stopped. That supports Maister's point that idle time feels longer. Hiring more handlers did not stop the complaints.",
        },
        {
          key: "r2-15", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "hard",
          question: "The author's use of the phrase \"According to the story\" in paragraph 5 most nearly suggests that the author:",
          choices: [
            "is presenting the story as it is commonly told without confirming every detail.",
            "has personally checked the airport's records.",
            "believes the story is completely false.",
            "heard the story directly from the airport's managers.",
          ],
          answer: "A",
          explanation: "The author calls it a story \"often repeated\" and attributes the details to the story itself. That signals the author is passing it along, not vouching for it or rejecting it.",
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
          explanation: "Critics complain that the techniques change how a wait feels \"without making it any shorter.\" Supporters say making unavoidable waits less unpleasant is worthwhile. Both accept that the techniques change the feeling, not the length.",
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
            "the reasons newspapers lost readers in the twentieth century.",
            "the rules for constructing a crossword puzzle.",
          ],
          answer: "A",
          explanation: "The passage traces the crossword from its first appearance in 1913 through the 1924 craze to its place in newspapers today. Wynne appears only at the start.",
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
          explanation: "Paragraph 2 says the words across \"were not the same as the words reading down,\" and \"each letter belonged to two words at once.\" Word squares used the same words in both directions.",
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
          explanation: "The sentence before it explains that a stuck solver \"could fill in a few crossing words and see a pattern emerge.\" Shared letters let answers help reveal one another.",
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
          explanation: "Paragraph 4 says some critics \"worried that it would distract people from serious reading.\" Dictionaries selling out is mentioned in paragraph 3, but not as a critic's concern.",
        },
        {
          key: "r2-21", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "The author most likely mentions that the New York Times once called crossword solving a \"sinful waste\" and later published its own puzzle in order to:",
          choices: [
            "suggest that the Times was the first newspaper to print crosswords.",
            "show how completely the crossword eventually won over even its critics.",
            "criticize the Times for changing its opinion.",
            "prove that crosswords were most popular during World War II.",
          ],
          answer: "B",
          explanation: "The same paper that scorned crosswords later embraced one and made it world famous. The contrast shows how thoroughly the fad became a lasting tradition. The New York World printed the first one, not the Times.",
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
          explanation: "The sentence contrasts with \"The fad did not pass\": crosswords became a lasting, regular part of newspapers.",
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
          explanation: "The author writes that \"some historians have suggested\" this and then adds \"Whatever the reason,\" which marks it as a possibility, not an established fact.",
        },
        {
          key: "r2-24", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on the last paragraph, solving a crossword most nearly involves:",
          choices: [
            "memorizing as many dictionary words as possible.",
            "interpreting the intentions of the person who wrote the clues.",
            "competing against other solvers for the fastest time.",
            "creating clues for other people to solve.",
          ],
          answer: "B",
          explanation: "The last paragraph says the solver must figure out \"what the constructor intended\" a clue to mean, making solving \"a puzzle about another mind.\"",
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
          explanation: "The passage explains how water's densest point near 4°C creates summer layers, fall and spring turnover and liquid water under winter ice. Bacteria and wind are details within that explanation.",
        },
        {
          key: "r2-26", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, fresh water is densest at a temperature of about:",
          choices: ["0°C.", "4°C.", "20°C.", "24°C."],
          answer: "B",
          explanation: "Paragraph 1 says water \"grows denser until it reaches about 4°C\" and then becomes less dense again.",
        },
        {
          key: "r2-27", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "medium",
          question: "According to the figure, the water temperature drops most sharply between which depths?",
          choices: ["0 m and 4 m", "12 m and 16 m", "16 m and 20 m", "6 m and 10 m"],
          answer: "D",
          explanation: "From 6 m to 10 m the temperature falls from 20°C to 7°C, a drop of 13 degrees in 4 meters. The other ranges change by only a degree or so. This steep zone is the thermocline.",
        },
        {
          key: "r2-28", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "easy",
          question: "According to the figure, the water temperature at a depth of 20 m is closest to:",
          choices: ["24°C.", "12°C.", "7°C.", "4°C."],
          answer: "D",
          explanation: "The last point on the graph, at 20 m, sits at about 4°C, which matches the passage's statement that the deep layer stays close to 4°C.",
        },
        {
          key: "r2-29", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, the bottom of some lakes holds little oxygen by late summer because:",
          choices: [
            "the deep water is cut off from mixing while bacteria use up its oxygen.",
            "the ice on the surface blocks oxygen from the air.",
            "fish in the deep water consume all the oxygen.",
            "the deep water warms up and loses oxygen.",
          ],
          answer: "A",
          explanation: "Paragraph 3 explains that wind mixing \"rarely reaches the bottom\" while bacteria break down sinking material, \"using up oxygen.\" Ice forms in winter, not summer, and the deep water stays cold.",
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
          explanation: "Paragraph 4 says that as the surface cools, \"its temperature, and so its density, matches that of the water below,\" so the barrier disappears and wind can mix the whole lake.",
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
          explanation: "The lake mixes from top to bottom twice a year, in spring and fall, bringing oxygen to the depths. The author compares this mixing to breathing.",
        },
        {
          key: "r2-32", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "hard",
          question: "Based on the passage, if fresh water were densest at 0°C instead of about 4°C, the water at the bottom of a deep lake in winter would most likely be:",
          choices: [
            "warmer than it is now, because ice would trap heat.",
            "exactly the same temperature as it is now.",
            "filled with more oxygen than it is now.",
            "colder than it is now, because the coldest water would sink.",
          ],
          answer: "D",
          explanation: "The last paragraph says that if water behaved like most substances, \"the coldest water would always sink.\" The bottom would then collect the coldest water, near 0°C, instead of staying near 4°C.",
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
          explanation: "The midsummer profile shows warm water (about 23–24°C) near the top and cold water (about 4–5°C) at depth. The figure shows nothing about ice, bacteria or spring.",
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
            "the history of railroad construction in the United States.",
            "how church bells were used to tell time.",
            "the effects of standard time on television broadcasts.",
          ],
          answer: "A",
          explanation: "The passage traces the shift from each town's local noon to railroad time zones and, later, federal law. Bells and broadcasts are small details.",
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
          explanation: "Paragraph 1 says \"the sun reaches its highest point later the farther west you go.\" Chicago is west of Pittsburgh, so its noon came later. Time zones didn't exist yet.",
        },
        {
          key: "r2-36", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The detail about stations hanging several clocks on the wall mainly serves to:",
          choices: [
            "show that stations were well decorated.",
            "illustrate the confusion that separate railroad times caused.",
            "suggest that railroad companies were careless.",
            "explain how clocks were manufactured.",
          ],
          answer: "B",
          explanation: "Each clock showed a different time, and the next sentence says travelers \"could easily miss a train.\" The detail illustrates the confusion of many times at once.",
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
          explanation: "Paragraph 3 explains that clocks were stopped or reset at local noon, so bells rang noon \"once by the old local time and again by the new standard time.\"",
        },
        {
          key: "r2-38", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "Based on the passage, critics of standard time would most likely agree with which statement?",
          choices: [
            "Railroads should have used even more time zones.",
            "The time of day should be decided by the sun, not by a company.",
            "The federal government acted too quickly in 1918.",
            "Standard time made it harder to catch trains.",
          ],
          answer: "B",
          explanation: "Paragraph 4 says critics complained \"that the sun, not a railroad company, should decide when it was noon.\" The government acted decades later, not quickly.",
        },
        {
          key: "r2-39", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 5, the word \"arrangement\" most nearly means:",
          choices: ["decoration.", "musical piece.", "argument.", "agreed system."],
          answer: "D",
          explanation: "\"The arrangement\" refers to the time zone system the railroads set up and people had grown used to, an agreed way of doing things.",
        },
        {
          key: "r2-40", topic: "Inferences", skill: "Interpreting Statements", category: IKI, difficulty: "hard",
          question: "The author describes standard time as \"a compromise\" mainly because it:",
          choices: [
            "was agreed to by railroads and the government together.",
            "allowed towns to keep two times at once.",
            "satisfied every critic in the end.",
            "gives up an exact match with the sun in exchange for shared clocks across a region.",
          ],
          answer: "D",
          explanation: "The last paragraph says clocks \"no longer match the sun exactly,\" but \"in exchange, everyone in the zone shares the same time.\" Something is given up to gain something else.",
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
          explanation: "The last paragraph says that near a zone's western edge, \"the sun may reach its highest point well after the clocks say twelve.\" That fits paragraph 1: the sun peaks later farther west.",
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
          explanation: "The passage explains the chemistry of bioluminescence and its uses for hunting, defense, camouflage and communication. Vehicles are mentioned only at the end.",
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
          explanation: "Paragraph 1 says below about 1,000 meters \"the water is, for practical purposes, completely black.\" Plants stop growing at about 200 meters, and many animals live in the deep.",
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
          explanation: "Paragraph 2 says blue and blue-green \"travel farthest through seawater, so they are the colors most useful for signaling across distance.\" Dragonfish make red light, so blue isn't the only color.",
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
          explanation: "The comparison comes in a paragraph about defense: the predator lunges at the cloud \"while the shrimp escapes.\" Like ink, the cloud is a distraction for escape.",
        },
        {
          key: "r2-46", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on the passage, counterillumination helps an animal mainly by:",
          choices: [
            "making it look larger to predators.",
            "attracting prey from above.",
            "warning other animals that it is poisonous.",
            "keeping it from being seen as a dark shape by predators below.",
          ],
          answer: "D",
          explanation: "Paragraph 4 explains that by glowing softly, an animal \"can match that light and erase its own silhouette\" when seen from below.",
        },
        {
          key: "r2-47", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word \"silhouette\" most nearly means:",
          choices: ["glowing light.", "body temperature.", "dark outline.", "swimming path."],
          answer: "C",
          explanation: "The previous sentence describes the animal appearing \"as a dark shape against the faint light.\" The silhouette is that dark outline.",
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
          explanation: "Paragraph 6 says most deep-sea animals \"cannot see red light,\" so dragonfish can light up prey \"without being noticed.\" Red actually barely travels through seawater.",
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
          explanation: "Scientists \"continue to find species that have never been described,\" and the picture is \"still far from complete,\" which suggests many species remain unknown.",
        },
        {
          key: "r2-50", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "hard",
          question: "The author's use of the words \"appear to\" and \"perhaps\" in paragraph 5 mainly serves to:",
          choices: [
            "indicate that scientists' understanding of light signals is still uncertain.",
            "show that the author doubts bioluminescence exists.",
            "suggest that the flashing patterns are random.",
            "emphasize that the signals have been fully explained.",
          ],
          answer: "A",
          explanation: "The paragraph goes on to say the signals \"are difficult to study.\" The cautious words show that scientists have ideas but not firm answers.",
        },
      ]),
    },
  ],
};
