import type { Pack } from "./types";

// Original practice questions written for ACT Ascend in the style of the enhanced ACT Math section.
const PHM = "Preparing for Higher Math";
const IES = "Integrating Essential Skills";
const MOD = "Modeling";
const CALC = "Direct Calculation";
const FIG = "Figure Interpretation";
const WORD = "Word Problem";

export const practiceMath3: Pack = {
  id: "practice-math-3",
  title: "Math practice set 3",
  subject: "math",
  description: "50 more questions across every ACT math area, 16 with diagrams, graphs or tables.",
  questions: [
    {
      key: "m3-01", topic: "Number and Quantity", skill: "Fractions", category: IES, qtype: CALC, difficulty: "easy",
      question: "What is $\\frac{3}{4} + \\frac{5}{6}$?",
      choices: ["$\\frac{8}{10}$", "$\\frac{8}{12}$", "$\\frac{15}{24}$", "$\\frac{19}{12}$"], answer: "D",
      explanation: "Use the common denominator 12: $\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}$. Adding tops and bottoms separately gives $\\frac{8}{10}$, which is not how fractions add.",
    },
    {
      key: "m3-02", topic: "Algebra", skill: "Linear Equations", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What value of $x$ satisfies $5x - 7 = 3x + 9$?",
      choices: ["$1$", "$8$", "$2$", "$16$"], answer: "B",
      explanation: "Subtract $3x$ from both sides: $2x - 7 = 9$. Add 7: $2x = 16$. Divide by 2: $x = 8$. Stopping at $2x = 16$ gives the trap answer 16.",
    },
    {
      key: "m3-03", topic: "Geometry", skill: "Pythagorean Theorem", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-rect-diag.svg",
      question: "The rectangle shown is 8 units long and 6 units wide. What is the length $d$ of its diagonal?",
      choices: ["$10$", "$12$", "$14$", "$\\sqrt{28}$"], answer: "A",
      explanation: "The diagonal is the hypotenuse of a right triangle with legs 8 and 6: $d = \\sqrt{64 + 36} = \\sqrt{100} = 10$. Adding the sides gives 14.",
    },
    {
      key: "m3-04", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "easy",
      question: "A restaurant bill is \\$48. How much is a 15% tip?",
      choices: ["\\$4.80", "\\$6.40", "\\$7.20", "\\$15.00"], answer: "C",
      explanation: "$0.15 \\times 48 = 7.20$. A quick check: 10% is \\$4.80 and 5% is \\$2.40, which add to \\$7.20.",
    },
    {
      key: "m3-05", topic: "Statistics and Probability", skill: "Data Interpretation", category: IES, qtype: FIG, difficulty: "easy", figure: "math/m3-bar-sales.svg",
      question: "The bar graph shows the items sold at a bake sale. What fraction of all the items sold were pies?",
      choices: ["$\\frac{1}{7}$", "$\\frac{1}{6}$", "$\\frac{1}{4}$", "$\\frac{2}{5}$"], answer: "A",
      explanation: "The total is $24 + 18 + 30 + 12 = 84$ items, and 12 were pies: $\\frac{12}{84} = \\frac{1}{7}$.",
    },
    {
      key: "m3-06", topic: "Algebra", skill: "Simplifying Expressions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which expression is equivalent to $3(2x - 4) - 2(x - 5)$?",
      choices: ["$4x - 22$", "$4x - 2$", "$4x + 2$", "$8x - 2$"], answer: "B",
      explanation: "Distribute: $6x - 12 - 2x + 10 = 4x - 2$. The $-2$ must multiply the $-5$ to give $+10$; missing that sign gives $4x - 22$.",
    },
    {
      key: "m3-07", topic: "Geometry", skill: "Angles", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-angles-line.svg",
      question: "In the figure shown, a ray meets a straight line, forming angles of $(3x)^\\circ$ and $(x + 20)^\\circ$. What is the value of $x$?",
      choices: ["$20$", "$30$", "$35$", "$40$"], answer: "D",
      explanation: "Angles that form a straight line add to $180^\\circ$: $3x + x + 20 = 180$, so $4x = 160$ and $x = 40$. The angles are $120^\\circ$ and $60^\\circ$.",
    },
    {
      key: "m3-08", topic: "Number and Quantity", skill: "Ratios & Proportions", category: IES, qtype: WORD, difficulty: "easy",
      question: "The ratio of boys to girls in a club is 3 to 5. If the club has 40 members, how many are girls?",
      choices: ["$15$", "$24$", "$25$", "$35$"], answer: "C",
      explanation: "The ratio has $3 + 5 = 8$ parts, so each part is $40 \\div 8 = 5$ members. Girls are 5 parts: $25$. Boys would be 15.",
    },
    {
      key: "m3-09", topic: "Geometry", skill: "Area", category: IES, qtype: FIG, difficulty: "easy", figure: "math/m3-coord-tri.svg",
      question: "What is the area of the shaded triangle shown in the standard $(x, y)$ coordinate plane?",
      choices: ["$10$", "$12$", "$20$", "$24$"], answer: "B",
      explanation: "The legs lie on the axes, with base 6 and height 4. Area is $\\frac{1}{2}(6)(4) = 12$. Forgetting the $\\frac{1}{2}$ gives 24.",
    },
    {
      key: "m3-10", topic: "Algebra", skill: "Absolute Value", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the sum of all solutions to $|2x - 3| = 7$?",
      choices: ["$-7$", "$-2$", "$2$", "$3$"], answer: "D",
      explanation: "Either $2x - 3 = 7$, giving $x = 5$, or $2x - 3 = -7$, giving $x = -2$. The sum is $5 + (-2) = 3$.",
    },
    {
      key: "m3-11", topic: "Statistics and Probability", skill: "Mean & Median", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-dotplot.svg",
      question: "The dot plot shows the number of pets owned by each of 15 students. What is the median number of pets?",
      choices: ["$1$", "$2$", "$3$", "$4$"], answer: "A",
      explanation: "With 15 values, the median is the 8th in order. There are 3 zeros (values 1–3) and 5 ones (values 4–8), so the 8th value is 1.",
    },
    {
      key: "m3-12", topic: "Number and Quantity", skill: "Exponents", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the value of $2^3 \\cdot 2^{-1}$?",
      choices: ["$-16$", "$\\frac{1}{4}$", "$4$", "$16$"], answer: "C",
      explanation: "When multiplying powers of the same base, add the exponents: $2^{3 + (-1)} = 2^2 = 4$.",
    },
    {
      key: "m3-13", topic: "Geometry", skill: "Similar Triangles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m3-similar.svg",
      question: "The two right triangles shown are similar. The side of length 4 corresponds to the side of length 10, and the side of length 3 corresponds to the side of length $x$. What is $x$?",
      choices: ["$6$", "$7.5$", "$9$", "$13.3$"], answer: "B",
      explanation: "The scale factor is $\\frac{10}{4} = 2.5$, so $x = 3 \\times 2.5 = 7.5$. Adding 6 to each side (3 to 9) doesn't keep the shape similar.",
    },
    {
      key: "m3-14", topic: "Algebra", skill: "Perpendicular Lines", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the slope of a line perpendicular to $y = \\frac{2}{3}x + 1$?",
      choices: ["$-\\frac{3}{2}$", "$-\\frac{2}{3}$", "$\\frac{2}{3}$", "$\\frac{3}{2}$"], answer: "A",
      explanation: "Perpendicular slopes are negative reciprocals: flip $\\frac{2}{3}$ to $\\frac{3}{2}$ and change the sign to get $-\\frac{3}{2}$.",
    },
    {
      key: "m3-15", topic: "Algebra", skill: "Slope", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-slope-line.svg",
      question: "What is the slope of the line shown in the standard $(x, y)$ coordinate plane?",
      choices: ["$-2$", "$-\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$"], answer: "D",
      explanation: "From $(-2, 1)$ to $(4, 4)$ the line rises 3 while running 6: slope $= \\frac{3}{6} = \\frac{1}{2}$. The line rises to the right, so the slope is positive.",
    },
    {
      key: "m3-16", topic: "Number and Quantity", skill: "Unit Conversion", category: IES, qtype: WORD, difficulty: "medium",
      question: "A conveyor belt moves at 3 feet per second. How many inches does it move in 1 minute? (1 foot = 12 inches)",
      choices: ["$36$", "$180$", "$720$", "$2{,}160$"], answer: "D",
      explanation: "In one minute it moves $3 \\times 60 = 180$ feet, which is $180 \\times 12 = 2{,}160$ inches. Stopping at feet gives 180.",
    },
    {
      key: "m3-17", topic: "Geometry", skill: "Composite Figures", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-window.svg",
      question: "A window is shaped like a rectangle with a semicircle on top, as shown. The rectangle is 4 feet wide and 6 feet tall. What is the total area of the window, in square feet?",
      choices: ["$24 + 2\\pi$", "$24 + 4\\pi$", "$24 + 8\\pi$", "$28\\pi$"], answer: "A",
      explanation: "The rectangle is $4 \\times 6 = 24$. The semicircle has radius 2, so its area is $\\frac{1}{2}\\pi(2^2) = 2\\pi$. Using a full circle gives $4\\pi$.",
    },
    {
      key: "m3-18", topic: "Algebra", skill: "Quadratics", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which of the following is a solution of $x^2 - 5x + 6 = 0$?",
      choices: ["$-3$", "$-2$", "$1$", "$3$"], answer: "D",
      explanation: "Factor: $(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$. Only 3 is listed. The negative choices come from sign mistakes.",
    },
    {
      key: "m3-19", topic: "Functions", skill: "Quadratic Graphs", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m3-parabola.svg",
      question: "The graph of $y = f(x)$ crosses the $x$-axis at $x = -1$ and $x = 3$, as shown. For which values of $x$ is $f(x) < 0$?",
      choices: ["$x < -1$", "$-1 < x < 3$", "$x > 3$", "$x < -1$ or $x > 3$"], answer: "B",
      explanation: "$f(x) < 0$ where the graph is below the $x$-axis, which is between the two crossings: $-1 < x < 3$. Outside that interval the graph is above the axis.",
    },
    {
      key: "m3-20", topic: "Statistics and Probability", skill: "Probability", category: PHM, qtype: WORD, difficulty: "medium",
      question: "Two fair six-sided dice are rolled. What is the probability that the sum is 7?",
      choices: ["$\\frac{1}{12}$", "$\\frac{1}{6}$", "$\\frac{7}{36}$", "$\\frac{1}{3}$"], answer: "B",
      explanation: "There are 36 equally likely outcomes. Six give a sum of 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So the probability is $\\frac{6}{36} = \\frac{1}{6}$.",
    },
    {
      key: "m3-21", topic: "Functions", skill: "Exponential Functions", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-exp-graph.svg",
      question: "Which function is graphed in the standard $(x, y)$ coordinate plane?",
      choices: ["$y = 2x$", "$y = x^2$", "$y = 2^x$", "$y = x + 1$"], answer: "C",
      explanation: "The marked points $(0, 1), (1, 2), (2, 4), (3, 8)$ double each step, which fits $y = 2^x$. $y = x^2$ would pass through $(0, 0)$, and $y = 2x$ gives $(3, 6)$.",
    },
    {
      key: "m3-22", topic: "Number and Quantity", skill: "Simple Interest", category: MOD, qtype: WORD, difficulty: "easy",
      question: "Ana deposits \\$500 in an account that earns 4% simple interest per year. How much interest does she earn in 3 years?",
      choices: ["\\$12", "\\$20", "\\$40", "\\$60"], answer: "D",
      explanation: "Simple interest is $500 \\times 0.04 \\times 3 = 60$ dollars. One year of interest is only \\$20.",
    },
    {
      key: "m3-23", topic: "Trigonometry", skill: "Right Triangle Trig", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-trig.svg",
      question: "In the right triangle shown, what is $\\sin\\theta$?",
      choices: ["$\\frac{5}{12}$", "$\\frac{5}{13}$", "$\\frac{12}{13}$", "$\\frac{13}{5}$"], answer: "B",
      explanation: "Sine is opposite over hypotenuse. The side opposite $\\theta$ is 5 and the hypotenuse is 13. $\\frac{12}{13}$ is $\\cos\\theta$ and $\\frac{5}{12}$ is $\\tan\\theta$.",
    },
    {
      key: "m3-24", topic: "Functions", skill: "Sequences", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the 8th term of the geometric sequence $3, 6, 12, 24, \\ldots$?",
      choices: ["$48$", "$192$", "$384$", "$768$"], answer: "C",
      explanation: "Each term doubles, so the 8th term is $3 \\cdot 2^7 = 3 \\cdot 128 = 384$. Using $2^8$ gives 768, one step too far.",
    },
    {
      key: "m3-25", topic: "Geometry", skill: "Circles", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/m3-chord.svg",
      question: "In the circle shown with center $O$, the radius is 13 and a chord is 5 units from the center. What is the length of the chord?",
      choices: ["$12$", "$18$", "$24$", "$26$"], answer: "C",
      explanation: "The perpendicular from the center bisects the chord. Half the chord is $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$, so the whole chord is 24. 12 is only half of it.",
    },
    {
      key: "m3-26", topic: "Functions", skill: "Composition", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $f(x) = x + 2$ and $g(x) = x^2$, what is $g(f(3))$?",
      choices: ["$11$", "$15$", "$25$", "$36$"], answer: "C",
      explanation: "Work from the inside: $f(3) = 5$, then $g(5) = 25$. Doing it in the other order, $f(g(3)) = 11$.",
    },
    {
      key: "m3-27", topic: "Geometry", skill: "Volume", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-prism.svg",
      question: "The triangular prism shown has a right-triangle base with legs 6 and 4, and a length of 10. What is its volume?",
      choices: ["$60$", "$120$", "$200$", "$240$"], answer: "B",
      explanation: "The triangle's area is $\\frac{1}{2}(6)(4) = 12$, and the volume is $12 \\times 10 = 120$. Forgetting the $\\frac{1}{2}$ gives 240.",
    },
    {
      key: "m3-28", topic: "Statistics and Probability", skill: "Conditional Probability", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-two-way.svg",
      question: "The table shows the after-school activity chosen by 70 students. If a 9th grader is chosen at random, what is the probability that the student chose music?",
      choices: ["$\\frac{3}{14}$", "$\\frac{3}{7}$", "$\\frac{3}{5}$", "$\\frac{1}{2}$"], answer: "B",
      explanation: "Only the 35 ninth graders count, and 15 of them chose music: $\\frac{15}{35} = \\frac{3}{7}$. Dividing by all 70 students gives $\\frac{3}{14}$, and $\\frac{3}{5}$ uses the music total.",
    },
    {
      key: "m3-29", topic: "Algebra", skill: "Midpoint", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the midpoint of the segment with endpoints $(-4, 7)$ and $(6, -1)$?",
      choices: ["$(1, 3)$", "$(2, 6)$", "$(5, -4)$", "$(10, -8)$"], answer: "A",
      explanation: "Average the coordinates: $\\left(\\frac{-4 + 6}{2}, \\frac{7 + (-1)}{2}\\right) = (1, 3)$.",
    },
    {
      key: "m3-30", topic: "Algebra", skill: "Distance", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the distance between the points $(1, 2)$ and $(4, 6)$?",
      choices: ["$\\sqrt{7}$", "$3$", "$4$", "$5$"], answer: "D",
      explanation: "The horizontal change is 3 and the vertical change is 4, so the distance is $\\sqrt{9 + 16} = 5$. The distance is longer than either the horizontal or vertical change alone.",
    },
    {
      key: "m3-31", topic: "Algebra", skill: "Systems of Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $2x + y = 7$ and $x - y = 2$, what is the value of $y$?",
      choices: ["$1$", "$2$", "$3$", "$5$"], answer: "A",
      explanation: "Add the equations: $3x = 9$, so $x = 3$. Then $3 - y = 2$, so $y = 1$. 3 is the value of $x$.",
    },
    {
      key: "m3-32", topic: "Functions", skill: "Rates from Graphs", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/m3-travel.svg",
      question: "The graph shows a family's distance from home during a road trip. What was their speed, in miles per hour, during the last 2 hours of the trip?",
      choices: ["$48$", "$60$", "$80$", "$120$"], answer: "B",
      explanation: "From hour 3 to hour 5 the distance goes from 120 to 240 miles: $\\frac{120}{2} = 60$ miles per hour.",
    },
    {
      key: "m3-33", topic: "Functions", skill: "Rates from Graphs", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/m3-travel.svg",
      question: "Based on the same road-trip graph, what was the family's average speed, in miles per hour, for the whole 5-hour trip, including the stop?",
      choices: ["$48$", "$60$", "$80$", "$120$"], answer: "A",
      explanation: "Average speed is total distance over total time: $\\frac{240}{5} = 48$. Leaving out the 1-hour stop would give $\\frac{240}{4} = 60$.",
    },
    {
      key: "m3-34", topic: "Algebra", skill: "Rational Expressions", category: PHM, qtype: CALC, difficulty: "medium",
      question: "For $x \\ne 3$, which expression is equivalent to $\\dfrac{x^2 - 9}{x - 3}$?",
      choices: ["$x - 3$", "$x + 3$", "$x - 9$", "$x^2 + 3$"], answer: "B",
      explanation: "Factor the top as a difference of squares: $\\frac{(x - 3)(x + 3)}{x - 3} = x + 3$.",
    },
    {
      key: "m3-35", topic: "Statistics and Probability", skill: "Spread", category: IES, qtype: CALC, difficulty: "medium",
      question: "Which data set has the largest standard deviation?",
      choices: ["$\\{10, 10, 10, 10\\}$", "$\\{8, 9, 11, 12\\}$", "$\\{9, 10, 10, 11\\}$", "$\\{1, 5, 15, 19\\}$"], answer: "D",
      explanation: "Standard deviation measures spread from the mean. All four sets have mean 10, and $\\{1, 5, 15, 19\\}$ is the most spread out. $\\{10, 10, 10, 10\\}$ has no spread at all.",
    },
    {
      key: "m3-36", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is $\\log_{10} 1000 - \\log_{10} 10$?",
      choices: ["$2$", "$3$", "$100$", "$990$"], answer: "A",
      explanation: "$\\log_{10} 1000 = 3$ and $\\log_{10} 10 = 1$, so the difference is 2. Equivalently, $\\log_{10} \\frac{1000}{10} = \\log_{10} 100 = 2$.",
    },
    {
      key: "m3-37", topic: "Number and Quantity", skill: "Complex Numbers", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Given $i = \\sqrt{-1}$, what is $(3 + 2i)(3 - 2i)$?",
      choices: ["$5$", "$9 - 4i$", "$13$", "$9 + 4i^2$"], answer: "C",
      explanation: "This is a difference of squares: $9 - (2i)^2 = 9 - 4i^2 = 9 + 4 = 13$, because $i^2 = -1$.",
    },
    {
      key: "m3-38", topic: "Geometry", skill: "Polygons", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the measure of each interior angle of a regular pentagon?",
      choices: ["$72^\\circ$", "$90^\\circ$", "$108^\\circ$", "$120^\\circ$"], answer: "C",
      explanation: "The interior angles of a pentagon add to $(5 - 2) \\times 180^\\circ = 540^\\circ$, so each is $540 \\div 5 = 108^\\circ$. $72^\\circ$ is each exterior angle.",
    },
    {
      key: "m3-39", topic: "Number and Quantity", skill: "Percent Change", category: IES, qtype: WORD, difficulty: "medium",
      question: "The price of a jacket rose from \\$80 to \\$100. By what percent did the price increase?",
      choices: ["$20\\%$", "$25\\%$", "$80\\%$", "$125\\%$"], answer: "B",
      explanation: "Percent change compares the change to the original: $\\frac{20}{80} = 0.25 = 25\\%$. Dividing by the new price gives 20%.",
    },
    {
      key: "m3-40", topic: "Algebra", skill: "Inequalities", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A phone plan costs \\$20 per month plus \\$0.10 per text. What is the greatest number of texts Jo can send in a month and keep the bill at or below \\$35?",
      choices: ["$150$", "$200$", "$350$", "$1{,}500$"], answer: "A",
      explanation: "Solve $20 + 0.10t \\le 35$: $0.10t \\le 15$, so $t \\le 150$. Ignoring the \\$20 fee gives 350.",
    },
    {
      key: "m3-41", topic: "Geometry", skill: "Volume", category: IES, qtype: CALC, difficulty: "medium",
      question: "What is the volume of a sphere with radius 3? (The volume of a sphere is $\\frac{4}{3}\\pi r^3$.)",
      choices: ["$12\\pi$", "$27\\pi$", "$36\\pi$", "$108\\pi$"], answer: "C",
      explanation: "$\\frac{4}{3}\\pi(27) = 36\\pi$. Forgetting the $\\frac{4}{3}$ gives $27\\pi$.",
    },
    {
      key: "m3-42", topic: "Geometry", skill: "Conic Sections", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What is the radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$?",
      choices: ["$5$", "$12$", "$25$", "$37$"], answer: "A",
      explanation: "Complete the square: $(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4$, so $(x - 3)^2 + (y + 2)^2 = 25$. The radius is $\\sqrt{25} = 5$.",
    },
    {
      key: "m3-43", topic: "Trigonometry", skill: "Trig Graphs", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What is the period of $y = \\sin(3x)$?",
      choices: ["$\\frac{\\pi}{3}$", "$\\frac{2\\pi}{3}$", "$3\\pi$", "$6\\pi$"], answer: "B",
      explanation: "The period of $\\sin(bx)$ is $\\frac{2\\pi}{b}$, so here it is $\\frac{2\\pi}{3}$. Multiplying by 3 instead gives $6\\pi$.",
    },
    {
      key: "m3-44", topic: "Trigonometry", skill: "Law of Cosines", category: PHM, qtype: CALC, difficulty: "hard",
      question: "Two sides of a triangle have lengths 7 and 8, and the angle between them is $60^\\circ$. What is the length of the third side? (Law of cosines: $c^2 = a^2 + b^2 - 2ab\\cos C$, and $\\cos 60^\\circ = \\frac{1}{2}$.)",
      choices: ["$\\sqrt{57}$", "$\\sqrt{113}$", "$13$", "$15$"], answer: "A",
      explanation: "$c^2 = 49 + 64 - 2(7)(8)\\left(\\frac{1}{2}\\right) = 113 - 56 = 57$, so $c = \\sqrt{57}$. Skipping the last term gives $\\sqrt{113}$.",
    },
    {
      key: "m3-45", topic: "Statistics and Probability", skill: "Expected Value", category: MOD, qtype: WORD, difficulty: "hard",
      question: "In a game, a player wins \\$5 with probability 0.2 and loses \\$1 with probability 0.8. What is the expected value of one play?",
      choices: ["$-\\$0.80$", "\\$0.20", "\\$1.00", "\\$4.00"], answer: "B",
      explanation: "Multiply each outcome by its probability and add: $5(0.2) + (-1)(0.8) = 1 - 0.8 = 0.20$ dollars.",
    },
    {
      key: "m3-46", topic: "Statistics and Probability", skill: "Counting", category: PHM, qtype: WORD, difficulty: "medium",
      question: "How many different 2-person committees can be chosen from 6 people?",
      choices: ["$6$", "$8$", "$12$", "$15$"], answer: "D",
      explanation: "Order doesn't matter: $\\binom{6}{2} = \\frac{6 \\cdot 5}{2} = 15$. Multiplying $6 \\times 2 = 12$ is not a way to count pairs.",
    },
    {
      key: "m3-47", topic: "Statistics and Probability", skill: "Mean", category: IES, qtype: WORD, difficulty: "medium",
      question: "Kai's average on 5 tests is 82. What will his average be after he scores 94 on a sixth test?",
      choices: ["$82$", "$83$", "$83.5$", "$84$"], answer: "D",
      explanation: "The first 5 tests total $5 \\times 82 = 410$. With 94 added, the total is 504, and $504 \\div 6 = 84$. One high score raises the average, but only a little.",
    },
    {
      key: "m3-48", topic: "Functions", skill: "Exponential Models", category: MOD, qtype: WORD, difficulty: "hard",
      question: "A car worth \\$20,000 loses 15% of its value each year. What is its value after 2 years?",
      choices: ["\\$14,000", "\\$14,450", "\\$17,000", "\\$17,450"], answer: "B",
      explanation: "Each year the car keeps 85% of its value: $20{,}000(0.85)^2 = 14{,}450$. Subtracting 15% of \\$20,000 twice gives \\$14,000, which ignores the shrinking base.",
    },
    {
      key: "m3-49", topic: "Functions", skill: "Transformations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the vertex of the graph of $y = |x - 2| + 3$?",
      choices: ["$(-2, 3)$", "$(2, -3)$", "$(2, 3)$", "$(3, 2)$"], answer: "C",
      explanation: "$y = |x - h| + k$ has its vertex at $(h, k)$. Here $h = 2$ and $k = 3$. The $x - 2$ shifts the graph right, not left.",
    },
    {
      key: "m3-50", topic: "Algebra", skill: "Rational Equations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What value of $x$ satisfies $\\dfrac{1}{x} + \\dfrac{1}{2x} = \\dfrac{3}{4}$?",
      choices: ["$\\frac{1}{2}$", "$1$", "$2$", "$4$"], answer: "C",
      explanation: "Combine the left side: $\\frac{2}{2x} + \\frac{1}{2x} = \\frac{3}{2x}$. Then $\\frac{3}{2x} = \\frac{3}{4}$, so $2x = 4$ and $x = 2$.",
    },
  ],
};
