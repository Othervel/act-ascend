import type { Pack, PackQuestion } from "./types";

// Original passages, data and questions written for ACT Ascend in the style of the ACT Science section.
// The data are illustrative: realistic, internally consistent and made up for practice.
const IOD = "Interpretation of Data";
const SIN = "Scientific Investigation";
const EMI = "Evaluation of Models, Inferences and Experimental Results";

type Q = Omit<PackQuestion, "qtype">;
const withType = (qtype: string, qs: Q[]): PackQuestion[] => qs.map((q) => ({ ...q, qtype }));

export const practiceScience2: Pack = {
  id: "practice-science-2",
  title: "Science practice set 2 (harder)",
  subject: "science",
  description: "Four passages and 25 questions, weighted toward the hardest skills: combining figures, testing claims and judging new evidence.",
  passages: [
    {
      key: "s2a",
      title: "Passage I: Oxygen in a Lake",
      figure: "science/s2a-lake.svg",
      body: `Fish depend on oxygen gas dissolved in water. When other conditions are equal, cold water can hold more dissolved oxygen (DO) than warm water can.

In summer, the Sun warms the surface of a deep lake, and the warm layer floats on the colder, denser water below. The layers barely mix. In autumn the surface cools, and wind can stir the whole lake.

Researchers measured the water temperature (Figure 1) and the DO concentration (Figure 2) at six depths in one lake, once in July and once in November.

A certain kind of trout can live only where the water temperature is 18°C or lower and the DO concentration is 5 mg/L or higher.

All data are illustrative.`,
      questions: withType("Data Representation", [
        {
          key: "s2-01", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "According to Figure 2, the DO concentration at a depth of 15 m in July was closest to:",
          choices: ["1 mg/L.", "6 mg/L.", "3 mg/L.", "11 mg/L."], answer: "C",
          explanation: "1. Use Figure 2, which shows DO, and find 15 m on the depth axis.\n2. Go up to the July line and across to the DO axis: 3 mg/L.\nAnswer: {C}, 3 mg/L.\nWhy the others are wrong:\n{A}: 1 mg/L is the July value at 20 m.\n{B}: 6 mg/L is the July value at 10 m.\n{D}: 11 mg/L is the November value at 15 m.\nTip: Check three things before reading a value: the right figure, the right line and the right spot on the axis.",
        },
        {
          key: "s2-02", topic: "Data Interpretation", skill: "Rates of Change", category: IOD, difficulty: "medium",
          question: "According to Figure 1, the July water temperature decreased most between which two depths?",
          choices: ["0 m and 5 m", "5 m and 10 m", "10 m and 15 m", "15 m and 20 m"], answer: "B",
          explanation: "1. Look for the steepest part of the July line in Figure 1.\n2. Subtract across each interval: 0 to 5 m drops 2°C, 5 to 10 m drops 10°C, 10 to 15 m drops 5°C, 15 to 20 m drops 1°C.\nAnswer: {B}, 5 m and 10 m.\nWhy the others are wrong:\n{A}: The temperature drops only from 24°C to 22°C.\n{C}: The drop from 12°C to 7°C is 5°C, half as large.\n{D}: The drop from 7°C to 6°C is only 1°C.\nTip: On a line graph with even spacing, the steepest segment is the biggest change.",
        },
        {
          key: "s2-03", topic: "Data Interpretation", skill: "Combining Results", category: IOD, difficulty: "hard",
          question: "Based on the passage and Figures 1 and 2, at which of the measured depths could the trout live in July?",
          choices: ["10 m only", "0 m and 5 m only", "10 m, 15 m, 20 m and 25 m only", "0 m, 5 m and 10 m only"], answer: "A",
          explanation: "The trout needs both conditions at the same depth: 18°C or lower and 5 mg/L or higher.\n1. Temperature in July (Figure 1): 10, 15, 20 and 25 m are at or below 18°C.\n2. DO in July (Figure 2): 0, 5 and 10 m are at or above 5 mg/L.\n3. Only 10 m is on both lists, at 12°C and 6 mg/L.\nAnswer: {A}, 10 m only.\nWhy the others are wrong:\n{B}: Those depths have enough oxygen but are too warm, at 24°C and 22°C.\n{C}: All are cool enough, but 15 m and deeper have too little oxygen.\n{D}: These meet the oxygen rule only; two of them are too warm.\nTip: When a rule has two parts, make a list for each part and keep only what appears on both.",
        },
        {
          key: "s2-04", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: EMI, difficulty: "medium",
          question: "A student claims that water temperature alone determined the DO concentration at each depth in July. Do the figures support this claim?",
          choices: [
            "Yes, because temperature and DO both decreased with depth.",
            "Yes, because the coldest water contained the most DO.",
            "No, because the temperature was the same at every depth.",
            "No, because the water at 20 m and 25 m had the same temperature but different DO concentrations.",
          ],
          answer: "D",
          explanation: "1. Focus on the word \"alone.\" If only temperature mattered, two depths with the same temperature would have the same DO.\n2. Find a match in July (Figure 1): 20 m and 25 m were both 6°C.\n3. Compare their DO (Figure 2): 1 mg/L at 20 m but 0 mg/L at 25 m. Something besides temperature mattered.\nAnswer: {D}, No, because 20 m and 25 m had the same temperature but different DO concentrations.\nWhy the others are wrong:\n{A}: Both did tend to decrease, but moving together doesn't show that temperature was the only cause.\n{B}: In July the coldest water had the least DO, not the most.\n{C}: The July temperature ranged from 24°C to 6°C.\nTip: To test \"X alone determines Y,\" look for two points with the same X. If Y differs, the claim fails.",
        },
        {
          key: "s2-05", topic: "Data Interpretation", skill: "Interpolation", category: IOD, difficulty: "medium",
          question: "If the researchers had measured the DO concentration at a depth of 12.5 m in July, the value would most likely have been closest to:",
          choices: ["2.0 mg/L.", "4.5 mg/L.", "7.0 mg/L.", "11.0 mg/L."], answer: "B",
          explanation: "1. 12.5 m is halfway between 10 m and 15 m.\n2. In July, DO was 6 mg/L at 10 m and 3 mg/L at 15 m.\n3. Halfway between them is $(6 + 3) \\div 2 = 4.5$ mg/L.\nAnswer: {B}, 4.5 mg/L.\nWhy the others are wrong:\n{A}: 2.0 mg/L is below the 15 m value, so it belongs deeper than 15 m.\n{C}: 7.0 mg/L is above the 10 m value, so it belongs shallower than 10 m.\n{D}: 11.0 mg/L comes from the November line.\nTip: An in-between point should have an in-between value, so rule out anything outside the two neighbors.",
        },
        {
          key: "s2-06", topic: "Data Interpretation", skill: "Applying Data", category: IOD, difficulty: "hard",
          question: "An unlabeled water sample from this study had a temperature of 8°C and a DO concentration of 10 mg/L. The sample was most likely collected in:",
          choices: [
            "July, at a depth between 10 m and 15 m.",
            "July, at a depth of 5 m or less.",
            "November, at a depth of 5 m or less.",
            "November, at a depth of 20 m or more.",
          ],
          answer: "D",
          explanation: "1. Check DO first: no July value is above 8 mg/L, so 10 mg/L points to November.\n2. In November, water at 8°C was found at 20 m and 25 m (Figure 1).\n3. Confirm with Figure 2: November DO at 20 m and 25 m was 10 mg/L.\nAnswer: {D}, November, at a depth of 20 m or more.\nWhy the others are wrong:\n{A}: July water passes through 8°C there, but its DO is only 3 to 6 mg/L.\n{B}: That water was 22°C or warmer in July.\n{C}: Shallow November water was 9°C with 11 mg/L of DO.\nTip: Use both clues. A choice that fits one measurement may fail the other.",
        },
      ]),
    },
    {
      key: "s2b",
      title: "Passage II: Resistance of Wires",
      figure: "science/s2b-wires.svg",
      body: `Electrical resistance, measured in ohms (Ω), describes how strongly an object opposes electric current. When the same voltage is applied to two wires, the wire with the lower resistance carries the larger current. Students did three studies to learn what affects the resistance of a wire. All wires were kept at 20°C.

Study 1
The students measured the resistance of nichrome wires that had the same diameter, 0.50 mm, but different lengths (Table 1).

Study 2
The students measured the resistance of nichrome wires that had the same length, 1.0 m, but different diameters (Table 2).

Study 3
The students measured the resistance of wires made of four different metals. Each wire was 1.0 m long and 0.50 mm in diameter (Table 3).`,
      questions: withType("Research Summaries", [
        {
          key: "s2-07", topic: "Research Summaries", skill: "Independent Variable", category: SIN, difficulty: "easy",
          question: "Which factor did the students intentionally vary in Study 2?",
          choices: ["Wire diameter", "Wire length", "Type of metal", "Wire temperature"], answer: "A",
          explanation: "1. Reread the Study 2 description: same metal, same length, \"different diameters.\"\n2. The factor changed on purpose is the diameter.\nAnswer: {A}, wire diameter.\nWhy the others are wrong:\n{B}: Length was varied in Study 1 and held at 1.0 m in Study 2.\n{C}: The metal was varied in Study 3; Study 2 used only nichrome.\n{D}: All wires in all studies were kept at 20°C.\nTip: The factor changed on purpose is usually the first column of that study's table.",
        },
        {
          key: "s2-08", topic: "Data Interpretation", skill: "Extrapolation", category: IOD, difficulty: "medium",
          question: "If a wire 2.5 m long had been tested in Study 1, its resistance would most likely have been:",
          choices: ["11.2 Ω.", "12.6 Ω.", "14.0 Ω.", "22.4 Ω."], answer: "C",
          explanation: "1. Find the pattern in Table 1: each extra 0.5 m adds 2.8 Ω.\n2. Going from 2.0 m to 2.5 m is one more step: $11.2 + 2.8 = 14.0$ Ω.\nAnswer: {C}, 14.0 Ω.\nWhy the others are wrong:\n{A}: 11.2 Ω is the value at 2.0 m, so it ignores the extra length.\n{B}: 12.6 Ω adds only half a step.\n{D}: 22.4 Ω would be the value for a 4.0 m wire.\nTip: To go past the end of a table, find the change per step and continue it.",
        },
        {
          key: "s2-09", topic: "Data Interpretation", skill: "Combining Results", category: IOD, difficulty: "hard",
          question: "Based on Studies 1 and 2, the resistance of a nichrome wire 2.0 m long and 1.00 mm in diameter would be closest to:",
          choices: ["1.4 Ω.", "2.8 Ω.", "5.6 Ω.", "11.2 Ω."], answer: "B",
          explanation: "No table lists this wire, so use one study for each change.\n1. Start with Study 2: a wire 1.0 m long and 1.00 mm wide has a resistance of 1.4 Ω.\n2. Use Study 1 for length: doubling the length doubles the resistance (5.6 Ω at 1.0 m, 11.2 Ω at 2.0 m).\n3. Double the first value: $1.4 \\times 2 = 2.8$ Ω.\nAnswer: {B}, 2.8 Ω.\nWhy the others are wrong:\n{A}: 1.4 Ω is for a wire of this diameter that is only 1.0 m long.\n{C}: 5.6 Ω is for a wire 1.0 m long and 0.50 mm wide.\n{D}: 11.2 Ω has the right length but a diameter of 0.50 mm.\nTip: When two things change, start from a wire that matches one of them, then apply the other study's pattern.",
        },
        {
          key: "s2-10", topic: "Research Summaries", skill: "Comparing Experiments", category: SIN, difficulty: "medium",
          question: "Which wire has the same metal, length and diameter as a wire tested in each of the three studies?",
          choices: [
            "Copper, 1.0 m long, 0.50 mm in diameter",
            "Nichrome, 1.0 m long, 1.00 mm in diameter",
            "Nichrome, 2.0 m long, 0.50 mm in diameter",
            "Nichrome, 1.0 m long, 0.50 mm in diameter",
          ],
          answer: "D",
          explanation: "1. Studies 1 and 2 used only nichrome, so the shared wire is nichrome.\n2. Study 2 used a length of 1.0 m, and Study 1 used a diameter of 0.50 mm.\n3. Check the tables: that wire appears in all three, each time at 5.6 Ω.\nAnswer: {D}, nichrome, 1.0 m long, 0.50 mm in diameter.\nWhy the others are wrong:\n{A}: Copper was tested only in Study 3.\n{B}: A diameter of 1.00 mm was tested only in Study 2.\n{C}: A length of 2.0 m was tested only in Study 1.\nTip: A repeated value across tables, like 5.6 here, often marks the condition the studies share.",
        },
        {
          key: "s2-11", topic: "Data Interpretation", skill: "Relationships", category: IOD, difficulty: "medium",
          question: "Suppose the same voltage were applied to each wire in Table 3. Which list orders the metals from the smallest current to the largest current?",
          choices: [
            "Copper, tungsten, iron, nichrome",
            "Nichrome, copper, tungsten, iron",
            "Nichrome, iron, tungsten, copper",
            "Tungsten, copper, nichrome, iron",
          ],
          answer: "C",
          explanation: "1. The passage says that at the same voltage, lower resistance means larger current.\n2. So the smallest current goes with the highest resistance.\n3. Order Table 3 from highest to lowest resistance: nichrome 5.60, iron 0.50, tungsten 0.29, copper 0.09.\nAnswer: {C}, nichrome, iron, tungsten, copper.\nWhy the others are wrong:\n{A}: This is smallest to largest resistance, which is the reverse order for current.\n{B}: Copper has the lowest resistance, so it belongs last.\n{D}: Tungsten doesn't have the highest resistance, so it can't come first.\nTip: When two quantities move in opposite directions, flip the order from the table.",
        },
        {
          key: "s2-12", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: EMI, difficulty: "hard",
          question: "Before Study 2, a student predicted that doubling a wire's diameter would cut its resistance in half. Do the results of Study 2 support this prediction?",
          choices: [
            "No; each time the diameter doubled, the resistance fell to one-fourth of its value.",
            "No; each time the diameter doubled, the resistance also doubled.",
            "Yes; each time the diameter doubled, the resistance fell by half.",
            "Yes; the resistance decreased as the diameter increased.",
          ],
          answer: "A",
          explanation: "The prediction is about how much the resistance falls, not just whether it falls.\n1. From 0.25 mm to 0.50 mm, resistance goes from 22.4 Ω to 5.6 Ω: $5.6 \\div 22.4 = \\frac{1}{4}$.\n2. From 0.50 mm to 1.00 mm, it goes from 5.6 Ω to 1.4 Ω: again $\\frac{1}{4}$.\n3. Half was predicted and one-fourth was found, so the prediction isn't supported.\nAnswer: {A}, No; the resistance fell to one-fourth of its value.\nWhy the others are wrong:\n{B}: The resistance decreased; it didn't double.\n{C}: Half of 22.4 is 11.2, but the table shows 5.6.\n{D}: That trend is real, but the student predicted a specific amount, and the amount is wrong.\nTip: A true statement can still be a wrong answer. Check that it proves the exact claim in the question.",
        },
        {
          key: "s2-13", topic: "Scientific Reasoning", skill: "Applying Data", category: EMI, difficulty: "hard",
          question: "A wire of unknown metal is 1.0 m long and 0.25 mm in diameter and has a resistance of 2.0 Ω at 20°C. If diameter affects every metal the way it affects nichrome, the unknown metal is most likely:",
          choices: ["copper.", "tungsten.", "iron.", "nichrome."], answer: "C",
          explanation: "Table 3 is for wires 0.50 mm wide, so convert before comparing.\n1. In Study 2, going from 0.25 mm to 0.50 mm divides the resistance by 4.\n2. At 0.50 mm, the unknown wire would have $2.0 \\div 4 = 0.50$ Ω.\n3. In Table 3, the metal with 0.50 Ω is iron.\nAnswer: {C}, iron.\nWhy the others are wrong:\n{A}: Copper at 0.25 mm would be about $0.09 \\times 4 = 0.36$ Ω.\n{B}: Tungsten at 0.25 mm would be about $0.29 \\times 4 = 1.16$ Ω.\n{D}: Nichrome at 0.25 mm is 22.4 Ω, as Table 2 shows.\nTip: Before you compare a new item with a table, make sure the conditions match. If they don't, adjust first.",
        },
      ]),
    },
    {
      key: "s2c",
      title: "Passage III: Why Do Zebras Have Stripes?",
      body: `Zebras live on African grasslands, where the sunlight is strong, lions hunt in many areas, and biting flies can carry diseases. Three students discussed why zebras have black and white stripes.

Student 1
Stripes confuse lions. A lion must pick out one animal to chase. When a herd runs, the moving stripes blend together, and the lion can't tell where one zebra ends and the next begins. A zebra standing or running by itself gets no such protection, because its outline is easy to follow.

Student 2
Stripes cool the zebra. In strong sunlight, black stripes become warmer than white stripes. Air rises faster above the warm black stripes than above the white ones, and this difference sets up small air currents that carry heat away from the skin. The currents are weak, so they form only when the air is calm. Because the effect takes place on each animal's own body, it doesn't depend on being in a herd.

Student 3
Stripes protect zebras from biting flies. Flies find a zebra from far away by its smell, so stripes do not keep flies from approaching. In the last moment before landing, however, a fly uses its eyes to slow down, and the stripes disrupt its vision so that it bumps into the animal or flies past. Fewer landings mean fewer bites and less disease. Each zebra is protected whether it is alone or in a herd.`,
      questions: withType("Conflicting Viewpoints", [
        {
          key: "s2-14", topic: "Conflicting Viewpoints", skill: "Identifying Viewpoints", category: EMI, difficulty: "easy",
          question: "Which student's explanation depends on black stripes and white stripes having different temperatures?",
          choices: ["Student 1", "Student 2", "Student 3", "Both Student 1 and Student 3"], answer: "B",
          explanation: "1. Scan each view for temperature words.\n2. Student 2 says \"black stripes become warmer than white stripes\" and that this difference makes the air currents.\nAnswer: {B}, Student 2.\nWhy the others are wrong:\n{A}: Student 1 writes about how stripes look to a lion.\n{C}: Student 3 writes about how stripes look to a fly.\n{D}: Neither of these students mentions temperature.\nTip: Label each view in a word or two as you read, such as lions, cooling and flies.",
        },
        {
          key: "s2-15", topic: "Conflicting Viewpoints", skill: "Understanding Viewpoints", category: EMI, difficulty: "medium",
          question: "According to Student 1, stripes would give the LEAST protection from lions to a zebra that is:",
          choices: [
            "running in the middle of a large herd.",
            "running at the edge of a large herd.",
            "running with a few other zebras.",
            "running far away from its herd.",
          ],
          answer: "D",
          explanation: "1. Student 1's protection comes from the stripes of several moving zebras blending together.\n2. Student 1 also says a zebra by itself \"gets no such protection.\"\n3. A zebra far from its herd is by itself.\nAnswer: {D}, running far away from its herd.\nWhy the others are wrong:\n{A}: Many moving zebras nearby would give the most blending.\n{B}: Other zebras are still beside it, so some blending is possible.\n{C}: Even a few neighbors allow some blending.\nTip: Watch for LEAST in capital letters, then look for the condition the explanation says it needs.",
        },
        {
          key: "s2-16", topic: "Conflicting Viewpoints", skill: "New Evidence", category: EMI, difficulty: "hard",
          question: "In an experiment, horses wore either striped coats or solid-color coats of the same material. Equal numbers of flies came near both groups, but far fewer flies landed on the striped coats. How do these results relate to Student 3's explanation?",
          choices: [
            "They support it, because Student 3 says that stripes affect landing but not approach.",
            "They support it, because Student 3 says that stripes hide an animal's smell.",
            "They weaken it, because Student 3 says that stripes keep flies from approaching.",
            "They weaken it, because Student 3 says that stripes work only on animals in a herd.",
          ],
          answer: "A",
          explanation: "There are two results, so check both against Student 3.\n1. Equal numbers came near: Student 3 says \"stripes do not keep flies from approaching.\" This fits.\n2. Fewer landed on stripes: Student 3 says stripes disrupt a fly's vision just before landing. This fits too.\nAnswer: {A}, they support it, because stripes affect landing but not approach.\nWhy the others are wrong:\n{B}: Student 3 says flies find zebras by smell, not that stripes hide it.\n{C}: Student 3 says the opposite about approach.\n{D}: Student 3 says each zebra is protected alone or in a herd.\nTip: Check the reason after \"because\" against the passage. A right verdict with a false reason is still wrong.",
        },
        {
          key: "s2-17", topic: "Conflicting Viewpoints", skill: "Weaknesses of Viewpoints", category: EMI, difficulty: "medium",
          question: "Suppose researchers found that lions catch zebras running in herds just as easily as they catch zebras running alone. This finding would weaken the explanation of:",
          choices: ["Student 1 only.", "Student 2 only.", "Students 1 and 3 only.", "Students 1, 2 and 3."], answer: "A",
          explanation: "1. The finding is about lions and herds, so look for a claim about both.\n2. Student 1 says a running herd confuses lions and a lone zebra has no protection, which predicts lone zebras would be easier to catch.\n3. The finding contradicts that. Students 2 and 3 make no claim about lions.\nAnswer: {A}, Student 1 only.\nWhy the others are wrong:\n{B}: Student 2's idea is about heat, not lions.\n{C}: Student 3's idea is about flies and doesn't depend on herds.\n{D}: Only one of the three explanations involves lions.\nTip: Evidence can only weaken a view that makes a prediction about it.",
        },
        {
          key: "s2-18", topic: "Conflicting Viewpoints", skill: "Predictions", category: EMI, difficulty: "hard",
          question: "A scientist left water-filled barrels in strong sunlight. Barrels with striped covers and barrels with gray covers warmed to the same temperature. Which additional fact, if true, would best help Student 2 defend the cooling explanation?",
          choices: [
            "The barrels were placed far from one another.",
            "No biting flies were present near the barrels.",
            "The black stripes on the covers became warmer than the white stripes.",
            "A steady wind blew across the barrels during the test.",
          ],
          answer: "D",
          explanation: "Student 2 needs a reason that stripes would fail to cool in this test even if the idea is right.\n1. Find the limits Student 2 gives: the currents \"form only when the air is calm.\"\n2. Wind would keep the currents from forming, so no cooling would be expected.\n3. The test would then not be a fair test of the idea.\nAnswer: {D}, a steady wind blew across the barrels during the test.\nWhy the others are wrong:\n{A}: Student 2 says the effect takes place on one body and doesn't depend on a group.\n{B}: Flies matter to Student 3, not Student 2.\n{C}: This means the needed temperature difference was present and the barrels still didn't cool, which hurts Student 2.\nTip: To defend a view against a bad result, look for a condition the view requires that the test didn't meet.",
        },
        {
          key: "s2-19", topic: "Conflicting Viewpoints", skill: "Comparing Viewpoints", category: EMI, difficulty: "medium",
          question: "Students 2 and 3 would most likely agree with which statement?",
          choices: [
            "Stripes help zebras mainly by confusing other animals.",
            "Stripes work best when the air is calm.",
            "Stripes can benefit a zebra that is alone.",
            "Stripes benefit a zebra only when it is running.",
          ],
          answer: "C",
          explanation: "1. Student 2: the effect \"doesn't depend on being in a herd.\"\n2. Student 3: each zebra is protected \"whether it is alone or in a herd.\"\n3. Both say a lone zebra can benefit.\nAnswer: {C}, stripes can benefit a zebra that is alone.\nWhy the others are wrong:\n{A}: Student 2's cooling idea involves no other animals.\n{B}: Only Student 2 mentions calm air.\n{D}: Neither student says the zebra has to be running.\nTip: For \"both would agree\" questions, find a line in each view that supports the choice.",
        },
        {
          key: "s2-20", topic: "Conflicting Viewpoints", skill: "New Evidence", category: EMI, difficulty: "hard",
          question: "A survey found that zebras have the boldest stripes in regions that have both the strongest sunlight and the most biting flies. Lions were equally common in all the regions. Which conclusion does the survey best support?",
          choices: [
            "Student 1's explanation is stronger than Student 2's or Student 3's.",
            "The survey fits both Student 2's and Student 3's explanations and can't show which is better.",
            "Student 2's explanation is correct, and Student 3's is incorrect.",
            "Student 3's explanation is correct, and Student 2's is incorrect.",
          ],
          answer: "B",
          explanation: "1. Bold stripes go with strong sunlight, which fits Student 2.\n2. Bold stripes also go with many flies, which fits Student 3.\n3. Sun and flies are strongest in the same regions, so the survey can't separate the two ideas.\nAnswer: {B}, it fits both explanations and can't show which is better.\nWhy the others are wrong:\n{A}: Lions were equally common everywhere, so they don't explain why stripes differ by region.\n{C}: The fly pattern fits Student 3 just as well.\n{D}: The sunlight pattern fits Student 2 just as well.\nTip: When two possible causes always appear together, the data can't tell you which one matters.",
        },
      ]),
    },
    {
      key: "s2d",
      title: "Passage IV: Radioactive Decay",
      figure: "science/s2d-decay.svg",
      body: `The atoms of a radioactive isotope change, or decay, into other atoms over time. The half-life of an isotope is the time it takes for half of the isotope in a sample to decay. Each isotope has its own half-life, which does not depend on how much of the isotope is present.

Scientists started with pure samples of three isotopes, called X, Y and Z. Figure 1 shows the percent of each isotope that remained over 40 days.`,
      questions: withType("Data Representation", [
        {
          key: "s2-21", topic: "Data Interpretation", skill: "Reading Graphs", category: IOD, difficulty: "easy",
          question: "Based on the passage and Figure 1, the half-life of Isotope Y is closest to:",
          choices: ["5 days.", "10 days.", "20 days.", "40 days."], answer: "B",
          explanation: "1. Half-life is the time for half to decay, so find where Y reaches 50%.\n2. The Y line crosses 50% at 10 days.\nAnswer: {B}, 10 days.\nWhy the others are wrong:\n{A}: 5 days is when Isotope X reaches 50%.\n{C}: 20 days is when Isotope Z reaches 50%.\n{D}: At 40 days, only about 6% of Y remains.\nTip: Turn a definition into a spot on the graph: \"half-life\" means \"go to 50% and read down.\"",
        },
        {
          key: "s2-22", topic: "Data Interpretation", skill: "Extrapolation", category: IOD, difficulty: "medium",
          question: "If the scientists had continued for 80 days, about what percent of Isotope Z would have remained?",
          choices: ["6%", "13%", "25%", "0%"], answer: "A",
          explanation: "1. Isotope Z reaches 50% at 20 days, so its half-life is 20 days.\n2. 80 days is $80 \\div 20 = 4$ half-lives.\n3. Cut in half four times: 100, 50, 25, 12.5, 6.25.\nAnswer: {A}, 6%.\nWhy the others are wrong:\n{B}: 13% is what remains after three half-lives, or 60 days.\n{C}: 25% is the value at 40 days, where the graph ends.\n{D}: Each half-life removes only half of what is left, so the amount isn't zero at 80 days.\nTip: For decay past the end of a graph, count half-lives and keep halving.",
        },
        {
          key: "s2-23", topic: "Data Interpretation", skill: "Calculations", category: IOD, difficulty: "hard",
          question: "A container holds 80 g of Isotope X and 10 g of Isotope Z on Day 0. Based on Figure 1, on which day will the container hold equal masses of the two isotopes?",
          choices: ["Day 5", "Day 10", "Day 20", "Day 40"], answer: "C",
          explanation: "1. Read the half-lives from Figure 1: 5 days for X and 20 days for Z.\n2. X on Day 20 has gone through 4 half-lives: 80, 40, 20, 10, 5 g.\n3. Z on Day 20 has gone through 1 half-life: 10, 5 g.\n4. Both are 5 g on Day 20.\nAnswer: {C}, Day 20.\nWhy the others are wrong:\n{A}: On Day 5 there are 40 g of X but only about 8 g of Z.\n{B}: On Day 10 there are 20 g of X but only about 7 g of Z.\n{D}: On Day 40 there are only about 0.3 g of X but 2.5 g of Z.\nTip: Percents on a graph aren't masses. Multiply by the starting mass, then test each choice.",
        },
        {
          key: "s2-24", topic: "Data Interpretation", skill: "Calculations", category: IOD, difficulty: "hard",
          question: "A sample contained 12 g of Isotope Y on Day 30. Based on Figure 1, about how many grams of Isotope Y did the sample contain on Day 0?",
          choices: ["24 g", "36 g", "48 g", "96 g"], answer: "D",
          explanation: "You're working backward, so double instead of halving.\n1. Isotope Y has a half-life of 10 days, so 30 days is 3 half-lives.\n2. Double 12 g three times: 24, 48, 96.\n3. Check with the graph: about 12.5% of Y remains on Day 30, and 12.5% of 96 g is 12 g.\nAnswer: {D}, 96 g.\nWhy the others are wrong:\n{A}: 24 g goes back only one half-life, to Day 20.\n{B}: 36 g multiplies by 3 instead of doubling three times.\n{C}: 48 g goes back only two half-lives, to Day 10.\nTip: Going forward in time, halve. Going backward, double.",
        },
        {
          key: "s2-25", topic: "Scientific Reasoning", skill: "Evaluating Hypotheses", category: EMI, difficulty: "medium",
          question: "A student states that a sample of Isotope Y loses the same mass during every 10-day period. Is this statement consistent with Figure 1?",
          choices: [
            "No; the sample loses less mass in each 10-day period than in the one before it.",
            "No; the sample loses more mass in each 10-day period than in the one before it.",
            "Yes; the sample loses half of its original mass in each 10-day period.",
            "Yes; the half-life of Isotope Y does not change.",
          ],
          answer: "A",
          explanation: "1. Read Y every 10 days: 100%, 50%, 25%, about 13%, about 6%.\n2. Subtract to find each loss: 50, 25, about 12, about 6.\n3. The losses shrink, so the mass lost isn't the same each time.\nAnswer: {A}, No; the sample loses less mass in each period than in the one before it.\nWhy the others are wrong:\n{B}: The losses get smaller, not larger.\n{C}: It loses half of what is left, not half of the original mass.\n{D}: The half-life is constant, but that means a constant fraction is lost, not a constant mass.\nTip: Losing the same fraction isn't the same as losing the same amount. A curved line means the amounts change.",
        },
      ]),
    },
  ],
};
