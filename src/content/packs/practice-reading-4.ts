import type { Pack } from "./types";

// Original questions written for ACT Ascend in the style of the enhanced ACT Reading section.
export const practiceReading4: Pack = {
  id: "practice-reading-4",
  title: "Reading practice set 4 (paired passages)",
  subject: "reading",
  description: "A pair of passages to compare, a story and a natural science passage, with 25 questions.",
  passages: [
    {
      key: "r4a",
      title: "Humanities: Two Ways to Keep a Tune",
      body: `Passage A: I learned the fiddle in my uncle's garage, where nobody owned a sheet of music. He played a phrase; I played it back. If I got it wrong, he didn't name the wrong note. He just played the phrase again, a little slower, and waited. It could take a whole evening to learn eight bars, and I went home with nothing on paper to show for it.

But I went home with the tune, and I still have it. Something learned by ear settles into the hands the way a route to school settles into the feet: you don't remember the turns so much as make them. And because no page had told me how the tune must go, I felt free to bend it. My uncle's version leaned on the second beat. Mine, by the end of that summer, leaned somewhere else, and he was delighted. "Now it's been somewhere," he said.

I later learned to read music, and I'm glad. A page is a fine thing to have when the teacher lives far away. But I have sat beside skilled players who go silent when the lights fail and the music stand goes dark. They know how to follow the tune. They have never been asked to carry it.

Passage B: When I was eleven, I opened a book of songs collected in a town I had never heard of, by people who had died long before my grandparents were born. I could read music, barely. I picked out the first line on the piano, one finger at a time, and there it was: a melody nobody in my house had ever sung, alive in the room.

People sometimes speak of written music as a cage. To me it has always been a letter. The sender can't know who will open it, or when, so she sets down what she can: the pitches, the lengths, here a mark for loud, there a mark for soft. Much is left out, and a good reader knows it. The page doesn't tell you how a lullaby should breathe. It trusts you to work that out.

I admire musicians who learn by ear, and I have tried to become one. But a tune passed only from hand to hand is always one generation from being lost. My town had a harvest song that my great-aunt half remembered. No one had written it down. She could hum the beginning, and then she would stop and look at the window, as though the rest of it might be out there.`,
      questions: [
        {
          key: "r4-01", topic: "Main Ideas", skill: "Central Idea", category: "Key Ideas and Details", qtype: "Humanities (Paired Passages)", difficulty: "medium",
          question: "The main point of Passage A is that learning music by ear:",
          choices: [
            "takes far too much time to be practical for most students.",
            "is the only way for a musician to become truly skilled.",
            "makes a tune part of the player and leaves room to change it.",
            "works best when the teacher corrects each wrong note by name.",
          ],
          answer: "C",
          explanation: "The main point has to cover the whole passage, not just one paragraph.\n1. The second paragraph gives the benefits: the tune \"settles into the hands,\" and the author \"felt free to bend it.\"\n2. The last paragraph supports the same idea: players tied to the page can \"follow\" a tune but not \"carry\" it.\nAnswer: {C}, makes a tune part of the player and leaves room to change it.\nWhy the others are wrong:\n{A}: The author says it was slow but values it. Slowness is a detail, not a complaint.\n{B}: The author calls some page readers \"skilled players\" and is glad to have learned to read.\n{D}: The uncle \"didn't name the wrong note.\"\nTip: Watch for extreme words such as \"only.\" A thoughtful author who admits the other side rarely makes an \"only\" claim.",
        },
        {
          key: "r4-02", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Humanities (Paired Passages)", difficulty: "easy",
          question: "As it is used in Passage A, the phrase \"settles into\" most nearly means:",
          choices: [
            "pays what is owed to.",
            "sinks to the bottom of.",
            "puts an end to an argument with.",
            "becomes a natural part of.",
          ],
          answer: "D",
          explanation: "1. Read the comparison: a route to school settles into the feet, so \"you don't remember the turns so much as make them.\"\n2. That describes something you do without thinking, because it has become natural.\nAnswer: {D}, becomes a natural part of.\nWhy the others are wrong:\n{A}: \"Settle\" can mean to pay a bill, but nothing is owed here.\n{B}: This is the meaning for sand in water, not for a skill.\n{C}: \"Settle\" can mean to end a dispute, but there isn't one.\nTip: Cover the word, put your own word in the blank, and then match it. Wrong choices are often real meanings of the word that don't fit here.",
        },
        {
          key: "r4-03", topic: "Inferences", skill: "Interpreting Statements", category: "Key Ideas and Details", qtype: "Humanities (Paired Passages)", difficulty: "medium",
          question: "When the uncle says, \"Now it's been somewhere,\" he most likely means that the tune:",
          choices: [
            "has been changed by a new player and is richer for it.",
            "was first played in a town far from where he lived.",
            "has at last been learned without a single mistake.",
            "should be returned to the way he had first taught it.",
          ],
          answer: "A",
          explanation: "1. Look just before the quotation: the narrator's version \"leaned somewhere else,\" different from the uncle's.\n2. Look at his reaction: \"he was delighted.\"\n3. So \"been somewhere\" means the tune has picked up something new by passing through another person, and he likes that.\nAnswer: {A}, has been changed by a new player and is richer for it.\nWhy the others are wrong:\n{B}: Nothing is said about where the tune came from.\n{C}: He is responding to a change in the tune, not to a perfect copy.\n{D}: He \"was delighted,\" so he doesn't want it changed back.\nTip: To explain a puzzling line, check what happened just before it and how the speaker feels.",
        },
        {
          key: "r4-04", topic: "Supporting Details", skill: "Locating Details", category: "Key Ideas and Details", qtype: "Humanities (Paired Passages)", difficulty: "easy",
          question: "According to Passage A, when the narrator played a phrase incorrectly, the uncle would:",
          choices: [
            "write the correct notes on a sheet of paper.",
            "play the phrase again at a slower speed.",
            "tell the narrator which note had been wrong.",
            "move on to the next phrase of the tune.",
          ],
          answer: "B",
          explanation: "1. Find the sentence that begins \"If I got it wrong.\"\n2. It says he \"just played the phrase again, a little slower, and waited.\"\nAnswer: {B}, play the phrase again at a slower speed.\nWhy the others are wrong:\n{A}: \"Nobody owned a sheet of music,\" and the narrator went home with nothing on paper.\n{C}: The passage says he \"didn't name the wrong note.\"\n{D}: He stayed on the same phrase and waited.\nTip: Detail questions reward going back to the text. The answer usually says the same thing in different words.",
        },
        {
          key: "r4-05", topic: "Author's Purpose", skill: "Analogies", category: "Craft and Structure", qtype: "Humanities (Paired Passages)", difficulty: "medium",
          question: "The author of Passage B compares written music to a letter mainly to suggest that written music:",
          choices: [
            "was once sent from town to town by mail.",
            "limits a performer to one correct way of playing.",
            "is easier to understand than music learned by ear.",
            "carries a message but leaves some choices to the reader.",
          ],
          answer: "D",
          explanation: "1. See what the letter replaces: others call written music a cage, and this author disagrees.\n2. Read how the letter works: the sender \"sets down what she can,\" but \"much is left out.\"\n3. The page \"trusts you to work that out,\" so the reader has choices to make.\nAnswer: {D}, carries a message but leaves some choices to the reader.\nWhy the others are wrong:\n{A}: The comparison isn't about delivery.\n{B}: That is the \"cage\" view, which the author rejects.\n{C}: The author never says that one is easier.\nTip: When an author rejects one comparison and offers another, the point is in the difference between them.",
        },
        {
          key: "r4-06", topic: "Author's Purpose", skill: "Function of Details", category: "Craft and Structure", qtype: "Humanities (Paired Passages)", difficulty: "medium",
          question: "In Passage B, the description of the great-aunt humming mainly serves to:",
          choices: [
            "show that older people tend to know more songs.",
            "give an example of what can be lost when a tune is not written down.",
            "explain why the author decided to learn the piano.",
            "suggest that the harvest song was not worth saving.",
          ],
          answer: "B",
          explanation: "1. Find the claim just before the story: an unwritten tune \"is always one generation from being lost.\"\n2. The harvest song is a real case of that: \"No one had written it down,\" and she can hum only the beginning.\nAnswer: {B}, give an example of what can be lost when a tune is not written down.\nWhy the others are wrong:\n{A}: She only half remembers this one.\n{C}: The author already played, before this story appears.\n{D}: The tone is sad. The author clearly wishes the song had survived.\nTip: A story right after a claim is usually there as evidence for the claim. Find the claim and you have the answer.",
        },
        {
          key: "r4-07", topic: "Inferences", skill: "Comparing Passages", category: "Integration of Knowledge and Ideas", qtype: "Humanities (Paired Passages)", difficulty: "hard",
          question: "With which of the following statements would the authors of both passages most likely agree?",
          choices: [
            "Reading music makes a player less able to play from memory.",
            "A tune should be played just as it was first performed.",
            "A good performer adds something the source does not supply.",
            "Tunes that are not written down soon disappear.",
          ],
          answer: "C",
          explanation: "The right answer needs support in both passages, so test each choice twice.\n1. Passage A: the narrator bends the tune, and the uncle is delighted by the new version.\n2. Passage B: the page doesn't say \"how a lullaby should breathe,\" and it \"trusts you to work that out.\"\n3. In both, the player brings something that wasn't given.\nAnswer: {C}, A good performer adds something the source does not supply.\nWhy the others are wrong:\n{A}: This is close to Passage A's last point, but Passage B never says it.\n{B}: Passage A enjoys bending the tune, and Passage B says the page leaves choices open.\n{D}: This is Passage B's worry. The author of Passage A doesn't raise it.\nTip: Most wrong answers on \"both authors\" questions are true for just one of them. Point to a line in each passage before you choose.",
        },
        {
          key: "r4-08", topic: "Inferences", skill: "Comparing Passages", category: "Integration of Knowledge and Ideas", qtype: "Humanities (Paired Passages)", difficulty: "hard",
          question: "How would the author of Passage B most likely respond to Passage A's description of players who \"go silent when the lights fail\"?",
          choices: [
            "By arguing that such players are better musicians than those who learn by ear",
            "By denying that playing without a page is a useful skill",
            "By claiming that written music tells a player everything needed",
            "By granting the point but noting that a page can outlast any player",
          ],
          answer: "D",
          explanation: "1. Find what Passage B says about playing by ear: \"I admire musicians who learn by ear.\" So the author would accept part of the point.\n2. Find the \"but\": a tune passed only from hand to hand \"is always one generation from being lost.\"\n3. Put them together: a fair point, but writing keeps tunes alive after the players are gone.\nAnswer: {D}, By granting the point but noting that a page can outlast any player.\nWhy the others are wrong:\n{A}: The author of Passage B admires musicians who learn by ear.\n{B}: The author has \"tried to become\" that kind of player, so it must seem useful.\n{C}: Passage B says that \"much is left out.\"\nTip: To predict how an author would respond, find what the author says on the same subject. Look closely at sentences with \"but.\"",
        },
        {
          key: "r4-09", topic: "Supporting Details", skill: "Comparing Passages", category: "Integration of Knowledge and Ideas", qtype: "Humanities (Paired Passages)", difficulty: "medium",
          question: "Which of the following best describes a difference between the two narrators' early experiences with music?",
          choices: [
            "Passage A's narrator learned from someone in the room, while Passage B's learned from strangers through a book.",
            "Passage A's narrator learned quickly, while Passage B's needed a whole evening for a single line.",
            "Passage A's narrator disliked the lessons, while Passage B's narrator enjoyed them.",
            "Passage A's narrator learned to read music first, while Passage B's learned by ear first.",
          ],
          answer: "A",
          explanation: "1. Passage A: the uncle sits in the garage and plays each phrase himself.\n2. Passage B: the songs came from a book by people \"who had died long before my grandparents were born.\"\n3. So one had a living teacher, and the other had only the page.\nAnswer: {A}, Passage A's narrator learned from someone in the room, while Passage B's learned from strangers through a book.\nWhy the others are wrong:\n{B}: It was Passage A's narrator who could need a whole evening for eight bars.\n{C}: Passage A's narrator remembers the lessons warmly.\n{D}: This is backward. Passage A's narrator learned by ear first.\nTip: Check both halves of a comparison. If either half is wrong, the whole choice is wrong.",
        },
      ],
    },
    {
      key: "r4b",
      title: "Literary Narrative: The Third Step",
      body: `For seven weeks Nadia had known every word of a part that wasn't hers. She knew it on the bus and in the shower. She knew it so well that during rehearsals, sitting in the third row with the script closed on her knees, she had to press her lips together to keep from getting to the lines before Corinne did.

Corinne was good. That was the trouble. If she had been careless, or late, or cruel, Nadia could have hoped for something without feeling like a thief.

On Thursday, an hour before the first performance, Mr. Abara came down the hall quickly but stiffly, the way adults walk when they don't want to be seen running. "Corinne has no voice," he said. "None. Can you—"

"Yes," said Nadia, before the question was finished, and then wished she had let him finish it.

The costume was pinned in two places. Someone handed her a cup of water, and someone else took it away. In the wings stood Corinne, wrapped in a gray scarf, holding a small notebook. She couldn't speak, so she had written something, and she turned the page toward the light. "The third step creaks. Skip it in the quiet scene."

Nadia read it twice. She'd had seven weeks of the words, and no one had told her about the step.

Corinne took the notebook back and wrote again. "Also, you'll want to hurry the letter speech. Everybody does. Don't."

"Were you ever nervous?" Nadia whispered.

Corinne considered this. Then she underlined "Everybody."

The house lights went down. Nadia walked out into the heat of the stage, and the first line came, and the second, just as they had come on the bus. In the quiet scene she skipped the third step. When she reached the letter speech, she could feel the words crowding up behind her teeth, seven weeks of them, all wanting to go at once. She looked, for only a moment, into the wings. A gray scarf. A hand, held flat, lowering slowly through the air.

Nadia took a breath and gave the first sentence all the time it asked for.`,
      questions: [
        {
          key: "r4-10", topic: "Main Ideas", skill: "Central Idea", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "medium",
          question: "The passage is best described as the story of:",
          choices: [
            "an actor who loses a role because she did not prepare for it.",
            "an understudy who gets her chance and is helped by the actor she replaces.",
            "a director who must choose between two equally talented students.",
            "two rivals who learn to forgive each other after an argument.",
          ],
          answer: "B",
          explanation: "1. Beginning: Nadia knows a part that belongs to Corinne.\n2. Middle: Corinne loses her voice and Nadia steps in.\n3. End: Corinne's notes and her signal from the wings help Nadia do it well.\nAnswer: {B}, an understudy who gets her chance and is helped by the actor she replaces.\nWhy the others are wrong:\n{A}: Corinne loses her voice. Nothing suggests that she was unprepared.\n{C}: Mr. Abara makes no choice. Corinne simply can't speak.\n{D}: There is no argument, and Corinne is never unkind.\nTip: Sum up the beginning, middle and end in one sentence before you read the choices.",
        },
        {
          key: "r4-11", topic: "Inferences", skill: "Character Motivation", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "hard",
          question: "The statement that Nadia could not hope for something \"without feeling like a thief\" suggests that Nadia:",
          choices: [
            "had secretly taken a copy of the script from Corinne.",
            "believed that Corinne had been given the part unfairly.",
            "worried that Mr. Abara would blame her for the change.",
            "felt it was wrong to want a part that Corinne had earned.",
          ],
          answer: "D",
          explanation: "1. Read the lines before: \"Corinne was good. That was the trouble.\"\n2. If Corinne had been \"careless, or late, or cruel,\" Nadia could have wanted the part without guilt.\n3. Because Corinne deserves the part, wanting it feels like wanting to take what belongs to her.\nAnswer: {D}, felt it was wrong to want a part that Corinne had earned.\nWhy the others are wrong:\n{A}: This takes \"thief\" literally. Nothing was stolen.\n{B}: The passage says the reverse: \"Corinne was good. That was the trouble.\"\n{C}: At this point no change has happened, and she isn't thinking of him.\nTip: \"Like a thief\" is a comparison about a feeling. Ask what the character would be taking, and from whom.",
        },
        {
          key: "r4-12", topic: "Author's Purpose", skill: "Function of Details", category: "Craft and Structure", qtype: "Literary Narrative", difficulty: "medium",
          question: "The description of how Mr. Abara walks down the hall mainly serves to show that he is:",
          choices: [
            "alarmed but trying not to let others see it.",
            "annoyed with Nadia for sitting too far from the stage.",
            "unsure of which hallway leads to the dressing rooms.",
            "excited to tell Nadia that she has won the part.",
          ],
          answer: "A",
          explanation: "1. He walks \"quickly but stiffly,\" so he is in a hurry.\n2. \"The way adults walk when they don't want to be seen running\" tells you that he is hiding the hurry.\nAnswer: {A}, alarmed but trying not to let others see it.\nWhy the others are wrong:\n{B}: Nothing shows that he is annoyed with her. He has come to ask for her help.\n{C}: He is moving quickly toward Nadia, not wandering.\n{D}: His news is a problem, and he gives it in short, worried pieces.\nTip: Descriptions of movement often show a feeling. Name what the body does, then ask why someone would move that way.",
        },
        {
          key: "r4-13", topic: "Supporting Details", skill: "Locating Details", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "easy",
          question: "Corinne's first written message warns Nadia about:",
          choices: [
            "a line that is easy to forget.",
            "a costume that does not fit well.",
            "a part of the set that makes noise.",
            "a light that shines in the actor's eyes.",
          ],
          answer: "C",
          explanation: "1. Find the first note: \"The third step creaks. Skip it in the quiet scene.\"\n2. A step that creaks is part of the set that makes noise.\nAnswer: {C}, a part of the set that makes noise.\nWhy the others are wrong:\n{A}: She never mentions a forgotten line. Nadia knows every word.\n{B}: The costume was pinned, but the note isn't about that.\n{D}: She turns the page toward the light, but the note isn't about lighting.\nTip: Check the order when a question says \"first.\" The advice about the speech is in the second note.",
        },
        {
          key: "r4-14", topic: "Inferences", skill: "Interpreting Statements", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "hard",
          question: "The sentence \"She'd had seven weeks of the words, and no one had told her about the step\" mainly suggests that Nadia:",
          choices: [
            "is angry that Corinne kept a secret from her.",
            "sees that knowing the lines is not the same as knowing the part.",
            "doubts that she can remember every line of the play.",
            "wishes she had spent more of the seven weeks practicing.",
          ],
          answer: "B",
          explanation: "1. The sentence sets two things side by side: \"the words,\" which she has, and \"the step,\" which she never heard about.\n2. The step is something you learn only by performing on that stage.\n3. So Nadia sees a gap between memorizing a role and playing it.\nAnswer: {B}, sees that knowing the lines is not the same as knowing the part.\nWhy the others are wrong:\n{A}: Corinne is the one who tells her. Nothing suggests anger.\n{C}: The lines come easily, \"just as they had come on the bus.\"\n{D}: She practiced all the time. What she lacked was time on the stage itself.\nTip: When a sentence joins two facts with \"and,\" ask what the contrast between them shows.",
        },
        {
          key: "r4-15", topic: "Inferences", skill: "Interpreting Dialogue", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "medium",
          question: "By underlining the word \"Everybody,\" Corinne most likely means to tell Nadia that:",
          choices: [
            "all of the other actors know about the third step.",
            "everyone in the audience will be watching her closely.",
            "everybody in the cast had hoped to play the part.",
            "she had been nervous too, just as other people are.",
          ],
          answer: "D",
          explanation: "1. Read the question she is answering: \"Were you ever nervous?\"\n2. She can't speak, so she points to a word she has already written: \"Everybody.\"\n3. As an answer, it means \"yes, everybody is, and that includes me.\"\nAnswer: {D}, she had been nervous too, just as other people are.\nWhy the others are wrong:\n{A}: The word comes from the note about the speech, and it answers a question about being nervous.\n{B}: That would add pressure, and Corinne is trying to help.\n{C}: Nothing in the passage says this.\nTip: When a character answers without speaking, put the question and the gesture together as if they were a conversation.",
        },
        {
          key: "r4-16", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Literary Narrative", difficulty: "easy",
          question: "As it is used in the passage, the word \"crowding\" most nearly means:",
          choices: [
            "pushing forward together.",
            "gathering to watch.",
            "leaving no empty seats.",
            "standing too close to someone.",
          ],
          answer: "A",
          explanation: "1. The words are \"crowding up behind her teeth ... all wanting to go at once.\"\n2. That is a picture of many things pressing to get out at the same moment.\nAnswer: {A}, pushing forward together.\nWhy the others are wrong:\n{B}: People can crowd around to watch, but these are words, not people.\n{C}: This is a meaning for a theater, and the sentence is about her speech.\n{D}: This is what a person might do, not words in someone's mouth.\nTip: The rest of the sentence usually defines the word for you. Here, \"all wanting to go at once\" is the clue.",
        },
        {
          key: "r4-17", topic: "Inferences", skill: "Interpreting Details", category: "Key Ideas and Details", qtype: "Literary Narrative", difficulty: "medium",
          question: "The hand \"lowering slowly through the air\" most likely belongs to:",
          choices: [
            "Mr. Abara, who is telling the crew to dim the lights.",
            "Mr. Abara, who is telling Nadia to come off the stage.",
            "Corinne, who is reminding Nadia to slow down.",
            "Corinne, who is showing Nadia where the third step is.",
          ],
          answer: "C",
          explanation: "1. \"A gray scarf\" comes just before the hand, and Corinne was \"wrapped in a gray scarf.\"\n2. Nadia has reached the letter speech, the one Corinne told her not to hurry.\n3. A flat hand moving slowly downward means \"take it easy,\" and Nadia then takes a breath.\nAnswer: {C}, Corinne, who is reminding Nadia to slow down.\nWhy the others are wrong:\n{A}: The lights went down earlier, and Mr. Abara isn't mentioned here.\n{B}: The gray scarf shows that it's Corinne, and Nadia keeps going.\n{D}: The quiet scene with the step is already over. This is the letter speech.\nTip: Small objects such as the scarf are clues. If a detail appears twice, connect the two places.",
        },
      ],
    },
    {
      key: "r4c",
      title: "Natural Science: Two Lives in One Crust",
      body: `On a granite boulder, a lichen looks like a splash of old paint. Scrape at it, and it might seem to be a small, stubborn plant. It isn't a plant at all. A lichen is a partnership. Most of its body is a fungus, and living among the fungal threads are algae, or bacteria that can use sunlight. The fungus gives shelter and holds water. Its partners make sugar from light and air, and the fungus feeds on some of it.

When the Swiss botanist Simon Schwendener proposed this in the 1860s, many experts on lichens were appalled. They had spent careers naming lichens as single organisms, and he was telling them that each was two. He did not help his case by describing the fungus as a master and the algae as its captives. Yet the microscope was on his side, and in time the double nature of lichens was widely accepted.

Whether the arrangement is a friendship is still argued. The algae in many lichens can live alone, while the fungus is rarely found without a partner, which suggests that the fungus has more to gain. On the other hand, algae inside a lichen can survive on bare rock, in deserts and on mountaintops, where few algae could last in the open. In 2016, researchers complicated the picture further by reporting that some lichens also contain yeasts, a second kind of fungus. The tidy sum of one plus one may have been too simple.

Lichens are useful to people precisely because they are slow. Some spread by only a millimeter or less each year, a rate that can be worked out by measuring them on surfaces of known age, such as gravestones. A scientist who knows the local rate can then measure the largest lichen on a heap of boulders and estimate how long ago a glacier left the heap behind.

They are also useful because they are exposed. With no roots, a lichen takes what it needs from rain and air, and it can't refuse what comes along with it. In the smoky cities of the nineteenth and twentieth centuries, many lichens vanished from walls and tree trunks. Where the air has since been cleaned, some have crept back. No one invited them, and no one had to install an instrument. The bark itself keeps the record.`,
      questions: [
        {
          key: "r4-18", topic: "Main Ideas", skill: "Central Idea", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "medium",
          question: "Which of the following best states the main idea of the passage?",
          choices: [
            "Lichens are harmful to the trees and rocks on which they grow.",
            "Scientists now agree on exactly how the partners in a lichen benefit.",
            "Lichens grow so slowly that they are difficult for scientists to study.",
            "Lichens are partnerships whose way of living makes them useful to science.",
          ],
          answer: "D",
          explanation: "1. The first three paragraphs explain what a lichen is: a partnership.\n2. The last two explain how people use lichens: to date boulders and to track air quality.\n3. The main idea must cover both halves.\nAnswer: {D}, Lichens are partnerships whose way of living makes them useful to science.\nWhy the others are wrong:\n{A}: The passage never says that lichens do harm.\n{B}: The passage says this \"is still argued.\"\n{C}: Their slowness is what makes them useful for dating rocks.\nTip: If a passage has two halves, the right answer mentions both. A choice that covers one half is too narrow.",
        },
        {
          key: "r4-19", topic: "Supporting Details", skill: "Locating Details", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "easy",
          question: "According to the passage, what does the fungus provide in a lichen?",
          choices: [
            "Sugar made from sunlight",
            "Shelter and a supply of water",
            "Roots that hold it to the rock",
            "Protection from polluted air",
          ],
          answer: "B",
          explanation: "1. Go to the first paragraph, where the partners' jobs are listed.\n2. \"The fungus gives shelter and holds water.\"\nAnswer: {B}, Shelter and a supply of water.\nWhy the others are wrong:\n{A}: The algae or bacteria make the sugar.\n{C}: The passage says a lichen has no roots.\n{D}: Lichens can't refuse what comes in the air, so nothing protects them.\nTip: When two partners each have a job, wrong answers often give you the other partner's job.",
        },
        {
          key: "r4-20", topic: "Inferences", skill: "Cause and Effect", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "medium",
          question: "The passage suggests that experts were \"appalled\" by Schwendener's idea mainly because it:",
          choices: [
            "was proposed by someone who had not used a microscope.",
            "showed that lichens were less common than they had believed.",
            "challenged the way they had long classified lichens.",
            "was based on lichens that grew only in Switzerland.",
          ],
          answer: "C",
          explanation: "1. The reason is in the next sentence: \"They had spent careers naming lichens as single organisms.\"\n2. He said that each one was really two. That would mean their life's work rested on a mistake.\nAnswer: {C}, challenged the way they had long classified lichens.\nWhy the others are wrong:\n{A}: \"The microscope was on his side.\"\n{B}: Nothing in the passage is about how common lichens are.\n{D}: He was Swiss, but the passage doesn't say where his lichens grew.\nTip: After a strong word like \"appalled,\" read the next sentence. Authors usually explain a strong reaction right away.",
        },
        {
          key: "r4-21", topic: "Author's Purpose", skill: "Author's Tone", category: "Craft and Structure", qtype: "Natural Science", difficulty: "hard",
          question: "The author's comment that Schwendener \"did not help his case\" suggests that the author believes the comparison to a master and captives:",
          choices: [
            "made a sound idea harder for others to accept.",
            "proved that his main idea was mistaken.",
            "was the first accurate description of a lichen.",
            "was copied from the experts who opposed him.",
          ],
          answer: "A",
          explanation: "1. \"Help his case\" means to make people more likely to agree. \"Did not help\" means the wording worked against him.\n2. The next sentence begins with \"Yet\" and says the evidence supported him.\n3. So the author thinks the idea was right but the comparison was a poor way to win people over.\nAnswer: {A}, made a sound idea harder for others to accept.\nWhy the others are wrong:\n{B}: The next sentence says his idea was widely accepted.\n{C}: The author criticizes the wording and doesn't praise it.\n{D}: The passage says that the description was his own.\nTip: Separate the idea from the way it was presented. An author can support one and criticize the other.",
        },
        {
          key: "r4-22", topic: "Author's Purpose", skill: "Function of Details", category: "Craft and Structure", qtype: "Natural Science", difficulty: "medium",
          question: "The author mentions the 2016 report about yeasts mainly to:",
          choices: [
            "argue that lichens should be classified as yeasts.",
            "prove that the algae gain more than the fungus does.",
            "show that Schwendener had never seen a real lichen.",
            "show that the understanding of lichens is still changing.",
          ],
          answer: "D",
          explanation: "1. The report \"complicated the picture further,\" so it added something new.\n2. The paragraph ends: \"The tidy sum of one plus one may have been too simple.\" What people thought they knew may need changing.\nAnswer: {D}, show that the understanding of lichens is still changing.\nWhy the others are wrong:\n{A}: Yeasts were reported in some lichens. No one says that lichens are yeasts.\n{B}: The yeast report isn't about who gains more.\n{C}: Nothing suggests this, and his main idea still stands.\nTip: To find why a detail is there, read the sentence that comments on it, which is often the last one in the paragraph.",
        },
        {
          key: "r4-23", topic: "Supporting Details", skill: "Sequence", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "medium",
          question: "According to the passage, to estimate when a glacier left a heap of boulders, a scientist needs to know the size of the largest lichen on it and:",
          choices: [
            "the number of different lichens on the heap.",
            "the rate at which lichens grow in that area.",
            "the kind of rock from which the boulders formed.",
            "the amount of rain that falls there each year.",
          ],
          answer: "B",
          explanation: "1. Find the sentence about boulders: \"A scientist who knows the local rate can then measure the largest lichen.\"\n2. Size divided by the growth rate gives the time, so the rate is the other piece needed.\nAnswer: {B}, the rate at which lichens grow in that area.\nWhy the others are wrong:\n{A}: The method uses the size of the largest lichen, not how many kinds there are.\n{C}: The passage doesn't mention rock type as part of the method.\n{D}: Rain matters to lichens, but it isn't part of the method described.\nTip: Turn the method into a formula: size ÷ growth per year = years. Then see which part is missing.",
        },
        {
          key: "r4-24", topic: "Vocabulary in Context", skill: "Word Meaning", category: "Craft and Structure", qtype: "Natural Science", difficulty: "medium",
          question: "As it is used in the last paragraph, the word \"exposed\" most nearly means:",
          choices: [
            "revealed to the public.",
            "shown to be dishonest.",
            "open to what is around them.",
            "placed where they are easy to see.",
          ],
          answer: "C",
          explanation: "1. The next sentence explains the word: a lichen \"takes what it needs from rain and air, and it can't refuse what comes along with it.\"\n2. So \"exposed\" means that nothing stands between the lichen and its surroundings.\nAnswer: {C}, open to what is around them.\nWhy the others are wrong:\n{A}: This is the meaning for a secret or a scandal.\n{B}: This is the meaning for a fraud, and it doesn't fit a living thing.\n{D}: Many lichens can be seen, but the paragraph is about what they absorb.\nTip: Common words with several meanings are the ones the ACT likes to test. Let the next sentence define the word.",
        },
        {
          key: "r4-25", topic: "Inferences", skill: "Interpreting Statements", category: "Key Ideas and Details", qtype: "Natural Science", difficulty: "hard",
          question: "The statement \"The bark itself keeps the record\" most nearly means that:",
          choices: [
            "the age of a tree can be read from its bark.",
            "scientists carve their measurements into tree trunks.",
            "pollution leaves a dark stain on bark that never fades.",
            "the lichens growing on trees show how clean the air has been.",
          ],
          answer: "D",
          explanation: "1. Follow the paragraph: lichens vanished where the air was smoky and crept back where it was cleaned.\n2. So looking at a tree trunk tells you about the air: lichens mean cleaner air, and missing lichens suggest dirtier air.\n3. The \"record\" is the lichens themselves, with no instrument needed.\nAnswer: {D}, the lichens growing on trees show how clean the air has been.\nWhy the others are wrong:\n{A}: This mixes up bark with tree rings, and the paragraph is about air.\n{B}: This takes \"record\" literally. The author says no one had to do anything.\n{C}: The passage doesn't mention stains. The clue is whether lichens grow there.\nTip: Rewrite a figurative sentence in plain words, using the facts from the same paragraph.",
        },
      ],
    },
  ],
};
