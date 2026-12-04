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

I tried anyway. My first batch of dough was so sticky it clung to my fingers like glue. I added flour until it turned stiff and cracked when I rolled it. My mother watched from the doorway with her arms folded and said nothing, which was worse than criticism.

On the third try, she came and stood beside me. She didn't take the rolling pin. She just put her hand over mine and pressed down, gently, until I could feel how the dough was supposed to give a little and then push back. "There," she said. "That's enough."

We folded the dumplings together at the kitchen table, the way my grandmother used to fold them with her, pinching the edges into little pleats. Mine were lopsided. Hers were perfect. Neither of us mentioned it.

When they were done, we ate them standing at the counter, burning our tongues. They didn't taste exactly like my grandmother's. But they tasted close enough that my mother had to turn away for a moment and look out the window.

That night I took out a new card and started to write the recipe properly, with cups and teaspoons and steps. Halfway down, I stopped. Then I wrote, at the bottom, in capital letters: ASK MOM.`,
      questions: withType("Literary Narrative", [
        {
          key: "r3-01", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The passage mainly focuses on:",
          choices: [
            "a dispute between the narrator and her mother over who should keep a recipe card.",
            "the history of dumplings in the grandmother's home country.",
            "a narrator learning to make a family recipe with her mother's help after her grandmother's death.",
            "the narrator's plan to open a restaurant.",
          ],
          answer: "C",
          explanation: "The story follows the narrator struggling with the vague recipe card, then learning from her mother on her grandmother's birthday. There is no dispute, history lesson or restaurant plan.",
        },
        {
          key: "r3-02", topic: "Inferences", skill: "Interpreting Statements", category: KID, difficulty: "medium",
          question: "When the narrator says \"This isn't a recipe. It's a reminder,\" she most nearly means that the card:",
          choices: [
            "lists the ingredients but assumes the cook already knows how to make the dish.",
            "was written by someone other than her grandmother.",
            "reminds her to buy groceries.",
            "contains a hidden message on the back.",
          ],
          answer: "A",
          explanation: "The card names ingredients without amounts or steps. It could only jog the memory of someone who already knew the dish, as the mother confirms: \"She never needed more than that.\"",
        },
        {
          key: "r3-03", topic: "Inferences", skill: "Characterization", category: KID, difficulty: "medium",
          question: "The detail that the mother laughs \"the first real laugh I'd heard from her in weeks\" suggests that the mother:",
          choices: [
            "thinks the narrator's cooking is funny.",
            "is annoyed that the narrator can't read the card.",
            "has been grieving and finds a moment of comfort in remembering her mother.",
            "has forgotten what the recipe card says.",
          ],
          answer: "C",
          explanation: "The laugh comes in response to a memory of the grandmother and stands out because the mother hasn't laughed in weeks. That points to grief briefly easing.",
        },
        {
          key: "r3-04", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The description of the first two batches of dough (\"so sticky it clung to my fingers\" and \"stiff and cracked\") mainly serves to show that:",
          choices: [
            "the flour the narrator bought was spoiled.",
            "the mother had given her the wrong card.",
            "dumpling dough must always be stiff.",
            "without a feel for the dough, the narrator couldn't tell what \"enough\" flour meant.",
          ],
          answer: "D",
          explanation: "The narrator overshoots in both directions because the card says only \"flour, enough.\" The mother's hand later teaches her what \"enough\" feels like.",
        },
        {
          key: "r3-05", topic: "Inferences", skill: "Character Motivation", category: IKI, difficulty: "hard",
          question: "The mother's choice to press her hand over the narrator's instead of taking the rolling pin most strongly suggests that she wants to:",
          choices: [
            "finish the dumplings quickly.",
            "pass on the skill the way it was passed to her, through feel rather than instructions.",
            "show that the narrator is doing everything wrong.",
            "avoid getting flour on her hands.",
          ],
          answer: "B",
          explanation: "She lets the narrator feel how the dough should behave, mirroring how the grandmother folded dumplings \"with her.\" The goal is teaching, not finishing the job herself.",
        },
        {
          key: "r3-06", topic: "Inferences", skill: "Interpreting Details", category: KID, difficulty: "medium",
          question: "The narrator's statement that her dumplings were lopsided while her mother's were perfect, and that \"Neither of us mentioned it,\" suggests that:",
          choices: [
            "the mother was too upset to notice.",
            "the narrator planned to throw hers away.",
            "the experience of making them together mattered more than how they looked.",
            "the two were no longer speaking to each other.",
          ],
          answer: "C",
          explanation: "Neither one points out the difference because perfection isn't the point. The moment of folding them together, as the grandmother did, is what counts.",
        },
        {
          key: "r3-07", topic: "Inferences", skill: "Interpreting Details", category: KID, difficulty: "medium",
          question: "The mother turns away to look out the window after tasting the dumplings most likely because:",
          choices: [
            "she is disappointed by how they taste.",
            "the taste reminds her of her mother and moves her.",
            "she hears something outside.",
            "she has burned her tongue badly.",
          ],
          answer: "B",
          explanation: "The dumplings taste \"close enough\" to the grandmother's that the mother has to turn away, which suggests strong emotion, not disappointment.",
        },
        {
          key: "r3-08", topic: "Author's Purpose", skill: "Function of Endings", category: CS, difficulty: "hard",
          question: "By ending her new recipe card with \"ASK MOM,\" the narrator most nearly acknowledges that:",
          choices: [
            "she has forgotten all the measurements.",
            "her mother wrote the original card.",
            "some parts of the recipe can only be learned from a person, not from written steps.",
            "she plans never to make dumplings again.",
          ],
          answer: "C",
          explanation: "She starts writing exact steps and then stops, realizing the important knowledge is the kind her mother taught by hand. Her card ends up like her grandmother's: a reminder rather than a full recipe.",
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
            "compare college students in different decades.",
          ],
          answer: "A",
          explanation: "The passage presents Darley and Latané's experiments and explanations, then the camera-footage research that adds nuance, ending with a middle view. It never calls the effect a hoax.",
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
          explanation: "Paragraph 2 says most students who were alone reported the smoke, but when two others ignored it, \"far fewer reported it.\"",
        },
        {
          key: "r3-11", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 3, the phrase \"diffusion of responsibility\" most nearly refers to:",
          choices: [
            "a rule that only experts should respond to emergencies.",
            "a sense of duty that is spread thinner as more people are present.",
            "the spreading of smoke through a room.",
            "a legal requirement to report emergencies.",
          ],
          answer: "B",
          explanation: "The passage explains that with more people present, \"the less any one of them feels personally responsible.\" Responsibility is spread out, or diffused.",
        },
        {
          key: "r3-12", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the first explanation in paragraph 3, people in an unclear situation may fail to act because they:",
          choices: [
            "do not care about strangers.",
            "are too busy to notice anything.",
            "have been told not to help.",
            "take others' calm behavior as a sign that nothing is wrong.",
          ],
          answer: "D",
          explanation: "The first explanation is that people \"look to others to decide what is going on,\" so if everyone seems calm, each person concludes nothing is wrong.",
        },
        {
          key: "r3-13", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The author mentions that laboratory experiments \"often involve strangers in artificial settings\" mainly to:",
          choices: [
            "prove that the smoke study was poorly designed.",
            "explain why some researchers question whether lab results describe real emergencies.",
            "suggest that friends never help each other.",
            "show that real emergencies are rare.",
          ],
          answer: "B",
          explanation: "The sentence follows the statement that some researchers have questioned the simple rule, giving their reason: labs differ from messy real life.",
        },
        {
          key: "r3-14", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "medium",
          question: "According to the passage, the security-camera study found that as the number of bystanders increased, the chance that someone helped:",
          choices: ["went down.", "stayed the same.", "went up.", "dropped to zero."],
          answer: "C",
          explanation: "Paragraph 5 says the chance that someone helped \"went up, not down, as the number of bystanders increased.\"",
        },
        {
          key: "r3-15", topic: "Inferences", skill: "Reconciling Ideas", category: IKI, difficulty: "hard",
          question: "Based on paragraph 5, which statement best explains how both the bystander effect and the camera-study findings could be true?",
          choices: [
            "The camera study only looked at small crowds.",
            "Each individual may feel less pressure in a crowd, but a crowd offers more people who might act.",
            "People in other countries never experience the bystander effect.",
            "Laboratory studies are always more accurate than real-world observation.",
          ],
          answer: "B",
          explanation: "The passage says the pressure on \"any single person\" may be weaker, yet \"with more people present, there are more chances that at least one of them will act.\"",
        },
        {
          key: "r3-16", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "medium",
          question: "The author's use of the word \"perhaps\" in the last sentence suggests that the claim about learning about the bystander effect is:",
          choices: [
            "an established scientific law.",
            "something the author strongly doubts.",
            "a direct quotation from Darley and Latané.",
            "a hopeful possibility rather than a proven fact.",
          ],
          answer: "D",
          explanation: "\"Perhaps\" softens the claim, presenting it as something that may be true. It isn't framed as proven or as a quotation.",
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
            "the decline of variety stores in Britain.",
          ],
          answer: "A",
          explanation: "The passage follows Lane's idea for cheap quality paperbacks, the doubts, the breakthrough and the lasting effects. The passage says Penguin did not invent paperbacks.",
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
          explanation: "Attributing the account to a story that was \"often repeated\" signals that the author is reporting it, not guaranteeing every detail.",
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
          explanation: "Paragraph 2 says the bands of color \"showed the kind of book inside,\" such as orange for fiction and green for crime.",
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
          explanation: "Paragraph 3 mentions hardcover sales, authors' earnings and doubts about readers' interest. It says nothing about the books falling apart.",
        },
        {
          key: "r3-21", topic: "Supporting Details", skill: "Cause and Effect", category: KID, difficulty: "medium",
          question: "According to the passage, sales of Penguin books took off mainly because:",
          choices: [
            "Lane raised the price to seem more serious.",
            "famous authors refused to publish elsewhere.",
            "the books became available in variety stores beside everyday goods.",
            "the government bought copies for schools.",
          ],
          answer: "C",
          explanation: "Paragraph 4 says the turning point was a large order from a variety-store chain, which put Penguins \"beside everyday goods.\"",
        },
        {
          key: "r3-22", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "According to paragraph 5, Lane's main contribution was:",
          choices: [
            "inventing the paper-bound book.",
            "being the first publisher to try cheap editions.",
            "changing ideas about who paperbacks were for by selling serious books cheaply.",
            "writing several best-selling novels himself.",
          ],
          answer: "C",
          explanation: "The author says Penguin did not invent the paperback and others had tried cheap editions. \"What Lane changed was the idea of who paperbacks were for.\"",
        },
        {
          key: "r3-23", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in the last paragraph, the word \"reckless\" most nearly means:",
          choices: ["dangerous to health.", "foolishly risky.", "careless with property.", "very fast."],
          answer: "B",
          explanation: "The paragraph contrasts today's cheap books with how the idea once seemed. Since experts expected it to fail, \"reckless\" means foolishly risky.",
        },
        {
          key: "r3-24", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "medium",
          question: "The details about students and soldiers in the last paragraph mainly serve to:",
          choices: [
            "argue that soldiers should read more.",
            "explain why Penguin chose its cover colors.",
            "illustrate how widely affordable paperbacks changed reading habits.",
            "show that hardcover books disappeared.",
          ],
          answer: "C",
          explanation: "They follow the claim that the paperback revolution \"reshaped reading habits\" and give two examples of who benefited.",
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
            "honeybees find food mainly by following the smell of flowers.",
            "Karl von Frisch invented robotic bees.",
            "honeybees cannot find food far from the hive.",
            "honeybees use dances to communicate the direction and distance of food to other bees.",
          ],
          answer: "D",
          explanation: "The passage explains how the waggle dance encodes direction and distance and how scientists came to accept it. Smell plays a supporting role, and the robots came from later researchers.",
        },
        {
          key: "r3-26", topic: "Supporting Details", skill: "Locating Details", category: KID, difficulty: "easy",
          question: "According to the passage, a waggle run pointing straight up on the comb tells other bees to fly:",
          choices: ["toward the sun.", "away from the sun.", "straight up into the sky.", "to the nearest flowers in any direction."],
          answer: "A",
          explanation: "Paragraph 3 says straight up stands for the direction of the sun, so a run pointing straight up means \"fly toward the sun.\"",
        },
        {
          key: "r3-27", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "easy",
          question: "According to the figure, a waggle run lasting about 1.4 seconds indicates food at a distance of about:",
          choices: ["500 m", "1,000 m", "2,000 m", "3,000 m"],
          answer: "B",
          explanation: "The point at 1,000 m on the horizontal axis lines up with about 1.4 seconds on the vertical axis.",
        },
        {
          key: "r3-28", topic: "Supporting Details", skill: "Reading Graphs", category: IKI, difficulty: "medium",
          question: "Based on the figure, if food were 2,500 m from the hive, the waggle run would most likely last about:",
          choices: ["1.4 seconds", "2.0 seconds", "3.2 seconds", "4.5 seconds"],
          answer: "C",
          explanation: "2,500 m is halfway between 2,000 m (2.6 s) and 3,000 m (3.8 s), so the run should last about 3.2 seconds.",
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
          explanation: "The figure plots waggle run duration against distance and shows both rising together. It contains no information about direction, searching or smell.",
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
          explanation: "The angle of the run from straight up matches the angle of the flight path from the sun's direction, so 90 degrees left of up means 90 degrees left of the sun.",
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
          explanation: "Paragraph 5 says some researchers think the imprecision \"may even help the colony by spreading foragers over a wider patch.\"",
        },
        {
          key: "r3-32", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "The author mentions experiments with robotic bees mainly to:",
          choices: [
            "suggest that real bees can be replaced by machines.",
            "show evidence that the dance itself, not just odor, carries location information.",
            "prove that von Frisch's work was wrong.",
            "explain how bees sense the direction of the sun.",
          ],
          answer: "B",
          explanation: "A robot carries no flower scent from a trip, so recruits responding to its dance support the idea that the dance carries the information.",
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
          explanation: "The last sentence says bees use both, \"with the dance pointing the way and scent helping them pinpoint the flowers.\"",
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

The vault has faced challenges of its own. In 2017, unusually warm temperatures caused meltwater to seep into the entrance tunnel. The seeds were not harmed, but the event drew attention to the irony of a climate-change safeguard threatened by a warming climate. Norway later invested in improvements to the tunnel.

Supporters argue that the vault is a small, inexpensive form of insurance. It cannot replace working seed banks, field research or the farmers who keep old varieties alive by growing them. But in a world where any single collection can be lost, it ensures that the loss need not be permanent.`,
      questions: withType("Social Science", [
        {
          key: "r3-34", topic: "Main Ideas", skill: "Central Idea", category: KID, difficulty: "medium",
          question: "The main purpose of the passage is to:",
          choices: [
            "explain what the Svalbard vault is for, why it was built where it is and how it has been used.",
            "argue that seed banks are no longer needed.",
            "describe the history of farming in Norway.",
            "warn that the vault will soon fail.",
          ],
          answer: "A",
          explanation: "The passage covers the vault's purpose as a backup, its location, its first withdrawal and its challenges. It supports seed banks and never predicts failure.",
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
          explanation: "Paragraph 2 calls the vault \"a backup\" that \"holds duplicate copies of seeds from these collections.\" The last paragraph says it cannot replace working seed banks.",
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
          explanation: "Paragraph 3 says that because of the permafrost, \"even if the vault's cooling equipment failed, the chambers would stay below freezing.\"",
        },
        {
          key: "r3-37", topic: "Author's Purpose", skill: "Function of Details", category: CS, difficulty: "hard",
          question: "The author discusses the 2015 withdrawal mainly to show that:",
          choices: [
            "the vault failed to protect Syria's seeds.",
            "seed banks in Lebanon are better than those in Syria.",
            "the \"doomsday vault\" label is accurate.",
            "the vault has proved useful after a regional crisis, not only a global one.",
          ],
          answer: "D",
          explanation: "The example follows the managers' pushback on the \"doomsday\" label: the first withdrawal came \"not after a worldwide disaster but after a regional one.\"",
        },
        {
          key: "r3-38", topic: "Vocabulary in Context", skill: "Word Meaning", category: CS, difficulty: "medium",
          question: "As it is used in paragraph 3, the word \"viable\" most nearly means:",
          choices: ["able to grow.", "easy to find.", "expensive.", "frozen solid."],
          answer: "A",
          explanation: "The cold keeps seeds \"viable for decades,\" meaning they can still sprout and grow when planted.",
        },
        {
          key: "r3-39", topic: "Inferences", skill: "Interpreting Statements", category: IKI, difficulty: "medium",
          question: "The \"irony\" mentioned in paragraph 5 is that:",
          choices: [
            "the seeds were damaged by cold temperatures.",
            "the vault was built in a warm region.",
            "a facility meant to protect against the effects of climate change was itself affected by warming.",
            "Norway refused to repair the tunnel.",
          ],
          answer: "C",
          explanation: "The vault is described as a climate-change safeguard, yet meltwater from unusual warmth entered its tunnel. The seeds were not harmed, and Norway did make repairs.",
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
          explanation: "Paragraph 4 says they regrew the seeds in Lebanon and Morocco \"and later sent fresh copies back to Svalbard.\"",
        },
        {
          key: "r3-41", topic: "Inferences", skill: "Author's Claims", category: IKI, difficulty: "hard",
          question: "Based on the last paragraph, supporters of the vault would most likely agree that:",
          choices: [
            "the vault makes other seed banks unnecessary.",
            "the vault is too expensive to maintain.",
            "farmers should stop growing old varieties.",
            "the vault is worth having even though it cannot replace active seed banks and farmers.",
          ],
          answer: "D",
          explanation: "Supporters call it \"inexpensive\" insurance but admit it \"cannot replace working seed banks, field research or the farmers who keep old varieties alive.\"",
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
            "the history of coyotes on western prairies.",
            "how coyotes have adapted to city life and how people can live alongside them.",
            "how to remove coyotes from cities.",
            "the diets of pet dogs and cats.",
          ],
          answer: "B",
          explanation: "The passage covers urban coyotes' habits, territories and diets, and advice for coexisting. It argues against focusing on removal.",
        },
        {
          key: "r3-43", topic: "Supporting Details", skill: "Comparisons", category: KID, difficulty: "easy",
          question: "According to the passage, compared with rural coyotes, urban coyotes tend to be:",
          choices: ["larger in size.", "more active during the day.", "more active at night.", "more likely to live in big family groups."],
          answer: "C",
          explanation: "Paragraph 2 says urban coyotes \"tend to be more active at night than their rural relatives.\"",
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
          explanation: "Paragraph 3 says that in the city, \"where green space is broken up by roads and buildings,\" territories are squeezed into available habitat.",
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
          explanation: "The next sentences say studies \"suggest a different picture\": mostly rodents, rabbits and fruit. The assumption is raised to be corrected.",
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
          explanation: "Paragraphs 4 and 5 say fed coyotes \"may come to depend on it and lose their fear of humans,\" and that loss of fear causes conflicts.",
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
          explanation: "The passage defines hazing as scaring away coyotes \"by shouting or waving their arms.\"",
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
          explanation: "The last paragraph says that as predators of rodents and rabbits, coyotes \"may even help control those populations.\"",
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
          explanation: "Paragraph 2 says the project tracked coyotes for decades, \"fitting many of them with radio collars.\"",
        },
        {
          key: "r3-50", topic: "Author's Purpose", skill: "Author's Tone", category: CS, difficulty: "hard",
          question: "The author's attitude toward urban coyotes can best be described as:",
          choices: [
            "fearful, warning that coyotes threaten every neighborhood.",
            "balanced, noting real concerns while emphasizing that coexistence is possible.",
            "dismissive, suggesting that coyotes are not worth studying.",
            "angry at residents who have seen coyotes.",
          ],
          answer: "B",
          explanation: "The author acknowledges conflicts and the risks of feeding, but presents coyotes as adaptable and possibly helpful, with the challenge being how people live alongside them.",
        },
      ]),
    },
  ],
};
