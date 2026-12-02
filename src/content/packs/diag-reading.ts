import type { Pack, PackQuestion } from "./types";

// Original passages and questions written for ACT Ascend, modeled on the enhanced ACT Reading section.
const KID = "Key Ideas and Details";
const CS = "Craft and Structure";
const IKI = "Integration of Knowledge and Ideas";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const diagReading: Pack = {
  id: "diag-reading",
  title: "Reading diagnostic",
  subject: "reading",
  description: "Three passages (fiction, social science, natural science) and 24 questions.",
  passages: [
    {
      key: "r1",
      title: "Literary Narrative: The Patient",
      body: `The piano had been sitting in the back of my uncle Tomas's shop for three weeks before he let me touch it. It was an upright from the 1920s, its veneer cracked like a dry riverbed, and someone had left a ring from a coffee mug on the lid. Tomas called it "the patient." He called every piano the patient.

I had come to stay with him for the summer because my mother thought I needed "something to do with my hands." What she meant was that I needed something to do that wasn't my phone. I had agreed mostly because Tomas lived near the ocean, and I imagined long afternoons on the beach. Instead I spent my mornings sweeping felt dust off the floor and my afternoons handing him tools whose names I kept forgetting.

"Tuning hammer," he would say, holding out his hand without looking up, and I would give him the wrong thing. He never complained. He would just set the wrong tool down, point at the right one, and wait.

When he finally let me try, I expected a lesson in technique. Instead he sat me on the bench, struck a single key, and said, "Tell me what you hear." I heard a note. He struck it again. "Listen longer." This time, underneath the note, I heard something like a slow wobble, a sound that swelled and faded, swelled and faded. "That's the beat," Tomas said. "Two strings that think they're playing the same note but aren't. Your job is to make them agree."

It took me most of an afternoon to tune that one note. My wrist ached from the hammer, and twice I turned the pin too far and had to start over. Tomas didn't help. He sat at his workbench gluing a hammer shank, humming something I didn't recognize, and only when the wobble finally disappeared did he look up. "There," he said. "Now you've heard silence inside a sound. Most people never do."

I wish I could say I fell in love with the work right away. I didn't. There were eighty-seven more notes on that piano, and most of them had three strings. But somewhere in the second week I noticed I had stopped checking the clock. I was listening for the wobble everywhere: in the hum of the refrigerator, in two car horns at a stoplight, in the way the gulls cried just slightly out of tune with each other.

At the end of August, a woman from a small church up the coast came to pick up the upright. She played a hymn on it right there in the shop, and Tomas stood beside me with his arms crossed, saying nothing. When she finished, she asked who had done the tuning. Tomas nodded at me. I wanted to say that he had checked every note, that I had made a hundred mistakes, that it had taken all summer. Instead I said, "It was a good patient," and Tomas laughed so hard he had to sit down.`,
      questions: withType("Literary Narrative", [
        {
          key: "r01", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage is mainly about:",
          choices: [
            "a teenager gradually learning patience and close listening while practicing a craft.",
            "the history of an antique piano and the people who owned it.",
            "a disagreement between the narrator and Tomas over how to repair a piano.",
            "the narrator's decision to become a professional musician.",
          ],
          answer: "A",
          explanation: "The story follows the narrator from impatience (forgetting tools, checking the clock) to hearing the \"wobble everywhere.\" There is no argument with Tomas ({C}), the piano's history is barely mentioned ({B}), and the narrator never decides on a career ({D}).",
        },
        {
          key: "r02", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, the narrator originally agreed to spend the summer with Tomas mainly because the narrator:",
          choices: [
            "had always wanted to learn to play the piano.",
            "hoped to earn money working in the shop.",
            "expected to spend time at the beach near Tomas's home.",
            "was curious about how pianos are built.",
          ],
          answer: "C",
          explanation: "Paragraph 2 says the narrator \"agreed mostly because Tomas lived near the ocean\" and imagined \"long afternoons on the beach.\" The other reasons are never stated.",
        },
        {
          key: "r03", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word *agree* most nearly means:",
          choices: ["consent.", "negotiate.", "approve.", "match."], answer: "D",
          explanation: "Tomas is talking about two strings that should play the same note but don't. Making them \"agree\" means making their pitches match. The strings can't consent, negotiate or approve.",
        },
        {
          key: "r04", topic: "Inferences", skill: "Character Motivation", category: KID, difficulty: "medium",
          question: "Tomas's behavior in paragraph 5 most strongly suggests that he believes the narrator:",
          choices: [
            "is not yet ready to tune a piano.",
            "should be gluing hammer shanks instead.",
            "will learn best by working through the problem alone.",
            "has damaged the piano by turning the pin too far.",
          ],
          answer: "C",
          explanation: "Tomas deliberately doesn't help, keeps working nearby, and speaks only when the narrator succeeds, then praises what the narrator learned. That suggests he thinks struggling through it is the lesson. He clearly thinks the narrator is ready ({A}), since he allowed the attempt.",
        },
        {
          key: "r05", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The examples in the last sentence of paragraph 6 (the refrigerator, the car horns and the gulls) mainly serve to:",
          choices: [
            "show how the narrator's new way of listening extended beyond the shop.",
            "explain why the narrator found it difficult to concentrate.",
            "suggest that the narrator missed the sounds of home.",
            "list the noises that interfered with tuning the piano.",
          ],
          answer: "A",
          explanation: "The narrator is \"listening for the wobble everywhere,\" and the examples are everyday sounds outside the work itself. They show a habit of attention the narrator has gained, not a distraction.",
        },
        {
          key: "r06", topic: "Inferences", skill: "Interpreting Dialogue", category: CS, difficulty: "hard",
          question: "The narrator's reply \"It was a good patient\" in the last paragraph most likely shows that the narrator:",
          choices: [
            "wants to hide the fact that Tomas did most of the work.",
            "is confused by the woman's question.",
            "has come to share Tomas's way of thinking about the work.",
            "believes the piano was easier to fix than expected.",
          ],
          answer: "C",
          explanation: "\"The patient\" is Tomas's phrase from paragraph 1. When the narrator uses it, Tomas laughs with delight, suggesting he recognizes that the narrator now sees the work the way he does. The narrator had just wanted to give Tomas credit, so {A} is backwards.",
        },
        {
          key: "r07", topic: "Author's Purpose", skill: "Point of View", category: CS, difficulty: "easy",
          question: "The passage is told from the point of view of a narrator who is:",
          choices: [
            "describing events as they happen, in the present tense.",
            "looking back on a summer spent in Tomas's shop.",
            "an outside observer watching Tomas and an apprentice.",
            "Tomas, recalling his first apprentice.",
          ],
          answer: "B",
          explanation: "The narrator uses \"I\" and the past tense (\"I had come to stay,\" \"I wish I could say I fell in love with the work right away\"), so this is a participant looking back. Tomas is described from the outside, so he is not the narrator.",
        },
        {
          key: "r08", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to Tomas, the \"beat\" the narrator hears is caused by:",
          choices: [
            "a crack in the piano's veneer.",
            "the narrator striking the key too hard.",
            "a loose tuning pin.",
            "two strings sounding slightly different pitches.",
          ],
          answer: "D",
          explanation: "Tomas says the beat comes from \"two strings that think they're playing the same note but aren't.\" The crack ({A}) is mentioned only as a description of the piano's appearance.",
        },
      ]),
    },
    {
      key: "r2",
      title: "Social Science: Desire Paths",
      body: `Walk across almost any park, campus, or vacant lot, and you will find them: narrow strips of bare dirt worn into the grass where people have chosen not to follow the sidewalk. Planners call these trails desire paths, and they record something official maps cannot: where people actually want to go.

A desire path begins with a single shortcut. One person cuts a corner to save a few seconds. The bent grass makes the route slightly more visible, so the next person is a little more likely to follow it. After enough footsteps the grass gives way entirely, and the path becomes an invitation. In this sense, a desire path is a kind of conversation carried on by strangers who never meet.

For much of the twentieth century, many designers treated these paths as a nuisance. Fences went up, signs asked walkers to keep off the grass, and new shrubs were planted across the worn trails. The results were often disappointing. Walkers stepped over low fences, trampled the shrubs, or simply carved a new path a few feet away. The shortcut, it turned out, was more stubborn than the landscaping.

More recently, some planners have taken the opposite approach. Rather than paving walkways before a park or campus opens, they wait. They let people walk for a season or two, then pave the routes that the grass reveals. Supporters argue that this method produces walkways people actually use and saves money that would otherwise be spent repairing lawns. Critics point out that waiting has its own costs: muddy trails in rainy months, and paths that may suit the first year's walkers but not the next decade's.

Desire paths also raise questions about who gets to shape public space. A path worn by commuters cutting toward a bus stop reflects the needs of people who walk every day, people whose habits may never come up at a planning meeting. Some cities now study these patterns on a larger scale using aerial photographs and location data, treating the worn grass as a form of public feedback.

Of course, not every desire path should become a sidewalk. Some cut through fragile habitats or lead across busy roads where no crossing is safe. The point is not that walkers are always right, but that their choices contain information. A good designer, like a good listener, pays attention before deciding what to say.`,
      questions: withType("Social Science", [
        {
          key: "r09", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "easy",
          question: "The main purpose of the passage is to:",
          choices: [
            "argue that every informal trail should be paved.",
            "explain what desire paths are and how planners have responded to them.",
            "describe the history of one particular college campus.",
            "criticize the use of location data in city planning.",
          ],
          answer: "B",
          explanation: "The passage defines desire paths, then traces old and new planning responses. The last paragraph rejects paving every path ({A}), and no single campus is described ({C}).",
        },
        {
          key: "r10", topic: "Inferences", skill: "Figurative Language", category: CS, difficulty: "medium",
          question: "In paragraph 2, the author describes a desire path as \"a kind of conversation carried on by strangers who never meet\" mainly to suggest that:",
          choices: [
            "walkers often talk to one another while using desire paths.",
            "planners should hold public meetings about new paths.",
            "desire paths are usually created by groups of friends.",
            "each walker's choice influences the choices of later walkers.",
          ],
          answer: "D",
          explanation: "The paragraph explains that each footstep makes the route more visible, so \"the next person is a little more likely to follow it.\" The \"conversation\" is this chain of influence, not literal talking.",
        },
        {
          key: "r11", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "easy",
          question: "According to paragraph 3, fences and shrubs often failed to stop desire paths because:",
          choices: [
            "they were too expensive to maintain.",
            "city rules did not allow fences in parks.",
            "walkers went over, through or around them anyway.",
            "they blocked maintenance vehicles.",
          ],
          answer: "C",
          explanation: "Paragraph 3 says walkers \"stepped over low fences, trampled the shrubs, or simply carved a new path a few feet away.\" Cost and rules are never mentioned.",
        },
        {
          key: "r12", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 3, the word *stubborn* most nearly means:",
          choices: ["rude.", "foolish.", "quiet.", "persistent."], answer: "D",
          explanation: "The shortcut kept coming back no matter what designers did, so it was persistent. A path can't be rude or foolish.",
        },
        {
          key: "r13", topic: "Author's Purpose", skill: "Paragraph Structure", category: CS, difficulty: "medium",
          question: "Paragraph 4 is structured mainly to:",
          choices: [
            "tell the story of one planner's career.",
            "present a planning approach and then weigh arguments for and against it.",
            "compare desire paths in two different countries.",
            "list the steps for building a sidewalk.",
          ],
          answer: "B",
          explanation: "The paragraph introduces waiting before paving, gives the supporters' arguments, then the critics' concerns. No individual planner or country is named.",
        },
        {
          key: "r14", topic: "Inferences", skill: "Evaluating Arguments", category: IKI, difficulty: "hard",
          question: "The critics described in paragraph 4 would most likely agree with which of the following statements?",
          choices: [
            "The routes people walk can change over time.",
            "Fences are the most effective way to protect lawns.",
            "Desire paths provide no useful information.",
            "Grass is always cheaper to maintain than pavement.",
          ],
          answer: "A",
          explanation: "The critics worry that paths may suit \"the first year's walkers but not the next decade's,\" which assumes walking routes change. Nothing in their argument supports fences ({B}) or dismisses desire paths entirely ({C}).",
        },
        {
          key: "r15", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "In paragraph 5, the author suggests that desire paths are valuable partly because they:",
          choices: [
            "reveal the needs of people who may not take part in formal planning.",
            "help cities save money on bus routes.",
            "protect fragile habitats from development.",
            "are easy to photograph from the air.",
          ],
          answer: "A",
          explanation: "The author notes that commuters' habits \"may never come up at a planning meeting,\" yet their paths reveal those needs. Aerial photos ({D}) are a tool for studying paths, not the reason they matter.",
        },
        {
          key: "r16", topic: "Author's Purpose", skill: "Function of Conclusion", category: CS, difficulty: "medium",
          question: "The last sentence of the passage mainly serves to:",
          choices: [
            "introduce a new topic about communication skills.",
            "sum up the author's view that designers should observe how people behave before making choices.",
            "criticize designers who skip public meetings.",
            "suggest that designers should become better public speakers.",
          ],
          answer: "B",
          explanation: "The comparison to a listener restates the passage's main point: watch what people do (their paths) before deciding what to build. It isn't really about speaking or meetings.",
        },
      ]),
    },
    {
      key: "r3",
      title: "Natural Science: Water Bears",
      body: `Tardigrades are not much to look at. Most species are less than a millimeter long, with plump, segmented bodies and eight stubby legs tipped with claws. Under a microscope they lumber through drops of water like tiny bears, which is why they are often called water bears. Yet these unassuming animals have become famous among biologists for surviving conditions that would kill nearly any other creature.

Their best-known trick is a state called anhydrobiosis, which means "life without water." When the moss or soil a tardigrade lives in dries out, the animal pulls in its legs, curls into a shriveled ball called a tun, and loses almost all of the water in its body. Its metabolism slows until it can barely be measured. In this state, many tardigrades can survive for years. When water returns, they rehydrate and can begin crawling again within minutes to hours.

Surviving without water is a serious biological challenge. Water helps hold proteins and cell membranes in their proper shapes, and when it disappears, those structures can collapse or stick together. Researchers have found that many tardigrades produce unusual proteins as they begin to dry out. Some of these proteins appear to form a glassy solid inside cells, holding delicate molecules in place until water returns, much as amber preserves an insect.

Tardigrades have also survived experiments that push far beyond anything they face in nature. In 2007, dried tardigrades were carried into low Earth orbit and exposed to the vacuum of space for about ten days. After they returned to Earth and were rehydrated, some recovered and even produced healthy offspring. Other studies have exposed tardigrades to extreme cold, crushing pressure, and doses of radiation many times higher than a human could survive.

One species has offered a clue about radiation resistance. Its cells contain a protein, named Dsup for "damage suppressor," that binds to DNA and appears to shield it from some kinds of damage. When scientists added the gene for Dsup to human cells grown in a laboratory, those cells suffered noticeably less DNA damage from X-rays than ordinary cells did.

It would be a mistake, however, to call tardigrades indestructible. Most of their famous feats happen only in the dried tun state, and active tardigrades are far more fragile. Many species are harmed by long exposure to warm temperatures, and all of them still depend on films of water to move, feed, and reproduce. Their real lesson may be less about toughness than about flexibility: the ability to pause life almost entirely and wait for better conditions.`,
      questions: withType("Natural Science", [
        {
          key: "r17", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "easy",
          question: "The passage mainly focuses on:",
          choices: [
            "the scientist who first discovered tardigrades.",
            "why tardigrades are closely related to bears.",
            "how tardigrades survive extreme conditions and the limits of that ability.",
            "how to collect tardigrades from moss and soil.",
          ],
          answer: "C",
          explanation: "Most paragraphs explain survival abilities (anhydrobiosis, space, radiation), and the last paragraph explains their limits. The bear comparison ({B}) is only about their appearance.",
        },
        {
          key: "r18", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to paragraph 2, when a tardigrade enters anhydrobiosis, it:",
          choices: [
            "grows a hard outer shell.",
            "swims toward deeper water.",
            "speeds up its metabolism to produce heat.",
            "curls into a tun and loses most of its body water.",
          ],
          answer: "D",
          explanation: "Paragraph 2 says the animal \"curls into a shriveled ball called a tun, and loses almost all of the water in its body.\" Its metabolism slows down, not up ({C}).",
        },
        {
          key: "r19", topic: "Author's Purpose", skill: "Analogies", category: CS, difficulty: "medium",
          question: "The comparison to amber in paragraph 3 is used to illustrate how:",
          choices: [
            "tardigrades trap insects for food.",
            "tardigrades turn yellow when they dry out.",
            "certain proteins may hold cell structures in place during drying.",
            "fossil tardigrades were discovered.",
          ],
          answer: "C",
          explanation: "Just as amber holds an insect in place, the glassy proteins hold \"delicate molecules in place until water returns.\" The comparison is about preservation, not color or food.",
        },
        {
          key: "r20", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "The passage states that after the 2007 space experiment, some of the tardigrades:",
          choices: [
            "died within hours of returning to Earth.",
            "recovered and produced healthy offspring.",
            "were found to contain the Dsup protein.",
            "had become active while still in orbit.",
          ],
          answer: "B",
          explanation: "Paragraph 4 says that after rehydration \"some recovered and even produced healthy offspring.\" Dsup ({C}) is discussed in a different paragraph about a single species.",
        },
        {
          key: "r21", topic: "Inferences", skill: "Evaluating Evidence", category: IKI, difficulty: "medium",
          question: "The experiment with human cells described in paragraph 5 suggests that:",
          choices: [
            "humans naturally produce Dsup in small amounts.",
            "Dsup can provide some protection from radiation even outside a tardigrade.",
            "Dsup allows cells to survive without water.",
            "X-rays cannot harm tardigrades in any state.",
          ],
          answer: "B",
          explanation: "Human cells given the Dsup gene \"suffered noticeably less DNA damage from X-rays,\" so the protein helped in a different kind of cell. Ordinary human cells lack it ({A}), and the experiment tested radiation, not drying ({C}).",
        },
        {
          key: "r22", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 6, the word *feats* most nearly means:",
          choices: ["meals.", "limbs.", "achievements.", "mistakes."], answer: "C",
          explanation: "\"Famous feats\" refers to the survival abilities described earlier, such as surviving space and radiation. Those are achievements. \"Feats\" is not \"feet\" ({B}).",
        },
        {
          key: "r23", topic: "Author's Purpose", skill: "Paragraph Function", category: CS, difficulty: "hard",
          question: "Paragraph 6 mainly serves to:",
          choices: [
            "qualify the earlier claims by pointing out tardigrades' weaknesses.",
            "present new evidence that tardigrades are indestructible.",
            "describe how tardigrades reproduce.",
            "introduce a competing theory about anhydrobiosis.",
          ],
          answer: "A",
          explanation: "The paragraph opens with \"It would be a mistake, however, to call tardigrades indestructible\" and then lists their limits. That qualifies, or limits, the impressive claims made earlier.",
        },
        {
          key: "r24", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "Based on the passage, the author would most likely say that tardigrades' most important survival ability is their:",
          choices: [
            "large size compared to other microscopic animals.",
            "tolerance of warm temperatures.",
            "sharp claws.",
            "ability to suspend activity until conditions improve.",
          ],
          answer: "D",
          explanation: "The final sentence says their real lesson is \"the ability to pause life almost entirely and wait for better conditions.\" The passage says warm temperatures harm them ({B}), and they are under a millimeter long ({A}).",
        },
      ]),
    },
  ],
};
