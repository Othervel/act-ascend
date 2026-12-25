import type { Pack, PackQuestion } from "./types";

// Original passages, data and questions written for ACT Ascend in the style of the ACT Science section.
// The data are illustrative: realistic, internally consistent and made up for practice.
const IOD = "Interpretation of Data";
const SIN = "Scientific Investigation";
const EMI = "Evaluation of Models, Inferences and Experimental Results";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceScience1: Pack = {
  id: "practice-science-1",
  title: "Science practice set 1",
  subject: "science",
  description: "Seven passages (graphs, tables, experiments and a scientists' debate) and 50 questions.",
  passages: [
    {
      key: "s1",
      title: "Passage I: Light Color and Plant Growth",
      figure: "science/s1-light.svg",
      body: `Plants use pigments, mainly chlorophyll, to absorb light for photosynthesis. Chlorophyll absorbs red and blue light strongly and reflects most green light, which is why leaves look green.

A class grew bean seedlings under four colors of light. Each group had 10 seedlings planted in the same type of soil, in identical pots, and watered with 20 mL of water each day. The lamps in every group gave the same light intensity for 12 hours a day, and all groups were kept at 24°C. Only the color of the light differed.

After 14 days, the students measured the height of every seedling and calculated the average height for each group (Figure 1). They also recorded the average number of days it took each group to grow its first true leaf (Table 1).

All data are illustrative.`,
      questions: withType("Data Representation", [
        {
          key: "s1-01", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 1, which light color produced the tallest seedlings after 14 days?",
          choices: ["White", "Red", "Blue", "Green"], answer: "A",
          explanation: "1. Find the tallest bar in Figure 1.\n2. Compare the bar heights: White 20 cm, Red 18 cm, Blue 14 cm, Green 8 cm.\nAnswer: {A}, White.\nWhy the others are wrong:\n{B}: Red reaches 18 cm, just short of White's 20 cm.\n{C}: Blue reaches only 14 cm.\n{D}: Green is the shortest bar, at 8 cm.\nTip: When two bars are close, trace each top across to the axis before deciding.",
        },
        {
          key: "s1-02", topic: "Data Interpretation", skill: "Reading Tables", category: IOD, difficulty: "easy",
          question: "Based on Figure 1 and Table 1, the group with the shortest average height also:",
          choices: [
            "grew its first true leaf the fastest.",
            "received the most water.",
            "was kept at the highest temperature.",
            "took the longest to grow its first true leaf.",
          ],
          answer: "D",
          explanation: "1. In Figure 1, find the shortest group: Green, at 8 cm.\n2. In Table 1, find Green's days to first true leaf: 7, the most of any group.\nAnswer: {D}, it took the longest to grow its first true leaf.\nWhy the others are wrong:\n{A}: Green took 7 days, the slowest, while Blue and White took only 4.\n{B}: Every group got the same 20 mL of water each day.\n{C}: Every group was kept at 24°C.\nTip: Some questions need two sources; find the group in one, then look it up in the other.",
        },
        {
          key: "s1-03", topic: "Data Interpretation", skill: "Calculations", category: IOD, difficulty: "easy",
          question: "According to Figure 1, how much taller, on average, were the seedlings grown under red light than those grown under green light?",
          choices: ["10 cm", "14 cm", "18 cm", "26 cm"], answer: "A",
          explanation: "1. Read both bars from Figure 1: Red is 18 cm and Green is 8 cm.\n2. \"How much taller\" means subtract: $18 - 8 = 10$ cm.\nAnswer: {A}, 10 cm.\nWhy the others are wrong:\n{B}: 14 cm is the Blue bar's height, not a difference.\n{C}: 18 cm is the Red bar's height alone.\n{D}: 26 cm comes from adding the two heights instead of subtracting.\nTip: \"How much more\" or \"how much taller\" always means subtract.",
        },
        {
          key: "s1-04", topic: "Research Summaries", skill: "Controlled Variables", category: SIN, difficulty: "easy",
          question: "Which of the following was held constant for all four groups?",
          choices: ["Light color", "Average seedling height", "Light intensity", "Days to first true leaf"], answer: "C",
          explanation: "1. Look for what the passage says was the same in every group: soil, pots, 20 mL of water, light intensity, 12 hours of light and 24°C.\n2. Of the choices, only light intensity appears on that list (\"the same light intensity\").\nAnswer: {C}, light intensity.\nWhy the others are wrong:\n{A}: Light color is the one factor that was changed on purpose.\n{B}: Average height was measured, and it differed between groups.\n{D}: Days to first true leaf was measured, and it differed between groups.\nTip: A constant is set by the experimenter before the trials; anything measured afterward is a result.",
        },
        {
          key: "s1-05", topic: "Research Summaries", skill: "Independent Variable", category: SIN, difficulty: "easy",
          question: "In this experiment, the independent variable was:",
          choices: ["the color of the light.", "the type of soil.", "the average height.", "the amount of water."], answer: "A",
          explanation: "1. The independent variable is the one the experimenters change on purpose.\n2. The passage says it directly: \"Only the color of the light differed.\"\nAnswer: {A}, the color of the light.\nWhy the others are wrong:\n{B}: All groups used the same type of soil.\n{C}: Average height is the dependent variable, the result being measured.\n{D}: Every group received the same 20 mL of water each day.\nTip: Look for \"only ___ differed\" or \"varied ___\"; that blank is the independent variable.",
        },
        {
          key: "s1-06", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: EMI, difficulty: "medium",
          question: "A student hypothesized that seedlings grow more slowly under light that chlorophyll absorbs poorly. Do the results support this hypothesis?",
          choices: [
            "No, because the seedlings under red light were shorter than those under blue light.",
            "No, because the seedlings under green light grew the most.",
            "Yes, because the seedlings under blue light grew the most.",
            "Yes, because the seedlings under green light, which chlorophyll mostly reflects, were the shortest.",
          ],
          answer: "D",
          explanation: "1. From the passage, chlorophyll absorbs red and blue light well and reflects most green light, so green is the poorly absorbed color.\n2. The hypothesis predicts the green group should grow most slowly.\n3. Check the data: Green was the shortest (8 cm) and slowest to leaf (7 days), so the hypothesis is supported.\nAnswer: {D}, yes, because the green-light seedlings were the shortest.\nWhy the others are wrong:\n{A}: Red seedlings (18 cm) were taller than Blue (14 cm), so the reason is false.\n{B}: Green-light seedlings grew the least, not the most.\n{C}: White grew the most (20 cm), not Blue (14 cm).\nTip: For Yes/No hypothesis questions, check that the reason given is actually true in the data.",
        },
        {
          key: "s1-07", topic: "Scientific Reasoning", skill: "Predictions", category: EMI, difficulty: "medium",
          question: "Suppose a fifth group had been grown under yellow-green light, which is mostly green light with a little red. Based on the results, its average height after 14 days would most likely have been:",
          choices: ["less than 8 cm.", "between 8 cm and 18 cm.", "between 18 cm and 20 cm.", "greater than 20 cm."], answer: "B",
          explanation: "1. Yellow-green light is mostly green, so growth should be close to the green group's 8 cm.\n2. The small amount of red light should help a little, pushing it above 8 cm.\n3. It should still stay well below the red group's 18 cm, since there is only a little red.\nAnswer: {B}, between 8 cm and 18 cm.\nWhy the others are wrong:\n{A}: Adding some red light should not make growth worse than pure green.\n{C}: Reaching 18-20 cm would require mostly red or white light.\n{D}: Even white light reached only 20 cm.\nTip: When a new condition is a mix of two tested ones, predict a result between them.",
        },
      ]),
    },
    {
      key: "s2",
      title: "Passage II: Pendulums",
      figure: "science/s2-pendulum.svg",
      body: `A pendulum is a weight (the bob) hanging from a string that swings back and forth. The period of a pendulum is the time it takes to complete one full swing, out and back.

Students carried out three studies to find which factors affect the period. In every trial, they pulled the bob to the side, released it, used a stopwatch to time 10 complete swings and divided that time by 10 to find the period.

Study 1
The students used a 100 g bob and a release angle of 10°. They varied the length of the string (Table 1).

Study 2
The students used a 1.00 m string and a release angle of 10°. They varied the mass of the bob (Table 2).

Study 3
The students used a 1.00 m string and a 100 g bob. They varied the release angle, measured from straight down (Table 3).`,
      questions: withType("Research Summaries", [
        {
          key: "s2-08", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "easy",
          question: "According to Table 1, as the length of the string increased, the period:",
          choices: ["decreased only.", "increased, then decreased.", "increased only.", "stayed the same."], answer: "C",
          explanation: "1. Read Table 1 from top to bottom: lengths 0.25, 0.50, 1.00, 2.00 m.\n2. The periods go 1.00, 1.42, 2.01, 2.84 s, rising every time.\nAnswer: {C}, increased only.\nWhy the others are wrong:\n{A}: The period never goes down.\n{B}: It never falls after rising.\n{D}: It changes from 1.00 s to 2.84 s.\nTip: Check every step of a trend, not just the first and last values.",
        },
        {
          key: "s2-09", topic: "Research Summaries", skill: "Interpreting Results", category: EMI, difficulty: "easy",
          question: "Based on Studies 1–3, which factor had the LEAST effect on the period?",
          choices: ["String length", "Release angle", "Bob mass", "Both string length and bob mass"], answer: "C",
          explanation: "1. Study 1 (length): the period ranges from 1.00 s to 2.84 s, a big change.\n2. Study 3 (angle): the period ranges from 2.00 s to 2.07 s, a small change.\n3. Study 2 (mass): the period stays between 2.00 s and 2.01 s, almost no change.\nAnswer: {C}, bob mass.\nWhy the others are wrong:\n{A}: Length changed the period the most, by nearly 2 seconds.\n{B}: Angle changed it by 0.07 s, more than mass did.\n{D}: Length had a large effect, so it can't share \"least.\"\nTip: Compare the range (largest minus smallest) of the result in each study.",
        },
        {
          key: "s2-10", topic: "Scientific Reasoning", skill: "Predictions", category: EMI, difficulty: "hard",
          question: "In Study 1, when the length was multiplied by 4 (from 0.25 m to 1.00 m), the period roughly doubled. Based on this pattern, a 4.00 m pendulum would have a period closest to:",
          choices: ["2.0 s", "2.8 s", "3.4 s", "4.0 s"], answer: "D",
          explanation: "1. The pattern: multiplying the length by 4 roughly doubles the period.\n2. From 1.00 m to 4.00 m is another multiplication by 4.\n3. So double the 1.00 m period: $2 \\times 2.01 \\approx 4.0$ s.\nAnswer: {D}, about 4.0 s.\nWhy the others are wrong:\n{A}: 2.0 s is the period of the 1.00 m pendulum; a longer one should be slower.\n{B}: 2.8 s is the period of the 2.00 m pendulum.\n{C}: 3.4 s ignores the doubling pattern given in the question.\nTip: When a question hands you a pattern, apply it exactly to the new numbers.",
        },
        {
          key: "s2-11", topic: "Research Summaries", skill: "Experimental Design", category: SIN, difficulty: "easy",
          question: "Which study was designed to test whether the release angle affects the period?",
          choices: ["Study 1", "Study 2", "Study 3", "None of the studies"], answer: "C",
          explanation: "1. Find the study that changes the release angle and keeps everything else fixed.\n2. Study 3 used a 1.00 m string and 100 g bob and \"varied the release angle.\"\nAnswer: {C}, Study 3.\nWhy the others are wrong:\n{A}: Study 1 varied string length.\n{B}: Study 2 varied bob mass.\n{D}: Study 3 tests exactly this.\nTip: The variable a study tests is the one listed after \"varied.\"",
        },
        {
          key: "s2-12", topic: "Research Summaries", skill: "Controlled Variables", category: SIN, difficulty: "medium",
          question: "Why did the students keep the bob mass at 100 g and the release angle at 10° throughout Study 1?",
          choices: [
            "To make the pendulum swing faster",
            "Because heavier bobs cannot be used with short strings",
            "To make the stopwatch measurements unnecessary",
            "So that any change in the period could be linked to the string length alone",
          ],
          answer: "D",
          explanation: "1. Study 1 is meant to test string length.\n2. If mass or angle also changed, you couldn't tell which one caused a change in the period.\n3. Holding them fixed makes length the only possible cause.\nAnswer: {D}, so any change in the period could be linked to string length alone.\nWhy the others are wrong:\n{A}: Keeping values constant isn't meant to change the speed of the swing.\n{B}: Nothing says heavier bobs don't work on short strings.\n{C}: The students still timed every trial.\nTip: Controlled variables exist so only one thing changes at a time.",
        },
        {
          key: "s2-13", topic: "Scientific Reasoning", skill: "Interpolation", category: EMI, difficulty: "medium",
          question: "Based on Table 3, if the bob had been released at an angle of 30°, the period would most likely have been closest to:",
          choices: ["2.01 s", "2.04 s", "2.07 s", "2.10 s"], answer: "B",
          explanation: "1. 30° falls between two tested angles in Table 3: 20° (2.02 s) and 40° (2.07 s).\n2. So the period should fall between 2.02 s and 2.07 s.\n3. Only 2.04 s is in that range.\nAnswer: {B}, 2.04 s.\nWhy the others are wrong:\n{A}: 2.01 s is the 10° value, too low for 30°.\n{C}: 2.07 s is the 40° value; 30° should be smaller.\n{D}: 2.10 s is higher than even the 40° value.\nTip: For interpolation, find the two neighbors and pick the answer between them.",
        },
        {
          key: "s2-14", topic: "Research Summaries", skill: "Methods", category: SIN, difficulty: "medium",
          question: "The students timed 10 swings and divided by 10 instead of timing a single swing. The most likely reason is that this method:",
          choices: [
            "reduces the effect of small errors in starting and stopping the stopwatch.",
            "makes the pendulum swing more evenly.",
            "changes the period of the pendulum.",
            "removes the need to measure the string length.",
          ],
          answer: "A",
          explanation: "1. Starting and stopping a stopwatch by hand adds a small error each time, such as 0.2 s.\n2. Timing 10 swings and dividing by 10 spreads that error out, so each period is off by only about 0.02 s.\nAnswer: {A}, it reduces the effect of small stopwatch errors.\nWhy the others are wrong:\n{B}: How you time the swings doesn't change how the pendulum swings.\n{C}: The pendulum's period doesn't depend on the timing method.\n{D}: The length still has to be measured, since it's a variable in Study 1.\nTip: Repeating and averaging measurements is the classic way to reduce random error.",
        },
      ]),
    },
    {
      key: "s3",
      title: "Passage III: Solubility",
      figure: "science/s3-solubility.svg",
      body: `The solubility of a substance is the greatest mass of it that will dissolve in a given amount of water at a given temperature. A solution holding exactly that much dissolved substance is called saturated. If a saturated solution is cooled and the solubility drops, the extra substance comes out of the solution as solid crystals.

Figure 1 shows how the solubility of three salts (potassium nitrate, KNO₃; potassium chloride, KCl; and sodium chloride, NaCl) changes with temperature. Solubility is given in grams of salt per 100 g of water.`,
      questions: withType("Data Representation", [
        {
          key: "s3-15", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 1, at 60°C, which salt is the most soluble?",
          choices: ["KNO₃", "KCl", "NaCl", "All three are equally soluble."], answer: "A",
          explanation: "1. Find 60°C on the horizontal axis and go straight up.\n2. Read each curve there: KNO₃ is about 110 g, KCl about 46 g and NaCl about 37 g.\nAnswer: {A}, KNO₃.\nWhy the others are wrong:\n{B}: KCl is only about 46 g at 60°C.\n{C}: NaCl is the lowest, about 37 g.\n{D}: The three curves are far apart at 60°C.\nTip: Use a straight edge or your pencil to line up the temperature with each curve.",
        },
        {
          key: "s3-16", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "easy",
          question: "Based on Figure 1, the solubility of which salt changes the LEAST between 0°C and 100°C?",
          choices: ["KNO₃", "KCl", "NaCl", "KNO₃ and KCl change equally."], answer: "C",
          explanation: "1. Compare each curve's change from 0°C to 100°C.\n2. NaCl rises only from about 36 g to 40 g (nearly flat); KCl rises about 28 g, and KNO₃ rises over 200 g.\nAnswer: {C}, NaCl.\nWhy the others are wrong:\n{A}: KNO₃ changes the most, by over 200 g.\n{B}: KCl rises from about 28 g to 56 g, more than NaCl.\n{D}: KNO₃ changes far more than KCl.\nTip: The flattest line on a graph has the smallest change.",
        },
        {
          key: "s3-17", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "medium",
          question: "According to Figure 1, KNO₃ and NaCl have the same solubility at a temperature closest to:",
          choices: ["0°C", "22°C", "50°C", "80°C"], answer: "B",
          explanation: "1. Equal solubility means the two curves cross.\n2. NaCl stays near 36 g; the KNO₃ curve climbs past 36 g a little above 20°C.\nAnswer: {B}, about 22°C.\nWhy the others are wrong:\n{A}: At 0°C KNO₃ is about 13 g, well below NaCl's 36 g.\n{C}: At 50°C KNO₃ is far above NaCl.\n{D}: At 80°C KNO₃ is far above NaCl.\nTip: \"Same value\" on a line graph means \"where the lines cross.\"",
        },
        {
          key: "s3-18", topic: "Scientific Reasoning", skill: "Applying Data", category: EMI, difficulty: "medium",
          question: "A student adds 50 g of KNO₃ to 100 g of water at 40°C and stirs until no more dissolves. According to Figure 1, how many grams of KNO₃ will remain undissolved?",
          choices: ["0 g", "14 g", "36 g", "50 g"], answer: "A",
          explanation: "1. At 40°C, Figure 1 shows about 64 g of KNO₃ can dissolve in 100 g of water.\n2. The student adds only 50 g, which is less than 64 g.\n3. So all of it dissolves and nothing is left over.\nAnswer: {A}, 0 g.\nWhy the others are wrong:\n{B}: 14 g is $64 - 50$, the extra room left, not undissolved solid.\n{C}: 36 g is NaCl's solubility, not KNO₃'s.\n{D}: 50 g would mean none dissolved.\nTip: Compare the amount added with the solubility; only the excess stays solid.",
        },
        {
          key: "s3-19", topic: "Scientific Reasoning", skill: "Calculations", category: EMI, difficulty: "medium",
          question: "According to Figure 1, about how many grams of KCl can dissolve in 200 g of water at 80°C?",
          choices: ["26 g", "51 g", "77 g", "102 g"], answer: "D",
          explanation: "1. At 80°C, about 51 g of KCl dissolves in 100 g of water.\n2. 200 g of water is twice as much, so it dissolves twice as much salt: $2 \\times 51 = 102$ g.\nAnswer: {D}, 102 g.\nWhy the others are wrong:\n{A}: 26 g halves the amount instead of doubling it.\n{B}: 51 g is the amount for only 100 g of water.\n{C}: 77 g multiplies by 1.5, not 2.\nTip: Solubility is \"per 100 g of water,\" so scale it to the amount of water you have.",
        },
        {
          key: "s3-20", topic: "Scientific Reasoning", skill: "Calculations", category: EMI, difficulty: "hard",
          question: "A saturated solution of KNO₃ in 100 g of water at 60°C is cooled to 20°C. Based on Figure 1, about how many grams of KNO₃ crystals will form?",
          choices: ["32 g", "78 g", "110 g", "142 g"], answer: "B",
          explanation: "1. At 60°C, the saturated solution holds about 110 g of KNO₃.\n2. At 20°C, only about 32 g can stay dissolved.\n3. The rest comes out as crystals: $110 - 32 = 78$ g.\nAnswer: {B}, 78 g.\nWhy the others are wrong:\n{A}: 32 g is the amount that stays dissolved, not what crystallizes.\n{C}: 110 g is the total dissolved at 60°C.\n{D}: 142 g adds the two amounts instead of subtracting.\nTip: Crystals that form = amount dissolved before − amount that can stay dissolved after.",
        },
        {
          key: "s3-21", topic: "Scientific Reasoning", skill: "Extrapolation", category: EMI, difficulty: "medium",
          question: "If the trend in Figure 1 continued, the solubility of KCl at 120°C (in water kept liquid under pressure) would be closest to:",
          choices: ["56 g per 100 g water", "61 g per 100 g water", "70 g per 100 g water", "90 g per 100 g water"], answer: "B",
          explanation: "1. Find KCl's rate: it rises about 5 to 6 g for every 20°C, reaching about 56 g at 100°C.\n2. Going from 100°C to 120°C adds another 20°C, so add about 5 g: $56 + 5 = 61$ g.\nAnswer: {B}, about 61 g.\nWhy the others are wrong:\n{A}: 56 g is the 100°C value; the line is still rising.\n{C}: 70 g would need a much steeper rise than the line shows.\n{D}: 90 g ignores the slow, steady rise of KCl.\nTip: To extrapolate, find the step per interval and add one more step.",
        },
      ]),
    },
    {
      key: "s4",
      title: "Passage IV: Enzyme Activity",
      figure: "science/s4-enzyme.svg",
      body: `Catalase is an enzyme found in many living tissues, including potatoes. It speeds up the breakdown of hydrogen peroxide (H₂O₂) into water and oxygen gas (O₂). The faster O₂ is produced, the more active the enzyme is.

In each trial below, students added 1 g of potato extract (containing catalase) to 10 mL of an H₂O₂ solution and collected the O₂ produced in 1 minute.

Experiment 1
The H₂O₂ solution was kept at pH 7, and the trials were run at different temperatures (Figure 1).

Experiment 2
The trials were run at 30°C, and the H₂O₂ solution was adjusted to different pH values (Figure 2).

Experiment 3
The potato extract was boiled for 5 minutes and cooled to 30°C, then added to H₂O₂ at pH 7. No O₂ was collected.

All data are illustrative.`,
      questions: withType("Research Summaries", [
        {
          key: "s4-22", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 1, the most O₂ was produced at which temperature?",
          choices: ["20°C", "30°C", "50°C", "40°C"], answer: "D",
          explanation: "1. Find the highest point on Figure 1.\n2. It is at 40°C, with 30 mL of O₂.\nAnswer: {D}, 40°C.\nWhy the others are wrong:\n{A}: At 20°C, only about 15 mL was produced.\n{B}: At 30°C, 24 mL was produced, less than at 40°C.\n{C}: At 50°C, production had already fallen to 18 mL.\nTip: \"Most\" on a line graph is the peak; check the axis value directly below it.",
        },
        {
          key: "s4-23", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 2, catalase was most active at a pH of:",
          choices: ["5", "7", "9", "11"], answer: "B",
          explanation: "1. The passage says more O₂ means a more active enzyme.\n2. Figure 2 peaks at pH 7, with 24 mL of O₂.\nAnswer: {B}, pH 7.\nWhy the others are wrong:\n{A}: At pH 5, only about 12 mL was produced.\n{C}: At pH 9, only about 16 mL was produced.\n{D}: At pH 11, only about 3 mL was produced.\nTip: Translate the question first: \"most active\" here means \"most O₂.\"",
        },
        {
          key: "s4-24", topic: "Research Summaries", skill: "Experimental Design", category: SIN, difficulty: "medium",
          question: "The main purpose of Experiment 3 was most likely to:",
          choices: [
            "find the best temperature for catalase.",
            "measure how quickly water boils.",
            "test whether pH affects H₂O₂.",
            "show that O₂ production depends on catalase that has not been boiled.",
          ],
          answer: "D",
          explanation: "1. Experiment 3 used the same conditions that normally give 24 mL (30°C, pH 7), except the extract was boiled.\n2. Boiling destroys enzymes, and no O₂ was produced.\n3. So the gas depends on the enzyme being active.\nAnswer: {D}, to show that O₂ production depends on catalase that has not been boiled.\nWhy the others are wrong:\n{A}: The best temperature was found in Experiment 1.\n{B}: The boiling time of water is not measured.\n{C}: pH was the variable in Experiment 2.\nTip: A trial where one thing is removed or destroyed tests whether that thing is necessary.",
        },
        {
          key: "s4-25", topic: "Research Summaries", skill: "Comparing Experiments", category: SIN, difficulty: "medium",
          question: "The trial in Experiment 1 at 30°C was carried out under the same conditions as which trial in Experiment 2?",
          choices: ["The trial at pH 7", "The trial at pH 3", "The trial at pH 9", "The trial at pH 11"], answer: "A",
          explanation: "1. Experiment 1 kept pH at 7, so its 30°C trial was at 30°C and pH 7.\n2. Experiment 2 kept the temperature at 30°C, so its matching trial is pH 7.\n3. Both trials gave 24 mL, which confirms the match.\nAnswer: {A}, the trial at pH 7.\nWhy the others are wrong:\n{B}: Experiment 1 used pH 7, not pH 3.\n{C}: Experiment 1 used pH 7, not pH 9.\n{D}: Experiment 1 used pH 7, not pH 11.\nTip: Identical conditions should give the same result; use the data to check.",
        },
        {
          key: "s4-26", topic: "Scientific Reasoning", skill: "Interpolation", category: EMI, difficulty: "medium",
          question: "Based on Figure 1, if a trial had been run at 45°C and pH 7, the volume of O₂ collected would most likely have been:",
          choices: ["between 4 mL and 18 mL.", "between 18 mL and 30 mL.", "between 30 mL and 35 mL.", "more than 35 mL."], answer: "B",
          explanation: "1. 45°C lies between two tested temperatures: 40°C (30 mL) and 50°C (18 mL).\n2. So the volume should fall between 18 and 30 mL.\nAnswer: {B}, between 18 mL and 30 mL.\nWhy the others are wrong:\n{A}: 4 mL is the 60°C value, too far away.\n{C}: Above 30 mL would be higher than the peak.\n{D}: Nothing on the graph reaches 35 mL.\nTip: On a curve with a peak, values just past the peak fall between the peak and the next point.",
        },
        {
          key: "s4-27", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: EMI, difficulty: "medium",
          question: "A student claimed that catalase activity always increases as temperature increases. Do the results of Experiment 1 support this claim?",
          choices: [
            "Yes, because O₂ production rose from 10°C to 40°C.",
            "Yes, because the most O₂ was produced at 60°C.",
            "No, because O₂ production was the same at every temperature.",
            "No, because O₂ production fell above 40°C.",
          ],
          answer: "D",
          explanation: "1. The claim says \"always increases,\" so a single drop disproves it.\n2. Figure 1 rises to 30 mL at 40°C, then falls to 18 mL at 50°C and 4 mL at 60°C.\nAnswer: {D}, no, because O₂ production fell above 40°C.\nWhy the others are wrong:\n{A}: The rise to 40°C is true, but it doesn't continue, so \"always\" fails.\n{B}: 60°C had the lowest value, about 4 mL.\n{C}: Production changed a lot between temperatures.\nTip: Claims with \"always\" or \"never\" are disproved by a single counterexample.",
        },
        {
          key: "s4-28", topic: "Research Summaries", skill: "Independent Variable", category: SIN, difficulty: "easy",
          question: "In Experiment 2, the independent variable was:",
          choices: ["pH.", "temperature.", "the mass of potato extract.", "the volume of O₂ collected."], answer: "A",
          explanation: "1. The independent variable is what the experimenters changed on purpose.\n2. Experiment 2: \"the H₂O₂ solution was adjusted to different pH values.\"\nAnswer: {A}, pH.\nWhy the others are wrong:\n{B}: Temperature was held at 30°C.\n{C}: Every trial used 1 g of potato extract.\n{D}: The O₂ volume is the dependent variable, the result measured.\nTip: Words like \"adjusted,\" \"varied\" or \"changed\" point to the independent variable.",
        },
        {
          key: "s4-29", topic: "Data Interpretation", skill: "Comparing Data", category: IOD, difficulty: "medium",
          question: "Of the following trials, which produced the LEAST O₂?",
          choices: ["10°C, pH 7", "30°C, pH 5", "50°C, pH 7", "30°C, pH 11"], answer: "D",
          explanation: "1. Read each trial: 10°C at pH 7 gives 8 mL (Figure 1), and 50°C at pH 7 gives 18 mL.\n2. From Figure 2 (30°C), pH 5 gives about 12 mL and pH 11 gives about 3 mL.\n3. The smallest value is 3 mL.\nAnswer: {D}, 30°C, pH 11.\nWhy the others are wrong:\n{A}: 10°C at pH 7 produced about 8 mL.\n{B}: pH 5 at 30°C produced about 12 mL.\n{C}: 50°C at pH 7 produced about 18 mL.\nTip: Read each choice from the right figure, then compare the numbers.",
        },
      ]),
    },
    {
      key: "s5",
      title: "Passage V: The Origin of the Moon",
      body: `Several observations about the Moon must be explained by any theory of how it formed:
1. The Moon's average density is about 3.3 g/cm³, much less than Earth's average density of about 5.5 g/cm³. The Moon has only a small iron core.
2. Rocks brought back from the Moon have almost exactly the same ratios of oxygen isotopes as rocks from Earth's mantle. Rocks from meteorites that formed elsewhere in the solar system usually have different ratios.
3. Moon rocks contain fewer volatile elements (elements that evaporate easily at high temperatures) than Earth rocks do.

Three scientists offer different explanations.

Scientist 1
Early in Earth's history, a planet-sized body about as large as Mars struck Earth at an angle. The collision melted and vaporized much of the outer, rocky layers of both bodies and threw a huge cloud of debris into orbit around Earth. Most of the iron from the impactor sank into Earth's core. The debris, made mostly of rocky mantle material, later came together to form the Moon. The intense heat of the impact drove off volatile elements.

Scientist 2
The Moon formed somewhere else in the solar system as a separate body. Later, it passed close to Earth and was captured by Earth's gravity. The Moon is less dense than Earth because the region where it formed had less iron. Its oxygen isotope ratios happen to resemble Earth's because it formed at a similar distance from the Sun.

Scientist 3
Earth and the Moon formed side by side, at the same time, from the same disk of gas and dust orbiting the young Sun. Because they were built from the same material, the two bodies have matching oxygen isotope ratios. The Moon, being smaller, cooled faster and lost more of its volatile elements to space.`,
      questions: withType("Conflicting Viewpoints", [
        {
          key: "s5-30", topic: "Conflicting Viewpoints", skill: "Identifying Viewpoints", category: EMI, difficulty: "easy",
          question: "Which scientist claims that the Moon formed far from Earth and was later pulled into orbit?",
          choices: ["Scientist 1", "Scientist 2", "Scientist 3", "Both Scientist 1 and Scientist 3"], answer: "B",
          explanation: "1. Look for words about forming elsewhere and being pulled in.\n2. Scientist 2 says the Moon \"formed somewhere else\" and \"was captured by Earth's gravity.\"\nAnswer: {B}, Scientist 2.\nWhy the others are wrong:\n{A}: Scientist 1 says the Moon formed from debris in orbit around Earth.\n{C}: Scientist 3 says the Moon formed side by side with Earth.\n{D}: Neither Scientist 1 nor Scientist 3 describes a capture.\nTip: For \"which scientist\" questions, match key words to each viewpoint.",
        },
        {
          key: "s5-31", topic: "Conflicting Viewpoints", skill: "Comparing Viewpoints", category: EMI, difficulty: "medium",
          question: "Scientists 1 and 3 would most likely agree that:",
          choices: [
            "the material that formed the Moon came together near Earth.",
            "the Moon was captured by Earth's gravity.",
            "a large body struck Earth.",
            "the Moon formed at the same time as Earth, from a separate disk.",
          ],
          answer: "A",
          explanation: "1. Scientist 1: the Moon formed from debris of Earth's and the impactor's outer layers, near Earth.\n2. Scientist 3: the Moon formed from the same disk of material as Earth.\n3. Both say the Moon came together near Earth.\nAnswer: {A}, the material that formed the Moon came together near Earth.\nWhy the others are wrong:\n{B}: Capture is only Scientist 2's idea.\n{C}: Only Scientist 1 describes an impact.\n{D}: Scientist 3 says the same disk, not a separate one, and Scientist 1 says the Moon formed later.\nTip: For \"would agree\" questions, rule out any choice that only one scientist states.",
        },
        {
          key: "s5-32", topic: "Conflicting Viewpoints", skill: "Weaknesses of Viewpoints", category: EMI, difficulty: "hard",
          question: "Observation 1, that the Moon is much less dense than Earth and has only a small iron core, is most difficult to explain using the viewpoint of which scientist?",
          choices: ["Scientist 1", "Scientist 2", "Scientist 3", "None of the scientists"], answer: "C",
          explanation: "1. Observation 1: the Moon has much less iron (lower density) than Earth.\n2. Scientist 1 explains it (rocky debris; the impactor's iron sank into Earth). Scientist 2 explains it (an iron-poor birthplace).\n3. Scientist 3 says both formed from the same material, which predicts similar iron, and gives no explanation for the difference.\nAnswer: {C}, Scientist 3.\nWhy the others are wrong:\n{A}: Scientist 1 directly explains the low iron.\n{B}: Scientist 2 directly explains the low density.\n{D}: Scientist 3's view has trouble with it.\nTip: A viewpoint is weakest on an observation it predicts the opposite of and doesn't address.",
        },
        {
          key: "s5-33", topic: "Conflicting Viewpoints", skill: "Weaknesses of Viewpoints", category: EMI, difficulty: "medium",
          question: "Observation 2 (matching oxygen isotope ratios) is LEAST consistent with the main claim of which scientist?",
          choices: ["Scientist 1", "Scientist 3", "Both Scientist 1 and Scientist 3", "Scientist 2"], answer: "D",
          explanation: "1. Observation 2: Moon rocks match Earth's oxygen isotope ratios, while bodies formed elsewhere usually differ.\n2. Scientist 2 says the Moon formed elsewhere, so a mismatch would be expected.\n3. Scientist 2 must call the match a coincidence, while Scientists 1 and 3 predict it.\nAnswer: {D}, Scientist 2.\nWhy the others are wrong:\n{A}: Scientist 1's Moon comes partly from Earth's material, so a match fits.\n{B}: Scientist 3 says both formed from the same material, so a match fits.\n{C}: Both of those viewpoints predict the match.\nTip: When a scientist has to say \"it just happens to,\" their view is struggling with that evidence.",
        },
        {
          key: "s5-34", topic: "Conflicting Viewpoints", skill: "Understanding Viewpoints", category: EMI, difficulty: "easy",
          question: "According to Scientist 1, the Moon contains relatively little iron because:",
          choices: [
            "the Moon formed in an iron-poor region of the solar system.",
            "the Moon cooled faster than Earth.",
            "the Moon lost its iron to space after it was captured.",
            "the Moon formed mostly from rocky outer-layer debris while the impactor's iron sank into Earth.",
          ],
          answer: "D",
          explanation: "1. Find Scientist 1's explanation: the debris was \"mostly rocky mantle material.\"\n2. Also: \"Most of the iron from the impactor sank into Earth's core.\"\nAnswer: {D}, the Moon formed mostly from rocky debris while the impactor's iron sank into Earth.\nWhy the others are wrong:\n{A}: The iron-poor region is Scientist 2's explanation.\n{B}: Faster cooling is Scientist 3's explanation, and it's about volatile elements, not iron.\n{C}: No scientist says the Moon lost iron to space after capture.\nTip: Keep each scientist's reasons separate; wrong choices often borrow another scientist's idea.",
        },
        {
          key: "s5-35", topic: "Conflicting Viewpoints", skill: "New Evidence", category: EMI, difficulty: "hard",
          question: "Suppose new measurements showed that the Moon formed tens of millions of years AFTER Earth. This finding would most directly weaken the viewpoint of:",
          choices: ["Scientist 1 only.", "Scientist 2 only.", "Scientist 3 only.", "Scientists 1 and 2 only."], answer: "C",
          explanation: "1. The new evidence is about timing: the Moon formed tens of millions of years after Earth.\n2. Scientist 3 says they formed \"at the same time,\" which this contradicts.\n3. Scientist 1's impact happened after Earth existed, so a later Moon fits; Scientist 2 makes no claim about timing.\nAnswer: {C}, Scientist 3 only.\nWhy the others are wrong:\n{A}: Scientist 1's impact happened after Earth had formed, so a later Moon fits.\n{B}: Scientist 2 does not say when the Moon formed.\n{D}: Neither Scientist 1 nor Scientist 2 depends on the Moon forming at the same time.\nTip: Find the exact claim new evidence contradicts, then find which scientist made it.",
        },
        {
          key: "s5-36", topic: "Conflicting Viewpoints", skill: "Shared Assumptions", category: EMI, difficulty: "medium",
          question: "Which of the following statements would all three scientists most likely accept?",
          choices: [
            "The Moon formed from debris thrown off Earth.",
            "The Moon formed at the same time as Earth.",
            "The Moon's isotope ratios match Earth's by coincidence.",
            "The Moon has a lower average density than Earth.",
          ],
          answer: "D",
          explanation: "1. The listed observations are facts every theory has to explain, so all three scientists accept them.\n2. Observation 1 says the Moon is less dense than Earth (3.3 versus 5.5 g/cm³).\nAnswer: {D}, the Moon has a lower average density than Earth.\nWhy the others are wrong:\n{A}: Only Scientist 1 says the Moon formed from debris.\n{B}: Only Scientist 3 says the Moon formed at the same time.\n{C}: Only Scientist 2 calls the match a coincidence.\nTip: The observations section is shared ground; each scientist's own paragraph is not.",
        },
      ]),
    },
    {
      key: "s6",
      title: "Passage VI: The Atmosphere at Altitude",
      figure: "science/s6-altitude.svg",
      body: `Air pressure is caused by the weight of the air above a given point. As a climber or an airplane rises, there is less air overhead, so the pressure drops. In the lowest layer of the atmosphere, the air temperature also generally falls with height.

The temperature at which water boils depends on the air pressure above it. At sea level, where the pressure is about 101.3 kilopascals (kPa), pure water boils at 100°C.

Table 1 gives typical values of air pressure, air temperature and the boiling point of water at different altitudes above sea level.`,
      questions: withType("Data Representation", [
        {
          key: "s6-37", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "easy",
          question: "According to Table 1, as altitude increases from 0 km to 12 km, air pressure:",
          choices: ["decreases only.", "increases only.", "increases, then decreases.", "decreases, then increases."], answer: "A",
          explanation: "1. Read the pressure column from 0 km to 12 km: 101.3, 79.5, 61.6, 47.2, 35.6, 26.5, 19.4 kPa.\n2. Every value is smaller than the one before.\nAnswer: {A}, decreases only.\nWhy the others are wrong:\n{B}: Pressure goes down, not up.\n{C}: It never increases at any step.\n{D}: It never turns back up.\nTip: Scan the whole column; \"only\" means no exceptions.",
        },
        {
          key: "s6-38", topic: "Data Interpretation", skill: "Rates of Change", category: IOD, difficulty: "medium",
          question: "Based on Table 1, between 0 km and 10 km, the air temperature changes by about how much for each kilometer of altitude gained?",
          choices: ["−3°C per km", "−6.5°C per km", "−10°C per km", "−15°C per km"], answer: "B",
          explanation: "1. Read temperatures: 15°C at 0 km and −50°C at 10 km.\n2. Change: $-50 - 15 = -65$°C over 10 km.\n3. Per kilometer: $-65 \\div 10 = -6.5$°C per km.\nAnswer: {B}, −6.5°C per km.\nWhy the others are wrong:\n{A}: −3°C per km would give only −30°C over 10 km.\n{C}: −10°C per km would give −100°C over 10 km.\n{D}: −15°C per km would give −150°C over 10 km.\nTip: Rate = total change ÷ distance; be careful subtracting negative numbers.",
        },
        {
          key: "s6-39", topic: "Scientific Reasoning", skill: "Interpolation", category: EMI, difficulty: "medium",
          question: "Based on Table 1, the boiling point of water at an altitude of 5 km is closest to:",
          choices: ["77°C", "80°C", "83°C", "90°C"], answer: "C",
          explanation: "1. 5 km is halfway between 4 km (87°C) and 6 km (80°C).\n2. Halfway between them: $(87 + 80) \\div 2 = 83.5$, about 83°C.\nAnswer: {C}, about 83°C.\nWhy the others are wrong:\n{A}: 77°C is below the 6 km value, too low.\n{B}: 80°C is the 6 km value.\n{D}: 90°C is above the 4 km value, too high.\nTip: For a midpoint, average the two neighboring values.",
        },
        {
          key: "s6-40", topic: "Data Interpretation", skill: "Calculations", category: IOD, difficulty: "medium",
          question: "According to Table 1, the air pressure at 4 km is about what fraction of the air pressure at sea level?",
          choices: ["$\\frac{1}{2}$", "$\\frac{3}{5}$", "$\\frac{3}{4}$", "$\\frac{4}{5}$"], answer: "B",
          explanation: "1. Read pressures: 61.6 kPa at 4 km and 101.3 kPa at sea level.\n2. Divide: $61.6 \\div 101.3 \\approx 0.61$.\n3. Convert the choices: $\\frac{3}{5} = 0.6$, the closest.\nAnswer: {B}, $\\frac{3}{5}$.\nWhy the others are wrong:\n{A}: $\\frac{1}{2} = 0.5$, too small.\n{C}: $\\frac{3}{4} = 0.75$, too big.\n{D}: $\\frac{4}{5} = 0.8$, too big.\nTip: Turn fractions into decimals to compare them quickly.",
        },
        {
          key: "s6-41", topic: "Scientific Reasoning", skill: "Relationships", category: EMI, difficulty: "easy",
          question: "Based on Table 1, which statement best describes the relationship between air pressure and the boiling point of water?",
          choices: [
            "As air pressure decreases, the boiling point decreases.",
            "As air pressure decreases, the boiling point increases.",
            "The boiling point stays the same as air pressure changes.",
            "The boiling point depends only on air temperature.",
          ],
          answer: "A",
          explanation: "1. Move down Table 1: pressure falls from 101.3 kPa to 19.4 kPa.\n2. At the same time, the boiling point falls from 100°C to 60°C.\n3. Both go down together.\nAnswer: {A}, as air pressure decreases, the boiling point decreases.\nWhy the others are wrong:\n{B}: The boiling point falls, not rises.\n{C}: It changes from 100°C to 60°C.\n{D}: The passage says boiling depends on \"the air pressure above it.\"\nTip: Two columns moving in the same direction show a direct relationship.",
        },
        {
          key: "s6-42", topic: "Data Interpretation", skill: "Reading Tables", category: IOD, difficulty: "easy",
          question: "According to Table 1, what is the air pressure at the altitude where the air temperature is −37°C?",
          choices: ["26.5 kPa", "35.6 kPa", "47.2 kPa", "61.6 kPa"], answer: "B",
          explanation: "1. Find −37°C in the air temperature column; it is in the 8 km row.\n2. Read across to pressure: 35.6 kPa.\nAnswer: {B}, 35.6 kPa.\nWhy the others are wrong:\n{A}: 26.5 kPa is at 10 km, where it is −50°C.\n{C}: 47.2 kPa is at 6 km, where it is −24°C.\n{D}: 61.6 kPa is at 4 km, where it is −11°C.\nTip: Find the row by one value, then read across; don't read down the column by mistake.",
        },
        {
          key: "s6-43", topic: "Scientific Reasoning", skill: "Applying Data", category: EMI, difficulty: "medium",
          question: "Hikers at an altitude of 4 km find that boiling pasta takes longer to cook than it does at sea level. Based on Table 1, the best explanation is that at 4 km:",
          choices: [
            "water must be heated to a higher temperature before it boils.",
            "the air is warmer than at sea level.",
            "the air pressure is higher than at sea level.",
            "water boils at a lower temperature, about 87°C.",
          ],
          answer: "D",
          explanation: "1. At 4 km, Table 1 shows water boils at 87°C instead of 100°C.\n2. Boiling water there is 13°C cooler, so food in it cooks more slowly.\nAnswer: {D}, water boils at a lower temperature, about 87°C.\nWhy the others are wrong:\n{A}: Water boils at a lower temperature there, not a higher one.\n{B}: The air at 4 km is −11°C, colder than at sea level.\n{C}: Pressure at 4 km is 61.6 kPa, lower than at sea level.\nTip: Check each choice's claim against the table before judging its logic.",
        },
      ]),
    },
    {
      key: "s7",
      title: "Passage VII: Dissolving Tablets",
      figure: "science/s7-tablet.svg",
      body: `Effervescent antacid tablets fizz when dropped into water because a reaction between their ingredients produces carbon dioxide gas. Students studied factors that affect how long a tablet takes to dissolve completely. Each tablet had the same mass, and the time was measured from when the tablet touched the water until no solid was visible.

Study 1
Whole tablets were dropped into 200 mL of water at different temperatures (Figure 1).

Study 2
Tablets were dropped into 200 mL of water at 20°C. Each tablet was either left whole, broken into 4 pieces or crushed into a powder (Table 1).

Study 3
Whole tablets were dropped into different volumes of water at 20°C (Table 2).

All data are illustrative.`,
      questions: withType("Research Summaries", [
        {
          key: "s7-44", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "easy",
          question: "According to Figure 1, as the water temperature increased, the time for a whole tablet to dissolve:",
          choices: ["increased.", "stayed about the same.", "decreased.", "increased, then decreased."], answer: "C",
          explanation: "1. Read Figure 1 from left to right: 10°C to 50°C.\n2. The time drops at each step: 62, 45, 33, 24, 18 seconds.\nAnswer: {C}, decreased.\nWhy the others are wrong:\n{A}: The line goes down, not up.\n{B}: It falls from 62 s to 18 s, a big change.\n{D}: It never rises.\nTip: A line sloping down from left to right means the result decreases as the variable increases.",
        },
        {
          key: "s7-45", topic: "Scientific Reasoning", skill: "Extrapolation", category: EMI, difficulty: "medium",
          question: "If Study 1 had included a trial at 60°C, the time to dissolve would most likely have been about:",
          choices: ["14 s", "21 s", "30 s", "62 s"], answer: "A",
          explanation: "1. The time keeps falling, but by smaller amounts each step: 17, 12, 9, then 6 s.\n2. The next drop should be a little smaller than 6 s, so the time at 60°C should be a bit under 18 s.\n3. About 14 s fits best.\nAnswer: {A}, about 14 s.\nWhy the others are wrong:\n{B}: 21 s is more than the 18 s at 50°C, but warmer water should be faster.\n{C}: 30 s is about the 30°C value.\n{D}: 62 s is the 10°C value.\nTip: To extrapolate a curve that is leveling off, keep the direction and shrink the step.",
        },
        {
          key: "s7-46", topic: "Research Summaries", skill: "Interpreting Results", category: EMI, difficulty: "easy",
          question: "Which conclusion is best supported by Study 2?",
          choices: [
            "Breaking a tablet into smaller pieces makes it dissolve slower.",
            "Crushing a tablet has no effect on dissolving time.",
            "Warmer water makes a tablet dissolve faster.",
            "Breaking a tablet into smaller pieces makes it dissolve faster.",
          ],
          answer: "D",
          explanation: "1. In Study 2, read Table 1: whole 45 s, 4 pieces 31 s, powder 19 s.\n2. The smaller the pieces, the shorter the time.\nAnswer: {D}, breaking a tablet into smaller pieces makes it dissolve faster.\nWhy the others are wrong:\n{A}: This reverses the trend; the times got shorter.\n{B}: Powder took 19 s compared with 45 s whole, a large effect.\n{C}: This may be true, but it comes from Study 1, not Study 2.\nTip: Make sure the conclusion comes from the study the question names.",
        },
        {
          key: "s7-47", topic: "Research Summaries", skill: "Interpreting Results", category: EMI, difficulty: "easy",
          question: "Based on Studies 1–3, which factor had the smallest effect on dissolving time?",
          choices: ["Water temperature", "Tablet form", "Water volume", "Water temperature and tablet form had equally small effects."], answer: "C",
          explanation: "1. Temperature (Study 1): times range from 62 s to 18 s, a 44 s change.\n2. Tablet form (Study 2): from 45 s to 19 s, a 26 s change.\n3. Water volume (Study 3): from 46 s to 44 s, only a 2 s change.\nAnswer: {C}, water volume.\nWhy the others are wrong:\n{A}: Temperature had the biggest effect, 44 s.\n{B}: Tablet form changed the time by 26 s.\n{D}: Both changed the time by tens of seconds, not small amounts.\nTip: Compare the range of results in each study to rank how big each effect is.",
        },
        {
          key: "s7-48", topic: "Research Summaries", skill: "Comparing Experiments", category: SIN, difficulty: "medium",
          question: "Which trial in Study 2 was carried out under the same conditions as the 20°C trial in Study 1?",
          choices: ["The powder trial", "The 4-pieces trial", "The whole-tablet trial", "None of the trials"], answer: "C",
          explanation: "1. Study 1's 20°C trial: a whole tablet in 200 mL of water at 20°C.\n2. Study 2 used 200 mL at 20°C, so its whole-tablet trial matches.\n3. Both took 45 s, which confirms it.\nAnswer: {C}, the whole-tablet trial.\nWhy the others are wrong:\n{A}: Study 1 used whole tablets, not powder.\n{B}: Study 1 used whole tablets, not pieces.\n{D}: The whole-tablet trial is a match.\nTip: Matching trials share every condition; the same result is a good check.",
        },
        {
          key: "s7-49", topic: "Scientific Reasoning", skill: "Combining Results", category: EMI, difficulty: "medium",
          question: "Based on all three studies, a tablet would most likely dissolve fastest if it were:",
          choices: [
            "crushed into a powder and placed in 200 mL of water at 50°C.",
            "left whole and placed in 400 mL of water at 10°C.",
            "left whole and placed in 100 mL of water at 50°C.",
            "broken into 4 pieces and placed in 200 mL of water at 20°C.",
          ],
          answer: "A",
          explanation: "1. From Study 1, warmer water speeds dissolving, so 50°C is best.\n2. From Study 2, smaller pieces speed dissolving, so powder is best.\n3. From Study 3, volume barely matters, so 200 mL is fine.\nAnswer: {A}, crushed into a powder in 200 mL of water at 50°C.\nWhy the others are wrong:\n{B}: Whole tablets in 10°C water combine the two slowest conditions.\n{C}: It has the warm water but keeps the tablet whole.\n{D}: It has smaller pieces but uses only 20°C water.\nTip: When combining results, pick the best setting for each factor that matters.",
        },
        {
          key: "s7-50", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: EMI, difficulty: "medium",
          question: "A student predicted that doubling the volume of water would cut the dissolving time in half. Do the results of Study 3 support this prediction?",
          choices: [
            "Yes, because the time dropped from 46 s to 23 s.",
            "Yes, because more water always speeds up dissolving.",
            "No, because the time increased as the volume increased.",
            "No, because the time barely changed as the volume doubled.",
          ],
          answer: "D",
          explanation: "1. The prediction says doubling the water should halve the time.\n2. Study 3 shows 100 mL at 46 s, 200 mL at 45 s and 400 mL at 44 s.\n3. The time barely changed; halving it would mean about 23 s.\nAnswer: {D}, no, because the time barely changed as the volume doubled.\nWhy the others are wrong:\n{A}: The time never dropped to 23 s.\n{B}: The data show more water had almost no effect.\n{C}: The time went down slightly, not up.\nTip: Check the actual numbers; a claim \"supported\" by data that doesn't exist is wrong.",
        },
      ]),
    },
  ],
};
