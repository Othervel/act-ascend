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

After 14 days, the students measured the height of every seedling and calculated the average height for each group (Figure 1). They also recorded the average number of days it took each group to grow its first true leaf (Table 1).`,
      questions: withType("Data Representation", [
        {
          key: "s1-01", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 1, which light color produced the tallest seedlings after 14 days?",
          choices: ["White", "Red", "Blue", "Green"], answer: "A",
          explanation: "The White bar reaches 20 cm, higher than Red (18 cm), Blue (14 cm) and Green (8 cm).",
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
          explanation: "Green had the shortest seedlings (8 cm) and, in Table 1, the most days to the first true leaf (7). Water and temperature were the same for every group.",
        },
        {
          key: "s1-03", topic: "Data Interpretation", skill: "Calculations", category: IOD, difficulty: "easy",
          question: "According to Figure 1, how much taller, on average, were the seedlings grown under red light than those grown under green light?",
          choices: ["10 cm", "14 cm", "18 cm", "26 cm"], answer: "A",
          explanation: "Red is 18 cm and Green is 8 cm: $18 - 8 = 10$ cm. Adding them gives 26.",
        },
        {
          key: "s1-04", topic: "Research Summaries", skill: "Controlled Variables", category: SIN, difficulty: "easy",
          question: "Which of the following was held constant for all four groups?",
          choices: ["Light color", "Average seedling height", "Light intensity", "Days to first true leaf"], answer: "C",
          explanation: "The passage says every lamp \"gave the same light intensity.\" Light color was deliberately changed, and height and leaf timing were the results that were measured.",
        },
        {
          key: "s1-05", topic: "Research Summaries", skill: "Independent Variable", category: SIN, difficulty: "easy",
          question: "In this experiment, the independent variable was:",
          choices: ["the color of the light.", "the type of soil.", "the average height.", "the amount of water."], answer: "A",
          explanation: "The independent variable is the one the experimenters changed on purpose. \"Only the color of the light differed.\" Height is a dependent variable.",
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
          explanation: "Chlorophyll absorbs little green light, and the green group was the shortest and slowest to leaf. That fits the hypothesis. The other choices misread Figure 1.",
        },
        {
          key: "s1-07", topic: "Scientific Reasoning", skill: "Predictions", category: EMI, difficulty: "medium",
          question: "Suppose a fifth group had been grown under yellow-green light, which is mostly green light with a little red. Based on the results, its average height after 14 days would most likely have been:",
          choices: ["less than 8 cm.", "between 8 cm and 18 cm.", "between 18 cm and 20 cm.", "greater than 20 cm."], answer: "B",
          explanation: "Mostly green light should give growth close to the green group (8 cm), and the bit of red should add some. So the height most likely falls between the green (8 cm) and red (18 cm) results.",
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
          explanation: "The period rises from 1.00 s to 1.42 s to 2.01 s to 2.84 s as the length goes from 0.25 m to 2.00 m.",
        },
        {
          key: "s2-09", topic: "Research Summaries", skill: "Interpreting Results", category: EMI, difficulty: "easy",
          question: "Based on Studies 1–3, which factor had the LEAST effect on the period?",
          choices: ["String length", "Release angle", "Bob mass", "Both string length and bob mass"], answer: "C",
          explanation: "In Study 2, changing the mass from 50 g to 400 g left the period at 2.00–2.01 s. Length changed it a lot, and the release angle changed it slightly (up to 2.07 s).",
        },
        {
          key: "s2-10", topic: "Scientific Reasoning", skill: "Predictions", category: EMI, difficulty: "hard",
          question: "In Study 1, when the length was multiplied by 4 (from 0.25 m to 1.00 m), the period roughly doubled. Based on this pattern, a 4.00 m pendulum would have a period closest to:",
          choices: ["2.0 s", "2.8 s", "3.4 s", "4.0 s"], answer: "D",
          explanation: "Going from 1.00 m to 4.00 m multiplies the length by 4, so the period should roughly double, from 2.01 s to about 4.0 s. 2.8 s is the period of the 2.00 m pendulum, which is too short.",
        },
        {
          key: "s2-11", topic: "Research Summaries", skill: "Experimental Design", category: SIN, difficulty: "easy",
          question: "Which study was designed to test whether the release angle affects the period?",
          choices: ["Study 1", "Study 2", "Study 3", "None of the studies"], answer: "C",
          explanation: "Study 3 kept the length and mass fixed and varied the release angle.",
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
          explanation: "Holding the other factors constant means the only thing changing is the length, so differences in period can be credited to length.",
        },
        {
          key: "s2-13", topic: "Scientific Reasoning", skill: "Interpolation", category: EMI, difficulty: "medium",
          question: "Based on Table 3, if the bob had been released at an angle of 30°, the period would most likely have been closest to:",
          choices: ["2.01 s", "2.04 s", "2.07 s", "2.10 s"], answer: "B",
          explanation: "30° falls between 20° (2.02 s) and 40° (2.07 s), so the period should fall between those values. Only 2.04 s does.",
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
          explanation: "A reaction-time error of, say, 0.2 s matters much less when it is spread over 10 swings. Timing more swings doesn't change the pendulum itself.",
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
          explanation: "At 60°C, KNO₃ is at about 110 g per 100 g water, far above KCl (about 46 g) and NaCl (about 37 g).",
        },
        {
          key: "s3-16", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "easy",
          question: "Based on Figure 1, the solubility of which salt changes the LEAST between 0°C and 100°C?",
          choices: ["KNO₃", "KCl", "NaCl", "KNO₃ and KCl change equally."], answer: "C",
          explanation: "The NaCl line is nearly flat, rising only from about 36 g to about 40 g. KNO₃ rises by more than 200 g.",
        },
        {
          key: "s3-17", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "medium",
          question: "According to Figure 1, KNO₃ and NaCl have the same solubility at a temperature closest to:",
          choices: ["0°C", "22°C", "50°C", "80°C"], answer: "B",
          explanation: "The KNO₃ curve crosses the nearly flat NaCl line (about 36 g) a little above 20°C. Below that NaCl is more soluble; above it KNO₃ is.",
        },
        {
          key: "s3-18", topic: "Scientific Reasoning", skill: "Applying Data", category: EMI, difficulty: "medium",
          question: "A student adds 50 g of KNO₃ to 100 g of water at 40°C and stirs until no more dissolves. According to Figure 1, how many grams of KNO₃ will remain undissolved?",
          choices: ["0 g", "14 g", "36 g", "50 g"], answer: "A",
          explanation: "At 40°C, about 64 g of KNO₃ can dissolve in 100 g of water. Since 50 g is less than that, all of it dissolves.",
        },
        {
          key: "s3-19", topic: "Scientific Reasoning", skill: "Calculations", category: EMI, difficulty: "medium",
          question: "According to Figure 1, about how many grams of KCl can dissolve in 200 g of water at 80°C?",
          choices: ["26 g", "51 g", "77 g", "102 g"], answer: "D",
          explanation: "At 80°C, about 51 g of KCl dissolves in 100 g of water. Twice as much water dissolves twice as much salt: about 102 g.",
        },
        {
          key: "s3-20", topic: "Scientific Reasoning", skill: "Calculations", category: EMI, difficulty: "hard",
          question: "A saturated solution of KNO₃ in 100 g of water at 60°C is cooled to 20°C. Based on Figure 1, about how many grams of KNO₃ crystals will form?",
          choices: ["32 g", "78 g", "110 g", "142 g"], answer: "B",
          explanation: "At 60°C the solution holds about 110 g. At 20°C only about 32 g can stay dissolved, so about $110 - 32 = 78$ g comes out as crystals.",
        },
        {
          key: "s3-21", topic: "Scientific Reasoning", skill: "Extrapolation", category: EMI, difficulty: "medium",
          question: "If the trend in Figure 1 continued, the solubility of KCl at 120°C (in water kept liquid under pressure) would be closest to:",
          choices: ["56 g per 100 g water", "61 g per 100 g water", "70 g per 100 g water", "90 g per 100 g water"], answer: "B",
          explanation: "KCl rises about 5–6 g for every 20°C, reaching about 56 g at 100°C. Another 20°C adds about 5 g, giving about 61 g.",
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
The potato extract was boiled for 5 minutes and cooled to 30°C, then added to H₂O₂ at pH 7. No O₂ was collected.`,
      questions: withType("Research Summaries", [
        {
          key: "s4-22", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 1, the most O₂ was produced at which temperature?",
          choices: ["20°C", "30°C", "50°C", "40°C"], answer: "D",
          explanation: "The highest point on Figure 1 is at 40°C, with 30 mL of O₂.",
        },
        {
          key: "s4-23", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 2, catalase was most active at a pH of:",
          choices: ["5", "7", "9", "11"], answer: "B",
          explanation: "The peak of Figure 2 is at pH 7, with 24 mL of O₂.",
        },
        {
          key: "s4-24", topic: "Research Summaries", skill: "Experimental Design", category: SIN, difficulty: "medium",
          question: "The main purpose of Experiment 3 was most likely to:",
          choices: [
            "find the best temperature for catalase.",
            "measure how quickly water boils.",
            "test whether pH affects H₂O₂.",
            "show that O₂ production depends on active, unheated catalase.",
          ],
          answer: "D",
          explanation: "Boiling destroys the enzyme. When the boiled extract produced no O₂ under conditions that normally give 24 mL, it showed that the active enzyme is what produces the gas.",
        },
        {
          key: "s4-25", topic: "Research Summaries", skill: "Comparing Experiments", category: SIN, difficulty: "medium",
          question: "The trial in Experiment 1 at 30°C was carried out under the same conditions as which trial in Experiment 2?",
          choices: ["The trial at pH 7", "The trial at pH 3", "The trial at pH 9", "The trial at pH 11"], answer: "A",
          explanation: "Experiment 1 used pH 7, and Experiment 2 used 30°C. The overlap is 30°C at pH 7, and both trials gave 24 mL.",
        },
        {
          key: "s4-26", topic: "Scientific Reasoning", skill: "Interpolation", category: EMI, difficulty: "medium",
          question: "Based on Figure 1, if a trial had been run at 45°C and pH 7, the volume of O₂ collected would most likely have been:",
          choices: ["between 4 mL and 18 mL.", "between 18 mL and 30 mL.", "between 30 mL and 35 mL.", "more than 35 mL."], answer: "B",
          explanation: "45°C lies between 40°C (30 mL) and 50°C (18 mL), so the volume should fall between 18 and 30 mL.",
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
          explanation: "Activity rose up to 40°C, then fell to 18 mL at 50°C and 4 mL at 60°C, so it does not always increase.",
        },
        {
          key: "s4-28", topic: "Research Summaries", skill: "Independent Variable", category: SIN, difficulty: "easy",
          question: "In Experiment 2, the independent variable was:",
          choices: ["pH.", "temperature.", "the mass of potato extract.", "the volume of O₂ collected."], answer: "A",
          explanation: "Experiment 2 changed the pH on purpose while keeping the temperature at 30°C. The O₂ volume was the measured result.",
        },
        {
          key: "s4-29", topic: "Data Interpretation", skill: "Comparing Data", category: IOD, difficulty: "medium",
          question: "Of the following trials, which produced the LEAST O₂?",
          choices: ["10°C, pH 7", "30°C, pH 5", "50°C, pH 7", "30°C, pH 11"], answer: "D",
          explanation: "The values are 8 mL (10°C), 12 mL (pH 5), 3 mL (pH 11) and 18 mL (50°C). The pH 11 trial is lowest.",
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
          explanation: "Scientist 2 says the Moon \"formed somewhere else\" and \"was captured by Earth's gravity.\"",
        },
        {
          key: "s5-31", topic: "Conflicting Viewpoints", skill: "Comparing Viewpoints", category: EMI, difficulty: "medium",
          question: "Scientists 1 and 3 would most likely agree that:",
          choices: [
            "the Moon is made of material that came from the same region as Earth.",
            "the Moon was captured by Earth's gravity.",
            "a large body struck Earth.",
            "the Moon formed at the same time as Earth, from a separate disk.",
          ],
          answer: "A",
          explanation: "Scientist 1 says the Moon came from debris of Earth and the impactor; Scientist 3 says it formed from the same disk as Earth. Both place the Moon's material near Earth. Only Scientist 1 describes an impact.",
        },
        {
          key: "s5-32", topic: "Conflicting Viewpoints", skill: "Weaknesses of Viewpoints", category: EMI, difficulty: "hard",
          question: "Observation 1, that the Moon is much less dense than Earth and has only a small iron core, is most difficult to explain using the viewpoint of which scientist?",
          choices: ["Scientist 1", "Scientist 2", "Scientist 3", "None of the scientists"], answer: "C",
          explanation: "If Earth and the Moon were built from the same material, they should have similar amounts of iron. Scientist 1 explains the low iron (rocky debris, iron sank into Earth), and Scientist 2 credits a low-iron birthplace. Scientist 3 offers no explanation.",
        },
        {
          key: "s5-33", topic: "Conflicting Viewpoints", skill: "Weaknesses of Viewpoints", category: EMI, difficulty: "medium",
          question: "Observation 2 (matching oxygen isotope ratios) is LEAST consistent with the main claim of which scientist?",
          choices: ["Scientist 1", "Scientist 3", "Both Scientist 1 and Scientist 3", "Scientist 2"], answer: "D",
          explanation: "Bodies that formed elsewhere usually have different isotope ratios, so a Moon that formed far away and was captured would be expected to differ. Scientist 2 must call the match a coincidence. The other two expect a match.",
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
          explanation: "Scientist 1 says the debris was \"mostly rocky mantle material\" and that most of the impactor's iron \"sank into Earth's core.\" The iron-poor region is Scientist 2's explanation.",
        },
        {
          key: "s5-35", topic: "Conflicting Viewpoints", skill: "New Evidence", category: EMI, difficulty: "hard",
          question: "Suppose new measurements showed that the Moon formed tens of millions of years AFTER Earth. This finding would most directly weaken the viewpoint of:",
          choices: ["Scientist 1 only.", "Scientist 2 only.", "Scientist 3 only.", "Scientists 1 and 2 only."], answer: "C",
          explanation: "Scientist 3 says Earth and the Moon formed \"at the same time.\" Scientist 1's impact happened after Earth existed, so a later Moon fits it, and Scientist 2 doesn't depend on timing.",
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
          explanation: "The lower density is one of the observations every theory must explain, so all three accept it. Each of the other statements belongs to only one scientist.",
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
          explanation: "Pressure falls at every step, from 101.3 kPa at sea level to 19.4 kPa at 12 km.",
        },
        {
          key: "s6-38", topic: "Data Interpretation", skill: "Rates of Change", category: IOD, difficulty: "medium",
          question: "Based on Table 1, between 0 km and 10 km, the air temperature changes by about how much for each kilometer of altitude gained?",
          choices: ["−3°C per km", "−6.5°C per km", "−10°C per km", "−15°C per km"], answer: "B",
          explanation: "Temperature drops from 15°C to −50°C, a change of $-65$°C over 10 km, or about $-6.5$°C per km.",
        },
        {
          key: "s6-39", topic: "Scientific Reasoning", skill: "Interpolation", category: EMI, difficulty: "medium",
          question: "Based on Table 1, the boiling point of water at an altitude of 5 km is closest to:",
          choices: ["77°C", "80°C", "83°C", "90°C"], answer: "C",
          explanation: "5 km is halfway between 4 km (87°C) and 6 km (80°C), so the boiling point is about 83°C.",
        },
        {
          key: "s6-40", topic: "Data Interpretation", skill: "Calculations", category: IOD, difficulty: "medium",
          question: "According to Table 1, the air pressure at 4 km is about what fraction of the air pressure at sea level?",
          choices: ["$\\frac{1}{2}$", "$\\frac{3}{5}$", "$\\frac{3}{4}$", "$\\frac{4}{5}$"], answer: "B",
          explanation: "$61.6 \\div 101.3 \\approx 0.61$, which is about $\\frac{3}{5}$.",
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
          explanation: "Moving down the table, pressure falls and the boiling point falls with it, from 100°C to 60°C.",
        },
        {
          key: "s6-42", topic: "Data Interpretation", skill: "Reading Tables", category: IOD, difficulty: "easy",
          question: "According to Table 1, what is the air pressure at the altitude where the air temperature is −37°C?",
          choices: ["26.5 kPa", "35.6 kPa", "47.2 kPa", "61.6 kPa"], answer: "B",
          explanation: "−37°C is listed at 8 km, where the pressure is 35.6 kPa.",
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
          explanation: "At 4 km water boils at about 87°C instead of 100°C, so boiling water is cooler and food cooks more slowly. The air there is colder and the pressure lower, not higher.",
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
Whole tablets were dropped into different volumes of water at 20°C (Table 2).`,
      questions: withType("Research Summaries", [
        {
          key: "s7-44", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "easy",
          question: "According to Figure 1, as the water temperature increased, the time for a whole tablet to dissolve:",
          choices: ["increased.", "stayed about the same.", "decreased.", "increased, then decreased."], answer: "C",
          explanation: "The time drops from 62 s at 10°C to 18 s at 50°C.",
        },
        {
          key: "s7-45", topic: "Scientific Reasoning", skill: "Extrapolation", category: EMI, difficulty: "medium",
          question: "If Study 1 had included a trial at 60°C, the time to dissolve would most likely have been about:",
          choices: ["14 s", "21 s", "30 s", "62 s"], answer: "A",
          explanation: "The time keeps falling as temperature rises, by smaller amounts each time (17, 12, 9, 6 s). A 60°C trial should be a little under 18 s, so about 14 s fits best.",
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
          explanation: "The whole tablet took 45 s, 4 pieces took 31 s and powder took 19 s. Warmer water is Study 1's result, not Study 2's.",
        },
        {
          key: "s7-47", topic: "Research Summaries", skill: "Interpreting Results", category: EMI, difficulty: "easy",
          question: "Based on Studies 1–3, which factor had the smallest effect on dissolving time?",
          choices: ["Water temperature", "Tablet form", "Water volume", "Water temperature and tablet form had equally small effects."], answer: "C",
          explanation: "Quadrupling the water volume changed the time by only 2 s (46 s to 44 s). Temperature and tablet form changed it by tens of seconds.",
        },
        {
          key: "s7-48", topic: "Research Summaries", skill: "Comparing Experiments", category: SIN, difficulty: "medium",
          question: "Which trial in Study 2 was carried out under the same conditions as the 20°C trial in Study 1?",
          choices: ["The powder trial", "The 4-pieces trial", "The whole-tablet trial", "None of the trials"], answer: "C",
          explanation: "Study 1 used whole tablets in 200 mL of water. Study 2's whole-tablet trial was also in 200 mL at 20°C, and both took 45 s.",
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
          explanation: "Higher temperature and smaller pieces both shorten the time, and volume barely matters. Powder in 50°C water combines both helpful factors.",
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
          explanation: "Going from 100 mL to 200 mL to 400 mL changed the time from 46 s to 45 s to 44 s, nowhere near half.",
        },
      ]),
    },
  ],
};
