import type { Pack } from "./types";

// Original questions written for ACT Ascend, one a day. Everyday practice leaves them out so they stay fresh for the daily.
export const dailyReading: Pack = {
  id: "daily-reading",
  title: "Daily Reading questions",
  subject: "reading",
  description: "Twenty paragraph-length passages with one question each, one a day.",
  passages: [
    {
      key: "dr01p", title: "City Crows",
      body: "In some Japanese cities, crows have learned to use traffic. They drop walnuts onto crosswalks, wait for cars to crack the shells, and collect the pieces when the light turns red. The birds aren't simply lucky. They choose busy lanes, they move nuts that cars keep missing, and young crows learn the trick by watching older ones. To a crow, a crosswalk is a tool.",
      questions: [
        { key: "dr01", topic: "Main Ideas", skill: "Central Idea", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "easy", question: "The main idea of the passage is that some city crows:", choices: ["are a danger to drivers at busy crossings.", "have learned to put traffic to use to get food.", "prefer walnuts to every other kind of food.", "teach their young to stay away from cars."], answer: "B", explanation: "1. Sum up the passage in a few words: crows use cars to crack nuts, on purpose.\n2. Check that the details support it: they choose lanes, move nuts and learn the trick from one another.\n3. Pick the choice that covers all of that.\nAnswer: {B}, have learned to put traffic to use to get food.\nWhy the others are wrong:\n{A}: The passage never says the birds put drivers at risk.\n{C}: Walnuts are the example, but nothing compares them with other food.\n{D}: Young crows learn the trick by watching. They aren't taught to stay away.\nTip: The main idea has to cover the whole passage, not just one sentence of it." },
      ],
    },
    {
      key: "dr02p", title: "The Shop",
      body: "Mr. Okafor ran the repair shop the way other people ran a chapel. He spoke softly, swept twice a day and never hurried a customer. When a boy came in with a broken radio and no money, he turned it over in his hands, listened to it rattle, and said it was a grave case, but not a hopeless one.",
      questions: [
        { key: "dr02", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Literary Narrative", difficulty: "easy", question: "As it is used in the passage, the word \"grave\" most nearly means:", choices: ["buried.", "silent.", "serious.", "ancient."], answer: "C", explanation: "1. Go back to the sentence: \"it was a grave case, but not a hopeless one.\"\n2. \"But not hopeless\" tells you that \"grave\" is close to hopeless, only less so.\n3. A bad but fixable problem is serious.\nAnswer: {C}, serious.\nWhy the others are wrong:\n{A}: This plays on the other meaning of \"grave,\" a burial place.\n{B}: The radio rattles, so it isn't silent.\n{D}: Nothing in the passage gives the radio's age.\nTip: Cover the word, put your own word in the blank, then find the choice that matches yours." },
      ],
    },
    {
      key: "dr03p", title: "The Paper Route",
      body: "In 1950, a town of ten thousand people often had its own daily newspaper. The paper depended on carriers, most of them between twelve and fifteen years old, who bought their copies at a low price and sold them for a little more. If a customer didn't pay, the carrier lost the money, not the newspaper. Many adults later said the route was where they first learned to keep accounts.",
      questions: [
        { key: "dr03", topic: "Supporting Details", skill: "Locating Details", category: "Key Ideas and Details", qtype: "Social Science", difficulty: "easy", question: "According to the passage, when a customer did not pay, who lost the money?", choices: ["The carrier", "The newspaper", "The carrier's parents", "The other customers"], answer: "A", explanation: "1. Look for the words \"didn't pay\" in the passage.\n2. The sentence says \"the carrier lost the money, not the newspaper.\"\n3. The answer is stated outright, so nothing has to be guessed.\nAnswer: {A}, The carrier.\nWhy the others are wrong:\n{B}: The passage says the opposite: \"not the newspaper.\"\n{C}: Parents are never mentioned.\n{D}: Nothing says other customers covered the cost.\nTip: \"According to the passage\" means the answer is written there. Find the line before you choose." },
      ],
    },
    {
      key: "dr04p", title: "The Audition",
      body: "Nadia reached the hall an hour early and sat in her mother's car with the heater running. She did not take out the violin. She read the parking sign four times. When another girl walked by carrying a case covered in travel stickers, Nadia pulled her own case off the seat and set it on the floor, where it couldn't be seen.",
      questions: [
        { key: "dr04", topic: "Inferences", skill: "Character Motivation", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "medium", question: "It can reasonably be inferred that Nadia moved her violin case because she:", choices: ["was afraid that it might be stolen.", "needed room on the seat for her coat.", "planned to skip the audition and go home.", "felt that she didn't measure up to the other girl."], answer: "D", explanation: "1. Notice when she does it: right after another player walks by with a well-traveled case.\n2. Notice the detail \"where it couldn't be seen.\" She is hiding it.\n3. Her nerves (an hour early, reading the sign four times) point to self-doubt.\nAnswer: {D}, felt that she didn't measure up to the other girl.\nWhy the others are wrong:\n{A}: Nothing suggests a thief. She reacts to another musician.\n{B}: No coat is mentioned.\n{C}: She is nervous, but nothing says she plans to leave.\nTip: An inference is one small step from the text. If you need a big story to explain a choice, it's wrong." },
      ],
    },
    {
      key: "dr05p", title: "Empty Space",
      body: "When people look at a painting by the old ink masters, they often ask why so much of the paper was left blank. A painter might answer with a question: where does the mist go? The bare paper is the mist, the river and the sky. A teacup is useful because of the part with nothing in it, and so is a page.",
      questions: [
        { key: "dr05", topic: "Author's Purpose", skill: "Function of Details", category: "Craft and Structure", qtype: "Humanities", difficulty: "medium", question: "The author mentions the teacup mainly to:", choices: ["show that painters often drank tea as they worked.", "help readers see why the blank space matters.", "suggest that the paintings were used as decoration.", "argue that pottery is a greater art than painting."], answer: "B", explanation: "1. Find what comes before it: blank paper stands for mist, river and sky.\n2. The teacup is useful because of its empty part, \"and so is a page.\"\n3. So the cup is a comparison that explains the value of empty space.\nAnswer: {B}, help readers see why the blank space matters.\nWhy the others are wrong:\n{A}: Nothing is said about what painters drank.\n{C}: Decoration never comes up.\n{D}: The two are compared, not ranked.\nTip: For \"the author mentions X to,\" read the sentence before and after X. The purpose is usually there." },
      ],
    },
    {
      key: "dr06p", title: "Slow Rivers of Ice",
      body: "A glacier looks like the stillest thing on Earth, yet it moves. Under its own weight, the ice deep inside bends and flows like very cold syrup. Most glaciers creep less than a meter a day, though a few surge much faster for a season. As they go, they grind rock into powder so fine that the lakes below them turn a milky blue.",
      questions: [
        { key: "dr06", topic: "Main Ideas", skill: "Summarizing", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "medium", question: "Which of the following best summarizes the passage?", choices: ["Glaciers move, usually slowly, and change the land as they do.", "Glaciers turn lakes a milky blue color during the summer months.", "Glaciers are the stillest and most unchanging things on Earth.", "Glaciers surge forward much faster in some seasons than in others."], answer: "A", explanation: "1. List the main points: glaciers move, most move slowly, and they grind up rock.\n2. Look for a choice that covers all three.\n3. A detail about lakes or surges is too small to be the summary.\nAnswer: {A}, Glaciers move, usually slowly, and change the land as they do.\nWhy the others are wrong:\n{B}: This is one detail from the end, and \"summer\" isn't in the passage.\n{C}: The passage says they look still, \"yet\" they move.\n{D}: This is one detail about a few glaciers.\nTip: A summary covers the beginning, the middle and the end. Cross out choices that are true but too small." },
      ],
    },
    {
      key: "dr07p", title: "Desert Rain",
      body: "The desert toads wait underground for most of the year. When summer storms arrive, they dig their way up, find a puddle and call for a mate, all in one night. The puddles last only days, so the eggs hatch quickly and the tadpoles must race to grow legs before the water goes. It is a narrow window, but the toads have used it for a very long time.",
      questions: [
        { key: "dr07", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Natural Science", difficulty: "easy", question: "As it is used in the passage, \"window\" most nearly means:", choices: ["a pane of glass.", "a small opening in the soil.", "a clear view of something.", "a short period of time."], answer: "D", explanation: "1. Look at what's narrow: the puddles last only days and the tadpoles must race.\n2. The passage is talking about how little time there is.\n3. So a \"narrow window\" is a short period of time.\nAnswer: {D}, a short period of time.\nWhy the others are wrong:\n{A}: This is the everyday meaning, and there's no building here.\n{B}: The toads do dig up, but the word describes the days the puddles last.\n{C}: Nothing in the passage is about seeing.\nTip: When a common word is tested, the most common meaning is often the trap." },
      ],
    },
    {
      key: "dr08p", title: "The Bridge Vote",
      body: "The town argued about the footbridge for eleven years. First the council said it would cost too much. Then a flood washed out the old crossing, and for one winter children were driven nine miles to a school they could see from their kitchens. That spring the council voted again, and the bridge was approved in four minutes. It opened the next fall with no speeches at all.",
      questions: [
        { key: "dr08", topic: "Supporting Details", skill: "Sequence", category: "Key Ideas and Details", qtype: "Social Science", difficulty: "medium", question: "According to the passage, which event happened immediately before the council approved the bridge?", choices: ["The bridge opened to the public.", "The council said it would cost too much.", "A flood washed out the old crossing.", "Children spent a winter being driven to school."], answer: "D", explanation: "1. Put the events in order: cost complaint, flood, winter of driving, spring vote, opening.\n2. The vote came \"that spring,\" right after the winter.\n3. So the winter of driving came immediately before it.\nAnswer: {D}, Children spent a winter being driven to school.\nWhy the others are wrong:\n{A}: The bridge opened the fall after the vote.\n{B}: This was the first event, years earlier.\n{C}: The flood came earlier, before the winter of driving.\nTip: For order questions, jot the events down as a quick list. The order they're asked about may not be the order they're told in." },
      ],
    },
    {
      key: "dr09p", title: "Grandmother's Kitchen",
      body: "My grandmother claimed she had no recipes. \"You just cook,\" she would say, tossing in salt without looking. After she moved to the apartment, I found an index card taped inside a cabinet door in the old house. It said \"soup, 2 spoons salt, NOT 3,\" and it was dated the week I was born.",
      questions: [
        { key: "dr09", topic: "Inferences", skill: "Interpreting Details", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "medium", question: "The index card most strongly suggests that the grandmother:", choices: ["had measured more carefully than she let on.", "disliked the soup she used to make.", "wanted her family to find the card.", "had forgotten how to cook the soup."], answer: "A", explanation: "1. What did she claim? That she had no recipes and just cooked.\n2. What does the card show? An exact amount, with a warning not to use more.\n3. Together they show she was more careful than she said.\nAnswer: {A}, had measured more carefully than she let on.\nWhy the others are wrong:\n{B}: \"Not 3\" corrects the salt. It doesn't say she disliked the soup.\n{C}: The card was hidden inside a cabinet in a house she had left.\n{D}: Nothing says she forgot. She wrote the card years before.\nTip: When what someone says doesn't match what someone did, the question is usually about that gap." },
      ],
    },
    {
      key: "dr10p", title: "The Last Projector",
      body: "The Rialto still runs film. Twice a week, Ana Ruiz climbs the narrow stairs, threads the reel by hand and waits for the click that means it has caught. She could switch to a computer and be home by nine. But a file, she says, has never once made her hold her breath. On Fridays the seats fill with people who seem to know exactly what she means.",
      questions: [
        { key: "dr10", topic: "Author's Purpose", skill: "Author's Tone", category: "Craft and Structure", qtype: "Humanities", difficulty: "medium", question: "The author's attitude toward Ana Ruiz's work can best be described as:", choices: ["amused and doubtful.", "worried and impatient.", "warm and admiring.", "bored and distant."], answer: "C", explanation: "1. Look at the details the author picks: threading by hand, waiting for the click.\n2. The last line has a full house that understands her.\n3. Those details show affection and respect.\nAnswer: {C}, warm and admiring.\nWhy the others are wrong:\n{A}: Nothing pokes fun at her.\n{B}: The author isn't worried and doesn't rush her.\n{D}: The careful details show interest, not boredom.\nTip: For tone, ask whether the author's words are positive, negative or neutral. That alone usually removes two choices." },
      ],
    },
    {
      key: "dr11p", title: "The Quiet Reef",
      body: "When the triggerfish vanished from the reef, few people noticed at first. The fish had fed on sea urchins, and the urchins fed on algae and coral. Within a few years the urchins were everywhere, and stretches of reef that had been thick with coral were scraped down to bare rock.",
      questions: [
        { key: "dr11", topic: "Inferences", skill: "Cause and Effect", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "medium", question: "The passage suggests that the reef lost its coral mainly because:", choices: ["triggerfish had been eating the coral.", "urchins multiplied once the fish were gone.", "algae grew over the coral and blocked the light.", "people collected coral from the bare rock."], answer: "B", explanation: "1. Follow the chain: triggerfish eat urchins, and urchins eat coral.\n2. With no triggerfish, nothing kept the urchins down.\n3. More urchins meant less coral.\nAnswer: {B}, urchins multiplied once the fish were gone.\nWhy the others are wrong:\n{A}: The triggerfish ate urchins, not coral.\n{C}: Urchins eat algae too, and the reef ended up bare, not overgrown.\n{D}: Nobody is said to have collected coral.\nTip: Draw the chain with arrows: fish gone, then urchins up, then coral down." },
      ],
    },
    {
      key: "dr12p", title: "Market Day",
      body: "On market day the square belonged to the sellers. They knew who had come to buy and who had come only to look, and they treated both with patience, because a looker in March was often a buyer in May. What they could not abide was a person who handled the peaches.",
      questions: [
        { key: "dr12", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Social Science", difficulty: "medium", question: "As it is used in the passage, \"abide\" most nearly means:", choices: ["put up with.", "live near.", "wait for.", "agree to follow."], answer: "A", explanation: "1. The sellers were patient with everyone except one kind of person.\n2. \"What they could not ___\" introduces the thing they had no patience for.\n3. So \"abide\" means \"put up with.\"\nAnswer: {A}, put up with.\nWhy the others are wrong:\n{B}: \"Abide\" can mean \"live,\" but the sellers are complaining, not talking about homes.\n{C}: \"Wait for\" is an old meaning that doesn't fit someone who squeezes the fruit.\n{D}: You abide by a rule, but here the word is about a person.\nTip: Put each choice into the sentence. The right one keeps the meaning of the sentences around it." },
      ],
    },
    {
      key: "dr13p", title: "Borrowed Songs",
      body: "People sometimes speak of a folk song as if it had one true version, and every other version were a mistake. But a folk song has no author to ask. A sailor changes a verse to fit a new port, a mother slows it down to put a child to sleep, and a band speeds it up again. The song stays alive because nobody owns it. What looks like error is the way it breathes.",
      questions: [
        { key: "dr13", topic: "Main Ideas", skill: "Central Idea", category: "Key Ideas and Details", qtype: "Humanities", difficulty: "medium", question: "The main point of the passage is that changes to a folk song:", choices: ["show how carelessly songs are handed down.", "make it hard to find out who wrote the song.", "are part of what keeps the song alive.", "should be corrected when the original is known."], answer: "C", explanation: "1. Find the view the author disagrees with: that other versions are mistakes.\n2. The word \"But\" marks the author's own view.\n3. The last two sentences state it: changing is how the song stays alive.\nAnswer: {C}, are part of what keeps the song alive.\nWhy the others are wrong:\n{A}: This is the view the author argues against.\n{B}: The passage says there's no author to ask, but that isn't its point.\n{D}: The author would disagree. There is no true version to go back to.\nTip: When a passage opens with \"people say,\" look for the \"but.\" The main point comes right after it." },
      ],
    },
    {
      key: "dr14p", title: "How Geckos Hold On",
      body: "A gecko can walk across a ceiling without glue or suction. Each foot is covered with hundreds of thousands of tiny hairs, and each hair splits into even smaller tips. The tips get so close to a surface that weak forces between molecules add up to a strong grip. To let go, the gecko simply peels its toes back, up to fifteen times a second when it runs.",
      questions: [
        { key: "dr14", topic: "Supporting Details", skill: "Locating Details", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "easy", question: "The passage states that a gecko releases its grip by:", choices: ["producing a thin liquid.", "peeling its toes back.", "shedding its tiny hairs.", "breaking a seal of suction."], answer: "B", explanation: "1. Find the words about letting go: \"To let go, the gecko simply peels its toes back.\"\n2. The choice repeats that directly.\nAnswer: {B}, peeling its toes back.\nWhy the others are wrong:\n{A}: No liquid is mentioned.\n{C}: The hairs help it hold on. Nothing says they fall out.\n{D}: The first sentence says geckos don't use suction.\nTip: Match the choice to the exact line. If you can't point to it, don't pick it." },
      ],
    },
    {
      key: "dr15p", title: "The Offer",
      body: "\"It's a good offer,\" my father said, and set the letter down beside his plate. He straightened it so its edge matched the edge of the table. \"A very good offer.\" He looked out at the lower field, where the light was going, and asked if anyone wanted more potatoes.",
      questions: [
        { key: "dr15", topic: "Inferences", skill: "Interpreting Dialogue", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "medium", question: "The father's words and actions suggest that he:", choices: ["is eager to accept the offer right away.", "doesn't understand what the letter says.", "is angry with his family about the letter.", "has mixed feelings about the offer."], answer: "D", explanation: "1. His words are positive: \"a very good offer.\"\n2. His actions aren't: he fusses with the letter, looks at the field and changes the subject.\n3. Words and actions that pull in different directions show mixed feelings.\nAnswer: {D}, has mixed feelings about the offer.\nWhy the others are wrong:\n{A}: An eager person wouldn't change the subject to potatoes.\n{B}: He calls the offer good twice, so he understands it.\n{C}: Nothing he does is directed at the family in anger.\nTip: In a story, trust what characters do over what they say." },
      ],
    },
    {
      key: "dr16p", title: "The Eight-Glass Rule",
      body: "You have probably heard that everyone should drink eight glasses of water a day. The number is easy to remember, but it doesn't come from a careful study of what every person needs. A runner in July needs more than an office worker in January, and food supplies water too. For most healthy people, thirst does a good job of telling them when to drink.",
      questions: [
        { key: "dr16", topic: "Author's Purpose", skill: "Purpose of a Passage", category: "Craft and Structure", qtype: "Social Science", difficulty: "medium", question: "The main purpose of the passage is to:", choices: ["question a common piece of advice.", "persuade runners to drink more water.", "describe how a scientific study was done.", "explain why food is better than water."], answer: "A", explanation: "1. See how it opens: \"You have probably heard...\" introduces a common belief.\n2. The next sentence starts to take it apart with \"but.\"\n3. The rest gives reasons the rule doesn't fit everyone.\nAnswer: {A}, question a common piece of advice.\nWhy the others are wrong:\n{B}: Runners are one example, not the audience.\n{C}: The passage says the number doesn't come from a careful study, and no study is described.\n{D}: Food \"supplies water too,\" but nothing says it's better.\nTip: To find the purpose, finish this sentence: \"The author wrote this in order to...\"" },
      ],
    },
    {
      key: "dr17p", title: "The Editor",
      body: "The editor kept a sign over her desk that read \"What did you mean?\" She never crossed out a sentence without asking its author that question first. New writers thought she was being kind. The older ones knew better. By the time they had finished explaining, they had usually said it more clearly than the page did, and she would hand them a pencil.",
      questions: [
        { key: "dr17", topic: "Inferences", skill: "Interpreting Statements", category: "Key Ideas and Details", qtype: "Humanities", difficulty: "hard", question: "The passage suggests that the editor asked her question in order to:", choices: ["show new writers how gentle she was.", "find out if the writers had done their research.", "get the writers to find better words themselves.", "avoid having to cross out anyone's sentences."], answer: "C", explanation: "1. See what happens after the question: writers explain it \"more clearly than the page did.\"\n2. Then she hands them a pencil, so they write the clearer version down.\n3. The question was her way of getting writers to improve their own sentences.\nAnswer: {C}, get the writers to find better words themselves.\nWhy the others are wrong:\n{A}: New writers thought this, but \"the older ones knew better.\"\n{B}: Research is never mentioned.\n{D}: She does cross out sentences. She just asks first.\nTip: Watch for a phrase like \"knew better.\" It tells you the first explanation is the wrong one." },
      ],
    },
    {
      key: "dr18p", title: "The Quilt",
      body: "Each block of the quilt was sewn by a different member of the family. The blue squares came from a work shirt, the striped ones from a mattress, and the single red triangle from a dress worn to a dance in 1936. Nobody would say whose dress it was. The backing was made from feed sacks, washed until they were soft.",
      questions: [
        { key: "dr18", topic: "Supporting Details", skill: "Locating Details", category: "Key Ideas and Details", qtype: "Humanities", difficulty: "easy", question: "According to the passage, the blue squares in the quilt came from:", choices: ["a mattress.", "feed sacks.", "a dress.", "a work shirt."], answer: "D", explanation: "1. Find \"blue squares\" in the passage.\n2. The same phrase finishes with \"came from a work shirt.\"\nAnswer: {D}, a work shirt.\nWhy the others are wrong:\n{A}: The striped squares came from a mattress.\n{B}: The feed sacks were used for the backing.\n{C}: The dress supplied the red triangle.\nTip: Detail questions often use true facts from the wrong line. Check that the fact goes with the thing you were asked about." },
      ],
    },
    {
      key: "dr19p", title: "First Snow",
      body: "The snow came late that year and stayed. By January the fences had vanished and the road was a guess. My brother and I dug a path to the barn each morning, and each night the wind patiently erased it. We didn't complain. There is a kind of pride in doing a job that will not stay done.",
      questions: [
        { key: "dr19", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Literary Narrative", difficulty: "medium", question: "As it is used in the passage, the phrase \"the road was a guess\" most nearly means that the road:", choices: ["had been closed by the county.", "could no longer be clearly seen.", "was too dangerous to walk on.", "had been moved the year before."], answer: "B", explanation: "1. Use the first half of the sentence: \"the fences had vanished.\"\n2. Deep snow has covered everything, so you'd have to guess where the road is.\n3. That means it couldn't be clearly seen.\nAnswer: {B}, could no longer be clearly seen.\nWhy the others are wrong:\n{A}: No one is said to have closed it.\n{C}: The snow is a nuisance, but danger isn't mentioned.\n{D}: The road hasn't moved. It's covered.\nTip: For a figure of speech, ask what was really happening in the scene." },
      ],
    },
    {
      key: "dr20p", title: "Two Kinds of Sleep",
      body: "Dolphins must come up to breathe, so they can't sleep as we do. Instead, one half of the brain rests while the other stays alert, and then the halves trade places. Many ducks do something similar. In a row of sleeping ducks, the ones at the ends keep the outer eye open far more often than the ones in the middle do.",
      questions: [
        { key: "dr20", topic: "Inferences", skill: "Comparing Ideas", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "hard", question: "It can reasonably be inferred that ducks at the ends of a row keep one eye open in order to:", choices: ["breathe more easily as they sleep.", "keep both halves of the brain awake.", "watch for danger from the outside.", "signal to the ducks in the middle."], answer: "C", explanation: "1. Compare the ducks: the ones at the ends do it more than the ones in the middle.\n2. The ends are exposed, and it's the outer eye that stays open.\n3. An open eye that faces outward is most useful for spotting danger.\nAnswer: {C}, watch for danger from the outside.\nWhy the others are wrong:\n{A}: Breathing is the dolphin's problem, not the duck's.\n{B}: The point of this kind of sleep is that one half rests.\n{D}: Nothing says the ducks signal each other.\nTip: When a passage compares two groups, ask what's different about where they are or what they face." },
      ],
    },
  ],
};
