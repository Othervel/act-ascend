import type { Pack, PackQuestion } from "./types";

// Original passages and questions written for ACT Ascend in the style of the enhanced ACT Reading section.
const KID = "Key Ideas and Details";
const CS = "Craft and Structure";
const IKI = "Integration of Knowledge and Ideas";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceReading3: Pack = {
  id: "practice-reading-3",
  title: "Reading practice set 3",
  subject: "reading",
  description: "Six passages (fiction, social science, humanities and natural science with a chart) and 50 more questions.",
  passages: [
    {
      key: "r3a",
      title: "Literary Narrative: Enough Flour",
      body: `The recipe card had been taped inside my grandmother's kitchen cabinet for as long as I could remember. It was yellow with grease spots, and the ink had faded to the color of weak tea. After she died, my mother took it down carefully, as if it might crumble, and put it in an envelope. A year later, on the morning of what would have been my grandmother's eightieth birthday, she handed the envelope to me.

"You make them this year," she said.

The card was titled DUMPLINGS in my grandmother's square capital letters. Below the title was a list: flour, enough. Water, warm. Salt, a pinch. Pork, cabbage, ginger, "the usual." That was all. There were no measurements, no oven temperatures, no steps. I turned the card over, hoping for more, but the back was blank.

"This isn't a recipe," I said. "It's a reminder."

My mother laughed, the first real laugh I'd heard from her in weeks. "She never needed more than that."

I tried anyway. My first batch of dough was so sticky it clung to my fingers like glue. I put so much flour in the second that it turned stiff and cracked when I rolled it. My mother watched from the doorway with her arms folded and said nothing, which was worse than criticism.

On the third try, she came and stood beside me. She didn't take the rolling pin. She just put her hand over mine and pressed down, gently, until I could feel how the dough was supposed to give a little and then push back. "There," she said. "That's enough."

We folded the dumplings together at the kitchen table, the way my grandmother used to fold them with her, pinching the edges into little pleats. Mine were lopsided. Hers were perfect. Neither of us mentioned it.

When they were done, we ate them standing at the counter, burning our tongues. They didn't taste exactly like my grandmother's. But they tasted close enough that my mother had to turn away for a moment and look out the window.

That night I took out a new card and started to write the recipe properly, with cups and teaspoons and steps. Halfway down, I stopped. Then I wrote, at the bottom, in capital letters: ASK MOM.`,
      questions: withType("Literary Narrative", [
        {
          key: "r3-01", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage mainly focuses on:",
          choices: [
            "a dispute between the narrator and her mother over who should keep a recipe card after a funeral in the family.",
            "the history of dumplings in the grandmother's home country.",
            "a narrator learning to make a family recipe with her mother's help after her grandmother's death.",
            "the narrator's plan to open a restaurant.",
          ],
          answer: "C",
          explanation: "A central-idea answer has to cover the whole story, from the start to the end.\n1. Trace the story: the mother hands over the grandmother's card, the narrator fails twice, the mother guides her hands, and they make the dumplings together.\n2. Put it in one sentence: the narrator learns a family recipe from her mother after her grandmother's death.\nAnswer: {C}, learning to make a family recipe with her mother's help.\nWhy the others are wrong:\n{A}: There is no dispute; the mother gives the card away willingly.\n{B}: The passage never discusses the history of dumplings or a home country.\n{D}: No restaurant is ever mentioned.\nTip: Test each choice against the beginning, middle and end; the main idea fits all three.",
        },
        {
          key: "r3-02", topic: "Inferences", skill: "Interpreting Statements", category: KID, difficulty: "medium",
          question: "When the narrator says \"This isn't a recipe. It's a reminder,\" she most nearly means that the card:",
          choices: [
            "lists the ingredients but assumes the cook already knows how to make the dish.",
            "was written by someone other than her grandmother and copied down from an old cookbook.",
            "reminds her to buy groceries.",
            "contains a hidden message on the back.",
          ],
          answer: "A",
          explanation: "1. Look at what the card contains: ingredients only, such as \"flour, enough\" and \"Salt, a pinch,\" with no measurements or steps.\n2. A reminder only works for someone who already knows the task, and the mother confirms it: \"She never needed more than that.\"\nAnswer: {A}, it lists ingredients but assumes the cook already knows the dish.\nWhy the others are wrong:\n{B}: The card is in the grandmother's own \"square capital letters.\"\n{C}: The card is about cooking dumplings, not a shopping trip.\n{D}: The narrator turns the card over and \"the back was blank.\"\nTip: When a character redefines something (\"It's not X, it's Y\"), ask what the difference between X and Y is.",
        },
        {
          key: "r3-03", topic: "Inferences", skill: "Characterization", category: KID, difficulty: "medium",
          question: "The detail that the mother laughs \"the first real laugh I'd heard from her in weeks\" suggests that the mother:",
          choices: [
            "thinks the narrator's cooking is funny.",
            "is annoyed that the narrator can't read the card and wants to finish the cooking without her.",
            "has been grieving and finds a moment of comfort in remembering her mother.",
            "has forgotten what the recipe card says.",
          ],
          answer: "C",
          explanation: "1. Notice the key phrase: this is \"the first real laugh\" in \"weeks,\" so something has been weighing on the mother.\n2. The context explains it: her mother died a year ago, and the laugh comes while she remembers how the grandmother cooked.\n3. So the laugh shows grief briefly easing through a fond memory.\nAnswer: {C}, she has been grieving and finds comfort in remembering her mother.\nWhy the others are wrong:\n{A}: The narrator has not started cooking yet when the mother laughs.\n{B}: The mother laughs, which does not suggest annoyance.\n{D}: She clearly knows the card; she explains that her mother \"never needed more than that.\"\nTip: Small details like \"first in weeks\" are clues to a character's emotional state.",
        },
        {
          key: "r3-04", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The description of the first two batches of dough (\"so sticky it clung to my fingers\" and \"stiff and cracked\") mainly serves to show that:",
          choices: [
            "the flour the narrator bought was spoiled.",
            "the mother had given her the wrong card, so the amounts didn't match the dish she was making.",
            "dumpling dough must always be stiff.",
            "without a feel for the dough, the narrator couldn't tell what \"enough\" flour meant.",
          ],
          answer: "D",
          explanation: "1. The first batch is too sticky (too little flour); the second is too stiff (too much flour).\n2. The card only says \"flour, enough,\" so the narrator has no way to judge the right amount.\n3. The mother later teaches her the feel of the dough, ending with \"That's enough.\"\nAnswer: {D}, without a feel for the dough, she couldn't tell what \"enough\" meant.\nWhy the others are wrong:\n{A}: Nothing suggests the flour was spoiled.\n{B}: The card is the right one; it is simply vague.\n{C}: The stiff, cracked batch was a failure, so stiff dough is not the goal.\nTip: Look for an echo: the word \"enough\" on the card returns when the mother says \"That's enough.\"",
        },
        {
          key: "r3-05", topic: "Inferences", skill: "Character Motivation", category: IKI, difficulty: "hard",
          question: "The mother's choice to press her hand over the narrator's instead of taking the rolling pin most strongly suggests that she wants to:",
          choices: [
            "finish the dumplings quickly.",
            "pass on the skill the way it was passed to her, through feel rather than instructions.",
            "show that the narrator is doing everything wrong and should let someone else finish the dumplings.",
            "avoid getting flour on her hands.",
          ],
          answer: "B",
          explanation: "1. Compare the options the mother had: she could take the rolling pin and do it herself, but she puts her hand over the narrator's.\n2. This lets the narrator feel how the dough should \"give a little and then push back,\" which can't be written on a card.\n3. The passage then notes they fold dumplings \"the way my grandmother used to fold them with her,\" showing the skill was passed down the same way.\nAnswer: {B}, she wants to pass on the skill through feel, the way it was passed to her.\nWhy the others are wrong:\n{A}: Taking the rolling pin would have been faster; she chooses the slower way.\n{C}: She guides gently and says \"There,\" not that everything is wrong.\n{D}: Her hand is right on the dough, so avoiding flour is not the point.\nTip: When a character chooses one action over an obvious alternative, ask what the choice reveals.",
        },
        {
          key: "r3-06", topic: "Inferences", skill: "Interpreting Details", category: KID, difficulty: "medium",
          question: "The narrator's statement that her dumplings were lopsided while her mother's were perfect, and that \"Neither of us mentioned it,\" suggests that:",
          choices: [
            "the mother was too upset by the memory of her own mother to notice how the dumplings looked.",
            "the narrator planned to throw hers away.",
            "the experience of making them together mattered more than how they looked.",
            "the two were no longer speaking to each other.",
          ],
          answer: "C",
          explanation: "1. The dumplings differ: the narrator's are lopsided and the mother's are perfect.\n2. Yet \"Neither of us mentioned it,\" so both choose not to care about appearance.\n3. They are folding together just as the grandmother did, which is what matters to them.\nAnswer: {C}, making them together mattered more than how they looked.\nWhy the others are wrong:\n{A}: \"Neither of us mentioned it\" implies both noticed and let it go.\n{B}: Nothing suggests throwing any away; they eat them together.\n{D}: They are working side by side at the table, clearly on good terms.\nTip: What characters choose not to say can be as meaningful as what they say.",
        },
        {
          key: "r3-07", topic: "Inferences", skill: "Interpreting Details", category: KID, difficulty: "medium",
          question: "The mother turns away to look out the window after tasting the dumplings most likely because:",
          choices: [
            "she is disappointed by how they taste and doesn't want her daughter to see it.",
            "the taste reminds her of her mother and moves her.",
            "she hears something outside.",
            "she has burned her tongue badly.",
          ],
          answer: "B",
          explanation: "1. The dumplings taste \"close enough\" to the grandmother's.\n2. The mother \"had to turn away for a moment,\" a common way of hiding strong emotion such as tears.\nAnswer: {B}, the taste reminds her of her mother and moves her.\nWhy the others are wrong:\n{A}: \"Close enough\" is a success, not a disappointment.\n{C}: No sound from outside is mentioned.\n{D}: Both \"burn our tongues,\" but that is not why only she turns away.\nTip: When a character turns away or looks out a window after something meaningful, think emotion.",
        },
        {
          key: "r3-08", topic: "Author's Purpose", skill: "Function of Endings", category: CS, difficulty: "hard",
          question: "By ending her new recipe card with \"ASK MOM,\" the narrator most nearly acknowledges that:",
          choices: [
            "she has forgotten all the measurements.",
            "her mother wrote the original card and is the only person in the family who is able to read it.",
            "some parts of the recipe can only be learned from a person, not from written steps.",
            "she plans never to make dumplings again.",
          ],
          answer: "C",
          explanation: "1. The narrator starts writing a \"proper\" recipe with cups, teaspoons and steps.\n2. She stops halfway, realizing the most important part, the feel she learned from her mother's hands, can't be written down.\n3. \"ASK MOM\" points to a person as the source of that knowledge, just as the grandmother's card relied on what she already knew.\nAnswer: {C}, some parts of the recipe can only be learned from a person.\nWhy the others are wrong:\n{A}: She is writing measurements, so she has not forgotten them.\n{B}: The original card was the grandmother's, not the mother's.\n{D}: Writing a new card shows she plans to make them again.\nTip: Endings often circle back to the opening; compare the new card with the old one.",
        },
      ]),
    },
    {
      key: "r3b",
      title: "Social Science: Who Helps?",
      body: `In the late 1960s, the psychologists John Darley and Bibb Latané began a series of experiments on a troubling question: why do people sometimes fail to help in an emergency, even when others are nearby?

In one well-known study, college students sat in a room filling out questionnaires while smoke began to pour through a vent in the wall. When students were alone, most of them got up and reported the smoke within a few minutes. When a student sat with two other people who had secretly been instructed to ignore the smoke, far fewer reported it. Many kept working, coughing and waving the smoke away from their papers.

Darley and Latané proposed two explanations. The first is that in an unclear situation, people look to others to decide what is going on. If everyone else seems calm, each person concludes that nothing is wrong. The second, which they called diffusion of responsibility, is that the more people who are present, the less any one of them feels personally responsible for acting. Each assumes that someone else will do something. Together, these ideas became known as the bystander effect.

For decades, the bystander effect was taught as a simple rule: the more witnesses, the less likely anyone is to help. In recent years, however, some researchers have questioned how well that rule describes real life. Laboratory experiments, they point out, often involve strangers in artificial settings. Real emergencies are messier, and the people present are sometimes friends or neighbors.

To find out what happens outside the lab, one team of researchers studied security-camera footage of public arguments and fights in three cities in different countries. They reported that in roughly nine out of ten of the conflicts they examined, at least one bystander stepped in to help, and that the chance that someone helped went up, not down, as the number of bystanders increased. The researchers did not claim that the bystander effect is false. For any single person in a crowd, the pressure to act may still be weaker. But with more people present, there are more chances that at least one of them will act.

Most psychologists now take a middle view. The forces Darley and Latané identified are real, and knowing about them may help. A person who has learned that everyone else may be waiting for someone to go first is, perhaps, more likely to be that someone.`,
      questions: withType("Social Science", [
        {
          key: "r3-09", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The main purpose of the passage is to:",
          choices: [
            "describe research on the bystander effect and how later studies have complicated it.",
            "argue that the bystander effect was a hoax.",
            "explain how to put out a fire safely.",
            "compare how college students behaved in emergencies decades ago with how they behave today.",
          ],
          answer: "A",
          explanation: "1. Paragraphs 1-3 describe Darley and Latané's experiments and their two explanations.\n2. Paragraphs 4-5 show later research questioning the simple rule with real-world footage.\n3. Paragraph 6 settles on a middle view, so the passage describes research and how it was complicated.\nAnswer: {A}, describe research on the bystander effect and how later studies complicated it.\nWhy the others are wrong:\n{B}: The passage says researchers \"did not claim that the bystander effect is false.\"\n{C}: The smoke was an experiment, not a lesson in fire safety.\n{D}: The passage does not compare students across decades.\nTip: For purpose questions, sum up each paragraph's role, then pick the choice that covers them all.",
        },
        {
          key: "r3-10", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, in the smoke study, students who sat with two people instructed to ignore the smoke were:",
          choices: [
            "more likely to report the smoke than students who were alone.",
            "just as likely to report the smoke as students who were alone.",
            "unable to see the smoke at all.",
            "less likely to report the smoke than students who were alone.",
          ],
          answer: "D",
          explanation: "1. Find the smoke study in paragraph 2.\n2. Alone, \"most of them got up and reported the smoke\"; with two people ignoring it, \"far fewer reported it.\"\nAnswer: {D}, they were less likely to report the smoke.\nWhy the others are wrong:\n{A}: This reverses the result.\n{B}: \"Far fewer\" means not the same.\n{C}: They were \"coughing and waving the smoke away,\" so they saw it.\nTip: For detail questions, find the exact sentence and match the direction of the comparison.",
        },
        {
          key: "r3-11", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 3, the phrase \"diffusion of responsibility\" most nearly refers to:",
          choices: [
            "a rule that only experts should respond to emergencies.",
            "a sense of duty that is spread thinner as more people are present.",
            "the spreading of smoke through a room.",
            "a legal requirement to report emergencies that applies to everyone in a crowd.",
          ],
          answer: "B",
          explanation: "1. Read the definition in paragraph 3: the more people present, \"the less any one of them feels personally responsible.\"\n2. \"Diffusion\" means spreading out, so the responsibility is spread thinner across the group.\nAnswer: {B}, a sense of duty spread thinner as more people are present.\nWhy the others are wrong:\n{A}: Nothing says only experts should respond.\n{C}: The smoke is the experiment's setup; the phrase is about responsibility.\n{D}: No law or legal requirement is discussed.\nTip: When a passage names a term, the definition is usually in the same or next sentence.",
        },
        {
          key: "r3-12", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the first explanation in paragraph 3, people in an unclear situation may fail to act because they:",
          choices: [
            "do not care about strangers.",
            "are too busy to notice anything.",
            "have been told not to help by someone who seems to be in charge.",
            "take others' calm behavior as a sign that nothing is wrong.",
          ],
          answer: "D",
          explanation: "1. Paragraph 3's first explanation: in an unclear situation, people \"look to others to decide what is going on.\"\n2. \"If everyone else seems calm, each person concludes that nothing is wrong.\"\nAnswer: {D}, they take others' calm behavior as a sign that nothing is wrong.\nWhy the others are wrong:\n{A}: The passage never says people don't care.\n{B}: Students in the study noticed the smoke and coughed.\n{C}: Only the actors were instructed; the real participants were not told anything.\nTip: Keep the two explanations separate: the first is about reading others' reactions, the second is about shared responsibility.",
        },
        {
          key: "r3-13", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The author mentions that laboratory experiments \"often involve strangers in artificial settings\" mainly to:",
          choices: [
            "prove that the smoke study was poorly designed and that its results should be thrown out.",
            "explain why some researchers question whether lab results describe real emergencies.",
            "suggest that friends never help each other.",
            "show that real emergencies are rare.",
          ],
          answer: "B",
          explanation: "1. Read the sentence before: \"some researchers have questioned how well that rule describes real life.\"\n2. The detail about strangers in artificial settings is their reason: labs differ from real, messy emergencies.\nAnswer: {B}, to explain why some researchers question whether lab results describe real emergencies.\nWhy the others are wrong:\n{A}: It raises a limit of lab studies but does not \"prove\" the smoke study was poorly designed.\n{C}: The passage says the people present are \"sometimes friends,\" not that friends never help.\n{D}: Nothing says real emergencies are rare.\nTip: A \"Function of Details\" answer usually connects to the claim right before or after the detail.",
        },
        {
          key: "r3-14", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "medium",
          question: "According to the passage, the security-camera study found that as the number of bystanders increased, the chance that someone helped:",
          choices: ["went down.", "stayed the same.", "went up.", "dropped to zero."],
          answer: "C",
          explanation: "1. Find the camera study in paragraph 5.\n2. The chance that someone helped \"went up, not down, as the number of bystanders increased.\"\nAnswer: {C}, it went up.\nWhy the others are wrong:\n{A}: The passage says \"not down.\"\n{B}: It changed; it went up.\n{D}: In about nine of ten conflicts someone helped, far from zero.\nTip: Phrases like \"went up, not down\" are built to catch quick readers; read them slowly.",
        },
        {
          key: "r3-15", topic: "Inferences", skill: "Reconciling Ideas", category: IKI, difficulty: "hard",
          question: "Based on paragraph 5, which statement best explains how both the bystander effect and the camera-study findings could be true?",
          choices: [
            "The camera study only looked at small crowds.",
            "Each individual may feel less pressure in a crowd, but a crowd offers more people who might act.",
            "People in other countries never experience the bystander effect.",
            "Laboratory studies are always more accurate than real-world observation, so the camera results must be wrong.",
          ],
          answer: "B",
          explanation: "1. The bystander effect is about each person: in a crowd, \"the pressure to act may still be weaker.\"\n2. The camera study is about the group: \"with more people present, there are more chances that at least one of them will act.\"\n3. Both can be true together: each individual is less likely to act, but the crowd as a whole is more likely to contain a helper.\nAnswer: {B}, each person may feel less pressure, but a crowd has more people who might act.\nWhy the others are wrong:\n{A}: The passage says nothing about only small crowds.\n{C}: The study did not claim the effect never occurs anywhere.\n{D}: The passage questions whether lab studies fit real life, not the reverse.\nTip: When two findings seem to conflict, check whether one is about individuals and the other about groups.",
        },
        {
          key: "r3-16", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "medium",
          question: "The author's use of the word \"perhaps\" in the last sentence suggests that the claim about learning about the bystander effect is:",
          choices: [
            "an established scientific law.",
            "something the author strongly doubts.",
            "a direct quotation from Darley and Latané that the author agrees with.",
            "a hopeful possibility rather than a proven fact.",
          ],
          answer: "D",
          explanation: "1. \"Perhaps\" is a hedge word; it signals the author is not certain.\n2. The idea (knowing about the effect may make you the one who acts) is offered as hopeful, not proven.\nAnswer: {D}, a hopeful possibility rather than a proven fact.\nWhy the others are wrong:\n{A}: A hedge word is the opposite of calling something a law.\n{B}: The author offers the idea hopefully, not with strong doubt.\n{C}: The sentence has no quotation marks or attribution.\nTip: Hedge words like \"perhaps,\" \"may\" and \"might\" signal possibility, not certainty or doubt.",
        },
      ]),
    },
    {
      key: "r3c",
      title: "Humanities: Books for Sixpence",
      body: `In the early 1930s, a British publisher named Allen Lane was waiting for a train after a weekend visit in the countryside. According to a story he and others often repeated, he looked over the station bookstall for something good to read and found almost nothing: just expensive new hardcovers and cheap magazines. Serious books, it seemed, were for people who could afford them.

Lane decided that good books ought to cost no more than a pack of cigarettes. In 1935 he launched a line of paperbacks called Penguin Books. The first ten titles included novels by well-known authors, and each sold for sixpence, a price that working people could easily pay. The covers were simple: bands of color that showed the kind of book inside, with orange for fiction, green for crime and dark blue for biography, and a small penguin in the corner.

Many people in the book trade expected the experiment to fail. Some booksellers worried that cheap paperbacks would cut into sales of hardcovers. Some authors worried that they would earn too little from a sixpenny book. Lane's critics also doubted that ordinary readers wanted serious literature at all. Lane needed to sell around 17,000 copies of each title to break even, and for a while it was not clear he would.

The turning point, by most accounts, came when the buyer for a chain of inexpensive variety stores placed a large order. With Penguins available beside everyday goods rather than only in bookshops, sales took off. Within a year, the company had sold millions of books.

Penguin did not invent the paperback. Paper-bound books had existed for centuries, and other publishers had tried cheap editions before. What Lane changed was the idea of who paperbacks were for. Before Penguin, a cheap book usually meant a cheap story. Lane showed that serious, well-made books could be sold cheaply in large numbers, and that a mass audience would buy them.

The paperback revolution that followed reshaped reading habits in many countries. Students could afford their own copies of classic works. Soldiers in World War II carried paperbacks in their pockets. Today, when almost any book can be bought in an inexpensive edition, it is easy to forget that the idea once seemed almost reckless.`,
      questions: withType("Humanities", [
        {
          key: "r3-17", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage is primarily concerned with:",
          choices: [
            "how Penguin Books helped make serious books affordable for a mass audience.",
            "the invention of paper-bound books centuries ago.",
            "the life story of a famous novelist.",
            "the decline of variety stores in Britain and the rise of large railway bookstalls.",
          ],
          answer: "A",
          explanation: "1. Paragraphs 1-2: Lane's idea and the launch of cheap Penguin paperbacks.\n2. Paragraphs 3-4: the doubts and the breakthrough sales.\n3. Paragraphs 5-6: Lane changed who paperbacks were for, and reading habits changed.\nAnswer: {A}, how Penguin helped make serious books affordable for a mass audience.\nWhy the others are wrong:\n{B}: The passage says paperbacks existed for centuries but does not focus on their invention.\n{C}: Lane was a publisher, and no novelist's life is described.\n{D}: Variety stores helped sales; their decline is never mentioned.\nTip: A detail mentioned once in passing is rarely the main idea.",
        },
        {
          key: "r3-18", topic: "Author's Purpose", skill: "Author's Claims", category: CS, difficulty: "medium",
          question: "The author's phrase \"According to a story he and others often repeated\" (paragraph 1) suggests that the train-station account is:",
          choices: [
            "a fact confirmed by train company records.",
            "a story the author believes is completely false.",
            "an event the author personally witnessed.",
            "a popular story that the author passes along without fully vouching for it.",
          ],
          answer: "D",
          explanation: "1. The author attributes the account to \"a story he and others often repeated.\"\n2. That wording reports the story without claiming every detail is confirmed.\nAnswer: {D}, a popular story the author passes along without fully vouching for it.\nWhy the others are wrong:\n{A}: No records are mentioned.\n{B}: The author doesn't call it false, just a repeated story.\n{C}: Nothing suggests the author was there in the 1930s.\nTip: Phrases like \"according to\" and \"the story goes\" show an author distancing themselves from a claim.",
        },
        {
          key: "r3-19", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, the colors on early Penguin covers indicated:",
          choices: [
            "the kind of book inside.",
            "the price of the book.",
            "the year the book was published.",
            "the author's nationality.",
          ],
          answer: "A",
          explanation: "1. Find the covers in paragraph 2: bands of color \"that showed the kind of book inside.\"\n2. Examples: orange for fiction, green for crime, dark blue for biography.\nAnswer: {A}, the kind of book inside.\nWhy the others are wrong:\n{B}: Every book cost sixpence, so price wasn't color-coded.\n{C}: The year is never linked to the colors.\n{D}: Nationality is never mentioned.\nTip: The examples after a claim (orange for fiction...) confirm what the claim means.",
        },
        {
          key: "r3-20", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "medium",
          question: "Which of the following is NOT mentioned in the passage as a concern critics had about Penguin's plan?",
          choices: [
            "Cheap paperbacks would hurt hardcover sales.",
            "Authors would earn too little.",
            "Ordinary readers did not want serious literature.",
            "The books would fall apart too quickly.",
          ],
          answer: "D",
          explanation: "For a NOT question, check off each choice that does appear; the one left over is the answer.\n1. Paragraph 3 mentions hardcover sales ({A}), authors' earnings ({B}) and doubts about readers ({C}).\n2. Nothing in the passage mentions the books falling apart.\nAnswer: {D}, the books would fall apart too quickly.\nWhy the others are wrong:\n{A}: Mentioned: booksellers worried paperbacks \"would cut into sales of hardcovers.\"\n{B}: Mentioned: authors worried \"they would earn too little.\"\n{C}: Mentioned: critics \"doubted that ordinary readers wanted serious literature.\"\nTip: On NOT questions, the right answer is the one choice you cannot find in the text.",
        },
        {
          key: "r3-21", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, sales of Penguin books took off mainly because:",
          choices: [
            "Lane raised the price to seem more serious.",
            "famous authors refused to publish elsewhere.",
            "the books became available in variety stores beside everyday goods.",
            "the government bought large numbers of copies for schools and army camps.",
          ],
          answer: "C",
          explanation: "1. Paragraph 4 names \"the turning point\": a large order from a chain of variety stores.\n2. With Penguins \"beside everyday goods rather than only in bookshops, sales took off.\"\nAnswer: {C}, the books became available in variety stores.\nWhy the others are wrong:\n{A}: The price stayed at sixpence.\n{B}: No authors refused to publish elsewhere.\n{D}: No government purchase is mentioned.\nTip: Words like \"the turning point\" point straight to a cause.",
        },
        {
          key: "r3-22", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "According to paragraph 5, Lane's main contribution was:",
          choices: [
            "inventing the paper-bound book.",
            "being the very first publisher in the world to try selling cheap editions of novels.",
            "changing ideas about who paperbacks were for by selling serious books cheaply.",
            "writing several best-selling novels himself.",
          ],
          answer: "C",
          explanation: "1. Paragraph 5 rules out two ideas: Penguin \"did not invent the paperback,\" and others had already tried cheap editions.\n2. Then it states the contribution: \"What Lane changed was the idea of who paperbacks were for.\"\nAnswer: {C}, changing ideas about who paperbacks were for by selling serious books cheaply.\nWhy the others are wrong:\n{A}: The passage says Penguin did not invent the paperback.\n{B}: \"Other publishers had tried cheap editions before.\"\n{D}: Lane published books; he isn't said to have written any.\nTip: When an author says \"X did not do A or B... what X did was C,\" the answer is C.",
        },
        {
          key: "r3-23", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in the last paragraph, the word \"reckless\" most nearly means:",
          choices: ["dangerous to health.", "foolishly risky.", "careless with property.", "very fast."],
          answer: "B",
          explanation: "1. The sentence says the idea \"once seemed almost reckless,\" compared with today, when cheap editions are normal.\n2. Paragraph 3 explains why: many experts expected it to fail, so it looked like a foolish risk.\nAnswer: {B}, foolishly risky.\nWhy the others are wrong:\n{A}: There is no health danger in selling cheap books.\n{C}: No property is being handled carelessly.\n{D}: Speed has nothing to do with the idea.\nTip: For word meaning, plug each choice into the sentence; \"seemed almost foolishly risky\" fits best.",
        },
        {
          key: "r3-24", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The details about students and soldiers in the last paragraph mainly serve to:",
          choices: [
            "argue that soldiers should read more.",
            "explain why Penguin chose its cover colors.",
            "illustrate how widely affordable paperbacks changed reading habits.",
            "show that hardcover books disappeared from stores once paperbacks were available.",
          ],
          answer: "C",
          explanation: "1. The paragraph claims the paperback revolution \"reshaped reading habits in many countries.\"\n2. Students affording their own classics and soldiers carrying paperbacks are two examples of that change.\nAnswer: {C}, to illustrate how widely affordable paperbacks changed reading habits.\nWhy the others are wrong:\n{A}: The author reports what soldiers did and doesn't tell them to read more.\n{B}: Cover colors appear in paragraph 2, not here.\n{D}: Nothing says hardcovers disappeared.\nTip: Examples that follow a general claim usually exist to support that claim.",
        },
      ]),
    },
    {
      key: "r3d",
      title: "Natural Science: The Dance of the Honeybee",
      figure: "reading/pr3-waggle.svg",
      body: `A honeybee that finds a rich patch of flowers faces a problem: how to tell thousands of nestmates where the food is. Bees cannot draw maps or point. Instead, a returning forager often performs a dance on the vertical surface of the honeycomb in the dark hive, and other bees follow it closely to learn the location.

The Austrian scientist Karl von Frisch spent decades studying this behavior, and in 1973 he shared a Nobel Prize for his work. He found that for food close to the hive, bees often perform a simple circling "round dance" that signals only that food is nearby. For food farther away, they perform the "waggle dance." The dancer runs in a straight line while shaking her body from side to side, then loops back around to the start and repeats the run, often dozens of times.

The waggle run carries two pieces of information. Its direction gives the direction to the food. Because the comb is vertical, the bee uses straight up on the comb to stand for the direction of the sun. A waggle run pointing straight up means "fly toward the sun." A run pointing 40 degrees to the right of straight up means "fly 40 degrees to the right of the sun."

The length of the waggle run gives the distance. The longer the bee waggles, the farther away the food is. The figure shows the kind of relationship researchers have measured between the duration of the waggle run and the distance to the food.

Following bees do not get a perfect map. Each run in a dance points in a slightly different direction, and recruits often search around the indicated area before finding the flowers. Some researchers have suggested that this imprecision may even help the colony by spreading foragers over a wider patch.

Von Frisch's conclusions were not accepted by everyone at first. Some scientists argued that recruits simply followed the smell of flowers on the dancer's body. Later experiments, including some in which researchers used small robotic bees to perform dances, supported the view that the dance itself carries location information. Most researchers now agree that bees use both the dance and odor, with the dance pointing the way and scent helping them pinpoint the flowers once they arrive.`,
      questions: withType("Natural Science", [
        {
          key: "r3-25", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The main idea of the passage is that:",
          choices: [
            "honeybees find food mainly by following the smell of flowers carried back to the hive on the wind.",
            "Karl von Frisch invented robotic bees.",
            "honeybees cannot find food far from the hive.",
            "honeybees use dances to communicate the direction and distance of food to other bees.",
          ],
          answer: "D",
          explanation: "1. Paragraphs 2-4 explain the dances and how the waggle run shows direction and distance.\n2. Paragraph 6 confirms most researchers agree the dance carries location information.\nAnswer: {D}, honeybees use dances to communicate the direction and distance of food.\nWhy the others are wrong:\n{A}: Smell helps bees pinpoint flowers, but the dance \"points the way.\"\n{B}: The robots came from later researchers, not von Frisch.\n{C}: The waggle dance is specifically for food \"farther away.\"\nTip: A choice that is partly true (bees do use smell) can still be wrong if it isn't the main focus.",
        },
        {
          key: "r3-26", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, a waggle run pointing straight up on the comb tells other bees to fly:",
          choices: ["toward the sun.", "away from the sun.", "straight up into the sky.", "to the nearest flowers in any direction."],
          answer: "A",
          explanation: "1. Paragraph 3: \"the bee uses straight up on the comb to stand for the direction of the sun.\"\n2. It adds directly: \"A waggle run pointing straight up means 'fly toward the sun.'\"\nAnswer: {A}, toward the sun.\nWhy the others are wrong:\n{B}: That would be a run pointing straight down.\n{C}: \"Up\" on the comb is a code for the sun's direction, not an instruction to fly upward.\n{D}: The run gives a specific direction.\nTip: Read definitions in science passages literally; the passage spells out the code.",
        },
        {
          key: "r3-27", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "easy",
          question: "According to the figure, a waggle run lasting about 1.4 seconds indicates food at a distance of about:",
          choices: ["500 m", "1,000 m", "2,000 m", "3,000 m"],
          answer: "B",
          explanation: "1. Find 1.4 seconds on the vertical axis (a little less than halfway between 1 and 2).\n2. Move across to the line and down to the horizontal axis: the point sits at 1,000 m.\nAnswer: {B}, about 1,000 m.\nWhy the others are wrong:\n{A}: At 500 m the run lasts under 1 second.\n{C}: At 2,000 m the run lasts about 2.6 seconds.\n{D}: At 3,000 m the run lasts about 3.8 seconds.\nTip: Check your answer by reading the point back the other way, from distance to seconds.",
        },
        {
          key: "r3-28", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "medium",
          question: "Based on the figure, if food were 2,500 m from the hive, the waggle run would most likely last about:",
          choices: ["1.4 seconds", "2.0 seconds", "3.2 seconds", "4.5 seconds"],
          answer: "C",
          explanation: "1. 2,500 m sits halfway between two plotted points: 2,000 m (about 2.6 s) and 3,000 m (about 3.8 s).\n2. Take the halfway value: 2.6 + (3.8 − 2.6) ÷ 2 = 2.6 + 0.6 = 3.2 seconds.\nAnswer: {C}, about 3.2 seconds.\nWhy the others are wrong:\n{A}: 1.4 seconds matches 1,000 m.\n{B}: 2.0 seconds is less than the 2.6 s already reached at 2,000 m.\n{D}: 4.5 seconds is beyond the 3.8 s at 3,000 m, the farthest point shown.\nTip: To estimate between two points on a straight-ish line, take the value halfway between them.",
        },
        {
          key: "r3-29", topic: "Inferences", skill: "Text and Graphics", category: IKI, difficulty: "medium",
          question: "The figure most directly supports which statement from the passage?",
          choices: [
            "Bees use straight up on the comb to stand for the direction of the sun.",
            "The longer the bee waggles, the farther away the food is.",
            "Recruits often search around the indicated area.",
            "Some scientists argued that recruits followed the smell of flowers.",
          ],
          answer: "B",
          explanation: "1. Identify the figure's variables: waggle run duration (seconds) and distance to food (meters).\n2. The line rises from left to right, so longer runs go with farther food.\nAnswer: {B}, \"The longer the bee waggles, the farther away the food is.\"\nWhy the others are wrong:\n{A}: The figure shows no direction or sun information.\n{C}: The figure shows nothing about recruits searching.\n{D}: The figure shows nothing about smell.\nTip: A figure can only support claims about the variables on its axes.",
        },
        {
          key: "r3-30", topic: "Inferences", skill: "Applying Ideas", category: IKI, difficulty: "hard",
          question: "Based on paragraph 3, a waggle run pointing 90 degrees to the left of straight up most likely tells bees to fly:",
          choices: [
            "directly toward the sun.",
            "directly away from the sun.",
            "90 degrees to the left of the sun.",
            "90 degrees to the right of the sun.",
          ],
          answer: "C",
          explanation: "1. Paragraph 3's rule: the angle of the run from straight up equals the angle of the flight from the sun.\n2. The example says 40° right of up means 40° right of the sun.\n3. Apply the same rule: 90° left of up means fly 90° to the left of the sun.\nAnswer: {C}, 90 degrees to the left of the sun.\nWhy the others are wrong:\n{A}: Toward the sun would be a run pointing straight up.\n{B}: Away from the sun would be a run pointing straight down.\n{D}: This flips left and right.\nTip: For applying-ideas questions, find the passage's example and change only what the question changes.",
        },
        {
          key: "r3-31", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "The passage suggests that the imprecision of the waggle dance may benefit the colony by:",
          choices: [
            "spreading foragers across a wider area of flowers.",
            "keeping predators away from the hive.",
            "making the dance easier to learn.",
            "saving the dancer's energy.",
          ],
          answer: "A",
          explanation: "1. Paragraph 5 says each run points slightly differently, so recruits search around.\n2. It adds that this \"may even help the colony by spreading foragers over a wider patch.\"\nAnswer: {A}, spreading foragers across a wider area of flowers.\nWhy the others are wrong:\n{B}: Predators are never mentioned.\n{C}: Nothing links imprecision to easier learning.\n{D}: The dancer's energy is never mentioned.\nTip: Words like \"may even help\" usually sit right next to the benefit you need.",
        },
        {
          key: "r3-32", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "The author mentions experiments with robotic bees mainly to:",
          choices: [
            "suggest that real bees could be replaced by machines that pollinate flowers for farmers.",
            "show evidence that the dance itself, not just odor, carries location information.",
            "prove that von Frisch's work was wrong.",
            "explain how bees sense the direction of the sun.",
          ],
          answer: "B",
          explanation: "1. The debate: some scientists said recruits just followed flower scent on the dancer's body.\n2. A robotic bee hasn't visited any flowers, so it carries no such scent.\n3. If bees still follow a robot's dance to the food, the dance itself must carry the information.\nAnswer: {B}, evidence that the dance itself carries location information.\nWhy the others are wrong:\n{A}: The robots were a test tool, not a replacement for bees.\n{C}: The experiments \"supported\" von Frisch's view.\n{D}: Sun sensing is not what the robot experiments tested.\nTip: Ask what a clever experiment rules out; here, the robot rules out flower scent.",
        },
        {
          key: "r3-33", topic: "Supporting Details", skill: "Comparisons", category: KID, difficulty: "medium",
          question: "According to the passage, the current view among most researchers is that bees:",
          choices: [
            "rely only on the dance.",
            "rely only on scent.",
            "use neither the dance nor scent but memory alone.",
            "use the dance to learn the general location and scent to find the exact flowers.",
          ],
          answer: "D",
          explanation: "1. Read the last sentence: bees \"use both the dance and odor.\"\n2. It splits the roles: \"the dance pointing the way and scent helping them pinpoint the flowers.\"\nAnswer: {D}, the dance gives the general location and scent finds the exact flowers.\nWhy the others are wrong:\n{A}: The passage says they use both, not only the dance.\n{B}: The passage says they use both, not only scent.\n{C}: Memory alone is never suggested.\nTip: When a passage ends with \"now agree,\" that sentence usually answers \"current view\" questions.",
        },
      ]),
    },
    {
      key: "r3e",
      title: "Social Science: A Vault at the End of the World",
      body: `Near the town of Longyearbyen on the Norwegian island of Spitsbergen, about 1,300 kilometers from the North Pole, a narrow concrete entrance juts out of a snowy mountainside. Behind it, a tunnel leads deep into the rock to three chambers. Inside, on metal shelves, sit sealed foil packets holding seeds from much of the world's food crops. This is the Svalbard Global Seed Vault, which opened in 2008.

The vault is a backup. Around the world, hundreds of seed banks store the seeds of crop varieties, many of them old local types that farmers no longer grow but that may carry valuable traits, such as resistance to a particular disease or tolerance for drought. Seed banks can be damaged by war, natural disaster, equipment failure or simple lack of money. The Svalbard vault holds duplicate copies of seeds from these collections, so that if a seed bank loses its seeds, they can be replaced.

The location was chosen with care. The mountain sits in permafrost, ground that stays frozen all year, so even if the vault's cooling equipment failed, the chambers would stay below freezing. The cooling system keeps the seeds at about −18°C, cold enough to keep many types viable for decades or longer. The site is also far above sea level, and the region is considered geologically stable.

For years, the vault was described in news stories as a "doomsday vault," preparing for global catastrophe. Its managers have often pushed back on that label. The first withdrawal came not after a worldwide disaster but after a regional one. In 2015, researchers whose seed bank near Aleppo had been disrupted by the war in Syria withdrew some of the seeds they had deposited. They regrew them at new facilities in Lebanon and Morocco and later sent fresh copies back to Svalbard.

The vault has faced challenges of its own. In late 2016, unusually warm temperatures and heavy rain sent meltwater and rain into the entrance tunnel. The seeds were not harmed, but the event drew attention to the irony of a climate-change safeguard threatened by a warming climate. Norway later invested in improvements to the tunnel.

Supporters argue that the vault is a small, inexpensive form of insurance. It cannot replace working seed banks, field research or the farmers who keep old varieties alive by growing them. But in a world where any single collection can be lost, it ensures that the loss need not be permanent.`,
      questions: withType("Social Science", [
        {
          key: "r3-34", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The main purpose of the passage is to:",
          choices: [
            "explain what the Svalbard vault is for, why it was built where it is and how it has been used.",
            "argue that seed banks are no longer needed.",
            "describe the history of farming in Norway and the hardy crops that grow well in its cold northern climate.",
            "warn that the vault will soon fail.",
          ],
          answer: "A",
          explanation: "1. Paragraphs 1-2: what the vault is and that it serves as a backup.\n2. Paragraph 3: why it was built in that location.\n3. Paragraphs 4-6: its first withdrawal, a challenge it faced and why supporters value it.\nAnswer: {A}, explain what the vault is for, why it is where it is and how it has been used.\nWhy the others are wrong:\n{B}: The passage says the vault \"cannot replace working seed banks.\"\n{C}: Norway's farming history is never discussed.\n{D}: The meltwater problem was fixed, and the passage never predicts failure.\nTip: A main-purpose choice with several parts must match several sections of the passage.",
        },
        {
          key: "r3-35", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, the main role of the Svalbard vault is to:",
          choices: [
            "store backup copies of seeds held in seed banks around the world.",
            "grow new crop varieties.",
            "sell seeds to farmers.",
            "replace all other seed banks.",
          ],
          answer: "A",
          explanation: "1. Paragraph 2 opens: \"The vault is a backup.\"\n2. It \"holds duplicate copies of seeds from these collections\" so lost seeds can be replaced.\nAnswer: {A}, store backup copies of seeds held in seed banks around the world.\nWhy the others are wrong:\n{B}: The Syrian researchers regrew seeds elsewhere; the vault stores them.\n{C}: No selling is mentioned.\n{D}: The last paragraph says it \"cannot replace working seed banks.\"\nTip: A short, direct sentence like \"The vault is a backup\" is often the key to a role question.",
        },
        {
          key: "r3-36", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, the vault was built in permafrost because:",
          choices: [
            "permafrost is easier to dig through.",
            "seeds grow faster in frozen ground.",
            "the chambers would stay below freezing even if the cooling equipment failed.",
            "Norway required all vaults to be underground.",
          ],
          answer: "C",
          explanation: "1. Paragraph 3 explains that permafrost \"stays frozen all year.\"\n2. So \"even if the vault's cooling equipment failed, the chambers would stay below freezing.\"\nAnswer: {C}, the chambers would stay below freezing even if the cooling failed.\nWhy the others are wrong:\n{A}: Ease of digging is not mentioned.\n{B}: The seeds are stored, not grown, in the vault.\n{D}: No Norwegian rule is mentioned.\nTip: Look for \"so\" or \"because\" in the paragraph about the choice; it gives the reason.",
        },
        {
          key: "r3-37", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "The author discusses the 2015 withdrawal mainly to show that:",
          choices: [
            "the vault failed to protect Syria's seeds.",
            "seed banks in Lebanon are better equipped than those in Syria to store dry-land crops.",
            "the \"doomsday vault\" label is accurate.",
            "the vault has proved useful after a regional crisis, not only a global one.",
          ],
          answer: "D",
          explanation: "1. Context: the managers \"pushed back\" on the \"doomsday vault\" label.\n2. The 2015 example supports them: the first withdrawal came \"not after a worldwide disaster but after a regional one.\"\nAnswer: {D}, the vault has been useful after a regional crisis, not only a global one.\nWhy the others are wrong:\n{A}: The seeds were saved and regrown, so the vault succeeded.\n{B}: Lebanon and Morocco were simply where the seeds were regrown; no ranking is made.\n{C}: The example argues against the \"doomsday\" label.\nTip: An example placed right after a claim is usually there to support it.",
        },
        {
          key: "r3-38", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 3, the word \"viable\" most nearly means:",
          choices: ["able to grow.", "easy to find.", "expensive.", "frozen solid."],
          answer: "A",
          explanation: "1. Context: −18°C keeps seeds \"viable for decades or longer.\"\n2. The point of storing seeds is to plant them later, so viable means still able to sprout and grow.\nAnswer: {A}, able to grow.\nWhy the others are wrong:\n{B}: Being easy to find has nothing to do with temperature.\n{C}: Cold storage doesn't change a seed's price.\n{D}: They are frozen, but \"viable for decades\" describes their usefulness, not their state.\nTip: Plug the choice into the sentence: \"keep seeds able to grow for decades\" makes sense.",
        },
        {
          key: "r3-39", topic: "Inferences", skill: "Interpreting Statements", category: IKI, difficulty: "medium",
          question: "The \"irony\" mentioned in paragraph 5 is that:",
          choices: [
            "the seeds were damaged by cold temperatures.",
            "the vault was built in a warm region.",
            "a facility meant to protect against the effects of climate change was itself affected by warming.",
            "Norway refused to repair the flooded tunnel even though the country itself had paid to build and run the vault.",
          ],
          answer: "C",
          explanation: "1. Irony is when the outcome is the opposite of what you'd expect.\n2. The vault protects against the effects of climate change, but warming temperatures caused meltwater to leak into it.\nAnswer: {C}, a climate-change safeguard was itself affected by warming.\nWhy the others are wrong:\n{A}: The seeds \"were not harmed,\" and the problem was warmth, not cold.\n{B}: The vault is near the North Pole, not in a warm region.\n{D}: \"Norway later invested in improvements to the tunnel.\"\nTip: To explain an irony, name the expectation and the opposite thing that happened.",
        },
        {
          key: "r3-40", topic: "Supporting Details", skill: "Sequence", category: KID, difficulty: "medium",
          question: "According to the passage, after withdrawing their seeds, the Syrian researchers:",
          choices: [
            "stored the seeds permanently in Lebanon.",
            "planted all the seeds in Aleppo.",
            "regrew the seeds elsewhere and later sent fresh copies back to Svalbard.",
            "gave the seeds to farmers in Norway.",
          ],
          answer: "C",
          explanation: "1. Find the sequence in paragraph 4: researchers withdrew seeds in 2015.\n2. Next, \"they regrew them at new facilities in Lebanon and Morocco.\"\n3. Finally, they \"later sent fresh copies back to Svalbard.\"\nAnswer: {C}, they regrew the seeds elsewhere and later sent fresh copies back.\nWhy the others are wrong:\n{A}: They sent copies back, so the seeds weren't only stored in Lebanon.\n{B}: Their Aleppo seed bank was disrupted by war; they regrew the seeds elsewhere.\n{D}: No farmers in Norway are mentioned.\nTip: Sequence questions reward finding every step, including the \"later\" one.",
        },
        {
          key: "r3-41", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "Based on the last paragraph, supporters of the vault would most likely agree that:",
          choices: [
            "the vault makes other seed banks unnecessary.",
            "the vault is too expensive to maintain and should be replaced by smaller seed banks in each country.",
            "farmers should stop growing old varieties.",
            "the vault is worth having even though it cannot replace active seed banks and farmers.",
          ],
          answer: "D",
          explanation: "1. Supporters call the vault \"a small, inexpensive form of insurance.\"\n2. They admit it \"cannot replace working seed banks, field research or the farmers who keep old varieties alive.\"\n3. Still worth having, but limited: that is the balanced view.\nAnswer: {D}, it is worth having even though it can't replace seed banks and farmers.\nWhy the others are wrong:\n{A}: Supporters say it cannot replace other seed banks.\n{B}: They call it \"inexpensive.\"\n{C}: They praise farmers who \"keep old varieties alive.\"\nTip: When a paragraph says \"It cannot... But...,\" the answer usually keeps both halves.",
        },
      ]),
    },
    {
      key: "r3f",
      title: "Natural Science: Coyotes in the City",
      body: `A century ago, coyotes lived mainly on the prairies and deserts of western North America. Today they can be found from Alaska to Central America and across the eastern United States, and they have moved into some of the continent's largest cities. Coyotes have been spotted in Los Angeles, New York and Chicago, sometimes trotting along sidewalks or crossing parking lots in the early morning.

One long-running research project in the Chicago area has tracked coyotes for more than two decades, fitting many of them with radio collars. The researchers have estimated that a few thousand coyotes may live in and around the city. Most residents never see one. Urban coyotes, the researchers found, tend to be more active at night than their rural relatives, which hunt during the day as well. They often rest during the day in small patches of cover, such as parks, rail corridors and overgrown lots.

City coyotes also adjust their territories. In open country, a coyote family may defend a large area. In the city, where green space is broken up by roads and buildings, territories are often squeezed into whatever habitat is available. Some coyotes in the study area lived their entire lives within a few square kilometers.

What do urban coyotes eat? Many people assume they survive on garbage and pets. Studies of their diets suggest a different picture. In several cities, researchers who examined coyote droppings found that the animals ate mostly rodents, rabbits, fruit and other natural foods. Pets and human food made up a smaller share, although coyotes that are fed by people, on purpose or by accident, may come to depend on it and lose their fear of humans.

That loss of fear is what most concerns wildlife managers. A coyote that avoids people rarely causes problems. One that approaches people expecting food is more likely to cause conflicts. For this reason, cities often advise residents never to feed coyotes, to secure garbage and pet food, and to scare away coyotes that come too close by shouting or waving their arms, a technique sometimes called "hazing."

Some biologists see urban coyotes as a sign of how adaptable wild animals can be. As predators that eat rodents and rabbits, coyotes may even help control those populations in cities. The challenge, these biologists say, is less about removing coyotes than about teaching people how to live alongside them.`,
      questions: withType("Natural Science", [
        {
          key: "r3-42", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage is primarily concerned with:",
          choices: [
            "the history of coyotes on western prairies and how ranchers there have tried to control them.",
            "how coyotes have adapted to city life and how people can live alongside them.",
            "how to remove coyotes from cities.",
            "the diets of pet dogs and cats.",
          ],
          answer: "B",
          explanation: "1. Paragraphs 1-4 cover how coyotes moved into cities and changed their activity, territories and diets.\n2. Paragraphs 5-6 cover managing conflicts and \"teaching people how to live alongside them.\"\nAnswer: {B}, how coyotes have adapted to city life and how people can live alongside them.\nWhy the others are wrong:\n{A}: Prairies appear only in the first sentence, as background.\n{C}: The passage says the challenge is \"less about removing coyotes.\"\n{D}: Pets are mentioned only briefly, as part of coyote diets.\nTip: The final paragraph often states the author's main point directly.",
        },
        {
          key: "r3-43", topic: "Supporting Details", skill: "Comparisons", category: KID, difficulty: "easy",
          question: "According to the passage, compared with rural coyotes, urban coyotes tend to be:",
          choices: ["larger in size.", "more active during the day.", "more active at night.", "more likely to live in big family groups."],
          answer: "C",
          explanation: "1. Paragraph 2: urban coyotes \"tend to be more active at night than their rural relatives.\"\n2. It adds that rural coyotes \"hunt during the day as well.\"\nAnswer: {C}, more active at night.\nWhy the others are wrong:\n{A}: Body size is never compared.\n{B}: This is the reverse; they rest during the day.\n{D}: Family size is never compared.\nTip: For comparison questions, check which group each half of the sentence describes.",
        },
        {
          key: "r3-44", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, coyote territories in cities are often smaller because:",
          choices: [
            "green space is broken up by roads and buildings.",
            "city coyotes are less healthy.",
            "people feed them in their yards.",
            "coyote families are larger in cities.",
          ],
          answer: "A",
          explanation: "1. Paragraph 3: in the city, \"green space is broken up by roads and buildings.\"\n2. So territories are \"squeezed into whatever habitat is available.\"\nAnswer: {A}, green space is broken up by roads and buildings.\nWhy the others are wrong:\n{B}: Health is never mentioned.\n{C}: Feeding is discussed later, about fear, not territory size.\n{D}: Family size in cities is never mentioned.\nTip: Cause-and-effect answers often sit in a \"where...\" or \"because...\" clause.",
        },
        {
          key: "r3-45", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The author mentions that \"Many people assume they survive on garbage and pets\" mainly to:",
          choices: [
            "prove that coyotes eat mostly pets.",
            "introduce a common belief that diet studies challenge.",
            "argue that cities should collect garbage more often.",
            "show that coyotes are dangerous to children.",
          ],
          answer: "B",
          explanation: "1. The sentence states a common belief: coyotes \"survive on garbage and pets.\"\n2. The next sentence turns: \"Studies of their diets suggest a different picture\" (mostly rodents, rabbits and fruit).\nAnswer: {B}, to introduce a common belief that diet studies challenge.\nWhy the others are wrong:\n{A}: The studies show pets are \"a smaller share.\"\n{C}: Garbage collection schedules are not discussed.\n{D}: Children are never mentioned.\nTip: \"Many people assume...\" is a classic setup for the author to correct the assumption.",
        },
        {
          key: "r3-46", topic: "Inferences", skill: "Cause and Effect", category: IKI, difficulty: "medium",
          question: "Based on the passage, wildlife managers advise against feeding coyotes mainly because fed coyotes may:",
          choices: [
            "stop eating rodents altogether.",
            "lose their fear of people and cause conflicts.",
            "move to rural areas.",
            "become more active during the day only.",
          ],
          answer: "B",
          explanation: "1. Paragraph 4: fed coyotes \"may come to depend on it and lose their fear of humans.\"\n2. Paragraph 5: \"That loss of fear is what most concerns wildlife managers,\" because it leads to conflicts.\nAnswer: {B}, they may lose their fear of people and cause conflicts.\nWhy the others are wrong:\n{A}: The passage never says fed coyotes stop eating rodents.\n{C}: Moving to rural areas is not mentioned.\n{D}: Daytime activity is not linked to feeding.\nTip: Follow a chain across paragraphs: feeding leads to loss of fear, which leads to conflict.",
        },
        {
          key: "r3-47", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 5, \"hazing\" refers to:",
          choices: [
            "scaring coyotes away by shouting or waving.",
            "trapping coyotes and moving them.",
            "feeding coyotes away from homes.",
            "fitting coyotes with radio collars.",
          ],
          answer: "A",
          explanation: "1. Find \"hazing\" in paragraph 5.\n2. It is defined right there: scaring away coyotes \"by shouting or waving their arms.\"\nAnswer: {A}, scaring coyotes away by shouting or waving.\nWhy the others are wrong:\n{B}: Trapping and moving coyotes are not mentioned.\n{C}: Cities advise never feeding coyotes.\n{D}: Radio collars are a research tool from paragraph 2.\nTip: Words in quotation marks are often defined in the same sentence.",
        },
        {
          key: "r3-48", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "medium",
          question: "According to the last paragraph, some biologists suggest that urban coyotes may benefit cities by:",
          choices: [
            "eating garbage that would otherwise pile up.",
            "scaring away other wild animals.",
            "attracting tourists to city parks.",
            "helping to control rodent and rabbit populations.",
          ],
          answer: "D",
          explanation: "1. Read the last paragraph: coyotes are \"predators that eat rodents and rabbits.\"\n2. So they \"may even help control those populations in cities.\"\nAnswer: {D}, helping to control rodent and rabbit populations.\nWhy the others are wrong:\n{A}: The passage says coyotes eat mostly natural foods, not garbage.\n{B}: Scaring other animals is not mentioned.\n{C}: Tourism is not mentioned.\nTip: \"May even help\" phrases point straight to a benefit.",
        },
        {
          key: "r3-49", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, researchers in the Chicago area learned about coyote behavior partly by:",
          choices: [
            "raising coyote pups in a laboratory.",
            "surveying residents about their pets.",
            "counting coyotes in city zoos.",
            "fitting coyotes with radio collars.",
          ],
          answer: "D",
          explanation: "1. Paragraph 2 describes the Chicago project, which tracked coyotes for over two decades.\n2. Its method: \"fitting many of them with radio collars.\"\nAnswer: {D}, fitting coyotes with radio collars.\nWhy the others are wrong:\n{A}: No laboratory pups are mentioned.\n{B}: Resident surveys are not mentioned.\n{C}: No zoos are mentioned.\nTip: Method questions usually match a verb phrase in the text, like \"fitting... with radio collars.\"",
        },
        {
          key: "r3-50", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "hard",
          question: "The author's attitude toward urban coyotes can best be described as:",
          choices: [
            "fearful, warning that coyotes threaten every neighborhood.",
            "balanced, noting real concerns while emphasizing that coexistence is possible.",
            "dismissive, suggesting that coyotes are not worth studying because they are so common.",
            "angry at residents who have seen coyotes.",
          ],
          answer: "B",
          explanation: "1. The author admits real concerns: fed coyotes may lose their fear and cause conflicts.\n2. The author also stresses positives: coyotes are adaptable, rarely seen and may control rodents.\n3. The final line focuses on living alongside them, which is a balanced view.\nAnswer: {B}, balanced, noting concerns while emphasizing coexistence.\nWhy the others are wrong:\n{A}: The author says a coyote that avoids people \"rarely causes problems.\"\n{C}: The author describes decades of study respectfully.\n{D}: There is no anger at residents.\nTip: Extreme tone words (fearful, angry, dismissive) are rarely right for informational passages.",
        },
      ]),
    },
  ],
};
