import type { Pack } from "./types";

// Original questions written for ACT Ascend in the style of the enhanced ACT Science section.
export const practiceScience4: Pack = {
  id: "practice-science-4",
  title: "Science practice set 4 (fair tests)",
  subject: "science",
  description: "Four passages and 25 questions on fair tests, combining a graph with a table, and conflicting viewpoints.",
  passages: [
    {
      key: "s4a",
      title: "Passage I: Model Wind Turbines",
      figure: "science/s4a-turbine.svg",
      body: `A wind turbine turns the energy of moving air into electrical energy. Students built model turbines and tested them in front of a large fan. Each turbine was connected to the same small generator, and the electrical power it produced was measured in watts (W).

In every trial, the turbine stood 1.5 meters from the fan, and all of the blades had the same length, width and mass. The blade angle is the angle between a blade's flat side and the plane in which the blades spin. Wind speed was measured at the turbine in meters per second (m/s).

Experiment 1
The number of blades was changed. The blade angle was 20° and the wind speed was 5 m/s (Table 1).

Experiment 2
Turbines with 3 blades were tested at four blade angles. The wind speed was 5 m/s (Table 2).

Experiment 3
A turbine with 3 blades and a blade angle of 20° was tested at five wind speeds (Table 3).

All data are illustrative.`,
      questions: [
        {
          key: "s4-01", topic: "Data Interpretation", skill: "Reading Tables", category: "Interpretation of Data", qtype: "Research Summaries", difficulty: "easy",
          question: "According to Table 2, the turbine produced the most power when the blade angle was:",
          choices: [
            "10°.",
            "20°.",
            "30°.",
            "40°.",
          ],
          answer: "B",
          explanation: "1. Table 2 lists power for each blade angle, so look down the power column for the largest number.\n2. The largest is 2.4 W, in the row for 20°.\nAnswer: {B}, 20°.\nWhy the others are wrong:\n{A}: The power at 10° was 1.9 W, which is less than at 20°.\n{C}: The power at 30° was 1.7 W.\n{D}: This is the largest angle, but it gave the least power, 0.9 W.\nTip: Find the largest value first, then read across to its row. The largest angle and the largest power are different things.",
        },
        {
          key: "s4-02", topic: "Research Summaries", skill: "Independent Variable", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "easy",
          question: "Which variable did the students change on purpose in Experiment 3?",
          choices: [
            "The number of blades",
            "The blade angle",
            "The power produced",
            "The wind speed",
          ],
          answer: "D",
          explanation: "1. Read the description: \"A turbine with 3 blades and a blade angle of 20° was tested at five wind speeds.\"\n2. The blades and the angle stayed the same, so wind speed is the one thing that was changed.\nAnswer: {D}, The wind speed.\nWhy the others are wrong:\n{A}: This was kept at 3 in Experiment 3. It was changed in Experiment 1.\n{B}: This was kept at 20° in Experiment 3. It was changed in Experiment 2.\n{C}: This was measured, not set. It is the result.\nTip: The variable you set is usually in the first column of the table, and the one you measure is in the last.",
        },
        {
          key: "s4-03", topic: "Research Summaries", skill: "Comparing Experiments", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "medium",
          question: "Which set of conditions was tested in all three experiments?",
          choices: [
            "3 blades, 20°, 5 m/s",
            "3 blades, 30°, 5 m/s",
            "4 blades, 20°, 5 m/s",
            "3 blades, 20°, 6 m/s",
          ],
          answer: "A",
          explanation: "Look for a trial that belongs to all three tables.\n1. Experiments 2 and 3 used only 3 blades, so the answer has 3 blades.\n2. Experiments 1 and 3 used only 20°, so the angle is 20°.\n3. Experiments 1 and 2 used only 5 m/s, so the speed is 5 m/s.\n4. As a check, that trial gave 2.4 W in every table.\nAnswer: {A}, 3 blades, 20°, 5 m/s.\nWhy the others are wrong:\n{B}: An angle of 30° was tested only in Experiment 2.\n{C}: Four blades were tested only in Experiment 1.\n{D}: A speed of 6 m/s was tested only in Experiment 3.\nTip: When experiments share a trial, its result should match in each table. That's a quick way to confirm your answer.",
        },
        {
          key: "s4-04", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Research Summaries", difficulty: "medium",
          question: "A student claimed, \"Adding blades to a turbine always increases the power it produces.\" Do the results of Experiment 1 support this claim?",
          choices: [
            "Yes, because the turbine with 3 blades produced more power than the one with 2.",
            "Yes, because the turbine with 6 blades produced the most power.",
            "No, because the turbine with 6 blades produced less power than the one with 4.",
            "No, because the power was the same for every number of blades.",
          ],
          answer: "C",
          explanation: "1. Follow the power as blades are added: 1.8, 2.4, 2.6, then 2.3 W.\n2. It rises from 2 to 4 blades and then falls at 6.\n3. One drop is enough to break a claim that says \"always.\"\nAnswer: {C}, No, because the turbine with 6 blades produced less power than the one with 4.\nWhy the others are wrong:\n{A}: This is one step where the claim holds, but \"always\" needs every step to hold.\n{B}: Four blades produced the most, 2.6 W. Six blades produced 2.3 W.\n{D}: The power ranged from 1.8 W to 2.6 W.\nTip: To test an \"always\" claim, look for a single exception.",
        },
        {
          key: "s4-05", topic: "Research Summaries", skill: "Experimental Design", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "hard",
          question: "A student tested a turbine with 4 blades and a blade angle of 30° at 5 m/s. It produced less power than the turbine with 3 blades and a blade angle of 20° at 5 m/s. The student concluded that increasing the blade angle caused the decrease. What is the main flaw in this conclusion?",
          choices: [
            "The wind speed was not the same for the two turbines.",
            "The number of blades was changed along with the blade angle.",
            "A blade angle of 30° had never been tested before.",
            "The two turbines did not have the same power output.",
          ],
          answer: "B",
          explanation: "1. List what differs between the two turbines: the angle (30° and 20°) and the number of blades (4 and 3).\n2. With two changes, this comparison alone can't show which one caused the drop.\n3. A fair test would change the angle and keep the number of blades the same.\nAnswer: {B}, The number of blades was changed along with the blade angle.\nWhy the others are wrong:\n{A}: Both turbines were tested at 5 m/s.\n{C}: It was tested in Experiment 2, and being new wouldn't be a flaw anyway.\n{D}: A difference in output is the result being explained, not a flaw.\nTip: Before you accept \"X caused Y,\" check that X is the only thing that changed.",
        },
        {
          key: "s4-06", topic: "Data Interpretation", skill: "Extrapolation", category: "Interpretation of Data", qtype: "Research Summaries", difficulty: "hard",
          question: "Based on the pattern in Table 3, if the turbine in Experiment 3 were tested at a wind speed of 8 m/s, the power produced would most likely be closest to:",
          choices: [
            "2.4 W.",
            "4.8 W.",
            "7.2 W.",
            "9.8 W.",
          ],
          answer: "D",
          explanation: "1. At 7 m/s the power was 6.6 W, and it is rising, so the answer is more than 6.6 W.\n2. Look at the size of each step: 0.7, 1.2, 1.7 and 2.5 W. The steps keep growing, so the next one should be more than 2.5 W.\n3. $6.6 + 2.5 = 9.1$, so expect more than 9.1 W. Only one choice is that large.\nAnswer: {D}, 9.8 W.\nWhy the others are wrong:\n{A}: This doubles the power at 4 m/s. When the speed doubles, the power grows much more than that.\n{B}: This is less than the 6.6 W already measured at 7 m/s, so it can't fit the pattern.\n{C}: This adds only 0.6 W to the result at 7 m/s, but each step has been larger than the last.\nTip: When the steps in a table keep growing, the next step should be at least as big as the last one. Use that to set a minimum.",
        },
        {
          key: "s4-07", topic: "Research Summaries", skill: "Controlled Variables", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "medium",
          question: "Why did the students most likely keep each turbine 1.5 meters from the fan?",
          choices: [
            "To keep the distance from affecting how much wind reached the blades",
            "To make sure that every turbine produced the same amount of power",
            "To let the blades spin without touching the generator",
            "To test whether distance changes the amount of power produced",
          ],
          answer: "A",
          explanation: "1. Air from a fan slows and spreads out as it travels, so distance could change the result.\n2. Keeping the distance the same means that differences in power come from the variable being tested.\nAnswer: {A}, To keep the distance from affecting how much wind reached the blades.\nWhy the others are wrong:\n{B}: The students wanted to see how power changed, not to keep it the same.\n{C}: The generator is part of the turbine, so distance from the fan has no effect on that.\n{D}: To test distance, they would have had to change it.\nTip: If something is kept the same in every trial, it's there to make the comparison fair. It isn't what is being tested.",
        },
      ],
    },
    {
      key: "s4b",
      title: "Passage II: Why Do Animals Yawn?",
      body: `Yawning is a slow, deep breath taken with the mouth stretched wide. It has been seen in many animals with backbones. In people, a yawn usually lasts about 6 seconds. Yawns are more common at some times of day than at others, and seeing another person yawn often causes a person to yawn. Three students discuss why animals yawn.

Student 1
Yawning corrects the gases in the blood. When an animal breathes slowly and lightly, oxygen in its blood drops and carbon dioxide builds up. A yawn is one very large breath that quickly brings in oxygen and removes carbon dioxide. This is why people yawn when they are resting or bored and their breathing is slow.

Student 2
Yawning cools the brain. A brain works best within a narrow range of temperatures. Stretching the jaw increases the flow of blood to the head, and the deep breath brings in air that is usually cooler than the body. Together they carry heat away. Yawning should therefore be most useful when the brain is slightly warm and the air is cool.

Student 3
Yawning helps an animal change from one level of alertness to another. Stretching the muscles of the face and chest makes the body more alert. This is why yawns are most common just after waking and just before sleep. In animals that live in groups, yawns spread from one member to the next, so the whole group becomes alert or gets ready for rest at about the same time.`,
      questions: [
        {
          key: "s4-08", topic: "Conflicting Viewpoints", skill: "Identifying Viewpoints", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "easy",
          question: "Which student would be most likely to agree that yawning helps control the temperature of part of the body?",
          choices: [
            "Student 1",
            "Student 2",
            "Student 3",
            "None of the students",
          ],
          answer: "B",
          explanation: "1. Look for the student who mentions temperature or heat.\n2. Student 2 says, \"Yawning cools the brain,\" and the brain is part of the body.\nAnswer: {B}, Student 2.\nWhy the others are wrong:\n{A}: Student 1 writes about oxygen and carbon dioxide, not temperature.\n{C}: Student 3 writes about alertness, not temperature.\n{D}: Student 2 says directly that yawning cools the brain.\nTip: Write a two-word label for each viewpoint as you read: \"blood gases,\" \"cools brain,\" \"changes alertness.\"",
        },
        {
          key: "s4-09", topic: "Conflicting Viewpoints", skill: "Shared Assumptions", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "medium",
          question: "All three students would most likely agree with which of the following statements?",
          choices: [
            "Yawning happens only when an animal is about to sleep.",
            "Yawning is caused mainly by a lack of oxygen in the blood.",
            "Yawning is useful only to animals that live in groups.",
            "Yawning produces a useful change in the body of the animal that yawns.",
          ],
          answer: "D",
          explanation: "1. Sum up each view: it corrects blood gases, it cools the brain, it changes alertness.\n2. Each one is a helpful change inside the yawning animal, so all three share that idea.\nAnswer: {D}, Yawning produces a useful change in the body of the animal that yawns.\nWhy the others are wrong:\n{A}: Student 3 also mentions waking, and Student 1 mentions being bored.\n{B}: Only Student 1 says this.\n{C}: Only Student 3 mentions groups, and even Student 3 describes a benefit for one animal.\nTip: For \"all would agree,\" look for the broad idea behind every view. Specific causes usually belong to just one.",
        },
        {
          key: "s4-10", topic: "Conflicting Viewpoints", skill: "New Evidence", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "medium",
          question: "In a study, people who breathed air with extra oxygen yawned just as often as people who breathed normal air. This result would most directly weaken the viewpoint of:",
          choices: [
            "Student 1 only.",
            "Student 2 only.",
            "Students 1 and 3 only.",
            "Students 1, 2 and 3.",
          ],
          answer: "A",
          explanation: "1. Ask which view depends on oxygen: Student 1 says animals yawn when oxygen is low.\n2. If that were the cause, extra oxygen should lead to fewer yawns.\n3. The number of yawns didn't change, so the result goes against Student 1 and says little about the others.\nAnswer: {A}, Student 1 only.\nWhy the others are wrong:\n{B}: Student 2's idea depends on temperature, and nothing says the temperature of the air was changed.\n{C}: Student 3's idea depends on alertness, not oxygen.\n{D}: Only one of the students says that yawning responds to oxygen.\nTip: Match the thing that was tested, here oxygen, to the view that depends on it. The other views aren't touched.",
        },
        {
          key: "s4-11", topic: "Conflicting Viewpoints", skill: "New Evidence", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "hard",
          question: "Which of the following findings would support the viewpoint of Student 2 but NOT that of Student 3?",
          choices: [
            "People yawned more often in the first few minutes after they woke up.",
            "People yawned more often when others in the room were yawning.",
            "People who were equally alert yawned less with a cold pack on their foreheads.",
            "People yawned more often as their breathing grew slower and lighter.",
          ],
          answer: "C",
          explanation: "1. Student 2 predicts that a cooler head needs fewer yawns, so a cold pack should reduce yawning.\n2. Student 3 says that yawning depends on alertness. If alertness was the same, Student 3 would expect no difference.\n3. So fewer yawns with the cold pack fits Student 2 and doesn't fit Student 3.\nAnswer: {C}, People who were equally alert yawned less with a cold pack on their foreheads.\nWhy the others are wrong:\n{A}: This supports Student 3, who says yawns are most common just after waking.\n{B}: Yawns that spread fit Student 3's idea about groups.\n{D}: This is what Student 1 would predict.\nTip: \"Supports one but NOT the other\" has two parts. Check each choice against both views.",
        },
        {
          key: "s4-12", topic: "Conflicting Viewpoints", skill: "Predictions", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "medium",
          question: "Based on Student 3's viewpoint, a person would be expected to yawn most often:",
          choices: [
            "in the middle of a long, steady run.",
            "after moving from a warm room to a cool one.",
            "while breathing slowly during a dull movie.",
            "in the few minutes after an alarm clock goes off.",
          ],
          answer: "D",
          explanation: "1. Student 3 says that yawning helps an animal change from one level of alertness to another.\n2. Waking up is that kind of change, and Student 3 says that yawns are common \"just after waking.\"\nAnswer: {D}, in the few minutes after an alarm clock goes off.\nWhy the others are wrong:\n{A}: The person stays at the same level of alertness, so no change is under way.\n{B}: A change in temperature matters to Student 2, not to Student 3.\n{C}: Slow breathing when bored is Student 1's explanation.\nTip: For a prediction, use only that student's reason. Choices that fit another student are the main trap.",
        },
        {
          key: "s4-13", topic: "Conflicting Viewpoints", skill: "Weaknesses of Viewpoints", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "hard",
          question: "Images show that a human fetus sometimes yawns before birth, when its lungs are filled with fluid and it gets oxygen from its mother's blood. This observation is hardest to explain using the viewpoint of:",
          choices: [
            "Student 3, because a fetus lives in a group.",
            "Student 1, because the fetus is not taking in air.",
            "Student 2, because a fetus does not have a brain.",
            "Student 1, because the fetus yawns more often than an adult.",
          ],
          answer: "B",
          explanation: "1. Student 1 says a yawn helps because the large breath brings in oxygen and removes carbon dioxide.\n2. A fetus has fluid in its lungs and gets oxygen through its mother's blood, so a yawn can't bring in air.\n3. The benefit that Student 1 describes is impossible here, yet the fetus still yawns.\nAnswer: {B}, Student 1, because the fetus is not taking in air.\nWhy the others are wrong:\n{A}: A fetus doesn't live in a group, and Student 3 also describes a benefit for a single animal.\n{C}: A fetus does have a brain, so this reason is false.\n{D}: The observation doesn't compare the fetus with adults.\nTip: Check both halves of a choice like this: the student and the reason. A right student with a false reason is wrong.",
        },
      ],
    },
    {
      key: "s4c",
      title: "Passage III: When Liquids Boil",
      figure: "science/s4c-boil.svg",
      body: `Some of the molecules in a liquid are always escaping from its surface to form a gas. In a closed container, this gas pushes on the walls and on the liquid. The pressure it causes is called the liquid's vapor pressure, measured in kilopascals (kPa). Figure 1 shows how vapor pressure changes with temperature for acetone, ethanol and water.

A liquid boils when its vapor pressure equals the pressure of the gas around it. In an open container, that is the pressure of the atmosphere, which decreases as altitude (height above sea level) increases. Table 1 lists the average atmospheric pressure at five altitudes.`,
      questions: [
        {
          key: "s4-14", topic: "Data Interpretation", skill: "Reading Graphs", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "easy",
          question: "According to Figure 1, the vapor pressure of acetone at 40°C is closest to:",
          choices: [
            "7 kPa.",
            "18 kPa.",
            "56 kPa.",
            "115 kPa.",
          ],
          answer: "C",
          explanation: "1. Find 40°C on the bottom axis and go up to the line labeled Acetone.\n2. Go across to the left axis. The point is a little more than halfway from 50 to 60 kPa.\nAnswer: {C}, 56 kPa.\nWhy the others are wrong:\n{A}: This is the value for water at 40°C.\n{B}: This is the value for ethanol at 40°C.\n{D}: This is the value for acetone at 60°C, not 40°C.\nTip: When a graph has several lines, check the label at the end of the line before you read it.",
        },
        {
          key: "s4-15", topic: "Scientific Reasoning", skill: "Relationships", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "medium",
          question: "Based on Figure 1 and the passage, which list orders the three liquids from the LOWEST to the HIGHEST boiling temperature at sea level?",
          choices: [
            "Water, ethanol, acetone",
            "Acetone, ethanol, water",
            "Ethanol, acetone, water",
            "Acetone, water, ethanol",
          ],
          answer: "B",
          explanation: "1. At sea level, Table 1 gives a pressure of 101 kPa. Each liquid boils when its vapor pressure reaches that.\n2. Follow a flat line at about 101 kPa across Figure 1. It meets acetone first (a little below 60°C), then ethanol (a little below 80°C), then water (100°C).\n3. So the order is acetone, ethanol, water.\nAnswer: {B}, Acetone, ethanol, water.\nWhy the others are wrong:\n{A}: This order is backward. Water has to be heated the most.\n{C}: Acetone's line reaches 101 kPa at a lower temperature than ethanol's does.\n{D}: Ethanol's line reaches 101 kPa before water's does.\nTip: A liquid with a high vapor pressure boils easily. The line farthest to the left belongs to the lowest boiling point.",
        },
        {
          key: "s4-16", topic: "Data Interpretation", skill: "Combining Results", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "hard",
          question: "Based on Figure 1 and Table 1, water in an open container at an altitude of 6,000 m would boil at a temperature closest to:",
          choices: [
            "47°C.",
            "60°C.",
            "80°C.",
            "100°C.",
          ],
          answer: "C",
          explanation: "This takes two steps: the table gives a pressure, and the figure turns it into a temperature.\n1. In Table 1, the pressure at 6,000 m is 47 kPa.\n2. Water boils there when its vapor pressure is 47 kPa.\n3. In Figure 1, find 47 kPa on the left axis, go across to the Water line and then down. The temperature is 80°C.\nAnswer: {C}, 80°C.\nWhy the others are wrong:\n{A}: This is the pressure at 6,000 m, 47 kPa, read as if it were a temperature.\n{B}: This is where ethanol reaches 47 kPa, not water.\n{D}: This is water's boiling temperature at sea level, where the pressure is 101 kPa.\nTip: When a question names a figure and a table, find the quantity they share. Here it is pressure.",
        },
        {
          key: "s4-17", topic: "Data Interpretation", skill: "Combining Results", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "hard",
          question: "Acetone in an open container began to boil when its temperature was 40°C. Based on Figure 1 and Table 1, the container was most likely at an altitude:",
          choices: [
            "between 0 m and 2,000 m.",
            "between 2,000 m and 4,000 m.",
            "between 4,000 m and 6,000 m.",
            "between 6,000 m and 8,000 m.",
          ],
          answer: "C",
          explanation: "1. In Figure 1, acetone at 40°C has a vapor pressure of about 56 kPa.\n2. It was boiling, so the pressure of the atmosphere was also about 56 kPa.\n3. In Table 1, 56 falls between 62 kPa (4,000 m) and 47 kPa (6,000 m).\nAnswer: {C}, between 4,000 m and 6,000 m.\nWhy the others are wrong:\n{A}: The pressure there is 79 to 101 kPa, which is higher than 56 kPa.\n{B}: The pressure there is 62 to 79 kPa, still higher than 56 kPa.\n{D}: The pressure there is 36 to 47 kPa, which is lower than 56 kPa.\nTip: This is the last kind of question in reverse: start with the figure and finish with the table.",
        },
        {
          key: "s4-18", topic: "Data Interpretation", skill: "Calculations", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "medium",
          question: "According to Figure 1, when the temperature of water increases from 60°C to 100°C, its vapor pressure becomes about how many times as great?",
          choices: [
            "2 times",
            "3 times",
            "5 times",
            "81 times",
          ],
          answer: "C",
          explanation: "1. Read the Water line at 60°C: about 20 kPa.\n2. Read it at 100°C: about 101 kPa.\n3. Divide: $101 \\div 20 \\approx 5$.\nAnswer: {C}, 5 times.\nWhy the others are wrong:\n{A}: This guesses from the temperatures. The question asks about the pressures.\n{B}: This is too small: $20 \\times 3 = 60$ kPa, not 101 kPa.\n{D}: This subtracts, $101 - 20 = 81$. \"How many times as great\" means divide.\nTip: \"How many times as great\" means divide. \"How much greater\" means subtract.",
        },
        {
          key: "s4-19", topic: "Scientific Reasoning", skill: "Predictions", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Data Representation", difficulty: "hard",
          question: "A pressure cooker is a sealed pot in which the pressure of the gas can rise to about 200 kPa. Based on the passage, compared with water in an open pot at sea level, water in the pressure cooker will boil at:",
          choices: [
            "a higher temperature, because its vapor pressure must reach a greater value.",
            "a higher temperature, because its vapor pressure stays at 101 kPa.",
            "a lower temperature, because its vapor pressure must reach a smaller value.",
            "a lower temperature, because the molecules cannot escape from the liquid.",
          ],
          answer: "A",
          explanation: "1. A liquid boils when its vapor pressure equals the pressure around it. In the cooker, that is about 200 kPa instead of 101 kPa.\n2. Figure 1 shows that water's vapor pressure rises with temperature, and it is only 101 kPa at 100°C.\n3. To reach 200 kPa, the water must be hotter than 100°C.\nAnswer: {A}, a higher temperature, because its vapor pressure must reach a greater value.\nWhy the others are wrong:\n{B}: To boil at 200 kPa, the vapor pressure has to rise to 200 kPa, not stay at 101 kPa.\n{C}: 200 kPa is greater than 101 kPa, not smaller.\n{D}: Molecules still escape in a closed container. That's what creates vapor pressure.\nTip: Use the rule in the passage: higher surrounding pressure means a higher boiling temperature. That's also why food cooks faster in a pressure cooker.",
        },
      ],
    },
    {
      key: "s4d",
      title: "Passage IV: Mussels That Clean Water",
      figure: "science/s4d-mussels.svg",
      body: `Mussels are animals with a shell made of two hinged halves. They live on the bottoms of lakes and rivers. They feed by pumping water through their bodies and trapping algae, which are tiny organisms that float in the water. Researchers studied how quickly one kind of mussel removes algae.

In each trial, a tank was filled with 20 liters of lake water that contained 80 thousand algae cells per milliliter (mL). An air pump kept the water moving so that the algae did not settle. The tanks were kept in the dark so that the algae would not multiply.

Study 1
Four tanks were kept at 15°C. The researchers placed 0, 5, 10 or 20 mussels of similar size in the tanks. They measured the concentration of algae after 3 hours and again after 6 hours (Table 1).

Study 2
Five tanks each held 10 mussels. Each tank was kept at a different temperature. The concentration of algae was measured after 6 hours (Table 2).

All data are illustrative.`,
      questions: [
        {
          key: "s4-20", topic: "Research Summaries", skill: "Identifying Hypotheses", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "easy",
          question: "Which hypothesis were the researchers most likely testing in Study 1?",
          choices: [
            "Mussels grow faster when more algae are in the water.",
            "The more mussels there are in a tank, the faster algae are removed.",
            "Mussels remove algae faster in warm water than in cold water.",
            "Algae multiply more quickly when the water is moving.",
          ],
          answer: "B",
          explanation: "1. Find what was changed in Study 1: the number of mussels.\n2. Find what was measured: the algae left after 3 and 6 hours.\n3. The hypothesis should link those two things.\nAnswer: {B}, The more mussels there are in a tank, the faster algae are removed.\nWhy the others are wrong:\n{A}: The growth of the mussels was never measured.\n{C}: All of the tanks in Study 1 were at 15°C. Temperature was tested in Study 2.\n{D}: The water moved in every tank, and the dark kept the algae from multiplying.\nTip: A hypothesis connects what was changed to what was measured. Name both and you can spot it.",
        },
        {
          key: "s4-21", topic: "Research Summaries", skill: "Role of a Control", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "medium",
          question: "What was the main purpose of the tank with 0 mussels in Study 1?",
          choices: [
            "To provide extra algae for the mussels in the other tanks",
            "To find out how many algae one mussel can remove",
            "To keep the temperature of the other tanks the same",
            "To show how much the algae would change without any mussels",
          ],
          answer: "D",
          explanation: "1. This tank had everything the others had except mussels, so it is the control.\n2. Its algae still fell from 80 to 76 thousand cells per mL. That drop happened for other reasons.\n3. Comparing the other tanks with it shows how much the mussels really did.\nAnswer: {D}, To show how much the algae would change without any mussels.\nWhy the others are wrong:\n{A}: The tanks were separate, so nothing passed between them.\n{B}: A tank with no mussels can't show what a mussel does by itself.\n{C}: Each tank was held at 15°C on its own.\nTip: A control answers the question, \"What would have happened anyway?\"",
        },
        {
          key: "s4-22", topic: "Scientific Reasoning", skill: "Calculations", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Research Summaries", difficulty: "hard",
          question: "In Study 1, assume that the algae lost in the tank with 0 mussels were lost in every other tank as well. In the tank with 10 mussels, by how many thousand cells per mL did the mussels themselves lower the algae concentration in 6 hours?",
          choices: [
            "29",
            "47",
            "51",
            "55",
          ],
          answer: "B",
          explanation: "1. Total drop with 10 mussels: $80 - 29 = 51$.\n2. Drop with no mussels: $80 - 76 = 4$.\n3. The drop caused by the mussels is $51 - 4 = 47$ thousand cells per mL.\nAnswer: {B}, 47.\nWhy the others are wrong:\n{A}: This is the concentration left after 6 hours, not the amount removed.\n{C}: This is the total drop, $80 - 29$. It still includes the 4 that would have been lost without mussels.\n{D}: This adds the 4 to the total drop instead of subtracting it.\nTip: To find the effect of a treatment, subtract the change in the control from the total change.",
        },
        {
          key: "s4-23", topic: "Data Interpretation", skill: "Trends", category: "Interpretation of Data", qtype: "Research Summaries", difficulty: "medium",
          question: "According to Table 2, as the temperature increased from 5°C to 25°C, the amount of algae REMOVED from the water:",
          choices: [
            "increased at every step.",
            "decreased at every step.",
            "increased and then decreased.",
            "decreased and then increased.",
          ],
          answer: "C",
          explanation: "The table lists what was left. The question asks about what was removed, which is the reverse.\n1. Algae left: 58, 43, 29, 22, then 40.\n2. Subtract from 80 to get the algae removed: 22, 37, 51, 58, then 40.\n3. The amount removed rises up to 20°C and then falls.\nAnswer: {C}, increased and then decreased.\nWhy the others are wrong:\n{A}: From 20°C to 25°C, more algae were left (22, then 40), so less was removed.\n{B}: Up to 20°C, less and less was left, so more was being removed.\n{D}: This describes the algae left in the tank, not the algae removed.\nTip: Check whether the table shows the amount left or the amount removed. When one goes up, the other goes down.",
        },
        {
          key: "s4-24", topic: "Research Summaries", skill: "Experimental Design", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "hard",
          question: "A critic suggested that algae in Study 1 might have simply stuck to the hard surfaces of the mussels' shells. Adding which tank to Study 1 would best test this idea?",
          choices: [
            "A tank with 40 live mussels at 15°C",
            "A tank with 10 live mussels and no air pump",
            "A tank with 10 live mussels in bright light",
            "A tank with the empty shells of 10 mussels at 15°C",
          ],
          answer: "D",
          explanation: "1. The critic's idea is that the shells, not the feeding, lowered the algae.\n2. To test it, keep the shells and take away the feeding.\n3. Empty shells do that, and using the shells of 10 mussels at 15°C allows a fair comparison with the tank of 10 live mussels.\nAnswer: {D}, A tank with the empty shells of 10 mussels at 15°C.\nWhy the others are wrong:\n{A}: Live mussels both feed and have shells, so the two effects would still be mixed together.\n{B}: This changes the movement of the water. It says nothing about the shells.\n{C}: Light would let the algae multiply, which adds a new problem.\nTip: To test another explanation, keep the thing it blames and remove everything else.",
        },
        {
          key: "s4-25", topic: "Scientific Reasoning", skill: "Applying Data", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Research Summaries", difficulty: "hard",
          question: "Suppose the researchers had also tested a tank with 5 mussels at 20°C. Based on both studies, the concentration of algae after 6 hours, in thousand cells per mL, would most likely have been:",
          choices: [
            "less than 22.",
            "between 22 and 48.",
            "between 48 and 76.",
            "greater than 76.",
          ],
          answer: "B",
          explanation: "Compare the new tank with two tested tanks that each differ from it in one way.\n1. Change only the temperature: 5 mussels at 15°C left 48. Table 2 shows that mussels remove more at 20°C than at 15°C, so expect less than 48.\n2. Change only the number of mussels: 10 mussels at 20°C left 22. Fewer mussels remove less, so expect more than 22.\n3. The result should fall between 22 and 48.\nAnswer: {B}, between 22 and 48.\nWhy the others are wrong:\n{A}: Ten mussels at 20°C left 22. Half as many mussels should leave more algae than that.\n{C}: Five mussels at 15°C left 48. At 20°C they should remove more, not less.\n{D}: This is more than was left with no mussels at all.\nTip: For a condition that wasn't tested, use one neighbor for the lower limit and another for the upper limit.",
        },
      ],
    },
  ],
};
