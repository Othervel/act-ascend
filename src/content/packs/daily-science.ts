import type { Pack } from "./types";

// Original questions written for ACT Ascend, one a day. Everyday practice leaves them out so they stay fresh for the daily.
export const dailyScience: Pack = {
  id: "daily-science",
  title: "Daily Science questions",
  subject: "science",
  description: "Twenty short experiments and data sets with one question each, one a day.",
  passages: [
    {
      key: "ds01p", title: "Pondweed and Light",
      body: "A student counted the oxygen bubbles that a pondweed plant released each minute at different distances from a lamp. At 10 cm the plant released 42 bubbles per minute. At 20 cm it released 24, at 30 cm it released 13, and at 40 cm it released 7. All data are illustrative.",
      questions: [
        { key: "ds01", topic: "Data Interpretation", skill: "Trends", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "easy", question: "Based on the results, as the distance from the lamp increased, the number of bubbles released per minute:", choices: ["increased only.", "decreased only.", "increased, then decreased.", "stayed about the same."], answer: "B", explanation: "1. List the counts in order of distance: 42, 24, 13, 7.\n2. Every count is lower than the one before it.\n3. So the number only decreased.\nAnswer: {B}, decreased only.\nWhy the others are wrong:\n{A}: The numbers go down, not up.\n{C}: There is no rise anywhere in the list.\n{D}: 42 and 7 are far apart.\nTip: For a trend, read the numbers in order and watch for a turn. If there isn't one, it's \"only.\"" },
      ],
    },
    {
      key: "ds02p", title: "Salt and Boiling",
      body: "Students dissolved 0, 10, 20 or 30 grams of salt in 500 mL of water. They heated each sample on the same burner and recorded the temperature at which it boiled.",
      questions: [
        { key: "ds02", topic: "Research Summaries", skill: "Independent Variable", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "easy", question: "Which variable did the students change on purpose?", choices: ["The volume of water", "The boiling temperature", "The mass of salt", "The type of burner"], answer: "C", explanation: "1. Ask what is different from one sample to the next by design.\n2. The salt was 0, 10, 20 or 30 grams.\n3. So the mass of salt was changed on purpose.\nAnswer: {C}, The mass of salt.\nWhy the others are wrong:\n{A}: Every sample had 500 mL of water.\n{B}: This was measured, not chosen.\n{D}: The same burner was used each time.\nTip: The variable you change is the independent one. The one you measure is the dependent one." },
      ],
    },
    {
      key: "ds03p", title: "A Stretching Spring",
      body: "A spring was hung from a hook and masses were added. With 100 g it stretched 4 cm. With 200 g it stretched 8 cm, and with 300 g it stretched 12 cm. All data are illustrative.",
      questions: [
        { key: "ds03", topic: "Data Interpretation", skill: "Interpolation", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "medium", question: "If a 250 g mass had been tested, the spring would most likely have stretched:", choices: ["10 cm.", "6 cm.", "9 cm.", "14 cm."], answer: "A", explanation: "1. Find the pattern: every extra 100 g adds 4 cm.\n2. 250 g is halfway between 200 g and 300 g.\n3. Halfway between 8 cm and 12 cm is 10 cm.\nAnswer: {A}, 10 cm.\nWhy the others are wrong:\n{B}: This is halfway between 4 cm and 8 cm, which fits 150 g.\n{C}: This is above 8 cm but not halfway to 12 cm.\n{D}: This is more than the stretch for 300 g.\nTip: For a value between two tested ones, the answer has to fall between their results." },
      ],
    },
    {
      key: "ds04p", title: "Growing With Music",
      body: "A class grew 30 bean plants. Ten heard classical music for 3 hours a day, ten heard rock music for 3 hours a day, and ten heard no music. All 30 got the same light, water and soil.",
      questions: [
        { key: "ds04", topic: "Research Summaries", skill: "Role of a Control", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "easy", question: "What was the purpose of the plants that heard no music?", choices: ["To test if beans need water", "To make the experiment longer", "To replace plants that died", "To give a baseline for comparison"], answer: "D", explanation: "1. The question behind the experiment is whether music changes growth.\n2. To answer it, you need to know how plants grow without music.\n3. The no-music plants give that baseline.\nAnswer: {D}, To give a baseline for comparison.\nWhy the others are wrong:\n{A}: All the plants got the same water, so water wasn't tested.\n{B}: The extra plants don't change how long it lasted.\n{C}: Nothing says they were spares.\nTip: The control group gets everything except the thing being tested." },
      ],
    },
    {
      key: "ds05p", title: "Sound Through Materials",
      body: "The speed of sound was measured in four materials at the same temperature. It traveled about 340 meters per second in air, 1,480 in water, 3,600 in brick and 5,100 in aluminum. A student claimed that sound travels faster in solids than in liquids or gases.",
      questions: [
        { key: "ds05", topic: "Scientific Reasoning", skill: "Relationships", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "medium", question: "Do the data support the student's claim?", choices: ["No, because sound was slowest in air.", "No, because water was faster than air.", "Yes, because brick and aluminum had the highest speeds.", "Yes, because sound traveled at the same speed in all solids."], answer: "C", explanation: "1. Sort the materials: air is a gas, water is a liquid, and brick and aluminum are solids.\n2. Compare: 3,600 and 5,100 are both higher than 340 and 1,480.\n3. The data support the claim, and that is the reason.\nAnswer: {C}, Yes, because brick and aluminum had the highest speeds.\nWhy the others are wrong:\n{A}: Sound being slowest in air, a gas, fits the claim.\n{B}: This compares a liquid with a gas and says nothing against solids.\n{D}: Brick and aluminum had different speeds.\nTip: On \"yes, because\" questions, check the reason as well as the yes. Both have to be right." },
      ],
    },
    {
      key: "ds06p", title: "Cooling Tea",
      body: "A cup of tea was left on a table. Its temperature was 90°C at the start, 70°C after 10 minutes, 57°C after 20 minutes and 49°C after 30 minutes. All data are illustrative.",
      questions: [
        { key: "ds06", topic: "Data Interpretation", skill: "Calculations", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "easy", question: "By how much did the tea's temperature drop during the first 20 minutes?", choices: ["33°C", "20°C", "13°C", "41°C"], answer: "A", explanation: "1. Find the starting temperature: 90°C.\n2. Find the temperature at 20 minutes: 57°C.\n3. Subtract: 90 − 57 = 33.\nAnswer: {A}, 33°C.\nWhy the others are wrong:\n{B}: This is the drop in the first 10 minutes.\n{C}: This is the drop from 10 to 20 minutes only.\n{D}: This is the drop over all 30 minutes.\nTip: Circle the time range in the question before you subtract." },
      ],
    },
    {
      key: "ds07p", title: "The Missing Frogs",
      body: "The number of frogs in a pond fell by half in five years. Scientist 1 says that a fungus carried in by new frogs infected the others. Scientist 2 says that fertilizer from nearby fields washed into the pond and harmed the eggs.",
      questions: [
        { key: "ds07", topic: "Conflicting Viewpoints", skill: "Identifying Viewpoints", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "medium", question: "Which scientist would expect the number of frogs to recover if fertilizer were kept out of the pond?", choices: ["Scientist 1 only", "Scientist 2 only", "Both scientists", "Neither scientist"], answer: "B", explanation: "1. Match each cause to its scientist: Scientist 1 blames a fungus, Scientist 2 blames fertilizer.\n2. Keeping fertilizer out removes only the second cause.\n3. So only Scientist 2 would expect a recovery.\nAnswer: {B}, Scientist 2 only.\nWhy the others are wrong:\n{A}: For Scientist 1, the fungus would still be there.\n{C}: Scientist 1 doesn't blame fertilizer.\n{D}: Removing the cause is just what Scientist 2 would want to do.\nTip: Write a two-word label for each viewpoint (1: fungus, 2: fertilizer) and the questions get much faster." },
      ],
    },
    {
      key: "ds08p", title: "Paper Towels",
      body: "To find out which brand of paper towel holds the most water, a student dipped one sheet of each brand in water for 10 seconds and then weighed it. The sheets were different sizes.",
      questions: [
        { key: "ds08", topic: "Research Summaries", skill: "Controlled Variables", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "medium", question: "Which change would most improve the experiment?", choices: ["Using colored water", "Dipping the sheets for different times", "Testing only one brand", "Cutting every sheet to the same size"], answer: "D", explanation: "1. Ask what else was different besides the brand: the size of the sheets.\n2. A bigger sheet could hold more water just because it's bigger.\n3. Making the sheets the same size makes the test fair.\nAnswer: {D}, Cutting every sheet to the same size.\nWhy the others are wrong:\n{A}: Color wouldn't change how much water a sheet holds.\n{B}: This adds another difference between the brands.\n{C}: With one brand there's nothing to compare.\nTip: In a fair test, only one thing differs. Look for the second difference and fix it." },
      ],
    },
    {
      key: "ds09p", title: "Four Planets",
      body: "Four planets take these times to go around the Sun once: Mercury, 88 days. Venus, 225 days. Earth, 365 days. Mars, 687 days. Mercury is the closest of the four to the Sun, followed by Venus, Earth and Mars.",
      questions: [
        { key: "ds09", topic: "Data Interpretation", skill: "Reading Tables", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "easy", question: "Which planet takes closest to twice as long as Earth to go around the Sun?", choices: ["Mars", "Venus", "Mercury", "None of the planets listed"], answer: "A", explanation: "1. Find twice Earth's time: 2 × 365 = 730 days.\n2. Look for the closest value: Mars takes 687 days.\n3. The others are shorter than Earth's own time.\nAnswer: {A}, Mars.\nWhy the others are wrong:\n{B}: Venus takes 225 days, less than Earth.\n{C}: Mercury takes 88 days, the shortest of all.\n{D}: Mars is close to 730, so one planet does fit.\nTip: Work out the target number first, then look for the nearest match." },
      ],
    },
    {
      key: "ds10p", title: "Yeast and Temperature",
      body: "Yeast was mixed with sugar water, and the gas it made in one hour was collected. At 10°C it made 5 mL. At 20°C it made 18 mL, at 35°C it made 46 mL, and at 60°C it made 0 mL. The students concluded that very high heat kills yeast. All data are illustrative.",
      questions: [
        { key: "ds10", topic: "Scientific Reasoning", skill: "Predictions", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Research Summaries", difficulty: "medium", question: "If the students are right, how much gas would yeast at 80°C most likely make in one hour?", choices: ["About 60 mL", "About 46 mL", "About 0 mL", "About 18 mL"], answer: "C", explanation: "1. At 60°C the yeast made no gas, and the students say heat killed it.\n2. 80°C is even hotter.\n3. Dead yeast makes no gas, so expect about 0 mL.\nAnswer: {C}, About 0 mL.\nWhy the others are wrong:\n{A}: This assumes gas keeps rising with heat, but it had already dropped to 0.\n{B}: This was the result at 35°C.\n{D}: This was the result at 20°C.\nTip: Check whether a trend turns around before you extend it." },
      ],
    },
    {
      key: "ds11p", title: "The Great Stones",
      body: "Two students explain how ancient builders moved stones that weighed many tons. Student 1 says they pulled the stones on wooden rollers. Student 2 says they slid them on sleds over wet sand, because damp sand is firmer and creates less drag.",
      questions: [
        { key: "ds11", topic: "Conflicting Viewpoints", skill: "Shared Assumptions", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "hard", question: "Which statement would both students agree with?", choices: ["Wet sand was needed to move the stones.", "The builders reduced friction to move the stones.", "Trees must have grown near the building site.", "The stones weighed less than people think."], answer: "B", explanation: "1. Find what each method does: rollers make a stone easier to pull, and wet sand creates less drag.\n2. Both cut down on friction.\n3. So both students would agree with that.\nAnswer: {B}, The builders reduced friction to move the stones.\nWhy the others are wrong:\n{A}: Only Student 2 mentions wet sand.\n{C}: Only Student 1's idea depends on logs, and even then the trees could have come from far away.\n{D}: Neither one questions the weight.\nTip: For \"both would agree,\" cross out anything that only one viewpoint mentions." },
      ],
    },
    {
      key: "ds12p", title: "Lake Depth",
      body: "Scientists measured a lake in summer. At the surface the water was 24°C. At 5 m it was 23°C, at 10 m it was 11°C, at 15 m it was 7°C, and at 20 m it was 6°C. All data are illustrative.",
      questions: [
        { key: "ds12", topic: "Data Interpretation", skill: "Trends", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "medium", question: "Between which two depths did the temperature change the most?", choices: ["0 m and 5 m", "10 m and 15 m", "15 m and 20 m", "5 m and 10 m"], answer: "D", explanation: "1. Find each change: 24 to 23 is 1 degree. 23 to 11 is 12 degrees. 11 to 7 is 4 degrees. 7 to 6 is 1 degree.\n2. The biggest is 12 degrees.\n3. It falls between 5 m and 10 m.\nAnswer: {D}, 5 m and 10 m.\nWhy the others are wrong:\n{A}: Only 1 degree of change.\n{B}: Only 4 degrees of change.\n{C}: Only 1 degree of change.\nTip: \"Changed the most\" means the biggest difference, not the biggest number." },
      ],
    },
    {
      key: "ds13p", title: "Moths on Bark",
      body: "A researcher pinned paper moths to dark tree trunks. Half were dark gray and half were pale. After one day, birds had pecked 12 of 50 dark moths and 34 of 50 pale moths. All data are illustrative.",
      questions: [
        { key: "ds13", topic: "Research Summaries", skill: "Identifying Hypotheses", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "medium", question: "The researcher was most likely testing which hypothesis?", choices: ["Moths that match the bark are pecked less often.", "Birds prefer real moths to paper ones.", "Dark trees attract more birds than pale trees do.", "Moths change color to match the bark."], answer: "A", explanation: "1. Find what differed: the color of the moths.\n2. Find what was measured: how many were pecked by birds.\n3. So the test asks whether matching the bark protects a moth.\nAnswer: {A}, Moths that match the bark are pecked less often.\nWhy the others are wrong:\n{B}: No real moths were used.\n{C}: Only dark trees were used.\n{D}: Paper moths can't change color.\nTip: A hypothesis links the thing that was changed to the thing that was measured." },
      ],
    },
    {
      key: "ds14p", title: "Which Falls First",
      body: "A student dropped a flat sheet of paper and a crumpled sheet of the same size and kind of paper from 2 m. The flat sheet took 1.9 seconds to land and the crumpled one took 0.7 seconds. The student claimed, \"Heavier objects always fall faster.\" All data are illustrative.",
      questions: [
        { key: "ds14", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Research Summaries", difficulty: "hard", question: "Do the results support the claim?", choices: ["Yes, because the crumpled sheet landed first.", "Yes, because the crumpled sheet was heavier.", "No, because both sheets weighed the same.", "No, because the flat sheet landed first."], answer: "C", explanation: "1. Compare the weights: both sheets are the same size and kind of paper, so they weigh the same.\n2. They landed at different times even though their weights matched.\n3. The difference came from shape and air, not weight, so the results don't support the claim.\nAnswer: {C}, No, because both sheets weighed the same.\nWhy the others are wrong:\n{A}: It did land first, but not because of its weight.\n{B}: Crumpling paper doesn't add weight.\n{D}: The flat sheet landed last.\nTip: Before you accept a claim, check that the experiment actually changed the thing the claim is about." },
      ],
    },
    {
      key: "ds15p", title: "Two Fertilizers",
      body: "In Study 1, plants given 5 g of Fertilizer X grew 12 cm, and plants given 10 g grew 18 cm. In Study 2, plants given 5 g of Fertilizer Y grew 15 cm, and plants given 10 g grew 16 cm. All other conditions were the same. All data are illustrative.",
      questions: [
        { key: "ds15", topic: "Data Interpretation", skill: "Combining Results", category: "Interpretation of Data", qtype: "Research Summaries", difficulty: "medium", question: "Which treatment produced the most growth?", choices: ["5 g of Fertilizer X", "5 g of Fertilizer Y", "10 g of Fertilizer Y", "10 g of Fertilizer X"], answer: "D", explanation: "1. List all four results: X at 5 g is 12 cm, X at 10 g is 18 cm, Y at 5 g is 15 cm, Y at 10 g is 16 cm.\n2. The highest is 18 cm.\n3. That was 10 g of Fertilizer X.\nAnswer: {D}, 10 g of Fertilizer X.\nWhy the others are wrong:\n{A}: This grew 12 cm, the least of all.\n{B}: This grew 15 cm. It was the better one at 5 g, but not the best overall.\n{C}: This grew 16 cm, less than 18 cm.\nTip: When a question covers two studies, put every result in one list before you compare." },
      ],
    },
    {
      key: "ds16p", title: "Battery Life",
      body: "A student wanted to compare two brands of battery. The student put one battery of each brand in identical flashlights and timed how long each stayed lit. Brand P lasted 6.1 hours and Brand Q lasted 5.9 hours. All data are illustrative.",
      questions: [
        { key: "ds16", topic: "Research Summaries", skill: "Experimental Design", category: "Scientific Investigation", qtype: "Research Summaries", difficulty: "medium", question: "Which step would make the student's conclusion more reliable?", choices: ["Testing several batteries of each brand", "Using a different flashlight for each brand", "Stopping the test after 5 hours", "Timing Brand P only"], answer: "A", explanation: "1. The two times are close: 6.1 and 5.9 hours.\n2. With one battery of each, a small difference could be luck.\n3. Testing several of each shows whether the difference holds up.\nAnswer: {A}, Testing several batteries of each brand.\nWhy the others are wrong:\n{B}: Different flashlights would add another difference.\n{C}: Both would still be lit at 5 hours, so nothing could be compared.\n{D}: A comparison needs both brands.\nTip: More trials make a result more reliable. Look for that choice whenever a test was done only once." },
      ],
    },
    {
      key: "ds17p", title: "The Growing Crystal",
      body: "A crystal was measured at the same time each day. It was 2 mm wide on day 1, 5 mm on day 2, 8 mm on day 3 and 11 mm on day 4. All data are illustrative.",
      questions: [
        { key: "ds17", topic: "Data Interpretation", skill: "Extrapolation", category: "Interpretation of Data", qtype: "Data Representation", difficulty: "medium", question: "If the pattern continued, how wide was the crystal on day 6?", choices: ["14 mm", "17 mm", "20 mm", "22 mm"], answer: "B", explanation: "1. Find the daily change: 5 − 2 = 3, and it stays at 3 mm a day.\n2. Day 5 would be 11 + 3 = 14 mm.\n3. Day 6 would be 14 + 3 = 17 mm.\nAnswer: {B}, 17 mm.\nWhy the others are wrong:\n{A}: This is day 5. The question asks about day 6.\n{C}: This is day 7.\n{D}: This doubles the day 4 width.\nTip: When you extend a pattern, count the steps. It's easy to stop one short." },
      ],
    },
    {
      key: "ds18p", title: "A Dry Streambed",
      body: "A long, winding channel was found on a dry plain. Geologist 1 says it was carved by flowing water. Geologist 2 says it was carved by lava. Water leaves behind rounded pebbles, while lava leaves behind dark volcanic rock.",
      questions: [
        { key: "ds18", topic: "Conflicting Viewpoints", skill: "New Evidence", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Conflicting Viewpoints", difficulty: "medium", question: "Finding many rounded pebbles in the channel would most strengthen the view of:", choices: ["Geologist 2 only.", "both geologists equally.", "Geologist 1 only.", "neither geologist."], answer: "C", explanation: "1. Match the evidence to its cause: water leaves rounded pebbles.\n2. Geologist 1 says water carved the channel.\n3. So the pebbles support Geologist 1 and not Geologist 2.\nAnswer: {C}, Geologist 1 only.\nWhy the others are wrong:\n{A}: Lava leaves dark volcanic rock, not rounded pebbles.\n{B}: The pebbles point to only one of the two causes.\n{D}: They fit the water explanation directly.\nTip: For new evidence, ask which viewpoint predicted it." },
      ],
    },
    {
      key: "ds19p", title: "Which Floats?",
      body: "An object floats in water if its density is less than 1.00 gram per cubic centimeter. A student found these densities: cork, 0.24. Ice, 0.92. Rubber, 1.10. Aluminum, 2.70.",
      questions: [
        { key: "ds19", topic: "Scientific Reasoning", skill: "Applying Data", category: "Evaluation of Models, Inferences and Experimental Results", qtype: "Research Summaries", difficulty: "easy", question: "How many of the four materials would float in water?", choices: ["One", "Two", "Three", "Four"], answer: "B", explanation: "1. The rule: a density below 1.00 floats.\n2. Check each one: cork 0.24 yes, ice 0.92 yes, rubber 1.10 no, aluminum 2.70 no.\n3. That makes two.\nAnswer: {B}, Two.\nWhy the others are wrong:\n{A}: Cork floats, but so does ice.\n{C}: Rubber, at 1.10, is above 1.00, so it sinks.\n{D}: Rubber and aluminum both sink.\nTip: When a passage gives you a rule with a cutoff, test each value against it one at a time." },
      ],
    },
    {
      key: "ds20p", title: "Pendulum Swings",
      body: "Students timed 10 swings of a pendulum. With a 25 cm string and a 50 g mass, 10 swings took 10 seconds. With a 25 cm string and a 100 g mass, they took 10 seconds. With a 100 cm string and a 50 g mass, they took 20 seconds. Times are rounded to the nearest second.",
      questions: [
        { key: "ds20", topic: "Data Interpretation", skill: "Reading Tables", category: "Interpretation of Data", qtype: "Research Summaries", difficulty: "easy", question: "Based on the results, which change made the swings take longer?", choices: ["A heavier mass", "A lighter mass", "A shorter string", "A longer string"], answer: "D", explanation: "1. Compare the first two trials: only the mass changed, and the time stayed at 10 seconds.\n2. Compare the first and third trials: only the string changed, and the time went from 10 to 20 seconds.\n3. So a longer string made the swings take longer.\nAnswer: {D}, A longer string.\nWhy the others are wrong:\n{A}: Doubling the mass didn't change the time.\n{B}: 50 g and 100 g took the same time.\n{C}: The shorter string gave the shorter time.\nTip: Compare two trials where only one thing is different. That tells you what caused the change." },
      ],
    },
  ],
};
