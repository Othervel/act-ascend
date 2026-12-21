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
            "the narrator's long-running conflict with a strict mother over learning how to drive.",
            "the history of the closed furniture store on Route 9.",
            "the reasons Ines decided to leave college.",
          ],
          answer: "A",
          explanation: "1. Track both sisters: the narrator goes from nervous beginner to passing the test. Ines goes from sleeping until noon to getting up for lessons and returning to school.\n2. Both gain confidence during a hard time, so the main idea must cover both.\nAnswer: {A}, how the narrator and Ines each gained confidence during a difficult time.\nWhy the others are wrong:\n{B}: The mother appears in only one paragraph, and there's no real conflict.\n{C}: The store is just the setting. Its history is never told.\n{D}: The passage never says why Ines left college.\nTip: The main idea should fit the beginning, middle and end. Check the last paragraph: here it's about Ines too.",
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
          explanation: "1. Find where the lot is first mentioned: the first sentence.\n2. Read the exact reason: \"because, she said, there was nothing left there to hit.\"\nAnswer: {B}, there was nothing left there to hit.\nWhy the others are wrong:\n{A}: Distance from home is never mentioned.\n{C}: No store owner is mentioned.\n{D}: The lines are described as \"faded,\" the opposite of clear.\nTip: Detail questions have a line in the text that says the answer. Find it before choosing.",
        },
        {
          key: "pr03", topic: "Inferences", skill: "Characterization", category: KID, difficulty: "easy",
          question: "The description of the mother in paragraph 2 suggests that, as a driving teacher, she was:",
          choices: ["relaxed and encouraging.", "bored and distracted.", "nervous and tense.", "strict but very effective."],
          answer: "C",
          explanation: "1. Reread paragraph 2: the mother grips the door handle \"as if the car were about to tip over.\"\n2. She says \"Gently\" in a voice \"anything but gentle,\" and the lessons last one afternoon.\n3. Those details show someone anxious and tense.\nAnswer: {C}, nervous and tense.\nWhy the others are wrong:\n{A}: Gripping the handle and a harsh voice aren't relaxed.\n{B}: She is paying intense attention, not bored.\n{D}: The lessons lasted one afternoon, so she wasn't effective.\nTip: For character questions, list the specific actions and words, then name the feeling they show.",
        },
        {
          key: "pr04", topic: "Inferences", skill: "Interpreting Statements", category: CS, difficulty: "medium",
          question: "When the narrator says Ines's patience \"was worse than being yelled at, and also much better\" (paragraph 3), the narrator most likely means that:",
          choices: [
            "Ines secretly wanted to yell but was too tired to.",
            "the narrator preferred the mother's way of teaching.",
            "Ines's silence made the narrator angry, because it seemed like a way of avoiding the truth.",
            "being trusted to fix mistakes alone was uncomfortable but more helpful.",
          ],
          answer: "D",
          explanation: "1. Reread what Ines does: she doesn't correct or sigh. She waits and says \"Okay. Again.\"\n2. \"Worse\": the narrator has no one to blame and must fix the mistake alone, which is uncomfortable.\n3. \"Better\": that's how the narrator actually learns.\nAnswer: {D}, being trusted to fix mistakes alone was uncomfortable but more helpful.\nWhy the others are wrong:\n{A}: Nothing suggests Ines wanted to yell.\n{B}: The narrator clearly preferred Ines's lessons; the mother's lasted one afternoon.\n{C}: The narrator isn't angry. The feeling is mixed, not angry.\nTip: When a narrator says something is both bad and good, look for a choice that explains both halves.",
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
          explanation: "1. Reread paragraph 4: \"Ines learned, I think, that she could get out of bed before noon if she had somewhere to be.\"\n2. So the lessons gave Ines a reason to get up. She benefited too.\nAnswer: {A}, helped Ines as well as the narrator.\nWhy the others are wrong:\n{B}: The narrator learned to drive and Ines got out of bed, so they weren't a waste.\n{C}: The mother simply handed over the keys. Nothing says she planned it.\n{D}: The narrator never mentions wanting to attend Ines's college.\nTip: \"Inferred\" answers are one small step from the text, not a big leap. Choose the one the text clearly supports.",
        },
        {
          key: "pr06", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word *catch* most nearly means:",
          choices: ["grab.", "engage.", "notice.", "trap."],
          answer: "B",
          explanation: "1. Reread the sentence: ease off the clutch \"until I felt the engine catch.\"\n2. In a car with a clutch, the engine \"catches\" when it connects and starts moving the car.\n3. That meaning is \"engage.\"\nAnswer: {B}, engage.\nWhy the others are wrong:\n{A}: \"Grab\" is a common meaning of catch, but engines don't grab.\n{C}: \"Notice\" (catch sight of) doesn't fit an engine.\n{D}: \"Trap\" doesn't fit either.\nTip: Cover the word and think of your own word that fits the sentence, then match.",
        },
        {
          key: "pr07", topic: "Inferences", skill: "Interpreting Dialogue", category: IKI, difficulty: "hard",
          question: "The last sentence of the passage suggests that the narrator believes Ines's words on Route 9 were also about:",
          choices: [
            "their mother's fear of driving, which had kept the family close to home.",
            "the danger of the truck that passed them.",
            "Ines's own fears about going back out into the world.",
            "the narrator's chances of failing the test.",
          ],
          answer: "C",
          explanation: "1. Reread the scene: Ines says \"Everybody's scared the first time they're out on the real road\" while looking away at the fields.\n2. Note the timing: soon after, Ines goes back to school, her own \"real road.\"\n3. The last sentence says her words \"weren't really about me at all,\" so she was also talking about herself.\nAnswer: {C}, Ines's own fears about going back out into the world.\nWhy the others are wrong:\n{A}: The mother isn't part of this scene.\n{B}: The truck is a literal detail, not the hidden meaning.\n{D}: The narrator says the words weren't really about the narrator.\nTip: When a character looks away while speaking, the words often have a second meaning about that character.",
        },
        {
          key: "pr08", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The detail that the dolphin key chain \"has lost another fin since then\" mainly emphasizes that:",
          choices: [
            "the narrator is careless with belongings and has never taken good care of the gift.",
            "Ines gave the narrator a broken gift on purpose.",
            "the narrator plans to return the key chain.",
            "a long time has passed and the narrator has kept the gift anyway.",
          ],
          answer: "D",
          explanation: "1. Reread the detail: the key chain is still on the narrator's keys, and it has \"lost another fin since then.\"\n2. Losing another fin shows a lot of time has passed.\n3. Keeping it anyway shows the gift still matters.\nAnswer: {D}, a long time has passed and the narrator has kept the gift anyway.\nWhy the others are wrong:\n{A}: Nothing suggests carelessness. The narrator kept it all this time.\n{B}: Ines gave it as a meaningful gift, not a joke.\n{C}: The narrator says they keep it \"still,\" with no plan to return it.\nTip: Small objects at the end of stories usually stand for a relationship or memory.",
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
            "give step-by-step instructions for repairing a broken bowl with lacquer and gold at home.",
            "argue that kintsugi kits sold online are dangerous.",
            "compare Japanese and Chinese pottery techniques.",
          ],
          answer: "A",
          explanation: "1. Skim each paragraph: what kintsugi is (1), its origin story (2), the tea ceremony (3), wabi-sabi (4), its modern spread (5).\n2. Together: what it is, where it came from and the ideas behind it.\nAnswer: {A}, explain what kintsugi is, where it came from and the ideas behind it.\nWhy the others are wrong:\n{B}: The passage describes the process in one sentence. It gives no step-by-step instructions.\n{C}: Kits are mentioned briefly. The passage doesn't call them dangerous.\n{D}: China appears only in the legend.\nTip: A main-purpose answer usually uses verbs like explain, describe or argue. Check which one matches the whole passage.",
        },
        {
          key: "pr10", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, the lacquer used in kintsugi is:",
          choices: ["a kind of powdered gold.", "a sticky sap from the lacquer tree.", "a modern glue sold in kits.", "a type of clay."],
          answer: "B",
          explanation: "1. Find \"lacquer\" in paragraph 1.\n2. Read: \"lacquer, a sticky sap from the lacquer tree.\"\nAnswer: {B}, a sticky sap from the lacquer tree.\nWhy the others are wrong:\n{A}: The gold is dusted on after the lacquer.\n{C}: The passage never says lacquer is modern or from kits.\n{D}: Clay is what the bowl may be made of, not the lacquer.\nTip: Words set off right after a term with a comma usually define it.",
        },
        {
          key: "pr11", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "In paragraph 2, the author mentions that historians caution about the shogun story most likely in order to:",
          choices: [
            "prove that kintsugi was first invented in China and was only later brought to Japan by a shogun.",
            "suggest that kintsugi is a recent invention.",
            "admit the story may not be literally true while explaining why it is still worth telling.",
            "criticize people who repeat the legend.",
          ],
          answer: "C",
          explanation: "1. Reread: historians say the story \"may be more legend than fact,\" but it \"captures something true about the practice.\"\n2. So the author admits it may not be literally true and explains why it's still useful.\nAnswer: {C}, admit the story may not be literally true while explaining why it is still worth telling.\nWhy the others are wrong:\n{A}: China's staples were the ugly method kintsugi replaced. Nothing says China invented kintsugi.\n{B}: The story is from the fifteenth century, so it's not recent.\n{D}: The author tells the legend too, so they aren't criticizing it.\nTip: \"X, but Y\" sentences: the author's real point is usually Y.",
        },
        {
          key: "pr12", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 2, the word *tolerated* most nearly means:",
          choices: ["celebrated.", "repaired.", "measured.", "put up with."],
          answer: "D",
          explanation: "1. Reread: the repair was meant \"to be admired, not merely tolerated.\"\n2. \"Not merely\" sets up a contrast with \"admired\": something accepted reluctantly.\n3. That's \"put up with.\"\nAnswer: {D}, put up with.\nWhy the others are wrong:\n{A}: \"Celebrated\" is close to \"admired,\" the opposite side of the contrast.\n{B}: \"Repaired\" doesn't fit: the repair is what's being tolerated.\n{C}: \"Measured\" doesn't fit the meaning.\nTip: In \"A, not B\" sentences, B is usually the opposite of A. Use that to find B's meaning.",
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
          explanation: "1. Reread paragraph 3: tea masters \"preferred bowls that were slightly uneven or rough to the touch over perfectly smooth ones,\" and prized \"simple, handmade objects.\"\n2. Find the choice that matches.\nAnswer: {A}, A slightly uneven, handmade bowl.\nWhy the others are wrong:\n{B}: Perfectly smooth and factory-made is the opposite of what they liked.\n{C}: A flawless glaze is the opposite of what they liked.\n{D}: Newness isn't valued here. The passage values history.\nTip: For \"apply the idea\" questions, restate the rule in your words, then pick the example that follows it.",
        },
        {
          key: "pr14", topic: "Inferences", skill: "Figurative Language", category: CS, difficulty: "medium",
          question: "In paragraph 4, the statement that a break is treated \"as a new chapter\" in an object's story mainly suggests that:",
          choices: [
            "broken objects should be sold quickly.",
            "damage becomes part of an object's ongoing history instead of ending its usefulness.",
            "writers often describe pottery in their books and compare broken bowls to unfinished novels.",
            "every repaired bowl tells exactly the same story.",
          ],
          answer: "B",
          explanation: "1. Reread: a break is not \"the end of an object's story\" but \"a new chapter in it.\"\n2. A chapter continues a story, so the break becomes part of the object's history.\nAnswer: {B}, damage becomes part of an object's ongoing history instead of ending its usefulness.\nWhy the others are wrong:\n{A}: Selling is never mentioned.\n{C}: It's a metaphor, not a statement about books.\n{D}: Each bowl's breaks are its own, so the stories differ.\nTip: Translate a metaphor into plain words: \"chapter\" means \"part of a continuing story.\"",
        },
        {
          key: "pr15", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to paragraph 5, some practitioners worry that kintsugi's popularity as a metaphor has:",
          choices: [
            "made real kintsugi bowls too expensive to buy.",
            "caused museums to stop displaying flawless bowls in favor of repaired ones.",
            "led people to underestimate how difficult the actual craft is.",
            "replaced the use of gold with cheaper materials.",
          ],
          answer: "C",
          explanation: "1. Reread paragraph 5: the metaphor \"has drifted away from the craft, which can take weeks of patient work and is far harder than the quick kits sold online suggest.\"\n2. The worry: people think kintsugi is easy.\nAnswer: {C}, led people to underestimate how difficult the actual craft is.\nWhy the others are wrong:\n{A}: Price isn't mentioned.\n{B}: The passage says museums display repaired and flawless bowls together.\n{D}: Cheaper materials aren't mentioned.\nTip: Find the exact sentence with \"worry\" or \"concern.\" The answer paraphrases it.",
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
          explanation: "1. Note the concern: practitioners worry the metaphor drifts from the craft.\n2. Note the turn: \"Still,\" the idea comforts many people.\n3. The author is positive overall but fair to the worry.\nAnswer: {D}, Appreciative, while acknowledging practitioners' concerns.\nWhy the others are wrong:\n{A}: The author never says the craft is ruined.\n{B}: A whole paragraph discusses its modern spread, so the author isn't indifferent.\n{C}: The author explains why people care: comfort.\nTip: \"Still\" or \"nevertheless\" near the end usually shows the author's own view.",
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
            "why grass grows better in the countryside than it does in the middle of large cities.",
          ],
          answer: "A",
          explanation: "1. Skim each paragraph: what a heat island is (1), dark surfaces (2), plants cool (3), health effects (4), solutions (5).\n2. Together: why cities are hotter and how they might cool down.\nAnswer: {A}, why cities are often hotter than nearby areas and how they might cool down.\nWhy the others are wrong:\n{B}: Measuring a parking lot is a small detail.\n{C}: The history of asphalt isn't discussed.\n{D}: Grass growth isn't discussed.\nTip: Pick the choice broad enough to cover both the problem and the solutions.",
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
          explanation: "1. Find \"albedo\" in paragraph 2.\n2. Read: \"a surface with high albedo reflects much of the light that strikes it.\"\nAnswer: {B}, reflects much of the light that strikes it.\nWhy the others are wrong:\n{A}: Absorbing most light describes low albedo.\n{C}: Transpiration is what plants do, not a surface property.\n{D}: Dark asphalt has low albedo.\nTip: High albedo = bright and reflective, like snow. Low albedo = dark and absorbent, like asphalt.",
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
          explanation: "1. Reread: turning water into vapor takes energy, so transpiration \"draws heat away from the air around the tree, much as evaporating sweat cools a person's skin.\"\n2. The shared idea: evaporating water carries heat away.\nAnswer: {C}, turning water into vapor carries heat away.\nWhy the others are wrong:\n{A}: The passage says trees cool the air, the opposite.\n{B}: Trees needing water comes up later, as a drawback.\n{D}: Grass isn't compared to asphalt in this sentence.\nTip: Name the shared process in an analogy in a few words, then match.",
        },
        {
          key: "pr20", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "easy",
          question: "According to the figure, the difference between the surface temperature of dark asphalt and the ground under a tree is:",
          choices: ["$20^\\circ$F", "$35^\\circ$F", "$45^\\circ$F", "$55^\\circ$F"],
          answer: "D",
          explanation: "1. Read the figure: dark asphalt is $140^\\circ$F and the ground under a tree is $85^\\circ$F.\n2. Subtract: $140 - 85 = 55$.\nAnswer: {D}, $55^\\circ$F.\nWhy the others are wrong:\n{A}: $20^\\circ$F is concrete minus grass ($115 - 95$), not the two bars asked about.\n{B}: $35^\\circ$F comes from misreading a bar. Asphalt is $140$ and tree shade is $85$.\n{C}: $45^\\circ$F is asphalt minus grass in sun: $140 - 95$.\nTip: Circle the two bars the question names before reading any numbers.",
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
          explanation: "1. Read the two values: grass in sun $95^\\circ$F, under a tree $85^\\circ$F.\n2. Compare with paving: asphalt $140^\\circ$F and concrete $115^\\circ$F are hotter than grass.\n3. So grass is cooler than pavement but warmer than tree shade, which matches the end of paragraph 3.\nAnswer: {A}, Grass stays cooler than pavement but not as cool as the ground in a tree's shade.\nWhy the others are wrong:\n{B}: That claim is about dark surfaces, not grass and trees.\n{C}: Glare isn't shown in the figure.\n{D}: The figure shows spots in one city, not city vs. countryside.\nTip: Match the data the question names to the claim that uses the same items.",
        },
        {
          key: "pr22", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word *relief* most nearly means:",
          choices: ["a raised design.", "a break from discomfort.", "a replacement worker.", "aid sent after a disaster."],
          answer: "B",
          explanation: "1. Reread: residents get \"less relief from the heat\" at night.\n2. Relief here means a break from something unpleasant.\nAnswer: {B}, a break from discomfort.\nWhy the others are wrong:\n{A}: A raised design is \"relief\" in art, which doesn't fit.\n{C}: A replacement worker is \"relief\" at a job, which doesn't fit.\n{D}: Disaster aid doesn't fit \"relief from the heat.\"\nTip: Multiple-meaning words: plug each meaning into the sentence and keep the one that makes sense.",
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
          explanation: "1. Find the sentence these details follow: \"No single fix solves the problem, and each has trade-offs.\"\n2. Trees needing water and glare are examples of those trade-offs.\nAnswer: {C}, point out that each possible solution has drawbacks.\nWhy the others are wrong:\n{A}: The author still supports trees and combining approaches.\n{B}: Albedo measurement isn't explained here.\n{D}: The author says no single fix works, so white roofs aren't \"the best.\"\nTip: Examples right after a general claim illustrate that claim.",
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
          explanation: "1. Find the author's recommendation: \"no single fix solves the problem,\" but \"combining several approaches can lower temperatures.\"\n2. Pick the choice that combines approaches.\nAnswer: {D}, combine approaches such as street trees and reflective roofs.\nWhy the others are wrong:\n{A}: Removing trees would lose shade and transpiration, making things hotter.\n{B}: The author says no single fix is enough.\n{C}: The author says combining current approaches already helps.\nTip: The author's conclusion is often in the last paragraph's last sentences.",
        },
        {
          key: "pr25", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "medium",
          question: "Based on the passage, which surface would most likely have the lowest albedo?",
          choices: ["Dark asphalt", "Light-colored concrete", "A white roof", "Fresh snow"],
          answer: "A",
          explanation: "1. Recall: low albedo means a surface absorbs most light.\n2. The passage says dark surfaces reflect only a small fraction of sunlight.\n3. Dark asphalt is also the hottest surface in the figure.\nAnswer: {A}, Dark asphalt.\nWhy the others are wrong:\n{B}: Light-colored concrete reflects more and stays cooler.\n{C}: A white roof is chosen because it reflects light: high albedo.\n{D}: Fresh snow is bright white, about as reflective as a surface gets.\nTip: Dark = low albedo = hot. Light = high albedo = cooler.",
        },
      ]),
    },
  ],
};
