import type { Pack } from "./types";

// Original practice questions written for ACT Ascend in the style of the enhanced ACT Math section.
const PHM = "Preparing for Higher Math";
const IES = "Integrating Essential Skills";
const MOD = "Modeling";
const CALC = "Direct Calculation";
const FIG = "Figure Interpretation";
const WORD = "Word Problem";

export const practiceMath1: Pack = {
  id: "practice-math-1",
  title: "Math practice set 1",
  subject: "math",
  description: "50 questions across every ACT math area, 18 with diagrams, graphs or tables.",
  questions: [
    {
      key: "pm01", topic: "Number and Quantity", skill: "Order of Operations", category: IES, qtype: CALC, difficulty: "easy",
      question: "What is the value of $3 + 4 \\times 2^2 - 6 \\div 3$?",
      choices: ["$17$", "$26$", "$32$", "$65$"], answer: "A",
      explanation: "Follow the order of operations: parentheses, exponents, multiply and divide (left to right), then add and subtract (left to right).\n1. Exponent first: $2^2 = 4$, so the expression is $3 + 4 \\times 4 - 6 \\div 3$.\n2. Multiply and divide: $4 \\times 4 = 16$ and $6 \\div 3 = 2$, giving $3 + 16 - 2$.\n3. Add and subtract from left to right: $3 + 16 - 2 = 17$.\nAnswer: {A}, $17$.\nWhy the others are wrong:\n{B}: $26$ works straight left to right, $(3 + 4) \\times 4 - 2$, adding before multiplying.\n{C}: $32$ also mixes up the order. Multiplication must happen before the addition.\n{D}: $65$ multiplies $4 \\times 2$ before squaring: $8^2 = 64$. The exponent applies only to the $2$.\nTip: An exponent sticks only to the number right next to it. In $4 \\times 2^2$, only the $2$ is squared.",
    },
    {
      key: "pm02", topic: "Algebra", skill: "Linear Equations", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What value of $x$ satisfies $7(x - 2) = 3x + 10$?",
      choices: ["$3$", "$6$", "$8$", "$24$"], answer: "B",
      explanation: "1. Distribute the $7$ to both terms in the parentheses: $7x - 14 = 3x + 10$.\n2. Subtract $3x$ from both sides: $4x - 14 = 10$.\n3. Add $14$ to both sides: $4x = 24$.\n4. Divide by $4$: $x = 6$. Check: $7(6 - 2) = 28$ and $3(6) + 10 = 28$.\nAnswer: {B}, $6$.\nWhy the others are wrong:\n{A}: $3$ comes from writing $7x - 2$, multiplying only the $x$ by $7$.\n{C}: $x = 8$ gives $42$ on the left and $34$ on the right.\n{D}: $24$ is $4x$. It skips the last step of dividing by $4$.\nTip: When you distribute, draw an arrow from the outside number to every term inside the parentheses.",
    },
    {
      key: "pm03", topic: "Number and Quantity", skill: "Fractions & Decimals", category: IES, qtype: WORD, difficulty: "easy",
      question: "A recipe uses $\\frac{2}{3}$ cup of sugar per batch. How many cups of sugar are needed for $4\\frac{1}{2}$ batches?",
      choices: ["$2\\frac{1}{4}$", "$2\\frac{2}{3}$", "$3$", "$6\\frac{3}{4}$"], answer: "C",
      explanation: "\"Per batch\" tells you to multiply: amount per batch times the number of batches.\n1. Change the mixed number to a fraction: $4\\frac{1}{2} = \\frac{9}{2}$.\n2. Multiply: $\\frac{2}{3} \\times \\frac{9}{2} = \\frac{18}{6}$.\n3. Simplify: $\\frac{18}{6} = 3$ cups.\nAnswer: {C}, $3$.\nWhy the others are wrong:\n{A}: $2\\frac{1}{4}$ is half of $4\\frac{1}{2}$. Each batch needs $\\frac{2}{3}$ cup, not $\\frac{1}{2}$.\n{B}: $2\\frac{2}{3} = \\frac{2}{3} \\times 4$ leaves out the half batch.\n{D}: $6\\frac{3}{4}$ divides $4\\frac{1}{2}$ by $\\frac{2}{3}$ instead of multiplying.\nTip: Check with estimation: a bit less than $1$ cup per batch, for about $4.5$ batches, should be a bit less than $4.5$ cups.",
    },
    {
      key: "pm04", topic: "Geometry", skill: "Perimeter", category: IES, qtype: FIG, difficulty: "easy", figure: "math/pm-lshape.svg",
      question: "In the figure, every angle is a right angle, and four side lengths are given in meters. What is the perimeter of the figure, in meters?",
      choices: ["$29$", "$32$", "$34$", "$36$"], answer: "D",
      explanation: "Perimeter is the total length around the outside, so you must find every side, including unlabeled ones.\n1. The long horizontal side is $10$ and the upper horizontal side is $6$, so the unlabeled horizontal piece is $10 - 6 = 4$.\n2. The tall vertical side is $8$ and the shorter one is $5$, so the unlabeled vertical piece is $8 - 5 = 3$.\n3. Add all six sides: $10 + 8 + 6 + 5 + 4 + 3 = 36$.\n4. Shortcut: in a shape with only right angles, the steps fill in a full rectangle's edges, so the perimeter equals $2(10 + 8) = 36$.\nAnswer: {D}, $36$.\nWhy the others are wrong:\n{A}: $29$ adds only the four labeled sides and skips the two unlabeled ones.\n{B}: $32$ is $4$ short: it misses the unlabeled horizontal piece.\n{C}: $34$ is still short. Every one of the six edges must be counted once.\nTip: Trace the outline with your pencil and count the sides before adding. That stops you from skipping one.",
    },
    {
      key: "pm05", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "easy",
      question: "The population of a town grew from 12,000 to 15,000. By what percent did the population increase?",
      choices: ["$25\\%$", "$30\\%$", "$75\\%$", "$125\\%$"], answer: "A",
      explanation: "Percent change $= \\frac{\\text{new} - \\text{original}}{\\text{original}} \\times 100\\%$.\n1. Find the change: $15{,}000 - 12{,}000 = 3{,}000$.\n2. Divide by the original: $\\frac{3{,}000}{12{,}000} = \\frac{1}{4} = 0.25$.\n3. Convert to a percent: $25\\%$.\nAnswer: {A}, $25\\%$.\nWhy the others are wrong:\n{B}: A $30\\%$ increase would be $3{,}600$, giving $15{,}600$.\n{C}: A $75\\%$ increase would be $9{,}000$, giving $21{,}000$.\n{D}: $125\\%$ is the new population as a percent of the old one, not the increase.\nTip: Always divide by the original (the \"from\" number), not the new one.",
    },
    {
      key: "pm06", topic: "Algebra", skill: "Slope", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the slope of the line through the points $(-3, 5)$ and $(1, -3)$ in the standard $(x, y)$ coordinate plane?",
      choices: ["$-4$", "$-2$", "$-\\frac{1}{2}$", "$2$"], answer: "B",
      explanation: "Slope $= \\frac{\\text{change in } y}{\\text{change in } x} = \\frac{y_2 - y_1}{x_2 - x_1}$.\n1. Change in $y$: $-3 - 5 = -8$.\n2. Change in $x$: $1 - (-3) = 4$.\n3. Divide: $\\frac{-8}{4} = -2$.\n4. Sanity check: going right, $y$ drops from $5$ to $-3$, so the slope should be negative.\nAnswer: {B}, $-2$.\nWhy the others are wrong:\n{A}: $-4$ would need a run of $2$, but $1 - (-3) = 4$.\n{C}: $-\\frac{1}{2}$ is run over rise. Slope is rise over run.\n{D}: $2$ loses the negative sign, but the line falls from left to right.\nTip: Subtracting a negative is adding: $1 - (-3) = 1 + 3$. Write it out to avoid sign slips.",
    },
    {
      key: "pm07", topic: "Statistics and Probability", skill: "Data Interpretation", category: IES, qtype: FIG, difficulty: "easy", figure: "math/pm-pie.svg",
      question: "The circle graph shows the favorite subjects of 200 students. How many more students chose Math than chose History?",
      choices: ["$15$", "$20$", "$30$", "$45$"], answer: "C",
      explanation: "1. Read the graph: Math is $30\\%$ and History is $15\\%$.\n2. Find the difference in percent: $30\\% - 15\\% = 15\\%$.\n3. Turn the percent into students: $15\\%$ of $200 = 0.15 \\times 200 = 30$.\n4. Check: Math is $60$ students and History is $30$, a difference of $30$.\nAnswer: {C}, $30$.\nWhy the others are wrong:\n{A}: $15$ is the difference in percent. The question asks for students.\n{B}: $20$ is $10\\%$ of $200$, but the gap is $15\\%$.\n{D}: $45$ adds the two percents instead of subtracting.\nTip: Circle graphs give percents. Always convert to the count the question asks for.",
    },
    {
      key: "pm08", topic: "Algebra", skill: "Simplifying Expressions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which of the following is equivalent to $3(2x - 4) - 2(x - 5)$?",
      choices: ["$4x - 22$", "$4x - 17$", "$4x - 7$", "$4x - 2$"], answer: "D",
      explanation: "1. Distribute the $3$: $3(2x - 4) = 6x - 12$.\n2. Distribute the $-2$, carrying the minus sign: $-2(x - 5) = -2x + 10$, because $-2 \\times -5 = +10$.\n3. Combine like terms: $6x - 2x = 4x$ and $-12 + 10 = -2$.\nAnswer: {D}, $4x - 2$.\nWhy the others are wrong:\n{A}: $4x - 22$ writes $-2 \\times -5$ as $-10$. Two negatives multiply to a positive.\n{B}: $4x - 17$ writes $-2(x - 5)$ as $-2x - 5$, multiplying only the $x$.\n{C}: $4x - 7$ writes $-2(x - 5)$ as $-2x + 5$, again leaving the $5$ unmultiplied.\nTip: Treat the minus sign as part of the number you distribute: here it's $-2$, not $2$.",
    },
    {
      key: "pm09", topic: "Geometry", skill: "Triangles", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/pm-tri-angles.svg",
      question: "In the triangle shown, two angles measure $48^\\circ$ and $67^\\circ$. What is the value of $x$?",
      choices: ["$65$", "$75$", "$113$", "$115$"], answer: "A",
      explanation: "The three angles inside any triangle add to $180^\\circ$.\n1. Add the known angles: $48 + 67 = 115$.\n2. Subtract from $180$: $x = 180 - 115 = 65$.\n3. Check: $48 + 67 + 65 = 180$.\nAnswer: {A}, $65$.\nWhy the others are wrong:\n{B}: $75$ would make the angles add to $190^\\circ$.\n{C}: $113$ is $180 - 67$. It forgets the $48^\\circ$ angle.\n{D}: $115$ is the sum of the two given angles, which is the exterior angle, not $x$.\nTip: Memorize $180^\\circ$ for a triangle and $360^\\circ$ for a four-sided shape.",
    },
    {
      key: "pm10", topic: "Statistics and Probability", skill: "Mean & Median", category: IES, qtype: CALC, difficulty: "easy",
      question: "What is the median of the data set $7, 3, 9, 4, 12, 5$?",
      choices: ["$5$", "$6$", "$6.\\overline{6}$", "$7$"], answer: "B",
      explanation: "The median is the middle value once the data is in order.\n1. Sort: $3, 4, 5, 7, 9, 12$.\n2. There are $6$ values (even), so there are two middle values: $5$ and $7$.\n3. Average them: $\\frac{5 + 7}{2} = 6$.\nAnswer: {B}, $6$.\nWhy the others are wrong:\n{A}: $5$ is only one of the two middle values.\n{C}: $6.\\overline{6}$ is the mean: $40 \\div 6$.\n{D}: $7$ is only the other middle value.\nTip: Always sort first. With an even number of values, average the middle two.",
    },
    {
      key: "pm11", topic: "Number and Quantity", skill: "Rates", category: IES, qtype: WORD, difficulty: "easy",
      question: "A car travels 168 miles on 6 gallons of gas. At the same rate, how many miles can it travel on 10 gallons?",
      choices: ["$174$", "$252$", "$280$", "$1{,}008$"], answer: "C",
      explanation: "1. Find the unit rate: $168 \\div 6 = 28$ miles per gallon.\n2. Multiply by the new amount: $28 \\times 10 = 280$ miles.\n3. Check with a proportion: $\\frac{168}{6} = \\frac{x}{10}$ gives $x = 280$.\nAnswer: {C}, $280$.\nWhy the others are wrong:\n{A}: $174$ adds $6$ to $168$. More gas means multiplying the distance, not adding a few miles.\n{B}: $252 = 28 \\times 9$ is the distance for $9$ gallons.\n{D}: $1{,}008 = 168 \\times 6$ multiplies by the gallons instead of dividing.\nTip: Find \"per one\" first (miles per gallon), then scale up. It works for any rate problem.",
    },
    {
      key: "pm12", topic: "Functions", skill: "Composition", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $f(x) = x^2 - 4x$ and $g(x) = 2x + 1$, what is $f(g(2))$?",
      choices: ["$-7$", "$-3$", "$1$", "$5$"], answer: "D",
      explanation: "$f(g(2))$ means: find $g(2)$ first, then put that result into $f$.\n1. Inside first: $g(2) = 2(2) + 1 = 5$.\n2. Then outside: $f(5) = 5^2 - 4(5) = 25 - 20 = 5$.\nAnswer: {D}, $5$.\nWhy the others are wrong:\n{A}: $-7$ is $g(f(2))$, the functions in the wrong order: $f(2) = -4$ and $g(-4) = -7$.\n{B}: $-3$ is $f(1)$ or $f(3)$, but the input to $f$ should be $g(2) = 5$.\n{C}: $1$ doesn't come from either order. Recheck $f(5) = 25 - 20$.\nTip: Work from the inside out, like opening nested boxes.",
    },
    {
      key: "pm13", topic: "Statistics and Probability", skill: "Scatterplots & Trends", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/pm-scatter.svg",
      question: "The scatterplot shows hours studied and test scores for 12 students, with a line of best fit. The line passes through $(0, 55)$ and $(8, 95)$. Based on the line, what score would be predicted for a student who studies 7 hours?",
      choices: ["$90$", "$93$", "$95$", "$97$"], answer: "A",
      explanation: "Predictions come from the line, so find its equation first.\n1. Slope from $(0, 55)$ to $(8, 95)$: $\\frac{95 - 55}{8 - 0} = \\frac{40}{8} = 5$ points per hour.\n2. The line crosses the $y$-axis at $55$, so $y = 5x + 55$.\n3. Plug in $x = 7$: $5(7) + 55 = 35 + 55 = 90$.\nAnswer: {A}, $90$.\nWhy the others are wrong:\n{B}: $93$ is not on the line. At $7$ hours the line gives exactly $90$.\n{C}: $95$ is the line's value at $8$ hours, not $7$.\n{D}: $97$ is even higher than the $8$-hour value. Fewer hours must predict a lower score.\nTip: A line of best fit is just $y = mx + b$. Get $m$ and $b$ from two points, then plug in.",
    },
    {
      key: "pm14", topic: "Algebra", skill: "Systems of Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $3x + 2y = 16$ and $x = y + 2$, what is the value of $x + y$?",
      choices: ["$4$", "$6$", "$8$", "$10$"], answer: "B",
      explanation: "1. The second equation already gives $x$, so substitute $y + 2$ for $x$ in the first: $3(y + 2) + 2y = 16$.\n2. Simplify: $3y + 6 + 2y = 16$, so $5y + 6 = 16$, so $5y = 10$ and $y = 2$.\n3. Find $x$: $x = 2 + 2 = 4$.\n4. Answer what is asked: $x + y = 4 + 2 = 6$.\nAnswer: {B}, $6$.\nWhy the others are wrong:\n{A}: $4$ is just $x$.\n{C}: $8$ is $2x$.\n{D}: $10$ is $5y$, a middle step.\nTip: Reread the question at the end. It asks for $x + y$, not $x$ or $y$.",
    },
    {
      key: "pm15", topic: "Geometry", skill: "Pythagorean Theorem", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-ladder.svg",
      question: "A 13-foot ladder leans against a vertical wall, with its base 5 feet from the wall, as shown. How high up the wall, $h$, does the ladder reach, in feet?",
      choices: ["$8$", "$10$", "$12$", "$14$"], answer: "C",
      explanation: "A ladder against a wall makes a right triangle: the ladder is the hypotenuse.\n1. Use $a^2 + b^2 = c^2$: $5^2 + h^2 = 13^2$.\n2. Compute: $25 + h^2 = 169$, so $h^2 = 144$.\n3. Take the square root: $h = 12$.\nAnswer: {C}, $12$.\nWhy the others are wrong:\n{A}: $8 = 13 - 5$. You can't subtract side lengths in a right triangle.\n{B}: $10$ gives $25 + 100 = 125$, not $169$.\n{D}: $14$ is longer than the ladder itself, which is impossible.\nTip: Learn the $5$-$12$-$13$ right triangle. When you see two of those numbers, you know the third.",
    },
    {
      key: "pm16", topic: "Number and Quantity", skill: "Exponents & Radicals", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the value of $8^{\\frac{2}{3}}$?",
      choices: ["$\\frac{1}{4}$", "$2$", "$\\frac{16}{3}$", "$4$"], answer: "D",
      explanation: "In $a^{\\frac{m}{n}}$, the bottom number is a root and the top number is a power.\n1. The denominator $3$ means cube root: $\\sqrt[3]{8} = 2$, because $2^3 = 8$.\n2. The numerator $2$ means square it: $2^2 = 4$.\nAnswer: {D}, $4$.\nWhy the others are wrong:\n{A}: $\\frac{1}{4}$ would be $8^{-\\frac{2}{3}}$. The exponent is positive.\n{B}: $2$ is the cube root only. You still need to square it.\n{C}: $\\frac{16}{3}$ multiplies $8$ by $\\frac{2}{3}$. An exponent is not a multiplier.\nTip: Take the root first. It keeps the numbers small: $\\sqrt[3]{8} = 2$ is easier than $\\sqrt[3]{64}$.",
    },
    {
      key: "pm17", topic: "Algebra", skill: "Quadratics", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the sum of the solutions of $x^2 - 5x - 14 = 0$?",
      choices: ["$5$", "$7$", "$9$", "$14$"], answer: "A",
      explanation: "1. Factor: find two numbers that multiply to $-14$ and add to $-5$. They are $-7$ and $2$, so $(x - 7)(x + 2) = 0$.\n2. Set each factor to zero: $x = 7$ or $x = -2$.\n3. Add the solutions: $7 + (-2) = 5$.\n4. Shortcut: for $x^2 + bx + c = 0$, the solutions always add to $-b$. Here $-(-5) = 5$.\nAnswer: {A}, $5$.\nWhy the others are wrong:\n{B}: $7$ is only one of the solutions.\n{C}: $9$ adds $7 + 2$, forgetting that the second solution is negative.\n{D}: $14$ comes from the constant term. The solutions multiply to $-14$; they don't add to it.\nTip: Learn the shortcut: sum of solutions $= -\\frac{b}{a}$, product $= \\frac{c}{a}$.",
    },
    {
      key: "pm18", topic: "Statistics and Probability", skill: "Probability", category: PHM, qtype: WORD, difficulty: "medium",
      question: "Two fair six-sided dice are rolled. What is the probability that the sum of the numbers rolled is 8?",
      choices: ["$\\frac{1}{9}$", "$\\frac{5}{36}$", "$\\frac{1}{6}$", "$\\frac{2}{9}$"], answer: "B",
      explanation: "Probability $= \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$.\n1. Total outcomes: each die has $6$ faces, so $6 \\times 6 = 36$.\n2. List the rolls that sum to $8$: $(2,6), (3,5), (4,4), (5,3), (6,2)$. That's $5$.\n3. Probability: $\\frac{5}{36}$.\nAnswer: {B}, $\\frac{5}{36}$.\nWhy the others are wrong:\n{A}: $\\frac{1}{9} = \\frac{4}{36}$ misses one roll, usually $(4,4)$ or one of a reversed pair.\n{C}: $\\frac{1}{6} = \\frac{6}{36}$ is the chance of a sum of $7$, the most common sum.\n{D}: $\\frac{2}{9} = \\frac{8}{36}$ counts too many outcomes. Only $5$ rolls sum to $8$.\nTip: $(3,5)$ and $(5,3)$ are different rolls: think of one red die and one blue die.",
    },
    {
      key: "pm19", topic: "Geometry", skill: "Volume", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-cylinder.svg",
      question: "The right circular cylinder shown has a radius of 3 inches and a height of 10 inches. What is its volume, in cubic inches?",
      choices: ["$30\\pi$", "$60\\pi$", "$90\\pi$", "$300\\pi$"], answer: "C",
      explanation: "Volume of a cylinder $=$ (area of the circle base) $\\times$ height $= \\pi r^2 h$.\n1. Area of the base: $\\pi r^2 = \\pi (3)^2 = 9\\pi$.\n2. Multiply by the height: $9\\pi \\times 10 = 90\\pi$.\nAnswer: {C}, $90\\pi$.\nWhy the others are wrong:\n{A}: $30\\pi = \\pi r h$ forgets to square the radius.\n{B}: $60\\pi = 2\\pi r h$ is the curved surface area, not the volume.\n{D}: $300\\pi = \\pi r h^2$ squares the height instead of the radius.\nTip: Volume of any prism or cylinder is base area times height. You only need to remember area formulas.",
    },
    {
      key: "pm20", topic: "Algebra", skill: "Linear Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A tree is 4 feet tall when it is planted and grows 1.5 feet per year. Which equation gives the tree's height $h$, in feet, $t$ years after planting?",
      choices: ["$h = 4t + 1.5$", "$h = 5.5t$", "$h = 4 - 1.5t$", "$h = 1.5t + 4$"], answer: "D",
      explanation: "A linear model is $h = (\\text{rate}) \\times t + (\\text{starting value})$.\n1. The starting value (at $t = 0$) is $4$ feet.\n2. The rate of change is $1.5$ feet per year, which multiplies $t$.\n3. So $h = 1.5t + 4$. Check: at $t = 0$, $h = 4$. Correct.\nAnswer: {D}, $h = 1.5t + 4$.\nWhy the others are wrong:\n{A}: $4t + 1.5$ swaps the numbers: it starts at $1.5$ feet and grows $4$ feet a year.\n{B}: $5.5t$ starts at $0$ feet when planted.\n{C}: $4 - 1.5t$ makes the tree shrink.\nTip: Test $t = 0$ in each choice. The right model gives the starting value.",
    },
    {
      key: "pm21", topic: "Functions", skill: "Reading Graphs", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/pm-graph.svg",
      question: "The graph of $y = f(x)$ is shown, made of straight segments joining the marked points. What is the value of $f(-2) + f(3)$?",
      choices: ["$2$", "$3$", "$4$", "$5$"], answer: "A",
      explanation: "1. Read $f(-2)$ from the graph: at $x = -2$, the graph is at $y = 3$.\n2. For $f(3)$, use the segment from $(2, 1)$ to $(4, -3)$: it drops $4$ over $2$ units, so $2$ per unit.\n3. One unit right of $x = 2$: $f(3) = 1 - 2 = -1$.\n4. Add: $3 + (-1) = 2$.\nAnswer: {A}, $2$.\nWhy the others are wrong:\n{B}: $3$ is $f(-2)$ alone, as if $f(3)$ were $0$.\n{C}: $4$ uses $f(3) = 1$, which is the value at $x = 2$.\n{D}: $5$ treats $f(3)$ as positive $2$, but the graph is below the $x$-axis there.\nTip: When a point isn't marked, find the slope of the segment it's on and step from a known point.",
    },
    {
      key: "pm22", topic: "Algebra", skill: "Inequalities", category: MOD, qtype: WORD, difficulty: "medium",
      question: "Sam has \\$60 saved and adds \\$15 each week. What is the least number of weeks until Sam has more than \\$200?",
      choices: ["$9$", "$10$", "$13$", "$14$"], answer: "B",
      explanation: "1. Write the inequality: $60 + 15w > 200$, where $w$ is the number of weeks.\n2. Subtract $60$: $15w > 140$.\n3. Divide by $15$: $w > 9.\\overline{3}$.\n4. Weeks are whole numbers, so round up: $w = 10$. Check: after $9$ weeks, $60 + 135 = 195$ (not enough); after $10$, $60 + 150 = 210$.\nAnswer: {B}, $10$.\nWhy the others are wrong:\n{A}: After $9$ weeks Sam has only \\$195.\n{C}: $13$ divides $200$ by $15$ and rounds down, ignoring the \\$60 already saved.\n{D}: $14$ also ignores the \\$60 starting amount.\nTip: \"Least number to pass\" means round up, even if the decimal is small.",
    },
    {
      key: "pm23", topic: "Number and Quantity", skill: "Exponents & Radicals", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which of the following is equal to $\\sqrt{72}$?",
      choices: ["$2\\sqrt{6}$", "$3\\sqrt{2}$", "$6\\sqrt{2}$", "$8\\sqrt{3}$"], answer: "C",
      explanation: "To simplify a square root, pull out the largest perfect square factor.\n1. List perfect squares that divide $72$: $4$, $9$, $36$. The largest is $36$.\n2. Split: $\\sqrt{72} = \\sqrt{36 \\times 2} = \\sqrt{36} \\cdot \\sqrt{2}$.\n3. Simplify: $6\\sqrt{2}$. Check: $(6\\sqrt{2})^2 = 36 \\times 2 = 72$.\nAnswer: {C}, $6\\sqrt{2}$.\nWhy the others are wrong:\n{A}: $(2\\sqrt{6})^2 = 24$.\n{B}: $(3\\sqrt{2})^2 = 18$.\n{D}: $(8\\sqrt{3})^2 = 192$.\nTip: Check any radical choice by squaring it. It's fast and shows the right one.",
    },
    {
      key: "pm24", topic: "Geometry", skill: "Distance & Midpoint", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/pm-segment.svg",
      question: "Points $A(-3, 4)$ and $B(5, -2)$ are shown in the standard $(x, y)$ coordinate plane. What is the length of $\\overline{AB}$?",
      choices: ["$7$", "$8$", "$9$", "$10$"], answer: "D",
      explanation: "Distance $= \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$. It's just the Pythagorean theorem.\n1. Horizontal change: $5 - (-3) = 8$.\n2. Vertical change: $-2 - 4 = -6$.\n3. Distance: $\\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10$.\nAnswer: {D}, $10$.\nWhy the others are wrong:\n{A}: $7$ is shorter than the horizontal distance alone, so it can't be the slanted length.\n{B}: $8$ is only the horizontal distance.\n{C}: $9^2 = 81$, but you need $64 + 36 = 100$.\nTip: $6$-$8$-$10$ is a $3$-$4$-$5$ triangle doubled. Spotting these saves time.",
    },
    {
      key: "pm25", topic: "Trigonometry", skill: "Right Triangle Trig", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-elevation.svg",
      question: "From a point on level ground 40 feet from the base of a tree, the angle of elevation to the top of the tree is $35^\\circ$, as shown. Which expression gives the height $h$ of the tree, in feet?",
      choices: ["$40\\tan 35^\\circ$", "$40\\sin 35^\\circ$", "$40\\cos 35^\\circ$", "$\\dfrac{40}{\\tan 35^\\circ}$"], answer: "A",
      explanation: "Pick the trig ratio by naming the sides relative to the $35^\\circ$ angle.\n1. $h$ is opposite the angle. The $40$ feet along the ground is adjacent.\n2. Opposite and adjacent go with tangent: $\\tan 35^\\circ = \\frac{h}{40}$.\n3. Multiply both sides by $40$: $h = 40 \\tan 35^\\circ$.\nAnswer: {A}, $40\\tan 35^\\circ$.\nWhy the others are wrong:\n{B}: Sine uses the hypotenuse (the line of sight), which isn't $40$.\n{C}: Cosine also uses the hypotenuse.\n{D}: $\\frac{40}{\\tan 35^\\circ}$ comes from solving $\\tan 35^\\circ = \\frac{40}{h}$, with opposite and adjacent swapped.\nTip: SOH-CAH-TOA: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.",
    },
    {
      key: "pm26", topic: "Functions", skill: "Domain & Range", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the domain of $f(x) = \\dfrac{\\sqrt{x - 3}}{x - 5}$?",
      choices: ["$x > 3$", "$x \\ge 3$ and $x \\ne 5$", "$x \\ne 5$", "All real numbers"], answer: "B",
      explanation: "The domain is every $x$ that gives a real output. Check each piece that can break.\n1. Square root: the inside can't be negative, so $x - 3 \\ge 0$, which means $x \\ge 3$.\n2. Fraction: the denominator can't be zero, so $x - 5 \\ne 0$, which means $x \\ne 5$.\n3. Both must be true: $x \\ge 3$ and $x \\ne 5$. Note $x = 3$ works because $\\sqrt{0} = 0$.\nAnswer: {B}, $x \\ge 3$ and $x \\ne 5$.\nWhy the others are wrong:\n{A}: It wrongly excludes $3$ and wrongly includes $5$.\n{C}: It forgets the square root rule. For example, $x = 0$ gives $\\sqrt{-3}$.\n{D}: $x = 5$ divides by zero, so not every number works.\nTip: Two danger signs for domain: square roots (inside $\\ge 0$) and denominators ($\\ne 0$).",
    },
    {
      key: "pm27", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "medium",
      question: "A store raises the price of a jacket by 20%. A month later, it lowers the new price by 20%. Compared with the original price, the final price is:",
      choices: ["4% higher", "the same", "20% lower", "4% lower"], answer: "D",
      explanation: "Percent changes in a row multiply. A good trick is to start at \\$100.\n1. Increase by $20\\%$: $100 \\times 1.20 = 120$.\n2. Decrease by $20\\%$: $120 \\times 0.80 = 96$.\n3. Compare: $96$ is $4$ less than $100$, so it's $4\\%$ lower.\nAnswer: {D}, 4% lower.\nWhy the others are wrong:\n{A}: The final price is lower than the original, not higher.\n{B}: The changes don't cancel: the $20\\%$ cut is taken from the larger price, $120$.\n{C}: $20\\%$ lower would be \\$80. Only the second change lowers it, and it starts from \\$120.\nTip: Use \\$100 as a starting price in any percent question. The final number is the percent.",
    },
    {
      key: "pm28", topic: "Statistics and Probability", skill: "Spread & Box Plots", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-box.svg",
      question: "The box plot summarizes the ages of the members of a hiking club. What is the interquartile range of the ages?",
      choices: ["$6$", "$11$", "$12$", "$29$"], answer: "C",
      explanation: "A box plot shows five numbers: minimum, first quartile ($Q_1$), median, third quartile ($Q_3$) and maximum.\n1. Read them: $12$, $18$, $24$, $30$, $41$.\n2. The interquartile range is the width of the box: $Q_3 - Q_1 = 30 - 18 = 12$.\nAnswer: {C}, $12$.\nWhy the others are wrong:\n{A}: $6$ is the median minus $Q_1$: half the box.\n{B}: $11$ is the maximum minus $Q_3$: the right whisker.\n{D}: $29$ is the full range: maximum minus minimum.\nTip: IQR is the box only. The whiskers are not part of it.",
    },
    {
      key: "pm29", topic: "Functions", skill: "Sequences", category: PHM, qtype: CALC, difficulty: "medium",
      question: "The first three terms of a geometric sequence are $3, 6, 12$. What is the 8th term?",
      choices: ["$384$", "$768$", "$1{,}536$", "$6{,}561$"], answer: "A",
      explanation: "A geometric sequence multiplies by the same ratio each time: $a_n = a_1 \\cdot r^{n-1}$.\n1. Find the ratio: $6 \\div 3 = 2$ and $12 \\div 6 = 2$, so $r = 2$.\n2. The 8th term is $7$ multiplications after the first: $3 \\cdot 2^7$.\n3. $2^7 = 128$, so $3 \\times 128 = 384$.\nAnswer: {A}, $384$.\nWhy the others are wrong:\n{B}: $768 = 3 \\cdot 2^8$ multiplies one time too many.\n{C}: $1{,}536 = 3 \\cdot 2^9$ multiplies two times too many.\n{D}: $6{,}561 = 3^8$ uses the first term as the ratio.\nTip: Check the formula on a term you know: $3 \\cdot 2^{2} = 12$ is the 3rd term, so you use $n - 1$.",
    },
    {
      key: "pm30", topic: "Geometry", skill: "Circles & Polygons", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/pm-inscribed.svg",
      question: "A square is inscribed in a circle with center $O$ and radius 5, as shown. What is the area of the square?",
      choices: ["$25$", "$50$", "$100$", "$25\\pi$"], answer: "B",
      explanation: "1. A square inside a circle has its corners on the circle, so its diagonal is a diameter: $2 \\times 5 = 10$.\n2. A square's area can be found from its diagonal: area $= \\frac{d^2}{2}$.\n3. Area $= \\frac{10^2}{2} = \\frac{100}{2} = 50$.\n4. Check another way: side $= \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}$, and $(5\\sqrt{2})^2 = 50$.\nAnswer: {B}, $50$.\nWhy the others are wrong:\n{A}: $25$ uses the radius as the side.\n{C}: $100$ uses the diameter as the side, but the diameter is the diagonal.\n{D}: $25\\pi$ is the area of the circle.\nTip: Whenever a square is inscribed in a circle, think \"diagonal = diameter.\"",
    },
    {
      key: "pm31", topic: "Algebra", skill: "Rational Expressions", category: PHM, qtype: CALC, difficulty: "hard",
      question: "For all $x$ where the expression is defined, $\\dfrac{x^2 - 9}{x^2 + 5x + 6}$ is equivalent to:",
      choices: ["$\\dfrac{x + 3}{x + 2}$", "$\\dfrac{x - 3}{x + 3}$", "$\\dfrac{x - 3}{x + 2}$", "$\\dfrac{-9}{5x + 6}$"], answer: "C",
      explanation: "You can cancel only factors (things multiplied), never terms (things added).\n1. Factor the top as a difference of squares: $x^2 - 9 = (x - 3)(x + 3)$.\n2. Factor the bottom: two numbers that multiply to $6$ and add to $5$ are $2$ and $3$, so $x^2 + 5x + 6 = (x + 2)(x + 3)$.\n3. Cancel the common factor $(x + 3)$: $\\frac{x - 3}{x + 2}$.\nAnswer: {C}, $\\frac{x - 3}{x + 2}$.\nWhy the others are wrong:\n{A}: It cancels $(x - 3)$, but $(x - 3)$ isn't in the denominator.\n{B}: It keeps $(x + 3)$ in the bottom, but that's the factor that cancels.\n{D}: It cancels the $x^2$ terms, but you can't cancel parts of a sum.\nTip: Factor everything first, then cross out matching parentheses.",
    },
    {
      key: "pm32", topic: "Functions", skill: "Exponential Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A car is worth \\$24,000 and loses 15% of its value each year. Which expression gives its value, in dollars, after $t$ years?",
      choices: ["$24{,}000(0.15)^t$", "$24{,}000 - 0.15t$", "$24{,}000(1.15)^t$", "$24{,}000(0.85)^t$"], answer: "D",
      explanation: "1. Losing $15\\%$ a year means keeping $100\\% - 15\\% = 85\\%$, which is a multiplier of $0.85$.\n2. Each year, multiply by $0.85$ again. After $t$ years: $24{,}000(0.85)^t$.\n3. Check: after $1$ year, $24{,}000 \\times 0.85 = 20{,}400$, which is $3{,}600$ (15%) less.\nAnswer: {D}, $24{,}000(0.85)^t$.\nWhy the others are wrong:\n{A}: Multiplying by $0.15$ keeps only $15\\%$ each year.\n{B}: Subtracting $0.15t$ takes off $15$ cents a year, not $15\\%$.\n{C}: Multiplying by $1.15$ is $15\\%$ growth.\nTip: Growth: multiply by $1 + r$. Decay: multiply by $1 - r$.",
    },
    {
      key: "pm33", topic: "Trigonometry", skill: "Graphs of Trig Functions", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/pm-sine.svg",
      question: "Which of the following equations could have the graph shown in the standard $(x, y)$ coordinate plane?",
      choices: ["$y = 3\\sin(2x)$", "$y = 2\\sin(3x)$", "$y = 3\\sin\\left(\\frac{x}{2}\\right)$", "$y = 6\\sin(2x)$"], answer: "A",
      explanation: "For $y = a\\sin(bx)$: the amplitude is $|a|$ and the period is $\\frac{2\\pi}{b}$.\n1. Amplitude: the graph goes up to $3$ and down to $-3$, so $a = 3$.\n2. Period: one full wave takes $\\pi$ units.\n3. Solve for $b$: $\\frac{2\\pi}{b} = \\pi$, so $b = 2$.\n4. Put it together: $y = 3\\sin(2x)$.\nAnswer: {A}, $y = 3\\sin(2x)$.\nWhy the others are wrong:\n{B}: $2\\sin(3x)$ would only reach $2$, and one wave would take $\\frac{2\\pi}{3}$.\n{C}: $3\\sin\\left(\\frac{x}{2}\\right)$ has the right height, but one wave takes $4\\pi$.\n{D}: $6\\sin(2x)$ would reach $6$.\nTip: Read amplitude from the highest point and period from one full up-and-down wave.",
    },
    {
      key: "pm34", topic: "Number and Quantity", skill: "Complex Numbers", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Given $i = \\sqrt{-1}$, what is the value of $i^{23}$?",
      choices: ["$-1$", "$-i$", "$i$", "$1$"], answer: "B",
      explanation: "Powers of $i$ cycle every $4$: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, and then it repeats.\n1. Divide the exponent by $4$: $23 = 4 \\times 5 + 3$, so the remainder is $3$.\n2. That means $i^{23} = i^3 = -i$.\nAnswer: {B}, $-i$.\nWhy the others are wrong:\n{A}: $-1$ is $i^2$, a remainder of $2$.\n{C}: $i$ is $i^1$, a remainder of $1$.\n{D}: $1$ is $i^4$, a remainder of $0$.\nTip: Only the remainder after dividing by $4$ matters. Memorize the cycle $i, -1, -i, 1$.",
    },
    {
      key: "pm35", topic: "Algebra", skill: "Mixture Problems", category: MOD, qtype: WORD, difficulty: "hard",
      question: "How many liters of a 20% acid solution must be added to 10 liters of a 50% acid solution to make a 30% acid solution?",
      choices: ["$5$", "$10$", "$20$", "$25$"], answer: "C",
      explanation: "In mixture problems, track the amount of the pure ingredient (acid) in each part.\n1. Let $x$ be the liters of $20\\%$ solution. It has $0.20x$ liters of acid.\n2. The $10$ liters of $50\\%$ solution has $0.50 \\times 10 = 5$ liters of acid.\n3. The mix has $x + 10$ liters at $30\\%$: $0.20x + 5 = 0.30(x + 10)$.\n4. Solve: $0.2x + 5 = 0.3x + 3$, so $2 = 0.1x$ and $x = 20$.\n5. Check: $4 + 5 = 9$ liters of acid in $30$ liters is $30\\%$.\nAnswer: {C}, $20$.\nWhy the others are wrong:\n{A}: $5$ liters gives $6$ liters of acid in $15$, which is $40\\%$.\n{B}: $10$ liters gives $7$ in $20$, which is $35\\%$.\n{D}: $25$ liters gives $10$ in $35$, about $28.6\\%$.\nTip: Write \"amount × percent\" for each part. Acid in + acid in = acid in the mix.",
    },
    {
      key: "pm36", topic: "Geometry", skill: "Area", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-trapezoid.svg",
      question: "The trapezoid shown has parallel sides of 8 and 14 centimeters and a height of 5 centimeters. What is its area, in square centimeters?",
      choices: ["$22$", "$40$", "$44$", "$55$"], answer: "D",
      explanation: "Area of a trapezoid $= \\frac{b_1 + b_2}{2} \\times h$: the average base times the height.\n1. Average the parallel sides: $\\frac{8 + 14}{2} = 11$.\n2. Multiply by the height: $11 \\times 5 = 55$.\nAnswer: {D}, $55$.\nWhy the others are wrong:\n{A}: $22$ is the sum of the bases. It never uses the height.\n{B}: $40 = 8 \\times 5$ uses only the shorter base.\n{C}: $44 = 22 \\times 2$ doesn't use the height of $5$.\nTip: A trapezoid is like a rectangle with the average width. That makes the formula easy to remember.",
    },
    {
      key: "pm37", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What value of $x$ satisfies $\\log_3 (x + 1) = 4$?",
      choices: ["$11$", "$63$", "$80$", "$81$"], answer: "C",
      explanation: "$\\log_b y = x$ means $b^x = y$. Rewrite the log as an exponent.\n1. $\\log_3 (x + 1) = 4$ means $3^4 = x + 1$.\n2. $3^4 = 81$, so $x + 1 = 81$.\n3. Subtract $1$: $x = 80$.\nAnswer: {C}, $80$.\nWhy the others are wrong:\n{A}: $11 = 3 \\times 4 - 1$ multiplies instead of using an exponent.\n{B}: $63 = 4^3 - 1$ swaps the base and the exponent.\n{D}: $81$ is $x + 1$. It forgets to subtract $1$.\nTip: Say it as a sentence: \"$3$ to the $4$th power is $x + 1$.\" The base of the log is the base of the power.",
    },
    {
      key: "pm38", topic: "Statistics and Probability", skill: "Sets & Venn Diagrams", category: IES, qtype: FIG, difficulty: "easy", figure: "math/pm-venn.svg",
      question: "The Venn diagram shows how many of 40 students play soccer, basketball, both or neither. How many students play basketball?",
      choices: ["$10$", "$17$", "$22$", "$32$"], answer: "B",
      explanation: "Everyone inside a circle belongs to that group, including the overlap.\n1. The basketball circle has two parts: $10$ who play only basketball and $7$ who play both.\n2. Add them: $10 + 7 = 17$.\nAnswer: {B}, $17$.\nWhy the others are wrong:\n{A}: $10$ leaves out the $7$ students who play both sports.\n{C}: $22 = 15 + 7$ is the number who play soccer.\n{D}: $32 = 40 - 8$ is the number who play at least one sport.\nTip: \"Plays basketball\" includes \"plays both.\" \"Only basketball\" does not.",
    },
    {
      key: "pm39", topic: "Algebra", skill: "Rate Problems", category: MOD, qtype: WORD, difficulty: "hard",
      question: "Pipe A can fill a tank in 6 hours, and pipe B can fill the same tank in 3 hours. Working together, how many hours do the two pipes take to fill the tank?",
      choices: ["$2$", "$3$", "$4.5$", "$9$"], answer: "A",
      explanation: "For work problems, add the rates (jobs per hour), not the times.\n1. Pipe A fills $\\frac{1}{6}$ of the tank per hour. Pipe B fills $\\frac{1}{3}$.\n2. Together: $\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$ tank per hour.\n3. Time for one full tank: $1 \\div \\frac{1}{2} = 2$ hours.\nAnswer: {A}, $2$.\nWhy the others are wrong:\n{B}: $3$ hours is pipe B alone. Adding pipe A must make it faster.\n{C}: $4.5$ averages the times, which is slower than pipe B alone.\n{D}: $9$ adds the times.\nTip: Working together must be faster than the fastest worker alone. Use that to cross out choices fast.",
    },
    {
      key: "pm40", topic: "Geometry", skill: "Similar Triangles", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-shadow.svg",
      question: "At the same time of day, a 6-foot-tall person casts a 4-foot shadow and a tree casts an 18-foot shadow, as shown. What is the height $h$ of the tree, in feet?",
      choices: ["$12$", "$24$", "$27$", "$30$"], answer: "C",
      explanation: "At the same moment, the sun makes similar triangles, so height and shadow keep the same ratio.\n1. Set up the proportion: $\\frac{\\text{height}}{\\text{shadow}}$: $\\frac{6}{4} = \\frac{h}{18}$.\n2. The person's height is $1.5$ times the shadow, so $h = 1.5 \\times 18 = 27$.\nAnswer: {C}, $27$.\nWhy the others are wrong:\n{A}: $12$ flips the ratio, making the tree shorter than its shadow.\n{B}: $24 = 18 + 6$ adds instead of using a ratio.\n{D}: $30$ doesn't match: $\\frac{30}{18} \\ne \\frac{6}{4}$.\nTip: Keep the same order on both sides of a proportion: height over shadow equals height over shadow.",
    },
    {
      key: "pm41", topic: "Functions", skill: "Transformations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "The graph of $y = f(x)$ is shifted 3 units to the left and 2 units down. Which equation describes the new graph?",
      choices: ["$y = f(x - 3) - 2$", "$y = f(x + 3) + 2$", "$y = f(x - 2) + 3$", "$y = f(x + 3) - 2$"], answer: "D",
      explanation: "1. Left and right shifts go inside the function and work opposite to how they look: left $3$ means replace $x$ with $x + 3$.\n2. Up and down shifts go outside and work as they look: down $2$ means subtract $2$.\n3. Combine: $y = f(x + 3) - 2$.\nAnswer: {D}, $y = f(x + 3) - 2$.\nWhy the others are wrong:\n{A}: $f(x - 3)$ shifts right, not left.\n{B}: $+2$ outside shifts up, not down.\n{C}: It mixes up the shifts: right $2$ and up $3$.\nTip: Inside the parentheses, signs are backward. Outside, they mean what they say.",
    },
    {
      key: "pm42", topic: "Statistics and Probability", skill: "Spread & Box Plots", category: IES, qtype: CALC, difficulty: "medium",
      question: "Each data set below has a mean of 5. Which data set has the largest standard deviation?",
      choices: ["$5, 5, 5, 5$", "$4, 5, 5, 6$", "$3, 5, 5, 7$", "$1, 5, 5, 9$"], answer: "D",
      explanation: "Standard deviation measures how spread out the data is from the mean.\n1. All four sets have a mean of $5$, so compare how far the values are from $5$.\n2. Biggest distances: set {A} has $0$, {B} has $1$, {C} has $2$, {D} has $4$.\n3. The most spread-out set has the largest standard deviation.\nAnswer: {D}, $1, 5, 5, 9$.\nWhy the others are wrong:\n{A}: All values equal the mean, so its standard deviation is $0$.\n{B}: Its values are at most $1$ away from the mean.\n{C}: Its values are at most $2$ away from the mean.\nTip: You almost never need to calculate standard deviation on the ACT. Just compare how spread out the data is.",
    },
    {
      key: "pm43", topic: "Statistics and Probability", skill: "Conditional Probability", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/pm-table.svg",
      question: "The table shows how 120 students answered a survey question. If one 11th grader is chosen at random, what is the probability that the student answered Yes?",
      choices: ["$\\frac{7}{20}$", "$\\frac{7}{12}$", "$\\frac{3}{5}$", "$\\frac{7}{10}$"], answer: "D",
      explanation: "\"If one 11th grader is chosen\" limits the total to 11th graders only.\n1. Find the 11th-grade row total: $60$ students.\n2. Find the 11th graders who answered Yes: $42$.\n3. Probability: $\\frac{42}{60} = \\frac{7}{10}$.\nAnswer: {D}, $\\frac{7}{10}$.\nWhy the others are wrong:\n{A}: $\\frac{7}{20} = \\frac{42}{120}$ divides by all students instead of only 11th graders.\n{B}: $\\frac{7}{12} = \\frac{70}{120}$ is the share of all students who said Yes.\n{C}: $\\frac{3}{5} = \\frac{42}{70}$ is the share of Yes answers that came from 11th graders.\nTip: In \"given\" or \"if\" probability questions, the group named after \"if\" is the denominator.",
    },
    {
      key: "pm44", topic: "Trigonometry", skill: "Trig Identities", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $\\cos\\theta = 0.6$ and $0^\\circ < \\theta < 90^\\circ$, what is the value of $\\sin(90^\\circ - \\theta)$?",
      choices: ["$0.6$", "$0.8$", "$1.25$", "$1.\\overline{6}$"], answer: "A",
      explanation: "1. Use the cofunction identity: sine of an angle equals cosine of its complement, so $\\sin(90^\\circ - \\theta) = \\cos\\theta$.\n2. You're told $\\cos\\theta = 0.6$, so $\\sin(90^\\circ - \\theta) = 0.6$.\n3. Picture it: in a right triangle, the side adjacent to $\\theta$ is the side opposite the other acute angle.\nAnswer: {A}, $0.6$.\nWhy the others are wrong:\n{B}: $0.8$ is $\\sin\\theta$, not $\\sin(90^\\circ - \\theta)$.\n{C}: $1.25 = \\frac{1}{0.8}$ is $\\csc\\theta$.\n{D}: $1.\\overline{6} = \\frac{1}{0.6}$ is $\\sec\\theta$.\nTip: The \"co\" in cosine means \"complement's.\" $\\cos\\theta = \\sin(90^\\circ - \\theta)$ always.",
    },
    {
      key: "pm45", topic: "Functions", skill: "Exponential Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "Nadia deposits \\$2,000 in an account that earns 5% interest compounded once a year. If she makes no other deposits or withdrawals, how much is in the account after 3 years?",
      choices: ["\\$2,300.00", "\\$2,315.25", "\\$2,431.01", "\\$2,500.00"], answer: "B",
      explanation: "Compound interest multiplies each year: balance $= P(1 + r)^t$.\n1. The yearly multiplier is $1 + 0.05 = 1.05$.\n2. After $3$ years: $2{,}000(1.05)^3$.\n3. $(1.05)^3 = 1.157625$, so $2{,}000 \\times 1.157625 = 2{,}315.25$.\nAnswer: {B}, \\$2,315.25.\nWhy the others are wrong:\n{A}: \\$2,300.00 is simple interest: \\$100 a year, ignoring interest on interest.\n{C}: \\$2,431.01 is four years of growth, $2{,}000(1.05)^4$.\n{D}: \\$2,500.00 is \\$500 in interest, $25\\%$, which is more than $3$ years at $5\\%$ can earn.\nTip: Compound interest will always be a little more than simple interest. Use that to check your answer.",
    },
    {
      key: "pm46", topic: "Functions", skill: "Quadratic Models", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/pm-projectile.svg",
      question: "A ball is thrown straight up. Its height, in feet, after $t$ seconds is $h(t) = -16t^2 + 64t$, as shown in the graph. What is the greatest height the ball reaches, in feet?",
      choices: ["$32$", "$48$", "$64$", "$128$"], answer: "C",
      explanation: "The top of a parabola is its vertex. For $at^2 + bt + c$, the vertex is at $t = -\\frac{b}{2a}$.\n1. Here $a = -16$ and $b = 64$: $t = -\\frac{64}{2(-16)} = 2$ seconds.\n2. Find the height then: $h(2) = -16(2^2) + 64(2) = -64 + 128 = 64$ feet.\n3. This matches the highest point on the graph.\nAnswer: {C}, $64$.\nWhy the others are wrong:\n{A}: $32$ is half the right height.\n{B}: $48$ is the height at $t = 1$ or $t = 3$, on the way up or down.\n{D}: $128$ is only the $64t$ part at $t = 2$. It forgets the $-16t^2$.\nTip: The ball reaches its peak halfway between its two zeros. Here $h = 0$ at $t = 0$ and $t = 4$, so the peak is at $t = 2$.",
    },
    {
      key: "pm47", topic: "Algebra", skill: "Literal Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "The formula $A = P(1 + rt)$ gives the amount $A$ in an account earning simple interest. Which equation is solved for $r$?",
      choices: ["$r = \\dfrac{A - P}{Pt}$", "$r = \\left(\\dfrac{A}{P} - 1\\right)t$", "$r = \\dfrac{A}{Pt} - 1$", "$r = \\dfrac{A - 1}{Pt}$"], answer: "A",
      explanation: "Solve for $r$ by undoing operations one at a time.\n1. Distribute: $A = P + Prt$.\n2. Subtract $P$: $A - P = Prt$.\n3. Divide both sides by $Pt$: $r = \\frac{A - P}{Pt}$.\nAnswer: {A}, $r = \\frac{A - P}{Pt}$.\nWhy the others are wrong:\n{B}: It multiplies by $t$ when it should divide by $t$.\n{C}: It divides only $A$ by $t$. The $1$ must be divided by $t$ too: $\\frac{A}{P} - 1 = rt$.\n{D}: It subtracts $1$ from $A$, but the thing to subtract is $P$.\nTip: Check with easy numbers: $P = 100$, $r = 0.1$, $t = 2$ gives $A = 120$. Plug in and see which choice returns $0.1$.",
    },
    {
      key: "pm48", topic: "Geometry", skill: "Polygons", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/pm-hexagon.svg",
      question: "The figure shows a regular hexagon. What is the value of $x$?",
      choices: ["$60$", "$72$", "$108$", "$120$"], answer: "D",
      explanation: "Interior angles of an $n$-sided polygon add to $(n - 2) \\times 180^\\circ$.\n1. A hexagon has $6$ sides: $(6 - 2) \\times 180 = 720^\\circ$.\n2. In a regular hexagon all angles are equal: $720 \\div 6 = 120^\\circ$.\nAnswer: {D}, $120$.\nWhy the others are wrong:\n{A}: $60^\\circ$ is the exterior angle: $360 \\div 6$.\n{B}: $72^\\circ$ is the exterior angle of a regular pentagon.\n{C}: $108^\\circ$ is the interior angle of a regular pentagon.\nTip: Interior plus exterior is always $180^\\circ$. Exterior angles of any polygon add to $360^\\circ$.",
    },
    {
      key: "pm49", topic: "Algebra", skill: "Nonlinear Systems", category: PHM, qtype: CALC, difficulty: "hard",
      question: "The graphs of $y = x^2$ and $y = 2x + 3$ intersect at two points. What is the sum of the $y$-coordinates of those points?",
      choices: ["$2$", "$8$", "$10$", "$12$"], answer: "C",
      explanation: "Where two graphs cross, their $y$-values are equal, so set the equations equal.\n1. $x^2 = 2x + 3$, so $x^2 - 2x - 3 = 0$.\n2. Factor: $(x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$.\n3. Find the $y$-values: $y = 3^2 = 9$ and $y = (-1)^2 = 1$.\n4. Add: $9 + 1 = 10$.\nAnswer: {C}, $10$.\nWhy the others are wrong:\n{A}: $2$ is the sum of the $x$-coordinates: $3 + (-1)$.\n{B}: $8$ subtracts the $y$-values instead of adding.\n{D}: $12$ adds $9$ and $3$, using the line's $y$-intercept instead of the point $(-1, 1)$.\nTip: After solving for $x$, plug back in to get $y$. The question asks for $y$-coordinates.",
    },
    {
      key: "pm50", topic: "Algebra", skill: "Systems of Equations", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A theater sells adult tickets for \\$12 and student tickets for \\$8. One night it sold 150 tickets for a total of \\$1,520. How many adult tickets were sold?",
      choices: ["$70$", "$80$", "$90$", "$110$"], answer: "B",
      explanation: "1. Let $a$ be the number of adult tickets. Then $150 - a$ are student tickets.\n2. Write the money equation: $12a + 8(150 - a) = 1{,}520$.\n3. Simplify: $12a + 1{,}200 - 8a = 1{,}520$, so $4a = 320$ and $a = 80$.\n4. Check: $80 \\times 12 + 70 \\times 8 = 960 + 560 = 1{,}520$.\nAnswer: {B}, $80$.\nWhy the others are wrong:\n{A}: $70$ is the number of student tickets.\n{C}: $90$ adult tickets would bring in $1{,}080 + 480 = 1{,}560$ dollars.\n{D}: $110$ adult tickets would bring in $1{,}320 + 320 = 1{,}640$ dollars.\nTip: Use one variable when you know the total count: the other group is \"total minus\" that variable.",
    },
  ],
};
