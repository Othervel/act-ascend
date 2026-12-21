import type { Pack, PackQuestion } from "./types";

// Original passages, data and questions written for ACT Ascend in the style of the ACT Science section.
// The data are illustrative: realistic, internally consistent and made up for practice.
const IOD = "Interpretation of Data";
const SIN = "Scientific Investigation";
const EMI = "Evaluation of Models, Inferences and Experimental Results";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceScience3: Pack = {
  id: "practice-science-3",
  title: "Science practice set 3 (experiments)",
  subject: "science",
  description: "Four longer passages and 25 questions on designing studies, reading trickier graphs and using basic science you already know.",
  passages: [
    {
      key: "s3a",
      title: "Passage I: Sediment in Moving Water",
      figure: "science/s3a-sediment.svg",
      body: `Rivers move loose material called sediment, which ranges from fine clay to large pebbles. A grain resting on the riverbed stays put until the water flows fast enough to lift or roll it. In this passage, the pickup speed of a grain is the lowest flow speed that starts the grain moving.

Two effects control the pickup speed. Larger grains have more mass, so a stronger flow is needed to move them. Very fine grains have little mass, but they tend to stick to one another, so they can also be hard to move.

In an illustrative laboratory study, researchers spread quartz grains of a single size along the bottom of a long, clear tank. They slowly increased the flow speed until grains began to move, and recorded that speed. They repeated the test with ten different grain diameters, from 0.01 millimeter (mm) to 10 mm. Figure 1 shows the results. The horizontal axis is a logarithmic scale, on which each labeled value is 10 times the one before it. The lines between labeled values mark 2, 3, 4 and so on up to 9 times the labeled value to their left.

The researchers also measured the usual flow speed near the bed at four sites on one river, once in the dry season and once during a flood (Table 1). Assume that quartz grains at these sites have the same pickup speeds as the grains in the laboratory.`,
      questions: withType("Data Representation", [
        {
          key: "s3-01", topic: "Data Interpretation", skill: "Logarithmic Scales", category: IOD, difficulty: "easy",
          question: "According to Figure 1, the pickup speed was 45 cm/s for grains with a diameter closest to:",
          choices: ["0.2 mm.", "1.3 mm.", "2.0 mm.", "3.7 mm."], answer: "C",
          explanation: "1. Find 45 cm/s on the vertical axis, halfway between 40 and 50, and go across to the plotted point at that height.\n2. Go straight down. The point sits on the first line to the right of 1 mm.\n3. The passage says the lines mark 2, 3, 4 and so on times the labeled value, so the first line after 1 mm is 2 mm.\nAnswer: {C}, 2.0 mm.\nWhy the others are wrong:\n{A}: 0.2 mm is the first line after 0.1, one labeled value too far left. The pickup speed there is 20 cm/s.\n{B}: 1.3 mm comes from seeing the point three-tenths of the way across and adding 0.3 to 1.\n{D}: 3.7 mm treats the space from 1 to 10 as evenly spaced: three-tenths of the way from 1 to 10 would be 3.7 on an ordinary scale.\nTip: On a logarithmic axis, count lines instead of measuring distance. The lines crowd together as they near the next labeled value.",
        },
        {
          key: "s3-02", topic: "Data Interpretation", skill: "Trends", category: IOD, difficulty: "medium",
          question: "According to Figure 1, as grain diameter increased from 0.01 mm to 10 mm, the pickup speed:",
          choices: [
            "increased over the entire range.",
            "decreased until about 0.2 mm, then increased.",
            "decreased until about 2 mm, then increased.",
            "increased until about 0.2 mm, then decreased.",
          ],
          answer: "B",
          explanation: "1. Follow the curve from left to right. It starts at 80 cm/s and drops.\n2. Find the lowest point: 20 cm/s, on the first line to the right of 0.1 mm. That is 0.2 mm.\n3. After that point the curve climbs to 105 cm/s at 10 mm.\nAnswer: {B}, decreased until about 0.2 mm, then increased.\nWhy the others are wrong:\n{A}: This describes only the right side of the curve. It ignores the fine grains, whose pickup speeds drop as the grains get larger.\n{C}: The direction is right, but the turning point is not. At 2 mm the curve is already climbing, at 45 cm/s.\n{D}: This flips the curve upside down.\nTip: Before you choose a one-direction trend, trace the whole curve with your finger. A dip or a peak changes the answer.",
        },
        {
          key: "s3-03", topic: "Data Interpretation", skill: "Interpolation", category: IOD, difficulty: "medium",
          question: "Suppose the researchers had also tested grains with a diameter of 3 mm. Based on Figure 1, the pickup speed would most likely have been closest to:",
          choices: ["21 cm/s.", "47 cm/s.", "57 cm/s.", "68 cm/s."], answer: "C",
          explanation: "1. Find 3 mm: it's the second line to the right of 1 mm.\n2. It lies between the tested points at 2 mm (45 cm/s) and 5 mm (72 cm/s), so the answer is between those speeds.\n3. On this axis, 3 mm is a little less than halfway from 2 mm to 5 mm. A little less than halfway from 45 to 72 is about 57 cm/s.\nAnswer: {C}, 57 cm/s.\nWhy the others are wrong:\n{A}: 21 cm/s is the curve's height at 0.3 mm, the matching line in the wrong section of the axis.\n{B}: 47 cm/s comes from a straight-line estimate between 1 mm and 10 mm with ordinary spacing. It ignores the points at 2 mm and 5 mm.\n{D}: 68 cm/s is the average of the speeds at 1 mm and 10 mm (30 and 105). The curve isn't a straight line between them.\nTip: To estimate between points, use the two closest neighbors, not the ends of the section.",
        },
        {
          key: "s3-04", topic: "Data Interpretation", skill: "Combining Results", category: IOD, difficulty: "hard",
          question: "Based on Figure 1 and Table 1, at which sites would quartz grains 1 mm in diameter be picked up by the usual flow during the flood but NOT during the dry season?",
          choices: ["Sites 1 and 2 only", "Sites 1, 2 and 3 only", "Sites 1, 2 and 4 only", "Site 3 only"], answer: "A",
          explanation: "Get the needed speed from the figure, then test each site against it twice.\n1. In Figure 1, the pickup speed for 1 mm grains is 30 cm/s.\n2. Flood speed must be at least 30: Site 1 (38), Site 2 (60) and Site 3 (95) pass. Site 4 (27) does not.\n3. Dry-season speed must be below 30: Site 1 (15) and Site 2 (26) pass. Site 3 (40) does not, because its grains already move in the dry season.\n4. Sites 1 and 2 pass both tests.\nAnswer: {A}, Sites 1 and 2 only.\nWhy the others are wrong:\n{B}: This list checks only the flood column. Site 3 is fast enough in both seasons.\n{C}: This list checks only the dry season. At Site 4 the flow is too slow even in the flood.\n{D}: Site 3 is the only site where the grains move in the dry season, which is the opposite of what was asked.\nTip: Turn a \"this but NOT that\" question into two separate yes-or-no tests, and write each site's results down.",
        },
        {
          key: "s3-05", topic: "Data Interpretation", skill: "Rates of Change", category: IOD, difficulty: "hard",
          question: "Consider three ranges of grain diameter in Figure 1: Range X (0.01 mm to 0.02 mm), Range Y (1 mm to 2 mm) and Range Z (5 mm to 10 mm). Which list orders the ranges from the greatest to the least change in pickup speed per millimeter of diameter?",
          choices: ["Z, X, Y", "Z, Y, X", "Y, X, Z", "X, Y, Z"], answer: "D",
          explanation: "\"Per millimeter\" means a rate: divide the change in speed by the change in diameter.\n1. Range X: from 80 to 56 cm/s is a change of 24 over 0.01 mm. $24 \\div 0.01 = 2{,}400$ cm/s per mm.\n2. Range Y: from 30 to 45 cm/s is a change of 15 over 1 mm, or 15 cm/s per mm.\n3. Range Z: from 72 to 105 cm/s is a change of 33 over 5 mm. $33 \\div 5 = 6.6$ cm/s per mm.\n4. Greatest to least: X, Y, Z.\nAnswer: {D}, X, Y, Z.\nWhy the others are wrong:\n{A}: This orders the ranges by total change (33, 24, 15) and never divides by the width of the range.\n{B}: This is the reverse order. It assumes the biggest grains must have the biggest rate.\n{C}: This puts the smallest total change first, so it uses height only and lists it backward.\nTip: On a logarithmic axis, equal widths on the page aren't equal amounts. All three ranges look the same width here, so calculate the rate.",
        },
        {
          key: "s3-06", topic: "Scientific Reasoning", skill: "Density", category: IOD, difficulty: "medium",
          question: "A dry piece of pumice, a rock full of sealed air pockets, has a mass of 50 g and a volume of 80 cm³. A quartz pebble has a mass of 5.3 g and a volume of 2.0 cm³. Both are placed in still river water. Which object will sink, and why?",
          choices: [
            "The pumice only, because its mass is greater than the pebble's.",
            "The pebble only, because its density is greater than the water's.",
            "The pumice only, because its volume is greater than the pebble's.",
            "The pebble only, because its volume is less than the pumice's.",
          ],
          answer: "B",
          explanation: "An object sinks in water if its density is greater than the density of water, which is about 1.0 g/cm³. You're expected to know that number.\n1. Density is mass divided by volume. Pumice: $50 \\div 80 \\approx 0.63$ g/cm³, less than water, so it floats.\n2. Pebble: $5.3 \\div 2.0 = 2.65$ g/cm³, more than water, so it sinks.\nAnswer: {B}, the pebble only, because its density is greater than the water's.\nWhy the others are wrong:\n{A}: The pumice does have more mass, but heavy isn't the same as dense. Its mass is spread over a large volume.\n{C}: A large volume doesn't make an object sink. For a given mass, more volume means a lower density.\n{D}: The pebble does sink, but not because it's small. A small piece of pumice would still float.\nTip: Never decide sinking or floating from mass alone. Divide mass by volume and compare the result with 1.0 g/cm³.",
        },
      ]),
    },
    {
      key: "s3b",
      title: "Passage II: Testing Helmet Foam",
      figure: "science/s3b-helmet.svg",
      body: `A bicycle helmet has a foam liner that crushes during a crash. As the foam crushes, the head slows down over a longer distance, so its peak acceleration is lower. Engineers designing a new helmet tested foam liners with the drop tower shown in Figure 1.

In every trial, a new liner was strapped onto a metal model of a head, called a headform. The headform had a mass of 5.0 kilograms and held a sensor that recorded acceleration. The headform was raised until the liner was 2.0 meters above a flat steel plate, held still and then released. The sensor's peak reading was recorded in multiples of g, the acceleration due to gravity. The mass of each liner was also recorded, in grams.

The engineers set two goals. First, to be acceptable, a liner must have a peak acceleration of 250 g or less. Second, among acceptable liners, the one with the least mass is preferred, because riders are more likely to wear a light helmet.

Test 1
Liners made of foam with a density of 60 kilograms per cubic meter (kg/m³) were tested. The liners had six different thicknesses (Table 1).

Test 2
Liners 25 millimeters (mm) thick were tested. They were made of foam with four different densities (Table 2). Foam that is too soft crushes completely before the head stops, and foam that is too stiff barely crushes at all.

All data are illustrative.`,
      questions: withType("Research Summaries", [
        {
          key: "s3-07", topic: "Data Interpretation", skill: "Applying Criteria", category: IOD, difficulty: "easy",
          question: "According to Table 1, what was the thinnest liner in Test 1 that was acceptable?",
          choices: ["10 mm", "20 mm", "25 mm", "35 mm"], answer: "C",
          explanation: "1. Find the rule in the passage: an acceptable liner has a peak acceleration of 250 g or less.\n2. Go down Table 1 from the thinnest liner: 410, 310 and 260 are all over 250.\n3. The first value at or below 250 is 235 g, at 25 mm.\nAnswer: {C}, 25 mm.\nWhy the others are wrong:\n{A}: 10 mm is the thinnest liner, but it has the highest peak acceleration, 410 g. Here a high number is bad.\n{B}: 20 mm comes close, but 260 g is over the limit.\n{D}: 35 mm is acceptable and has the lowest peak, but thinner liners also pass.\nTip: Before you read the table, decide whether the goal calls for high numbers or low numbers.",
        },
        {
          key: "s3-08", topic: "Data Interpretation", skill: "Trade-offs", category: IOD, difficulty: "medium",
          question: "Based on both of the engineers' goals and the results of Tests 1 and 2, which liner is preferred?",
          choices: [
            "10 mm thick, 60 kg/m³",
            "25 mm thick, 45 kg/m³",
            "25 mm thick, 60 kg/m³",
            "35 mm thick, 60 kg/m³",
          ],
          answer: "B",
          explanation: "Goal 1 decides which liners stay in. Goal 2 picks the winner from those.\n1. List the liners at 250 g or less. Test 1: 25 mm (235), 30 mm (222) and 35 mm (216). Test 2: 45 kg/m³ (245) and 60 kg/m³ (235).\n2. Compare their masses: 150, 180 and 210 grams in Test 1; 113 and 150 grams in Test 2.\n3. The least is 113 grams, the liner 25 mm thick with a density of 45 kg/m³.\nAnswer: {B}, 25 mm thick, 45 kg/m³.\nWhy the others are wrong:\n{A}: This is the lightest liner of all, at 60 grams, but its 410 g peak breaks the first goal.\n{C}: This is the lightest acceptable liner in Test 1, but a lighter one passes in Test 2.\n{D}: This has the lowest peak acceleration. Goal 1 asks only for 250 g or less, and this liner has more mass than others that pass.\nTip: With a limit and a goal, cross out everything that breaks the limit first. Only then look for the best of what's left.",
        },
        {
          key: "s3-09", topic: "Data Interpretation", skill: "Extrapolation", category: IOD, difficulty: "hard",
          question: "If a liner 40 mm thick had been tested in Test 1, its peak acceleration would most likely have been closest to:",
          choices: ["177 g.", "203 g.", "213 g.", "222 g."], answer: "C",
          explanation: "The peak keeps falling, but by less each time. Look at the size of each drop.\n1. Subtract down Table 1: 410 to 310 is 100, then 50, 25, 13 and 6. Each drop is about half of the one before.\n2. The next drop should be about half of 6, or 3.\n3. $216 - 3 = 213$ g.\nAnswer: {C}, 213 g.\nWhy the others are wrong:\n{A}: 177 g treats the trend as a straight line. The average drop is $194 \\div 5 \\approx 39$, and $216 - 39 = 177$.\n{B}: 203 g repeats the earlier drop of 13, but the drops have already become smaller than that.\n{D}: 222 g is the value at 30 mm. Going back up to it would reverse the trend.\nTip: When values level off, extend the pattern of the differences, not the average slope.",
        },
        {
          key: "s3-10", topic: "Research Summaries", skill: "Experimental Procedure", category: SIN, difficulty: "medium",
          question: "Why did the engineers most likely use a new liner in every trial instead of using the same liner again?",
          choices: [
            "Foam crushed in one trial might absorb an impact differently in the next.",
            "A new liner lets the headform reach the steel plate at a greater speed.",
            "Each trial had to test a liner with a different thickness and density.",
            "A new liner keeps the mass of the metal headform at 5.0 kilograms.",
          ],
          answer: "A",
          explanation: "Ask what would go wrong if the step were skipped.\n1. The passage says a foam liner works by crushing.\n2. If a crushed liner were used again, it would start out thinner or damaged, so its next result might not match that of a fresh liner.\n3. A new liner gives every trial a fair start.\nAnswer: {A}, foam crushed in one trial might absorb an impact differently in the next.\nWhy the others are wrong:\n{B}: The speed depends on the drop height, which was 2.0 meters in every trial.\n{C}: Test 1 changed only thickness and Test 2 changed only density. This also doesn't explain why the liner must be new.\n{D}: The headform is metal and has the same mass whichever liner is strapped on.\nTip: For \"why this step\" questions, imagine doing the experiment without it. The answer is the problem that would appear.",
        },
        {
          key: "s3-11", topic: "Research Summaries", skill: "Experimental Design", category: SIN, difficulty: "hard",
          question: "In Test 1, thicker liners also had more mass. An engineer claims that the added mass, not the added thickness, lowered the peak acceleration. Which new test would best check this claim?",
          choices: [
            "Drop liners that have different thicknesses and are made of foams with different densities.",
            "Drop 25 mm, 60 kg/m³ liners from several different heights.",
            "Repeat Test 1 with three new liners of each of the six thicknesses.",
            "Drop 25 mm, 60 kg/m³ liners with different small weights attached.",
          ],
          answer: "D",
          explanation: "Two things changed together in Test 1, thickness and mass. A good test changes one and holds the other still.\n1. The claim is about mass, so mass should change.\n2. Thickness, foam density and drop height should all stay the same.\n3. Attaching small weights to identical liners does exactly that. If the peak doesn't fall as weight is added, the claim is weakened.\nAnswer: {D}, drop 25 mm, 60 kg/m³ liners with different small weights attached.\nWhy the others are wrong:\n{A}: This changes thickness, density and mass at once, so you couldn't tell which one mattered.\n{B}: This tests drop height, a new variable. Neither the liner's mass nor its thickness would change.\n{C}: Repeating trials makes the averages more reliable, but thickness and mass would still change together.\nTip: To separate two linked variables, look for the choice that changes only the one in the claim.",
        },
        {
          key: "s3-12", topic: "Scientific Reasoning", skill: "Energy Changes", category: SIN, difficulty: "medium",
          question: "In each trial, between the moment the headform was released and the moment just before the liner touched the steel plate, how did the headform's energy change?",
          choices: [
            "Its potential energy decreased and its kinetic energy increased.",
            "Its potential energy increased and its kinetic energy decreased.",
            "Its potential energy and its kinetic energy both increased.",
            "Its potential energy and its kinetic energy both decreased.",
          ],
          answer: "A",
          explanation: "This uses two ideas from basic science. Gravitational potential energy depends on height, and kinetic energy depends on speed.\n1. The headform falls from 2.0 meters, so its height goes down and its potential energy decreases.\n2. It starts at rest and speeds up as it falls, so its kinetic energy increases.\n3. Energy is changing form, from potential to kinetic.\nAnswer: {A}, its potential energy decreased and its kinetic energy increased.\nWhy the others are wrong:\n{B}: This is reversed. It describes the headform while it's being tossed upward.\n{C}: Potential energy can't increase while the height decreases.\n{D}: Kinetic energy can't decrease while the headform speeds up.\nTip: Height goes with potential energy and speed goes with kinetic energy. Ask what happens to each one.",
        },
      ]),
    },
    {
      key: "s3c",
      title: "Passage III: Hatching Brine Shrimp",
      figure: "science/s3c-shrimp.svg",
      body: `Brine shrimp are tiny animals that live in salty lakes. Their eggs can form dry, tough-walled cysts that survive for years. When a dry cyst is placed in salt water, water moves into it through a membrane that lets water pass but holds back most salt. Only after the cyst has taken in enough water can a young shrimp, called a larva, hatch.

Students did two studies to learn which conditions are best for hatching. In both studies, they placed cysts in dishes of salt water, kept the dishes under the same lamp and used a microscope to count the larvae after 48 hours. In both studies they also kept one extra dish that held salt water but no cysts, and they checked it for larvae after 48 hours. None were found.

Study 1
The students placed 200 cysts in each of six dishes. Each dish held water with a different salinity, or salt concentration, in grams of salt per liter of water (g/L). All six dishes were kept at 25°C. For each dish, the students calculated the percent of the cysts that hatched (Figure 1).

Study 2
The students used water with a salinity of 25 g/L in six dishes and kept each dish at a different temperature. The number of cysts placed in a dish was not the same for all the dishes. The students recorded the number of cysts placed and the number that hatched (Table 1).

All data are illustrative.`,
      questions: withType("Research Summaries", [
        {
          key: "s3-13", topic: "Data Interpretation", skill: "Calculating Percents", category: IOD, difficulty: "easy",
          question: "According to Table 1, what percent of the cysts placed in the 20°C dish hatched?",
          choices: ["40%", "60%", "64%", "96%"], answer: "B",
          explanation: "A percent compares a part with its whole, so you need both numbers from the row.\n1. In the 20°C row, 96 cysts hatched out of 160 placed.\n2. Divide: $96 \\div 160 = 0.60$.\n3. That is 60%.\nAnswer: {B}, 60%.\nWhy the others are wrong:\n{A}: 40% is the percent that did not hatch.\n{C}: 64 is the number of cysts that did not hatch, $160 - 96$.\n{D}: 96 is the number that hatched, not a percent. It would be a percent only if exactly 100 cysts had been placed.\nTip: When the totals differ from row to row, don't compare raw counts. Turn them into percents first.",
        },
        {
          key: "s3-14", topic: "Research Summaries", skill: "Identifying Hypotheses", category: SIN, difficulty: "medium",
          question: "Study 2 was most likely designed to test which hypothesis?",
          choices: [
            "The salinity of the water affects the percent of cysts that hatch.",
            "The number of cysts in a dish affects the percent of cysts that hatch.",
            "The temperature of the water affects how long larvae live after they hatch.",
            "The temperature of the water affects the percent of cysts that hatch.",
          ],
          answer: "D",
          explanation: "A hypothesis links the factor changed on purpose with the result that was measured.\n1. Changed on purpose in Study 2: \"kept each dish at a different temperature.\" Salinity stayed at 25 g/L.\n2. Measured: how many of the cysts placed had hatched after 48 hours.\n3. Put them together: temperature affects the percent of cysts that hatch.\nAnswer: {D}, the temperature of the water affects the percent of cysts that hatch.\nWhy the others are wrong:\n{A}: That's the hypothesis for Study 1, which changed salinity.\n{B}: The number of cysts did vary, but the students recorded it so they could calculate a percent. The passage gives temperature as the factor they set for each dish.\n{C}: Temperature is right, but no one measured how long the larvae lived.\nTip: Check both halves of the sentence. The cause must be what was changed, and the effect must be what was measured.",
        },
        {
          key: "s3-15", topic: "Research Summaries", skill: "Role of a Control", category: SIN, difficulty: "medium",
          question: "What was the most likely purpose of the extra dish that held salt water but no cysts?",
          choices: [
            "To keep the salinity the same in all of the other dishes",
            "To find the percent of cysts that hatch in fresh water",
            "To show that the larvae counted came from the added cysts",
            "To keep the temperature the same in all of the other dishes",
          ],
          answer: "C",
          explanation: "The extra dish is a control: it's treated like the others but is missing the one thing being studied, the cysts.\n1. Suppose larvae had appeared in it. They would have come from the water, not from cysts.\n2. None appeared, so the water had no larvae of its own.\n3. That means the larvae in the other dishes came from the cysts the students added.\nAnswer: {C}, to show that the larvae counted came from the added cysts.\nWhy the others are wrong:\n{A}: One dish can't change the salinity of another. This mixes up a control with a factor that is held constant.\n{B}: The extra dish held salt water, and it had no cysts that could hatch.\n{D}: The lamp and the room set the temperature, not a separate dish.\nTip: A control is something you compare with. A constant is something you keep the same. The words sound alike, but they do different jobs.",
        },
        {
          key: "s3-16", topic: "Data Interpretation", skill: "Combining Results", category: IOD, difficulty: "hard",
          question: "Suppose cysts had been placed in water with a salinity of 50 g/L at a temperature of 35°C. If each factor affects hatching the way it did in Studies 1 and 2, the percent that hatched would most likely have been:",
          choices: ["less than 48%.", "between 48% and 60%.", "between 60% and 84%.", "greater than 84%."], answer: "A",
          explanation: "Neither study tested this dish. Start from the dish both studies share, 25 g/L at 25°C, and change one factor at a time.\n1. The shared dish hatched 84%: Figure 1 at 25 g/L, and $210 \\div 250$ in Table 1.\n2. Raising only the salinity to 50 g/L lowers hatching to 60% (Figure 1).\n3. Raising only the temperature to 35°C lowers hatching to $72 \\div 150 = 48\\%$ (Table 1).\n4. Each change hurts by itself. Both together should hurt more than either one alone, so expect less than 48%.\nAnswer: {A}, less than 48%.\nWhy the others are wrong:\n{B}: This averages the two results, as if one bad condition could partly make up for the other.\n{C}: This allows a result better than Study 1's 60% even though a second harmful change was added.\n{D}: This would be better than the shared dish, but both changes made hatching worse.\nTip: Find the condition both studies have in common. Then ask whether each change moves the result up or down.",
        },
        {
          key: "s3-17", topic: "Research Summaries", skill: "Alternate Methods", category: SIN, difficulty: "hard",
          question: "Which change to Study 1 would test the same hypothesis with a different way of finding the results?",
          choices: [
            "Keep the salinity at 25 g/L in every dish, and count the larvae at six different temperatures.",
            "Use the same six dishes, but count the cysts left unhatched and subtract that number from 200.",
            "Use the same six dishes, but measure the body length of each larva found after 48 hours.",
            "Keep the salinity at 25 g/L in every dish, and count the larvae after 48 hours as before.",
          ],
          answer: "B",
          explanation: "Name the hypothesis first: salinity affects the percent of cysts that hatch. The new method must still change salinity and still give a percent hatched.\n1. Keep the six salinities, so the cause being tested stays the same.\n2. Each dish began with 200 cysts. If you count the ones left unhatched, then 200 minus that count is the number that hatched.\n3. You get the same result by counting something different.\nAnswer: {B}, count the cysts left unhatched and subtract that number from 200.\nWhy the others are wrong:\n{A}: This changes temperature, which is the question in Study 2.\n{C}: This changes salinity, but body length tells you about growth, not the percent that hatched.\n{D}: Every dish would have the same salinity, so the effect of salinity couldn't be tested.\nTip: \"Different method, same hypothesis\" means the cause and the effect stay put. Only the way you measure changes.",
        },
        {
          key: "s3-18", topic: "Scientific Reasoning", skill: "Osmosis", category: EMI, difficulty: "medium",
          question: "Which statement best explains why the percent hatched was so low at a salinity of 70 g/L?",
          choices: [
            "Less water entered the cysts, because water tends to move toward the saltier side of a membrane.",
            "Less water entered the cysts, because water tends to move toward the less salty side of a membrane.",
            "More water entered the cysts, because water tends to move toward the saltier side of a membrane.",
            "More water entered the cysts, because water tends to move toward the less salty side of a membrane.",
          ],
          answer: "A",
          explanation: "The passage describes osmosis, the movement of water through a membrane that holds back dissolved salt. You're expected to know which way the water goes.\n1. In osmosis, water tends to move toward the side with more dissolved material, such as salt.\n2. At 70 g/L the water outside the cyst is very salty. That works against water moving into the cyst.\n3. The passage says a cyst must take in enough water before a larva can hatch. Less water in means fewer larvae.\nAnswer: {A}, less water entered the cysts, because water tends to move toward the saltier side.\nWhy the others are wrong:\n{B}: The result is right, but the direction is backward. If water moved toward the less salty side, very salty surroundings would push water into the cyst.\n{C}: The rule is right, but with salty water outside, it means less water goes in, not more.\n{D}: The direction is backward, and extra water would help hatching, not prevent it.\nTip: Remember \"water follows salt.\" Decide which side is saltier, and you know which way water tends to move.",
        },
      ]),
    },
    {
      key: "s3d",
      title: "Passage IV: Why Is Ice Slippery?",
      body: `A skate glides on ice far more easily than on wood or stone. Scientists agree that a very thin, water-like layer on the surface of the ice makes it slippery. They have long debated where that layer comes from.

At normal air pressure, ice melts at 0°C. Under higher pressure, ice melts at a slightly lower temperature. Three scientists explain the slippery layer.

Scientist 1
Pressure makes the layer. A skate blade is narrow, so a skater's weight presses on a small area and the pressure is high. The pressure lowers the melting temperature of the ice under the blade. If the ice is warmer than this new melting temperature, it melts, whether the skate is moving or standing still. When the blade moves on and the pressure is gone, the water freezes again. The effect is strongest when the ice is only slightly colder than 0°C.

Scientist 2
Friction makes the layer. When a blade slides over ice, rubbing warms the surface until a thin film melts. Faster sliding releases heat more quickly, so it makes a thicker film. An object at rest releases no such heat, so no film forms until sliding begins. Pressure lowers the melting temperature too little to matter, but rubbing can melt a film even on ice well below 0°C.

Scientist 3
The layer is there before anything touches the ice. Molecules inside ice are held in place by neighbors on all sides. Molecules at the surface have fewer neighbors, so they are held loosely and can move about, much as they do in liquid water. This happens even when the ice is well below 0°C, although the layer becomes thinner as the ice gets colder. Neither pressure nor sliding is needed to form it.`,
      questions: withType("Conflicting Viewpoints", [
        {
          key: "s3-19", topic: "Conflicting Viewpoints", skill: "Identifying Viewpoints", category: EMI, difficulty: "easy",
          question: "Which scientist claims that the slippery layer would be found on ice that no object has ever touched?",
          choices: ["Scientist 1", "Scientist 2", "Scientist 3", "Both Scientist 1 and Scientist 2"], answer: "C",
          explanation: "1. Look for a line about ice that nothing has touched.\n2. Scientist 3 opens with \"The layer is there before anything touches the ice.\"\nAnswer: {C}, Scientist 3.\nWhy the others are wrong:\n{A}: Scientist 1 needs the pressure of an object, such as a blade, on the ice.\n{B}: Scientist 2 needs an object to slide over the ice.\n{D}: Both of these views need an object to act on the ice before the layer forms.\nTip: Give each view a one-word label as you read, such as pressure, friction and surface.",
        },
        {
          key: "s3-20", topic: "Conflicting Viewpoints", skill: "Shared Assumptions", category: EMI, difficulty: "medium",
          question: "All three scientists would most likely agree with which statement?",
          choices: [
            "The layer can be present under an object that is not moving.",
            "The layer forms only after an object touches the ice.",
            "The layer can form without any help from pressure.",
            "The layer is the reason that a skate glides easily on ice.",
          ],
          answer: "D",
          explanation: "\"All three\" means you need support from every view, or from the shared introduction.\n1. The introduction says scientists agree that a thin, water-like layer makes ice slippery.\n2. Each scientist then explains where that layer comes from. None of them questions what it does.\nAnswer: {D}, the layer is the reason that a skate glides easily on ice.\nWhy the others are wrong:\n{A}: Scientists 1 and 3 accept this, but Scientist 2 says no film forms until sliding begins.\n{B}: Scientists 1 and 2 accept this, but Scientist 3 says the layer is there first.\n{C}: Scientists 2 and 3 accept this, but Scientist 1 says pressure makes the layer.\nTip: Test each choice against all three views, one at a time. One \"no\" is enough to cross it out.",
        },
        {
          key: "s3-21", topic: "Conflicting Viewpoints", skill: "Comparing Viewpoints", category: EMI, difficulty: "medium",
          question: "Scientists 1 and 2 disagree about whether:",
          choices: [
            "an object must be sliding for the layer to form.",
            "an object must be touching the ice for the layer to form.",
            "the layer forms when some of the ice melts.",
            "the layer makes the surface of the ice slippery.",
          ],
          answer: "A",
          explanation: "Look for a point where one scientist says yes and the other says no.\n1. Scientist 1: ice under the blade melts \"whether the skate is moving or standing still.\"\n2. Scientist 2: \"no film forms until sliding begins.\"\n3. They disagree about whether sliding is needed.\nAnswer: {A}, an object must be sliding for the layer to form.\nWhy the others are wrong:\n{B}: Both agree on this. Pressure and rubbing each need an object on the ice.\n{C}: Both agree on this. They differ about what causes the melting, not about whether it happens.\n{D}: Both agree on this. It's the shared idea in the introduction.\nTip: Find a quote for each side. If you can't show both a yes and a no, the scientists don't disagree on that point.",
        },
        {
          key: "s3-22", topic: "Conflicting Viewpoints", skill: "New Evidence", category: EMI, difficulty: "hard",
          question: "A weighted skate was set gently on ice at −1°C and never moved. The pressure under its blade was high enough to lower the melting temperature of the ice to −2°C. Instruments detected a water-like layer under the blade. This result most weakens the explanation of:",
          choices: [
            "Scientist 1, because the ice was too cold to melt under that pressure.",
            "Scientist 1, because the layer was present without any sliding.",
            "Scientist 3, because the layer was missing until the skate moved.",
            "Scientist 2, because the layer was present without any sliding.",
          ],
          answer: "D",
          explanation: "Ask what each scientist would have expected for a skate that never moves.\n1. Scientist 1: the ice, at −1°C, is warmer than its new melting temperature, −2°C, so it melts. A layer is expected.\n2. Scientist 3: the layer is always there. A layer is expected.\n3. Scientist 2: \"no film forms until sliding begins.\" No layer is expected, but one was found.\nAnswer: {D}, Scientist 2, because the layer was present without any sliding.\nWhy the others are wrong:\n{A}: Ice at −1°C is warmer than −2°C, so it can melt. This result fits Scientist 1.\n{B}: The reason is a true statement, but Scientist 1 says melting happens even when the skate stands still.\n{C}: The layer was found, not missing, and the skate never moved. The result fits Scientist 3.\nTip: Write each view's prediction before you look at the choices. The view whose prediction fails is the one that's weakened.",
        },
        {
          key: "s3-23", topic: "Conflicting Viewpoints", skill: "Predictions", category: EMI, difficulty: "hard",
          question: "Two identical skates carry equal weights across the same sheet of ice at −1°C. One moves at 2 m/s and the other at 6 m/s. Based only on Scientist 1's explanation, compared with the layer under the slower skate, the layer under the faster skate should be:",
          choices: [
            "thicker, because faster rubbing releases heat more quickly.",
            "equally thick, because the two blades press equally hard.",
            "equally thick, because the layer was there before the skates.",
            "thinner, because the faster blade presses less hard.",
          ],
          answer: "B",
          explanation: "Use only Scientist 1's cause, which is pressure.\n1. Pressure depends on the weight and on the area of the blade. The skates are identical and carry equal weights, so the pressures are equal.\n2. The ice is the same, so the melting under each blade should be the same.\n3. Scientist 1 gives speed no role, so the layers should be equally thick.\nAnswer: {B}, equally thick, because the two blades press equally hard.\nWhy the others are wrong:\n{A}: This is Scientist 2's prediction. Only Scientist 2 connects speed with the thickness of the layer.\n{C}: The prediction matches, but the reason belongs to Scientist 3.\n{D}: The weights and blades are equal, so neither one presses less hard.\nTip: Check both halves of each choice. The prediction and the reason after \"because\" must come from the scientist in the question.",
        },
        {
          key: "s3-24", topic: "Research Summaries", skill: "Experimental Design", category: SIN, difficulty: "medium",
          question: "Which test would best show whether the speed of sliding affects how much ice changes from a solid to a liquid?",
          choices: [
            "Pull blocks of three different weights at three different speeds for equal distances, and measure the mass of water formed.",
            "Press blocks of three different weights on the ice without sliding them, and measure the mass of water formed.",
            "Pull one block at three different speeds for equal distances, and measure the mass of water formed.",
            "Pull one block at three different speeds for equal distances, and measure the mass of water vapor formed.",
          ],
          answer: "C",
          explanation: "A fair test changes only the factor in the question and measures the result in the question.\n1. The factor is speed, so use several speeds and keep the block and the distance the same.\n2. The result is ice turning from a solid to a liquid, which is melting. The liquid form of ice is water, so measure the water formed.\n3. Only one choice does both.\nAnswer: {C}, pull one block at three different speeds for equal distances, and measure the mass of water formed.\nWhy the others are wrong:\n{A}: Weight and speed change together. If the amount of water changed, you couldn't tell which one caused it.\n{B}: Nothing slides, so there is no speed to compare. This tests pressure.\n{D}: Water vapor is a gas, so this measures the wrong change of state.\nTip: Check each design twice. Is only the right thing changing? Is the right thing being measured?",
        },
        {
          key: "s3-25", topic: "Conflicting Viewpoints", skill: "New Evidence", category: EMI, difficulty: "hard",
          question: "A wide, light sled slid easily over ice at −10°C. The pressure under the sled lowered the melting temperature of the ice by less than 0.1°C. This finding is consistent with the explanation(s) of:",
          choices: ["Scientists 1 and 2 only.", "Scientists 2 and 3 only.", "Scientist 3 only.", "Scientists 1, 2 and 3."], answer: "B",
          explanation: "The sled slid easily, so a slippery layer was there. Ask which causes could make a layer in these conditions.\n1. Scientist 1: with this pressure, the ice would melt only above about −0.1°C. The ice was at −10°C, far too cold, so pressure couldn't make the layer.\n2. Scientist 2: the sled was sliding, and \"rubbing can melt a film even on ice well below 0°C.\" This fits.\n3. Scientist 3: the layer exists \"even when the ice is well below 0°C.\" This fits too.\nAnswer: {B}, Scientists 2 and 3 only.\nWhy the others are wrong:\n{A}: The tiny pressure effect can't melt ice at −10°C, so Scientist 1 is out.\n{C}: This leaves out Scientist 2, whose explanation also works, because the sled was moving.\n{D}: This accepts the finding for everyone without comparing −10°C with the lowered melting temperature.\nTip: One finding can fit more than one view. Test every view on its own instead of stopping at the first match.",
        },
      ]),
    },
  ],
};
