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
            "the long history of an antique piano and of the several families who owned it before Tomas.",
            "a disagreement between the narrator and Tomas over how to repair a piano.",
            "the narrator's decision to become a professional musician.",
          ],
          answer: "A",
          explanation: "1. Sum up how the narrator changes from start to finish: at first the narrator forgets tools, hopes for beach days and watches the clock. By the end, the narrator hears the \"wobble\" everywhere and talks like Tomas.\n2. A main-idea answer must cover that whole arc, not one scene.\n3. Only {A} describes gradual learning of patience and listening through a craft.\nAnswer: {A}, a teenager gradually learning patience and close listening while practicing a craft.\nWhy the others are wrong:\n{B}: The piano's age and the coffee ring are brief details. Its owners and history are never the focus.\n{C}: Tomas and the narrator never argue. Tomas just waits and lets the narrator learn.\n{D}: The narrator learns to tune pianos, not play them, and never chooses a career.\nTip: For main-idea questions, cross out choices that are too narrow (one detail) or that add something the passage never says.",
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
          explanation: "1. Find the part of the passage about why the narrator came: paragraph 2.\n2. Read the exact words: the narrator \"agreed mostly because Tomas lived near the ocean\" and pictured \"long afternoons on the beach.\"\n3. Match that to the choices.\nAnswer: {C}, expected to spend time at the beach near Tomas's home.\nWhy the others are wrong:\n{A}: The narrator never says they wanted to learn piano. The mother wanted them to do something with their hands.\n{B}: Money is never mentioned.\n{D}: Curiosity about how pianos are built is never given as a reason.\nTip: \"According to the passage\" means the answer is stated directly. Find the line and match it; don't infer.",
        },
        {
          key: "r03", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 4, the word *agree* most nearly means:",
          choices: ["consent.", "negotiate.", "approve.", "match."], answer: "D",
          explanation: "1. Go back to paragraph 4 and read the sentence: Tomas wants the narrator to make two out-of-tune strings \"agree.\"\n2. Replace \"agree\" with each choice and see which fits strings that should play the same note.\n3. The strings need to sound the same, so \"agree\" means \"match.\"\nAnswer: {D}, match.\nWhy the others are wrong:\n{A}: \"Consent\" means to give permission, which strings can't do.\n{B}: \"Negotiate\" means to bargain, which doesn't fit.\n{C}: \"Approve\" means to judge something favorably, which doesn't fit.\nTip: For word-in-context questions, ignore the word's usual meaning. Cover it, think of your own word that fits, then find the closest choice.",
        },
        {
          key: "r04", topic: "Inferences", skill: "Character Motivation", category: KID, difficulty: "medium",
          question: "Tomas's behavior in paragraph 5 most strongly suggests that he believes the narrator:",
          choices: [
            "is not yet ready to tune a piano.",
            "should be gluing hammer shanks instead.",
            "will learn best by working through the problem alone.",
            "has damaged the piano by turning the pin too far and should leave it alone.",
          ],
          answer: "C",
          explanation: "1. Note what Tomas does in paragraph 5: he doesn't help, keeps working nearby, and speaks only when the wobble is gone.\n2. Note what he says then: \"Now you've heard silence inside a sound.\" He praises what the narrator learned by doing it.\n3. Put it together: he holds back on purpose because he thinks struggling alone is how the narrator will learn.\nAnswer: {C}, will learn best by working through the problem alone.\nWhy the others are wrong:\n{A}: He let the narrator try and praised the result, so he clearly thought the narrator was ready.\n{B}: Tomas glues hammer shanks himself. Nothing suggests the narrator should switch jobs.\n{D}: The narrator turned the pin too far and started over. Tomas never treats this as damage.\nTip: For character questions, base your answer on what the character does and says. Avoid choices that need extra assumptions.",
        },
        {
          key: "r05", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The examples in the last sentence of paragraph 6 (the refrigerator, the car horns and the gulls) mainly serve to:",
          choices: [
            "show how the narrator's new way of listening extended beyond the shop.",
            "explain why the narrator found it difficult to concentrate while working in the shop.",
            "suggest that the narrator missed the sounds of home.",
            "list the noises that interfered with tuning the piano.",
          ],
          answer: "A",
          explanation: "1. Reread the sentence: the narrator was \"listening for the wobble everywhere,\" then lists a refrigerator, car horns and gulls.\n2. Notice these are everyday sounds outside the shop.\n3. So the examples show that the new habit of close listening spread into the narrator's whole life.\nAnswer: {A}, show how the narrator's new way of listening extended beyond the shop.\nWhy the others are wrong:\n{B}: The narrator stops checking the clock in this paragraph, the opposite of losing concentration.\n{C}: Nothing suggests the narrator misses home.\n{D}: These sounds didn't interfere with tuning. They are where the narrator now hears the wobble.\nTip: When a question asks why the author included examples, look at the sentence just before them. It usually names the point they support.",
        },
        {
          key: "r06", topic: "Inferences", skill: "Interpreting Dialogue", category: CS, difficulty: "hard",
          question: "The narrator's reply \"It was a good patient\" in the last paragraph most likely shows that the narrator:",
          choices: [
            "wants to hide the fact that Tomas did most of the work on the piano.",
            "is confused by the woman's question.",
            "has come to share Tomas's way of thinking about the work.",
            "believes the piano was easier to fix than expected.",
          ],
          answer: "C",
          explanation: "1. Find where \"patient\" first appears: paragraph 1, where Tomas calls every piano \"the patient.\"\n2. Note Tomas's reaction when the narrator says it: he laughs so hard he has to sit down. He is delighted.\n3. Put it together: by using Tomas's own word, the narrator shows that they now see the work the way Tomas does.\nAnswer: {C}, has come to share Tomas's way of thinking about the work.\nWhy the others are wrong:\n{A}: It's backward. The narrator wanted to give Tomas credit, not hide his part.\n{B}: The narrator understands the question and chooses a clever answer.\n{D}: The narrator says it took all summer and a hundred mistakes, so it wasn't easy.\nTip: When a story's ending repeats a word or phrase from the beginning, ask what has changed. That change is usually the point.",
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
          explanation: "1. Check the pronouns: the narrator uses \"I,\" so they are a character in the story.\n2. Check the tense: \"I had come to stay,\" \"I wish I could say I fell in love.\" That is past tense, with reflection from later.\n3. Check who the narrator is: Tomas is described from outside, so the narrator isn't Tomas.\nAnswer: {B}, looking back on a summer spent in Tomas's shop.\nWhy the others are wrong:\n{A}: The story is told in the past tense, not the present.\n{C}: The narrator is the apprentice, not someone watching.\n{D}: Tomas is \"he\" throughout, so he isn't the one telling the story.\nTip: For point-of-view questions, check two things: the pronoun (I, he, she) and the tense (now or looking back).",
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
          explanation: "1. Find where Tomas explains the beat: the end of paragraph 4.\n2. Read his words: \"Two strings that think they're playing the same note but aren't.\"\n3. Match that to the choices: two strings at slightly different pitches.\nAnswer: {D}, two strings sounding slightly different pitches.\nWhy the others are wrong:\n{A}: The crack in the veneer only describes how the piano looks.\n{B}: Striking the key harder is never mentioned.\n{C}: The tuning pin is how you fix the beat, not what causes it.\nTip: When a question quotes a term in quotation marks, find where the passage defines it. The answer is usually a paraphrase of that line.",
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
            "argue that every informal trail should be paved so that walkers stay safe and dry.",
            "explain what desire paths are and how planners have responded to them.",
            "describe the history of one particular college campus.",
            "criticize the use of location data in city planning.",
          ],
          answer: "B",
          explanation: "1. Skim the topic of each paragraph: what desire paths are (1-2), old responses (3), new responses (4), who shapes space (5), limits (6).\n2. Put them together: the passage explains desire paths and how planners have dealt with them.\n3. Check that the choice isn't too strong. The author is explaining, not demanding.\nAnswer: {B}, explain what desire paths are and how planners have responded to them.\nWhy the others are wrong:\n{A}: The last paragraph says \"not every desire path should become a sidewalk.\"\n{C}: No single campus is described.\n{D}: The author presents location data as useful, not as something to criticize.\nTip: Words like \"every,\" \"always\" or \"never\" in a main-idea choice are often too extreme. Check them against the passage.",
        },
        {
          key: "r10", topic: "Inferences", skill: "Figurative Language", category: CS, difficulty: "medium",
          question: "In paragraph 2, the author describes a desire path as \"a kind of conversation carried on by strangers who never meet\" mainly to suggest that:",
          choices: [
            "walkers often talk to one another while using desire paths.",
            "planners should hold public meetings before they decide where new paths go.",
            "desire paths are usually created by groups of friends.",
            "each walker's choice influences the choices of later walkers.",
          ],
          answer: "D",
          explanation: "1. Reread paragraph 2: each person's step makes the route a bit more visible, so \"the next person is a little more likely to follow it.\"\n2. That is a chain where each walker affects the next, without anyone talking.\n3. So the \"conversation\" is a metaphor for that influence.\nAnswer: {D}, each walker's choice influences the choices of later walkers.\nWhy the others are wrong:\n{A}: It's a metaphor. The walkers never actually talk (\"strangers who never meet\").\n{B}: Planning meetings come up in a different paragraph.\n{C}: The path starts with \"a single shortcut\" by one person, not groups of friends.\nTip: For figurative language, look at the sentences right before. They usually explain the literal idea behind the figure of speech.",
        },
        {
          key: "r11", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "easy",
          question: "According to paragraph 3, fences and shrubs often failed to stop desire paths because:",
          choices: [
            "they were too expensive for the city to maintain year after year.",
            "city rules did not allow fences in parks.",
            "walkers went over, through or around them anyway.",
            "they blocked maintenance vehicles.",
          ],
          answer: "C",
          explanation: "1. Find the part about fences and shrubs: paragraph 3.\n2. Read what walkers did: they \"stepped over low fences, trampled the shrubs, or simply carved a new path a few feet away.\"\n3. That means they went over, through or around the barriers.\nAnswer: {C}, walkers went over, through or around them anyway.\nWhy the others are wrong:\n{A}: Cost of maintenance is never mentioned.\n{B}: No rules about fences are mentioned.\n{D}: Maintenance vehicles are never mentioned.\nTip: Detail questions reward going back to the text. If you can't point to the line, it's not the answer.",
        },
        {
          key: "r12", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 3, the word *stubborn* most nearly means:",
          choices: ["rude.", "foolish.", "quiet.", "persistent."], answer: "D",
          explanation: "1. Reread the sentence: \"The shortcut, it turned out, was more stubborn than the landscaping.\"\n2. The context: the path kept coming back despite fences and shrubs.\n3. Something that keeps coming back is persistent.\nAnswer: {D}, persistent.\nWhy the others are wrong:\n{A}: \"Rude\" is a meaning of stubborn for people, but a path can't be rude.\n{B}: \"Foolish\" doesn't fit a path that wins out in the end.\n{C}: \"Quiet\" has nothing to do with the context.\nTip: In word-meaning questions, the most common meaning of a word is often a trap. Use the sentence's context instead.",
        },
        {
          key: "r13", topic: "Author's Purpose", skill: "Paragraph Structure", category: CS, difficulty: "medium",
          question: "Paragraph 4 is structured mainly to:",
          choices: [
            "tell the story of one planner's career.",
            "present a planning approach and then weigh arguments for and against it.",
            "compare desire paths in two different countries.",
            "list the steps a city should follow, in order, when it builds a new sidewalk.",
          ],
          answer: "B",
          explanation: "1. Trace paragraph 4 sentence by sentence: a new approach (wait, then pave), then supporters' reasons, then critics' concerns.\n2. That is: present an idea, then weigh both sides.\nAnswer: {B}, present a planning approach and then weigh arguments for and against it.\nWhy the others are wrong:\n{A}: No individual planner is named.\n{C}: No countries are compared.\n{D}: The paragraph doesn't explain how to build a sidewalk.\nTip: For structure questions, label each sentence with a short tag (idea, pro, con) and then match the pattern.",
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
          explanation: "1. Find what the critics say: waiting can cause muddy trails, and paths \"may suit the first year's walkers but not the next decade's.\"\n2. Ask what that worry assumes: that where people walk can change over the years.\n3. Find the choice that states that assumption.\nAnswer: {A}, The routes people walk can change over time.\nWhy the others are wrong:\n{B}: The critics never mention fences, and the passage says fences often failed.\n{C}: The critics don't say desire paths are useless, only that one year's paths may not last.\n{D}: The critics never compare the cost of grass and pavement.\nTip: \"Would most likely agree\" questions ask what a group's argument assumes. Ask: what must they believe for their concern to make sense?",
        },
        {
          key: "r15", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "In paragraph 5, the author suggests that desire paths are valuable partly because they:",
          choices: [
            "reveal the needs of people who may not take part in formal planning.",
            "help cities save money by showing them where bus routes are no longer needed.",
            "protect fragile habitats from development.",
            "are easy to photograph from the air.",
          ],
          answer: "A",
          explanation: "1. Reread paragraph 5: commuters' paths reflect the needs of people \"whose habits may never come up at a planning meeting.\"\n2. So the paths are valuable because they show what those people need, even though they never speak up.\nAnswer: {A}, reveal the needs of people who may not take part in formal planning.\nWhy the others are wrong:\n{B}: Bus stops are mentioned, but saving money on bus routes is not.\n{C}: Fragile habitats come up in paragraph 6 as a reason not to pave some paths.\n{D}: Aerial photos are how cities study the paths, not why the paths matter.\nTip: Watch for choices that use words from the passage (bus, habitats, aerial) but connect them wrongly.",
        },
        {
          key: "r16", topic: "Author's Purpose", skill: "Function of Conclusion", category: CS, difficulty: "medium",
          question: "The last sentence of the passage mainly serves to:",
          choices: [
            "introduce a new topic about communication skills.",
            "sum up the author's view that designers should observe how people behave before making choices.",
            "criticize designers who skip public meetings and who ignore the complaints that residents send to city offices.",
            "suggest that designers should become better public speakers.",
          ],
          answer: "B",
          explanation: "1. Reread the sentence: \"A good designer, like a good listener, pays attention before deciding what to say.\"\n2. Translate the comparison: listening means watching where people walk. \"Deciding what to say\" means deciding what to build.\n3. That restates the passage's main point: observe how people behave before designing.\nAnswer: {B}, sum up the author's view that designers should observe how people behave before making choices.\nWhy the others are wrong:\n{A}: It's a comparison, not a new topic about communication.\n{C}: Public meetings aren't mentioned in the last paragraph.\n{D}: Taking the comparison literally misses the point. It isn't about speaking.\nTip: A passage's last sentence often sums up the main idea in a fresh way. Translate any comparison back into the topic.",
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
          explanation: "1. List what each paragraph covers: appearance, drying out, special proteins, space and radiation tests, the Dsup protein, and finally limits.\n2. Almost everything is about surviving extreme conditions, and the last paragraph covers where that ability stops.\nAnswer: {C}, how tardigrades survive extreme conditions and the limits of that ability.\nWhy the others are wrong:\n{A}: No discoverer is named.\n{B}: They are called water bears only because they look like tiny bears. They aren't related.\n{D}: Moss and soil are mentioned as homes, not as places to collect tardigrades.\nTip: A good main-idea answer covers the last paragraph too. If a passage ends with \"however,\" the answer often includes that twist.",
        },
        {
          key: "r18", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to paragraph 2, when a tardigrade enters anhydrobiosis, it:",
          choices: [
            "grows a hard outer shell.",
            "swims toward deeper water, where the temperature stays the same.",
            "speeds up its metabolism to produce heat.",
            "curls into a tun and loses most of its body water.",
          ],
          answer: "D",
          explanation: "1. Find the description of anhydrobiosis: paragraph 2.\n2. Read what happens: the animal \"pulls in its legs, curls into a shriveled ball called a tun, and loses almost all of the water in its body.\" Its metabolism slows.\n3. Match that to the choices.\nAnswer: {D}, curls into a tun and loses most of its body water.\nWhy the others are wrong:\n{A}: The passage never mentions a shell.\n{B}: Anhydrobiosis happens when water disappears. The animal can't swim anywhere.\n{C}: Its metabolism slows down, not up.\nTip: Watch for choices that flip a detail, like \"speeds up\" for \"slows.\" Check the direction of every verb.",
        },
        {
          key: "r19", topic: "Author's Purpose", skill: "Analogies", category: CS, difficulty: "medium",
          question: "The comparison to amber in paragraph 3 is used to illustrate how:",
          choices: [
            "tardigrades trap insects for food.",
            "tardigrades turn yellow and harden when they dry out, the way tree sap does.",
            "certain proteins may hold cell structures in place during drying.",
            "fossil tardigrades were discovered.",
          ],
          answer: "C",
          explanation: "1. Reread the sentence: some proteins form a glassy solid, \"holding delicate molecules in place until water returns, much as amber preserves an insect.\"\n2. The comparison: amber holds an insect in place, and the proteins hold cell parts in place.\n3. So the analogy shows how proteins may preserve cell structures during drying.\nAnswer: {C}, certain proteins may hold cell structures in place during drying.\nWhy the others are wrong:\n{A}: Tardigrades don't trap insects. The insect is in the comparison only.\n{B}: The passage never says they turn yellow. Amber's color isn't the point.\n{D}: Fossils are never mentioned.\nTip: For analogies, name the shared quality in one word (here, \"preserving\") and pick the choice that matches it.",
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
          explanation: "1. Find the 2007 experiment: paragraph 4.\n2. Read the result: after rehydration, \"some recovered and even produced healthy offspring.\"\nAnswer: {B}, recovered and produced healthy offspring.\nWhy the others are wrong:\n{A}: The passage says some recovered. It doesn't say they died within hours.\n{C}: Dsup is found in one species in paragraph 5. The space experiment doesn't mention it.\n{D}: They were dried during the trip and became active only after rehydration on Earth.\nTip: Be careful with details that appear in a different paragraph. The right answer must come from the part the question names.",
        },
        {
          key: "r21", topic: "Inferences", skill: "Evaluating Evidence", category: IKI, difficulty: "medium",
          question: "The experiment with human cells described in paragraph 5 suggests that:",
          choices: [
            "humans naturally produce Dsup in small amounts.",
            "Dsup can provide some protection from radiation even outside a tardigrade.",
            "Dsup allows cells to survive without water.",
            "X-rays cannot harm tardigrades in any state, whether they are active or curled into a tun.",
          ],
          answer: "B",
          explanation: "1. Reread paragraph 5: scientists put the Dsup gene into human cells, and those cells had \"noticeably less DNA damage from X-rays.\"\n2. What this shows: the protein still protected cells even outside a tardigrade.\n3. Keep the answer as cautious as the evidence: \"some protection,\" not total protection.\nAnswer: {B}, Dsup can provide some protection from radiation even outside a tardigrade.\nWhy the others are wrong:\n{A}: The scientists had to add the gene, so humans don't naturally make it.\n{C}: The experiment tested X-rays, not drying out.\n{D}: The passage says active tardigrades are fragile, and the experiment wasn't on tardigrades at all.\nTip: \"Suggests\" questions want a careful conclusion. Avoid choices that go further than the experiment shows, like \"cannot harm ... in any state.\"",
        },
        {
          key: "r22", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "easy",
          question: "As it is used in paragraph 6, the word *feats* most nearly means:",
          choices: ["meals.", "limbs.", "achievements.", "mistakes."], answer: "C",
          explanation: "1. Reread the sentence: \"Most of their famous feats happen only in the dried tun state.\"\n2. The \"feats\" are the impressive survival abilities from earlier: space, radiation, cold.\n3. Impressive things someone manages to do are achievements.\nAnswer: {C}, achievements.\nWhy the others are wrong:\n{A}: \"Meals\" doesn't fit. Nothing about eating is being described.\n{B}: \"Limbs\" confuses \"feats\" with \"feet.\"\n{D}: \"Mistakes\" is the opposite of what the passage describes.\nTip: Watch for sound-alike traps, like \"feats\" and \"feet.\" Read the word carefully.",
        },
        {
          key: "r23", topic: "Author's Purpose", skill: "Paragraph Function", category: CS, difficulty: "hard",
          question: "Paragraph 6 mainly serves to:",
          choices: [
            "qualify the earlier claims by pointing out tardigrades' weaknesses.",
            "present new evidence that tardigrades are indestructible in every kind of environment.",
            "describe how tardigrades reproduce.",
            "introduce a competing theory about anhydrobiosis.",
          ],
          answer: "A",
          explanation: "1. Read the first sentence of paragraph 6: \"It would be a mistake, however, to call tardigrades indestructible.\"\n2. Note what follows: active tardigrades are fragile, heat harms many, and all need water.\n3. That limits, or qualifies, the impressive claims from the earlier paragraphs.\nAnswer: {A}, qualify the earlier claims by pointing out tardigrades' weaknesses.\nWhy the others are wrong:\n{B}: The paragraph says the opposite: they are not indestructible.\n{C}: Reproduction is mentioned only once, as something that needs water.\n{D}: No competing theory is presented.\nTip: \"However\" at the start of a paragraph usually signals that it will qualify or push back on what came before.",
        },
        {
          key: "r24", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "Based on the passage, the author would most likely say that tardigrades' most important survival ability is their:",
          choices: [
            "large size compared to other microscopic animals that live in moss.",
            "tolerance of warm temperatures.",
            "sharp claws.",
            "ability to suspend activity until conditions improve.",
          ],
          answer: "D",
          explanation: "1. Look at the final sentence: their real lesson is \"the ability to pause life almost entirely and wait for better conditions.\"\n2. The author says this matters more than toughness.\n3. Find the choice about suspending activity until things improve.\nAnswer: {D}, ability to suspend activity until conditions improve.\nWhy the others are wrong:\n{A}: They are less than a millimeter long, so they aren't large.\n{B}: The passage says many are harmed by warm temperatures.\n{C}: Claws are part of the description of their appearance, not their survival.\nTip: When a question asks what the author thinks is most important, check the last paragraph. Authors often state their main view at the end.",
        },
      ]),
    },
  ],
};
