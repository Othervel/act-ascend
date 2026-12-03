import type { Pack, PackQuestion } from "./types";

// Original passages and questions written for ACT Ascend in the style of the enhanced ACT Reading section.
const KID = "Key Ideas and Details";
const CS = "Craft and Structure";
const IKI = "Integration of Knowledge and Ideas";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceReading1: Pack = {
  id: "practice-reading-1",
  title: "Reading practice set 1",
  subject: "reading",
  description: "Three passages (fiction, humanities, natural science with a chart) and 25 questions.",
  passages: [
    {
      key: "pr1",
      title: "Literary Narrative: Driving Lessons",
      body: `My sister Ines taught me to drive in the parking lot of the closed-down furniture store on Route 9, because, she said, there was nothing left there to hit. It was the spring she came home from college, the spring she slept until noon and didn't talk about why she had left school two months before the semester ended.

Our mother had tried to teach me first. That lasted one afternoon. She gripped the door handle as if the car were about to tip over, and every time I touched the brake she said "Gently," in a voice that was anything but gentle. When we got home she handed the keys to Ines without a word, and Ines, who had been lying on the couch for most of a week, sat up.

Ines was a different kind of teacher. She leaned her seat back and put her feet on the dashboard. She let me make mistakes. When I stalled (our car was old enough to have a clutch), she didn't sigh or correct me. She just waited, and after a while she would say, "Okay. Again." Somehow that was worse than being yelled at, and also much better.

We practiced every afternoon for three weeks. I learned to ease off the clutch until I felt the engine catch, to check my mirrors before every turn, to back into a space without crossing the faded yellow lines. Ines learned, I think, that she could get out of bed before noon if she had somewhere to be. Neither of us said this out loud.

On the last day before my test, she had me drive us out of the parking lot and onto Route 9 itself. Cars passed us on the left. A truck rattled by so close that I felt the wind of it through my open window. My hands were sweating on the wheel. "You're fine," Ines said, and she was not looking at me but out at the fields going by. "You're doing fine. Everybody's scared the first time they're out on the real road."

I passed my test the next morning. That fall, Ines went back to school. Before she left, she gave me her old key chain, a plastic dolphin with one fin missing, and told me I'd need it more than she would. I keep it on my keys still, though the dolphin has lost another fin since then. Some days I think that last thing she said on Route 9 wasn't really about me at all.`,
      questions: withType("Literary Narrative", [
        {
          key: "pr01", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage mainly focuses on:",
          choices: [
            "how the narrator and Ines each gained confidence during a difficult time.",
            "the narrator's conflict with a strict mother.",
            "the history of the closed furniture store on Route 9.",
            "the reasons Ines decided to leave college.",
          ],
          answer: "A",
          explanation: "The narrator learns to drive, and Ines, who had been sleeping until noon, starts getting up and eventually returns to school. The mother appears in only one paragraph, and the passage never says why Ines left school.",
        },
        {
          key: "pr02", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, Ines chose the furniture store parking lot because:",
          choices: [
            "it was close to the family's house.",
            "there was nothing left there to hit.",
            "the store's owner was a friend of hers.",
            "it had the clearest painted lines in town.",
          ],
          answer: "B",
          explanation: "The first sentence says she chose it \"because, she said, there was nothing left there to hit.\" The faded lines are mentioned later but aren't her reason.",
        },
        {
          key: "pr03", topic: "Inferences", skill: "Characterization", category: KID, difficulty: "easy",
          question: "The description of the mother in paragraph 2 suggests that, as a driving teacher, she was:",
          choices: ["relaxed and encouraging.", "bored and distracted.", "nervous and tense.", "strict but very effective."],
          answer: "C",
          explanation: "She grips the door handle \"as if the car were about to tip over\" and says \"Gently\" in a voice that isn't gentle. That shows nerves, and the lessons lasted only one afternoon, so \"effective\" doesn't fit.",
        },
        {
          key: "pr04", topic: "Inferences", skill: "Interpreting Statements", category: CS, difficulty: "medium",
          question: "When the narrator says Ines's patience \"was worse than being yelled at, and also much better\" (paragraph 3), the narrator most likely means that:",
          choices: [
            "Ines secretly wanted to yell but was too tired to.",
            "the narrator preferred the mother's way of teaching.",
            "Ines's silence made the narrator angry.",
            "being trusted to fix mistakes alone was uncomfortable but more helpful.",
          ],
          answer: "D",
          explanation: "Ines simply waits and says \"Again,\" leaving the narrator responsible for the mistake. That's harder to face than being corrected (\"worse\") but it builds skill (\"better\").",
        },
        {
          key: "pr05", topic: "Inferences", skill: "Character Motivation", category: KID, difficulty: "medium",
          question: "It can reasonably be inferred from paragraph 4 that the driving lessons:",
          choices: [
            "helped Ines as well as the narrator.",
            "were mostly a waste of time for both sisters.",
            "were planned by the mother as a way to help Ines.",
            "made the narrator want to attend Ines's college.",
          ],
          answer: "A",
          explanation: "The narrator notes that Ines \"learned... that she could get out of bed before noon if she had somewhere to be.\" The lessons gave Ines a reason to get up, so both sisters benefited. Nothing says the mother planned this.",
        },
        {
          key: "pr06", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word *catch* most nearly means:",
          choices: ["grab.", "engage.", "notice.", "trap."],
          answer: "B",
          explanation: "Easing off the clutch until the engine \"catch[es]\" means until it engages and starts moving the car. It isn't grabbing, noticing or trapping anything.",
        },
        {
          key: "pr07", topic: "Inferences", skill: "Interpreting Dialogue", category: IKI, difficulty: "hard",
          question: "The last sentence of the passage suggests that the narrator believes Ines's words on Route 9 were also about:",
          choices: [
            "their mother's fear of driving.",
            "the danger of the truck that passed them.",
            "Ines's own fears about going back out into the world.",
            "the narrator's chances of failing the test.",
          ],
          answer: "C",
          explanation: "Ines says \"Everybody's scared the first time they're out on the real road\" while looking away at the fields, just before she returns to college. The narrator realizes she may have been talking to herself about her own fresh start.",
        },
        {
          key: "pr08", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The detail that the dolphin key chain \"has lost another fin since then\" mainly emphasizes that:",
          choices: [
            "the narrator is careless with belongings.",
            "Ines gave the narrator a broken gift on purpose.",
            "the narrator plans to return the key chain.",
            "a long time has passed and the narrator has kept the gift anyway.",
          ],
          answer: "D",
          explanation: "The key chain is still on the narrator's keys even after losing another fin. That shows the passage of time and how much the gift still matters.",
        },
      ]),
    },
    {
      key: "pr2",
      title: "Humanities: Golden Repairs",
      body: `When a ceramic bowl breaks, most people sweep up the pieces and throw them away. In Japan, a centuries-old repair tradition called kintsugi, or "golden joinery," offers another option. Craftspeople glue the broken pieces together with lacquer, a sticky sap from the lacquer tree, and then dust the seams with powdered gold. The finished bowl is whole again, but its cracks are not hidden. They shine.

No one knows exactly when kintsugi began, but a popular story traces it to the fifteenth century. According to the tale, a shogun sent a cracked tea bowl to China for repair, and it came back held together with ugly metal staples. Disappointed, he asked Japanese craftsmen to find a more beautiful method. Historians caution that the story may be more legend than fact, but it captures something true about the practice: the repair was meant to be admired, not merely tolerated.

Kintsugi grew alongside the Japanese tea ceremony, in which simple, handmade objects were prized for their quiet character. Tea masters often preferred bowls that were slightly uneven or rough to the touch over perfectly smooth ones. A repaired bowl, with its golden lines, carried a visible record of its own history: every drop, every accident, every careful mend. To some collectors, a mended bowl became more valuable than it had been before it broke.

This attitude is often linked to wabi-sabi, a set of ideas that finds beauty in things that are imperfect, impermanent and incomplete. Wabi-sabi is notoriously hard to define, even for people who grew up with it, but it tends to favor weathered wood over fresh paint and a chipped cup over a flawless one. Kintsugi applies that sensibility to damage itself. A break is not treated as the end of an object's story but as a new chapter in it.

In recent decades, kintsugi has traveled far beyond Japan. Museums display repaired bowls next to flawless ones, and modern artists use golden seams in sculpture and painting. The word has also become a popular metaphor in books about recovering from hardship. Some practitioners worry that the metaphor has drifted away from the craft, which can take weeks of patient work and is far harder than the quick kits sold online suggest. Still, the idea's popularity suggests that many people find comfort in a simple claim: something can be broken and still be worth keeping.`,
      questions: withType("Humanities", [
        {
          key: "pr09", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "easy",
          question: "The main purpose of the passage is to:",
          choices: [
            "explain what kintsugi is, where it came from and the ideas behind it.",
            "give step-by-step instructions for repairing a broken bowl.",
            "argue that kintsugi kits sold online are dangerous.",
            "compare Japanese and Chinese pottery techniques.",
          ],
          answer: "A",
          explanation: "The passage defines kintsugi, tells its origin story, links it to the tea ceremony and wabi-sabi, and describes its modern spread. It never gives instructions, and China appears only in the legend.",
        },
        {
          key: "pr10", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, the lacquer used in kintsugi is:",
          choices: ["a kind of powdered gold.", "a sticky sap from the lacquer tree.", "a modern glue sold in kits.", "a type of clay."],
          answer: "B",
          explanation: "Paragraph 1 says lacquer is \"a sticky sap from the lacquer tree.\" The gold is dusted on afterward.",
        },
        {
          key: "pr11", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "In paragraph 2, the author mentions that historians caution about the shogun story most likely in order to:",
          choices: [
            "prove that kintsugi was invented in China.",
            "suggest that kintsugi is a recent invention.",
            "admit the story may not be literally true while explaining why it is still worth telling.",
            "criticize people who repeat the legend.",
          ],
          answer: "C",
          explanation: "The author notes the story \"may be more legend than fact\" but says it \"captures something true about the practice.\" That's a careful, balanced use of the story, not a criticism or a claim about China.",
        },
        {
          key: "pr12", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 2, the word *tolerated* most nearly means:",
          choices: ["celebrated.", "repaired.", "measured.", "put up with."],
          answer: "D",
          explanation: "The repair was meant \"to be admired, not merely tolerated.\" The contrast with \"admired\" shows that \"tolerated\" means accepted reluctantly, or put up with.",
        },
        {
          key: "pr13", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on paragraph 3, a tea master of the time would most likely have preferred which bowl?",
          choices: [
            "A slightly uneven, handmade bowl.",
            "A perfectly smooth bowl made in a factory.",
            "A brightly painted bowl with a flawless glaze.",
            "A brand-new bowl that had never been used.",
          ],
          answer: "A",
          explanation: "Tea masters \"often preferred bowls that were slightly uneven or rough to the touch over perfectly smooth ones\" and prized \"simple, handmade objects.\"",
        },
        {
          key: "pr14", topic: "Inferences", skill: "Figurative Language", category: CS, difficulty: "medium",
          question: "In paragraph 4, the statement that a break is treated \"as a new chapter\" in an object's story mainly suggests that:",
          choices: [
            "broken objects should be sold quickly.",
            "damage becomes part of an object's ongoing history instead of ending its usefulness.",
            "writers often describe pottery in their books.",
            "every repaired bowl tells exactly the same story.",
          ],
          answer: "B",
          explanation: "The metaphor contrasts \"the end of an object's story\" with \"a new chapter.\" The break is something the object lives on with, not the end of it.",
        },
        {
          key: "pr15", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to paragraph 5, some practitioners worry that kintsugi's popularity as a metaphor has:",
          choices: [
            "made real kintsugi bowls too expensive to buy.",
            "caused museums to stop displaying flawless bowls.",
            "led people to underestimate how difficult the actual craft is.",
            "replaced the use of gold with cheaper materials.",
          ],
          answer: "C",
          explanation: "They worry the metaphor \"has drifted away from the craft, which can take weeks of patient work and is far harder than the quick kits sold online suggest.\" Prices and museums aren't part of that concern.",
        },
        {
          key: "pr16", topic: "Author's Purpose", skill: "Author's Tone", category: IKI, difficulty: "hard",
          question: "Which choice best describes the author's attitude toward kintsugi's spread beyond Japan?",
          choices: [
            "Strongly opposed, because the craft has been ruined.",
            "Indifferent, because the author focuses only on history.",
            "Confused about why anyone outside Japan would care.",
            "Appreciative, while acknowledging practitioners' concerns.",
          ],
          answer: "D",
          explanation: "The author reports the practitioners' worry but ends with \"Still,\" noting that the idea comforts many people. That is a balanced, generally positive view.",
        },
      ]),
    },
    {
      key: "pr3",
      title: "Natural Science: Heat Islands",
      figure: "reading/pr-heat.svg",
      body: `On a summer afternoon, a city can be several degrees warmer than the countryside around it. Scientists call this effect an urban heat island. It happens partly because cities replace fields and forests with materials such as asphalt and concrete, which absorb sunlight during the day and release it as heat, even after the sun goes down.

Color matters. Dark surfaces reflect only a small fraction of the sunlight that hits them and absorb the rest. A fresh asphalt parking lot can become hot enough on a sunny afternoon to burn bare feet, while a light-colored sidewalk nearby stays noticeably cooler. Scientists describe a surface's reflectivity with a number called albedo: a surface with high albedo reflects much of the light that strikes it, and one with low albedo absorbs most of it.

Plants cool their surroundings in a different way. Trees shade the ground beneath them, and they also release water vapor through their leaves, a process called transpiration. Turning liquid water into vapor takes energy, so transpiration draws heat away from the air around the tree, much as evaporating sweat cools a person's skin. A patch of grass in full sun stays cooler than pavement for a similar reason, though not as cool as the ground in a tree's shade.

The figure shows surface temperatures of the kind that might be measured at a few spots in one city on a sunny afternoon. Differences like these matter for people's health. During heat waves, neighborhoods with little shade and large areas of pavement tend to stay hotter at night, giving residents less relief from the heat.

Cities have begun experimenting with solutions. Some paint roofs white or cover them with plants. Others plant street trees or replace dark pavement with lighter materials. No single fix solves the problem, and each has trade-offs: trees need water and years to grow, and some reflective surfaces can create glare. But researchers have found that combining several approaches can lower temperatures in a neighborhood by a few degrees, which on the hottest days can make a real difference.`,
      questions: withType("Natural Science", [
        {
          key: "pr17", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "easy",
          question: "The passage is mainly about:",
          choices: [
            "why cities are often hotter than nearby areas and how they might cool down.",
            "how to measure the temperature of a parking lot.",
            "the history of asphalt as a building material.",
            "why grass grows better in the countryside than in cities.",
          ],
          answer: "A",
          explanation: "The passage explains the causes of urban heat islands (dark surfaces, missing plants), why they matter, and what cities are trying. The other choices are small details or not discussed.",
        },
        {
          key: "pr18", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, a surface with high albedo:",
          choices: [
            "absorbs most of the light that strikes it.",
            "reflects much of the light that strikes it.",
            "releases water vapor through transpiration.",
            "is always made of asphalt.",
          ],
          answer: "B",
          explanation: "Paragraph 2 says \"a surface with high albedo reflects much of the light that strikes it.\" Absorbing most light describes low albedo.",
        },
        {
          key: "pr19", topic: "Author's Purpose", skill: "Analogies", category: CS, difficulty: "medium",
          question: "The comparison to sweat in paragraph 3 is used to illustrate how:",
          choices: [
            "people feel hotter near trees than near pavement.",
            "trees need large amounts of water to survive.",
            "turning water into vapor carries heat away.",
            "grass absorbs more sunlight than asphalt does.",
          ],
          answer: "C",
          explanation: "Just as evaporating sweat cools skin, water evaporating from leaves \"draws heat away from the air around the tree.\" The comparison explains the cooling process.",
        },
        {
          key: "pr20", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "easy",
          question: "According to the figure, the difference between the surface temperature of dark asphalt and the ground under a tree is:",
          choices: ["$20^\\circ$F", "$35^\\circ$F", "$45^\\circ$F", "$55^\\circ$F"],
          answer: "D",
          explanation: "The figure shows dark asphalt at 140°F and the ground under a tree at 85°F. The difference is $140 - 85 = 55$°F.",
        },
        {
          key: "pr21", topic: "Inferences", skill: "Text and Graphics", category: IKI, difficulty: "medium",
          question: "The figure's values for grass in sun and for the ground under a tree best support which claim from the passage?",
          choices: [
            "Grass stays cooler than pavement but not as cool as the ground in a tree's shade.",
            "Dark surfaces reflect only a small fraction of sunlight.",
            "Reflective surfaces can create glare.",
            "Cities are several degrees warmer than the countryside.",
          ],
          answer: "A",
          explanation: "Grass in sun (95°F) is cooler than asphalt and concrete but warmer than the ground under a tree (85°F). That matches the last sentence of paragraph 3 exactly.",
        },
        {
          key: "pr22", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word *relief* most nearly means:",
          choices: ["a raised design.", "a break from discomfort.", "a replacement worker.", "aid sent after a disaster."],
          answer: "B",
          explanation: "Residents in hot neighborhoods get \"less relief from the heat\" at night, meaning less of a break from it. The other meanings of \"relief\" don't fit the context.",
        },
        {
          key: "pr23", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "In paragraph 5, the author mentions that trees need water and that reflective surfaces can create glare mainly to:",
          choices: [
            "argue that cities should stop planting trees.",
            "explain how albedo is measured.",
            "point out that each possible solution has drawbacks.",
            "show that white roofs are the best solution.",
          ],
          answer: "C",
          explanation: "These details follow \"each has trade-offs.\" They illustrate the drawbacks, and the author still recommends combining several approaches.",
        },
        {
          key: "pr24", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "Based on the passage, the author would most likely agree that a neighborhood trying to stay cooler should:",
          choices: [
            "replace its trees with light-colored pavement.",
            "rely on one solution, such as white roofs, everywhere.",
            "wait until scientists find a single fix.",
            "combine approaches such as street trees and reflective roofs.",
          ],
          answer: "D",
          explanation: "The author says \"no single fix solves the problem\" but \"combining several approaches can lower temperatures.\" Removing trees would make things worse, given what paragraph 3 says about shade and transpiration.",
        },
        {
          key: "pr25", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on the passage, which surface would most likely have the lowest albedo?",
          choices: ["Dark asphalt", "Light-colored concrete", "A white roof", "Fresh snow"],
          answer: "A",
          explanation: "Low albedo means a surface absorbs most of the light. The passage says dark surfaces reflect only a small fraction of sunlight, and dark asphalt is the hottest surface in the figure.",
        },
      ]),
    },
  ],
};
