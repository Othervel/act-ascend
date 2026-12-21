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
      explanation: "To add fractions, they need the same denominator.\n1. Find the least common denominator of $4$ and $6$: $12$.\n2. Rewrite: $\\frac{3}{4} = \\frac{9}{12}$ and $\\frac{5}{6} = \\frac{10}{12}$.\n3. Add the numerators: $\\frac{9 + 10}{12} = \\frac{19}{12}$.\nAnswer: {D}, $\\frac{19}{12}$.\nWhy the others are wrong:\n{A}: $\\frac{8}{10}$ adds the tops and the bottoms separately, which isn't how fractions add.\n{B}: $\\frac{8}{12}$ adds the original numerators over the common denominator without converting them.\n{C}: $\\frac{15}{24}$ multiplies the fractions instead of adding: $\\frac{3 \\times 5}{4 \\times 6}$.\nTip: Both fractions are close to $1$, so the sum should be close to $2$. That rules out every choice but one.",
    },
    {
      key: "m3-02", topic: "Algebra", skill: "Linear Equations", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What value of $x$ satisfies $5x - 7 = 3x + 9$?",
      choices: ["$1$", "$8$", "$2$", "$16$"], answer: "B",
      explanation: "Collect the $x$ terms on one side and the numbers on the other.\n1. Subtract $3x$ from both sides: $2x - 7 = 9$.\n2. Add $7$: $2x = 16$.\n3. Divide by $2$: $x = 8$.\n4. Check: $5(8) - 7 = 33$ and $3(8) + 9 = 33$.\nAnswer: {B}, $8$.\nWhy the others are wrong:\n{A}: $x = 1$ gives $-2$ on the left and $12$ on the right.\n{C}: $2$ is the coefficient of $x$ after step 1, not the solution.\n{D}: $16$ is $2x$. It skips the last step of dividing by $2$.\nTip: Always check whether you've finished isolating $x$. A number in front of $x$ means one more step.",
    },
    {
      key: "m3-03", topic: "Geometry", skill: "Pythagorean Theorem", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-rect-diag.svg",
      question: "The rectangle shown is 8 units long and 6 units wide. What is the length $d$ of its diagonal?",
      choices: ["$10$", "$12$", "$14$", "$\\sqrt{28}$"], answer: "A",
      explanation: "The diagonal splits the rectangle into two right triangles, with the diagonal as the hypotenuse.\n1. The legs are $8$ and $6$.\n2. Use $a^2 + b^2 = c^2$: $8^2 + 6^2 = 64 + 36 = 100$.\n3. $d = \\sqrt{100} = 10$.\nAnswer: {A}, $10$.\nWhy the others are wrong:\n{B}: $12$ gives $144$, not $100$.\n{C}: $14 = 8 + 6$ adds the sides. A diagonal is a shortcut, so it's shorter than going around.\n{D}: $\\sqrt{28}$ subtracts the squares: $64 - 36$. For a hypotenuse, add them.\nTip: $6$-$8$-$10$ is the $3$-$4$-$5$ triangle doubled.",
    },
    {
      key: "m3-04", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "easy",
      question: "A restaurant bill is \\$48. How much is a 15% tip?",
      choices: ["\\$4.80", "\\$6.40", "\\$7.20", "\\$15.00"], answer: "C",
      explanation: "Find $10\\%$ first, then build up any percent from it.\n1. $10\\%$ of $48 = 4.80$ (move the decimal one place left).\n2. $5\\%$ is half of that: $2.40$.\n3. $15\\% = 10\\% + 5\\% = 4.80 + 2.40 = 7.20$.\nAnswer: {C}, \\$7.20.\nWhy the others are wrong:\n{A}: \\$4.80 is only $10\\%$.\n{B}: \\$6.40 doesn't match any part: $15\\%$ of $48$ is exactly $7.20$.\n{D}: \\$15.00 uses the percent number as dollars.\nTip: The 10%-then-5% trick gives a quick mental check for any tip question.",
    },
    {
      key: "m3-05", topic: "Statistics and Probability", skill: "Data Interpretation", category: IES, qtype: FIG, difficulty: "easy", figure: "math/m3-bar-sales.svg",
      question: "The bar graph shows the items sold at a bake sale. What fraction of all the items sold were pies?",
      choices: ["$\\frac{1}{7}$", "$\\frac{1}{6}$", "$\\frac{1}{4}$", "$\\frac{2}{5}$"], answer: "A",
      explanation: "Fraction of a total $= \\frac{\\text{part}}{\\text{whole}}$.\n1. Read each bar: cookies $24$, brownies $18$, muffins $30$, pies $12$.\n2. Add for the whole: $24 + 18 + 30 + 12 = 84$.\n3. Pies: $\\frac{12}{84}$. Divide top and bottom by $12$: $\\frac{1}{7}$.\nAnswer: {A}, $\\frac{1}{7}$.\nWhy the others are wrong:\n{B}: $\\frac{1}{6}$ would need $14$ pies out of $84$.\n{C}: $\\frac{1}{4}$ assumes each of the four items is an equal share.\n{D}: $\\frac{2}{5}$ is far too big for the shortest bar.\nTip: The shortest bar must be less than $\\frac{1}{4}$ of the total when there are four bars.",
    },
    {
      key: "m3-06", topic: "Algebra", skill: "Simplifying Expressions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which expression is equivalent to $4(3x - 2) - 5(x - 4)$?",
      choices: ["$7x - 28$", "$7x + 12$", "$7x - 12$", "$17x + 12$"], answer: "B",
      explanation: "1. Distribute the $4$: $12x - 8$.\n2. Distribute the $-5$ to both terms: $-5 \\cdot x = -5x$ and $-5 \\cdot (-4) = +20$.\n3. Combine: $12x - 5x = 7x$ and $-8 + 20 = 12$.\nAnswer: {B}, $7x + 12$.\nWhy the others are wrong:\n{A}: $7x - 28$ writes $-5 \\times -4$ as $-20$.\n{C}: $7x - 12$ gets the sign of the constant wrong: $-8 + 20 = 12$.\n{D}: $17x + 12$ adds $12x + 5x$, but the second term is $-5x$.\nTip: Distribute the sign with the number. Here it's $-5$, so both terms inside change sign.",
    },
    {
      key: "m3-07", topic: "Geometry", skill: "Angles", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-angles-line.svg",
      question: "In the figure shown, a ray meets a straight line, forming angles of $(3x)^\\circ$ and $(x + 20)^\\circ$. What is the value of $x$?",
      choices: ["$20$", "$30$", "$35$", "$40$"], answer: "D",
      explanation: "Angles that make a straight line add to $180^\\circ$.\n1. Write the equation: $3x + (x + 20) = 180$.\n2. Combine: $4x + 20 = 180$, so $4x = 160$.\n3. Divide: $x = 40$.\n4. Check: the angles are $120^\\circ$ and $60^\\circ$, which add to $180^\\circ$.\nAnswer: {D}, $40$.\nWhy the others are wrong:\n{A}: $x = 20$ gives angles of $60^\\circ$ and $40^\\circ$, only $100^\\circ$.\n{B}: $x = 30$ gives $90^\\circ$ and $50^\\circ$, only $140^\\circ$.\n{C}: $x = 35$ gives $105^\\circ$ and $55^\\circ$, only $160^\\circ$.\nTip: Straight line: $180^\\circ$. Full turn: $360^\\circ$. Right angle: $90^\\circ$.",
    },
    {
      key: "m3-08", topic: "Number and Quantity", skill: "Ratios & Proportions", category: IES, qtype: WORD, difficulty: "easy",
      question: "The ratio of boys to girls in a club is 3 to 5. If the club has 40 members, how many are girls?",
      choices: ["$15$", "$24$", "$25$", "$35$"], answer: "C",
      explanation: "1. Count the parts: $3 + 5 = 8$.\n2. Size of one part: $40 \\div 8 = 5$ members.\n3. Girls are $5$ parts: $5 \\times 5 = 25$.\n4. Check: boys are $15$, and $15 : 25 = 3 : 5$.\nAnswer: {C}, $25$.\nWhy the others are wrong:\n{A}: $15$ is the number of boys.\n{B}: $24 = \\frac{3}{5} \\times 40$ treats the ratio as a fraction of the total.\n{D}: $35$ leaves only $5$ boys, a ratio of $1 : 7$.\nTip: A ratio of $3 : 5$ means girls are $\\frac{5}{8}$ of the total, not $\\frac{5}{3}$ or $\\frac{3}{5}$.",
    },
    {
      key: "m3-09", topic: "Geometry", skill: "Area", category: IES, qtype: FIG, difficulty: "easy", figure: "math/m3-coord-tri.svg",
      question: "What is the area of the shaded triangle shown in the standard $(x, y)$ coordinate plane?",
      choices: ["$10$", "$12$", "$20$", "$24$"], answer: "B",
      explanation: "Area of a triangle $= \\frac{1}{2} \\times$ base $\\times$ height.\n1. The legs lie on the axes, so read them from the points: base $= 6$ (to $(6, 0)$) and height $= 4$ (to $(0, 4)$).\n2. Area $= \\frac{1}{2}(6)(4) = 12$.\nAnswer: {B}, $12$.\nWhy the others are wrong:\n{A}: $10 = 6 + 4$ adds the sides.\n{C}: $20 = 2(6 + 4)$ looks like a perimeter of a rectangle.\n{D}: $24$ forgets the $\\frac{1}{2}$. That's the rectangle's area.\nTip: A right triangle is half of a rectangle. Find the rectangle, then halve it.",
    },
    {
      key: "m3-10", topic: "Algebra", skill: "Absolute Value", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the sum of all solutions to $|2x - 3| = 7$?",
      choices: ["$-7$", "$-2$", "$2$", "$3$"], answer: "D",
      explanation: "$|A| = 7$ means $A$ is $7$ units from zero, so $A = 7$ or $A = -7$.\n1. Case 1: $2x - 3 = 7$, so $2x = 10$ and $x = 5$.\n2. Case 2: $2x - 3 = -7$, so $2x = -4$ and $x = -2$.\n3. Sum: $5 + (-2) = 3$.\nAnswer: {D}, $3$.\nWhy the others are wrong:\n{A}: $-7$ is one of the values of $2x - 3$, not an $x$.\n{B}: $-2$ is only one of the solutions.\n{C}: $2$ is the absolute value of the second solution, $-2$. Keep the sign when you add.\nTip: Every absolute value equation like this gives two cases: positive and negative.",
    },
    {
      key: "m3-11", topic: "Statistics and Probability", skill: "Mean & Median", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-dotplot.svg",
      question: "The dot plot shows the number of pets owned by each of 15 students. What is the median number of pets?",
      choices: ["$1$", "$2$", "$3$", "$4$"], answer: "A",
      explanation: "With $15$ values in order, the median is the middle one: the 8th.\n1. Count from the smallest: there are $3$ students with $0$ pets (values $1$ to $3$).\n2. Next, $5$ students with $1$ pet (values $4$ to $8$).\n3. The 8th value falls in the \"$1$ pet\" group.\nAnswer: {A}, $1$.\nWhy the others are wrong:\n{B}: $2$ is the middle of the scale $0$ to $4$, not the middle student.\n{C}: $3$ is too far up the list. The 8th student is reached before $2$ pets.\n{D}: $4$ is the largest value.\nTip: For a median, use the position $\\frac{n + 1}{2}$. With $15$ values, that's the 8th.",
    },
    {
      key: "m3-12", topic: "Number and Quantity", skill: "Exponents", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the value of $2^3 \\cdot 2^{-1}$?",
      choices: ["$-16$", "$\\frac{1}{4}$", "$4$", "$16$"], answer: "C",
      explanation: "When multiplying powers with the same base, add the exponents.\n1. $2^3 \\cdot 2^{-1} = 2^{3 + (-1)} = 2^2$.\n2. $2^2 = 4$.\n3. Check: $2^3 = 8$ and $2^{-1} = \\frac{1}{2}$, so $8 \\times \\frac{1}{2} = 4$.\nAnswer: {C}, $4$.\nWhy the others are wrong:\n{A}: $-16$ treats the negative exponent as a negative number: $8 \\times (-2)$.\n{B}: $\\frac{1}{4} = 2^{-2}$ subtracts exponents the wrong way.\n{D}: $16 = 8 \\times 2$ treats $2^{-1}$ as $2$.\nTip: A negative exponent means a reciprocal, not a negative number: $2^{-1} = \\frac{1}{2}$.",
    },
    {
      key: "m3-13", topic: "Geometry", skill: "Similar Triangles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m3-similar.svg",
      question: "The two right triangles shown are similar. The side of length 4 corresponds to the side of length 10, and the side of length 3 corresponds to the side of length $x$. What is $x$?",
      choices: ["$6$", "$7.5$", "$9$", "$13.3$"], answer: "B",
      explanation: "Similar triangles have matching sides in the same ratio.\n1. Scale factor from the small triangle to the big one: $\\frac{10}{4} = 2.5$.\n2. The side $3$ matches $x$: $x = 3 \\times 2.5 = 7.5$.\n3. Check: $\\frac{7.5}{3} = 2.5 = \\frac{10}{4}$.\nAnswer: {B}, $7.5$.\nWhy the others are wrong:\n{A}: $6$ doubles $3$, but the scale factor is $2.5$, not $2$.\n{C}: $9 = 3 + 6$ adds the same amount as $4 \\to 10$. Similar shapes multiply.\n{D}: $13.3 = \\frac{10 \\times 4}{3}$ sets up the proportion upside down.\nTip: Write the proportion with the small triangle on top both times: $\\frac{4}{10} = \\frac{3}{x}$.",
    },
    {
      key: "m3-14", topic: "Algebra", skill: "Perpendicular Lines", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the slope of a line perpendicular to $y = \\frac{2}{3}x + 1$?",
      choices: ["$-\\frac{3}{2}$", "$-\\frac{2}{3}$", "$\\frac{2}{3}$", "$\\frac{3}{2}$"], answer: "A",
      explanation: "Perpendicular lines have slopes that are negative reciprocals: flip the fraction and change the sign.\n1. The slope of $y = \\frac{2}{3}x + 1$ is $\\frac{2}{3}$.\n2. Flip it: $\\frac{3}{2}$.\n3. Change the sign: $-\\frac{3}{2}$.\n4. Check: $\\frac{2}{3} \\times -\\frac{3}{2} = -1$, the test for perpendicular slopes.\nAnswer: {A}, $-\\frac{3}{2}$.\nWhy the others are wrong:\n{B}: $-\\frac{2}{3}$ changes the sign but doesn't flip.\n{C}: $\\frac{2}{3}$ is the same slope: a parallel line.\n{D}: $\\frac{3}{2}$ flips but doesn't change the sign.\nTip: Parallel: same slope. Perpendicular: slopes multiply to $-1$.",
    },
    {
      key: "m3-15", topic: "Algebra", skill: "Slope", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-slope-line.svg",
      question: "What is the slope of the line shown in the standard $(x, y)$ coordinate plane?",
      choices: ["$-2$", "$-\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$"], answer: "D",
      explanation: "Slope $= \\frac{\\text{rise}}{\\text{run}}$, using the two marked points.\n1. From $(-2, 1)$ to $(4, 4)$: rise $= 4 - 1 = 3$.\n2. Run $= 4 - (-2) = 6$.\n3. Slope $= \\frac{3}{6} = \\frac{1}{2}$.\nAnswer: {D}, $\\frac{1}{2}$.\nWhy the others are wrong:\n{A}: $-2$ is run over rise with the wrong sign. The line rises to the right.\n{B}: $-\\frac{1}{2}$ has the wrong sign.\n{C}: $\\frac{1}{3}$ uses a run of $9$, but $4 - (-2) = 6$.\nTip: Uphill to the right is positive. That rules out the negative choices immediately.",
    },
    {
      key: "m3-16", topic: "Number and Quantity", skill: "Unit Conversion", category: IES, qtype: WORD, difficulty: "medium",
      question: "A conveyor belt moves at 3 feet per second. How many inches does it move in 1 minute? (1 foot = 12 inches)",
      choices: ["$36$", "$180$", "$720$", "$2{,}160$"], answer: "D",
      explanation: "Convert one unit at a time, writing the units as you go.\n1. Seconds to a minute: $3 \\text{ ft/s} \\times 60 \\text{ s} = 180$ feet.\n2. Feet to inches: $180 \\times 12 = 2{,}160$ inches.\nAnswer: {D}, $2{,}160$.\nWhy the others are wrong:\n{A}: $36 = 3 \\times 12$ is inches in one second only.\n{B}: $180$ is in feet. The question asks for inches.\n{C}: $720 = 60 \\times 12$ forgets the speed of $3$ feet per second.\nTip: Write each conversion as a fraction ($\\frac{60 \\text{ s}}{1 \\text{ min}}$, $\\frac{12 \\text{ in}}{1 \\text{ ft}}$) so units cancel and you can see what's left.",
    },
    {
      key: "m3-17", topic: "Geometry", skill: "Composite Figures", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-window.svg",
      question: "A window is shaped like a rectangle with a semicircle on top, as shown. The rectangle is 4 feet wide and 6 feet tall. What is the total area of the window, in square feet?",
      choices: ["$24 + 2\\pi$", "$24 + 4\\pi$", "$24 + 8\\pi$", "$28\\pi$"], answer: "A",
      explanation: "Split the window into a rectangle and a semicircle.\n1. Rectangle: $4 \\times 6 = 24$.\n2. The semicircle's diameter is the $4$-foot width, so its radius is $2$.\n3. Semicircle area: $\\frac{1}{2}\\pi (2)^2 = \\frac{1}{2}(4\\pi) = 2\\pi$.\n4. Total: $24 + 2\\pi$.\nAnswer: {A}, $24 + 2\\pi$.\nWhy the others are wrong:\n{B}: $4\\pi$ is a full circle. The top is half a circle.\n{C}: $8\\pi$ uses the diameter $4$ as the radius in a half circle.\n{D}: $28\\pi$ wrongly adds the rectangle and circle into one $\\pi$ term.\nTip: A semicircle's radius is half the side it sits on.",
    },
    {
      key: "m3-18", topic: "Algebra", skill: "Quadratics", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which of the following is a solution of $x^2 - 5x + 6 = 0$?",
      choices: ["$-3$", "$-2$", "$1$", "$3$"], answer: "D",
      explanation: "Factor: find two numbers that multiply to $6$ and add to $-5$.\n1. $-2$ and $-3$ work: $(-2)(-3) = 6$ and $-2 + (-3) = -5$.\n2. So $(x - 2)(x - 3) = 0$, which means $x = 2$ or $x = 3$.\n3. Only $3$ is listed.\nAnswer: {D}, $3$.\nWhy the others are wrong:\n{A}: $(-3)^2 - 5(-3) + 6 = 9 + 15 + 6 = 30$, not $0$.\n{B}: $(-2)^2 - 5(-2) + 6 = 4 + 10 + 6 = 20$, not $0$.\n{C}: $1 - 5 + 6 = 2$, not $0$.\nTip: You can test each choice by plugging it in. The solution makes the expression $0$.",
    },
    {
      key: "m3-19", topic: "Functions", skill: "Quadratic Graphs", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m3-parabola.svg",
      question: "The graph of $y = f(x)$ crosses the $x$-axis at $x = -1$ and $x = 3$, as shown. For which values of $x$ is $f(x) < 0$?",
      choices: ["$x < -1$", "$-1 < x < 3$", "$x > 3$", "$x < -1$ or $x > 3$"], answer: "B",
      explanation: "$f(x) < 0$ means the graph is below the $x$-axis.\n1. The graph crosses the $x$-axis at $-1$ and $3$.\n2. It opens upward, so it dips below the axis between the crossings.\n3. So $f(x) < 0$ for $-1 < x < 3$.\nAnswer: {B}, $-1 < x < 3$.\nWhy the others are wrong:\n{A}: Left of $-1$, the graph is above the axis.\n{C}: Right of $3$, the graph is above the axis.\n{D}: That's where $f(x) > 0$, the opposite.\nTip: \"$f(x) > 0$\" means above the $x$-axis. \"$f(x) < 0$\" means below.",
    },
    {
      key: "m3-20", topic: "Statistics and Probability", skill: "Probability", category: PHM, qtype: WORD, difficulty: "medium",
      question: "Two fair six-sided dice are rolled. What is the probability that the sum is 7?",
      choices: ["$\\frac{1}{12}$", "$\\frac{1}{6}$", "$\\frac{7}{36}$", "$\\frac{1}{3}$"], answer: "B",
      explanation: "1. Total outcomes: $6 \\times 6 = 36$.\n2. List rolls summing to $7$: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$. That's $6$.\n3. Probability: $\\frac{6}{36} = \\frac{1}{6}$.\nAnswer: {B}, $\\frac{1}{6}$.\nWhy the others are wrong:\n{A}: $\\frac{1}{12} = \\frac{3}{36}$ counts $(3,4)$ and $(4,3)$ as the same roll, and so on.\n{C}: $\\frac{7}{36}$ uses the sum itself as the count.\n{D}: $\\frac{1}{3} = \\frac{12}{36}$ counts too many rolls.\nTip: $7$ is the most likely sum with two dice: $6$ of the $36$ rolls.",
    },
    {
      key: "m3-21", topic: "Functions", skill: "Exponential Functions", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-exp-graph.svg",
      question: "Which function is graphed in the standard $(x, y)$ coordinate plane?",
      choices: ["$y = 2x$", "$y = x^2$", "$y = 2^x$", "$y = x + 1$"], answer: "C",
      explanation: "1. Look at the marked points: $(0, 1), (1, 2), (2, 4), (3, 8)$.\n2. Each time $x$ goes up by $1$, $y$ doubles. That's exponential growth with base $2$.\n3. Check $y = 2^x$: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$. All match.\nAnswer: {C}, $y = 2^x$.\nWhy the others are wrong:\n{A}: $y = 2x$ passes through $(0, 0)$ and $(3, 6)$.\n{B}: $y = x^2$ passes through $(0, 0)$ and $(3, 9)$.\n{D}: $y = x + 1$ passes through $(3, 4)$, not $(3, 8)$.\nTip: Adding the same amount each step is linear. Multiplying by the same amount is exponential.",
    },
    {
      key: "m3-22", topic: "Number and Quantity", skill: "Simple Interest", category: MOD, qtype: WORD, difficulty: "easy",
      question: "Ana deposits \\$500 in an account that earns 4% simple interest per year. How much interest does she earn in 3 years?",
      choices: ["\\$12", "\\$20", "\\$40", "\\$60"], answer: "D",
      explanation: "Simple interest $= P \\times r \\times t$.\n1. $P = 500$, $r = 0.04$, $t = 3$.\n2. One year: $500 \\times 0.04 = 20$.\n3. Three years: $20 \\times 3 = 60$.\nAnswer: {D}, \\$60.\nWhy the others are wrong:\n{A}: \\$12 multiplies $4 \\times 3$ and ignores the \\$500.\n{B}: \\$20 is only one year of interest.\n{C}: \\$40 is only two years.\nTip: Simple interest is the same amount each year. Find one year, then multiply.",
    },
    {
      key: "m3-23", topic: "Trigonometry", skill: "Right Triangle Trig", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/m3-trig.svg",
      question: "In the right triangle shown, what is $\\sin\\theta$?",
      choices: ["$\\frac{5}{12}$", "$\\frac{5}{13}$", "$\\frac{12}{13}$", "$\\frac{13}{5}$"], answer: "B",
      explanation: "SOH: $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$.\n1. The hypotenuse (across from the right angle) is $13$.\n2. The side across from $\\theta$ is $5$.\n3. $\\sin\\theta = \\frac{5}{13}$.\nAnswer: {B}, $\\frac{5}{13}$.\nWhy the others are wrong:\n{A}: $\\frac{5}{12}$ is $\\tan\\theta$: opposite over adjacent.\n{C}: $\\frac{12}{13}$ is $\\cos\\theta$: adjacent over hypotenuse.\n{D}: $\\frac{13}{5}$ is $\\csc\\theta$. Sine can't be more than $1$.\nTip: Label the three sides O, A and H from the angle's point of view before choosing a ratio.",
    },
    {
      key: "m3-24", topic: "Functions", skill: "Sequences", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the 8th term of the geometric sequence $3, 6, 12, 24, \\ldots$?",
      choices: ["$48$", "$192$", "$384$", "$768$"], answer: "C",
      explanation: "A geometric sequence multiplies by the same ratio each step: $a_n = a_1 \\cdot r^{n - 1}$.\n1. Ratio: $6 \\div 3 = 2$.\n2. The 8th term is $7$ steps from the first: $3 \\cdot 2^7$.\n3. $2^7 = 128$, so $3 \\times 128 = 384$.\nAnswer: {C}, $384$.\nWhy the others are wrong:\n{A}: $48$ is the 5th term.\n{B}: $192$ is the 7th term.\n{D}: $768$ is the 9th term: one doubling too many.\nTip: Or just keep doubling: $3, 6, 12, 24, 48, 96, 192, 384$. Count to eight.",
    },
    {
      key: "m3-25", topic: "Geometry", skill: "Circles", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/m3-chord.svg",
      question: "In the circle shown with center $O$, the radius is 13 and a chord is 5 units from the center. What is the length of the chord?",
      choices: ["$12$", "$18$", "$24$", "$26$"], answer: "C",
      explanation: "A line from the center perpendicular to a chord cuts the chord in half, making a right triangle.\n1. The right triangle has hypotenuse $13$ (a radius) and one leg $5$ (the distance to the chord).\n2. The other leg is half the chord: $\\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$.\n3. The whole chord is $2 \\times 12 = 24$.\nAnswer: {C}, $24$.\nWhy the others are wrong:\n{A}: $12$ is only half the chord.\n{B}: $18 = 13 + 5$ adds the given lengths.\n{D}: $26$ is the diameter, the longest possible chord. This chord is off center.\nTip: For chord problems, draw the radius to the chord's end. It's almost always a Pythagorean triangle.",
    },
    {
      key: "m3-26", topic: "Functions", skill: "Composition", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $f(x) = x + 2$ and $g(x) = x^2$, what is $g(f(3))$?",
      choices: ["$11$", "$15$", "$25$", "$36$"], answer: "C",
      explanation: "$g(f(3))$: find $f(3)$ first, then put it into $g$.\n1. $f(3) = 3 + 2 = 5$.\n2. $g(5) = 5^2 = 25$.\nAnswer: {C}, $25$.\nWhy the others are wrong:\n{A}: $11$ is $f(g(3)) = 9 + 2$: the wrong order.\n{B}: $15 = 3 \\times 5$ multiplies instead of composing.\n{D}: $36 = 6^2$ uses $f(3) = 6$, but $3 + 2 = 5$.\nTip: Read $g(f(3))$ from the inside out: the function nearest the number goes first.",
    },
    {
      key: "m3-27", topic: "Geometry", skill: "Volume", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-prism.svg",
      question: "The triangular prism shown has a right-triangle base with legs 6 and 4, and a length of 10. What is its volume?",
      choices: ["$60$", "$120$", "$200$", "$240$"], answer: "B",
      explanation: "Volume of a prism $=$ (area of the base) $\\times$ (length).\n1. The base is a right triangle with legs $6$ and $4$: area $= \\frac{1}{2}(6)(4) = 12$.\n2. Multiply by the length: $12 \\times 10 = 120$.\nAnswer: {B}, $120$.\nWhy the others are wrong:\n{A}: $60$ halves the volume twice.\n{C}: $200 = (6 + 4) \\times 10 \\times 2$ doesn't match any formula.\n{D}: $240 = 6 \\times 4 \\times 10$ forgets the $\\frac{1}{2}$ for the triangle.\nTip: A triangular prism is half of a box with the same dimensions.",
    },
    {
      key: "m3-28", topic: "Statistics and Probability", skill: "Conditional Probability", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m3-two-way.svg",
      question: "The table shows the after-school activity chosen by 70 students. If a 9th grader is chosen at random, what is the probability that the student chose music?",
      choices: ["$\\frac{3}{14}$", "$\\frac{3}{7}$", "$\\frac{3}{5}$", "$\\frac{1}{2}$"], answer: "B",
      explanation: "\"If a 9th grader is chosen\" means only the 9th-grade row counts.\n1. Total 9th graders: $35$.\n2. 9th graders who chose music: $15$.\n3. Probability: $\\frac{15}{35} = \\frac{3}{7}$.\nAnswer: {B}, $\\frac{3}{7}$.\nWhy the others are wrong:\n{A}: $\\frac{3}{14} = \\frac{15}{70}$ divides by all students.\n{C}: $\\frac{3}{5} = \\frac{15}{25}$ divides by all music students.\n{D}: $\\frac{1}{2}$ is the share of all students who are 9th graders.\nTip: The group after \"if\" or \"given\" is your denominator.",
    },
    {
      key: "m3-29", topic: "Algebra", skill: "Midpoint", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the midpoint of the segment with endpoints $(-4, 7)$ and $(6, -1)$?",
      choices: ["$(1, 3)$", "$(2, 6)$", "$(5, -4)$", "$(10, -8)$"], answer: "A",
      explanation: "The midpoint is the average of the $x$'s and the average of the $y$'s.\n1. $x$: $\\frac{-4 + 6}{2} = \\frac{2}{2} = 1$.\n2. $y$: $\\frac{7 + (-1)}{2} = \\frac{6}{2} = 3$.\n3. Midpoint: $(1, 3)$.\nAnswer: {A}, $(1, 3)$.\nWhy the others are wrong:\n{B}: $(2, 6)$ adds the coordinates but doesn't divide by $2$.\n{C}: $(5, -4)$ subtracts and halves, which gives half the distance, not the midpoint.\n{D}: $(10, -8)$ subtracts the coordinates.\nTip: \"Mid\" means average: add and divide by $2$.",
    },
    {
      key: "m3-30", topic: "Algebra", skill: "Distance", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the distance between the points $(1, 2)$ and $(4, 6)$?",
      choices: ["$\\sqrt{7}$", "$3$", "$4$", "$5$"], answer: "D",
      explanation: "The distance formula is the Pythagorean theorem on the coordinate plane.\n1. Horizontal change: $4 - 1 = 3$.\n2. Vertical change: $6 - 2 = 4$.\n3. Distance: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.\nAnswer: {D}, $5$.\nWhy the others are wrong:\n{A}: $\\sqrt{7}$ adds the changes before squaring: $\\sqrt{3 + 4}$.\n{B}: $3$ is only the horizontal change.\n{C}: $4$ is only the vertical change.\nTip: A slanted distance is always longer than its horizontal or vertical part.",
    },
    {
      key: "m3-31", topic: "Algebra", skill: "Systems of Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $2x + y = 7$ and $x - y = 2$, what is the value of $y$?",
      choices: ["$1$", "$2$", "$3$", "$5$"], answer: "A",
      explanation: "1. Add the equations to cancel $y$: $3x = 9$, so $x = 3$.\n2. Substitute into $x - y = 2$: $3 - y = 2$, so $y = 1$.\n3. Check in the first equation: $2(3) + 1 = 7$.\nAnswer: {A}, $1$.\nWhy the others are wrong:\n{B}: $2$ is the right side of the second equation.\n{C}: $3$ is $x$. The question asks for $y$.\n{D}: $y = 5$ would make $x = 7$, but then $2x + y = 19$.\nTip: Circle what the question asks for before you start solving.",
    },
    {
      key: "m3-32", topic: "Functions", skill: "Rates from Graphs", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/m3-travel.svg",
      question: "The graph shows a family's distance from home during a road trip. What was their speed, in miles per hour, during the last 2 hours of the trip?",
      choices: ["$48$", "$60$", "$80$", "$120$"], answer: "B",
      explanation: "Speed on a distance-time graph is the slope: $\\frac{\\text{change in distance}}{\\text{change in time}}$.\n1. Read the last two hours: at hour $3$ the distance is $120$ miles, and at hour $5$ it's $240$.\n2. Change in distance: $240 - 120 = 120$ miles.\n3. Speed: $\\frac{120}{2} = 60$ miles per hour.\nAnswer: {B}, $60$.\nWhy the others are wrong:\n{A}: $48$ is the average speed for the whole trip.\n{C}: $80 = \\frac{240}{3}$ divides the total distance by the wrong time.\n{D}: $120$ is the distance covered, not the speed.\nTip: A flat part of a distance-time graph means the speed is $0$: they're stopped.",
    },
    {
      key: "m3-33", topic: "Functions", skill: "Rates from Graphs", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/m3-travel.svg",
      question: "Based on the same road-trip graph, what was the family's average speed, in miles per hour, for the whole 5-hour trip, including the stop?",
      choices: ["$48$", "$60$", "$80$", "$120$"], answer: "A",
      explanation: "Average speed $= \\frac{\\text{total distance}}{\\text{total time}}$, including stops.\n1. Total distance: $240$ miles.\n2. Total time: $5$ hours, including the $1$-hour stop.\n3. Average speed: $\\frac{240}{5} = 48$ miles per hour.\nAnswer: {A}, $48$.\nWhy the others are wrong:\n{B}: $60 = \\frac{240}{4}$ leaves out the stop.\n{C}: $80 = \\frac{240}{3}$ uses the wrong time.\n{D}: $120$ is a distance, not a speed.\nTip: Average speed is not the average of the speeds. Always use total distance over total time.",
    },
    {
      key: "m3-34", topic: "Algebra", skill: "Rational Expressions", category: PHM, qtype: CALC, difficulty: "medium",
      question: "For $x \\ne 3$, which expression is equivalent to $\\dfrac{x^2 - 9}{x - 3}$?",
      choices: ["$x - 3$", "$x + 3$", "$x - 9$", "$x^2 + 3$"], answer: "B",
      explanation: "Factor the top, then cancel the common factor.\n1. $x^2 - 9$ is a difference of squares: $(x - 3)(x + 3)$.\n2. $\\frac{(x - 3)(x + 3)}{x - 3}$: cancel $(x - 3)$.\n3. Result: $x + 3$.\nAnswer: {B}, $x + 3$.\nWhy the others are wrong:\n{A}: $x - 3$ cancels the wrong factor.\n{C}: $x - 9$ cancels terms, which isn't allowed.\n{D}: $x^2 + 3$ divides only the $9$ by $3$.\nTip: Learn the pattern $a^2 - b^2 = (a - b)(a + b)$. It shows up constantly.",
    },
    {
      key: "m3-35", topic: "Statistics and Probability", skill: "Spread", category: IES, qtype: CALC, difficulty: "medium",
      question: "Which data set has the largest standard deviation?",
      choices: ["$\\{10, 10, 10, 10\\}$", "$\\{8, 9, 11, 12\\}$", "$\\{9, 10, 10, 11\\}$", "$\\{1, 5, 15, 19\\}$"], answer: "D",
      explanation: "Standard deviation measures how far values typically are from the mean.\n1. All four sets have a mean of $10$.\n2. Compare how far the values reach from $10$: {A} $0$, {B} up to $2$, {C} up to $1$, {D} up to $9$.\n3. The most spread-out set has the largest standard deviation.\nAnswer: {D}, $\\{1, 5, 15, 19\\}$.\nWhy the others are wrong:\n{A}: Every value equals the mean, so the standard deviation is $0$.\n{B}: Its values are at most $2$ from the mean.\n{C}: Its values are at most $1$ from the mean.\nTip: You don't need the formula. Just pick the set whose values are farthest from the center.",
    },
    {
      key: "m3-36", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is $\\log_{10} 1000 - \\log_{10} 10$?",
      choices: ["$2$", "$3$", "$100$", "$990$"], answer: "A",
      explanation: "$\\log_{10} x$ asks \"$10$ to what power is $x$?\"\n1. $\\log_{10} 1000 = 3$, because $10^3 = 1000$.\n2. $\\log_{10} 10 = 1$, because $10^1 = 10$.\n3. Subtract: $3 - 1 = 2$.\n4. Check with the rule $\\log a - \\log b = \\log \\frac{a}{b}$: $\\log_{10} 100 = 2$.\nAnswer: {A}, $2$.\nWhy the others are wrong:\n{B}: $3$ is $\\log_{10} 1000$ alone.\n{C}: $100 = \\frac{1000}{10}$ is the number inside, not its log.\n{D}: $990$ subtracts the numbers inside the logs.\nTip: For base $10$, the log is the number of zeros: $\\log 1000 = 3$.",
    },
    {
      key: "m3-37", topic: "Number and Quantity", skill: "Complex Numbers", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Given $i = \\sqrt{-1}$, what is $(3 + 2i)(3 - 2i)$?",
      choices: ["$5$", "$9 - 4i$", "$13$", "$9 + 4i^2$"], answer: "C",
      explanation: "$(a + b)(a - b) = a^2 - b^2$. Then use $i^2 = -1$.\n1. $a = 3$ and $b = 2i$, so the product is $3^2 - (2i)^2$.\n2. $(2i)^2 = 4i^2 = 4(-1) = -4$.\n3. $9 - (-4) = 13$.\nAnswer: {C}, $13$.\nWhy the others are wrong:\n{A}: $5 = 9 - 4$ treats $i^2$ as $+1$.\n{B}: $9 - 4i$ forgets that $i \\times i = i^2$.\n{D}: $9 + 4i^2$ has a sign error and isn't simplified. $-(2i)^2 = +4$.\nTip: A complex number times its conjugate is always a real number: $a^2 + b^2$.",
    },
    {
      key: "m3-38", topic: "Geometry", skill: "Polygons", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the measure of each interior angle of a regular pentagon?",
      choices: ["$72^\\circ$", "$90^\\circ$", "$108^\\circ$", "$120^\\circ$"], answer: "C",
      explanation: "Sum of the interior angles of an $n$-sided polygon $= (n - 2) \\times 180^\\circ$.\n1. A pentagon has $5$ sides: $(5 - 2) \\times 180 = 540^\\circ$.\n2. Regular means all angles are equal: $540 \\div 5 = 108^\\circ$.\nAnswer: {C}, $108^\\circ$.\nWhy the others are wrong:\n{A}: $72^\\circ$ is the exterior angle: $360 \\div 5$.\n{B}: $90^\\circ$ is a square's angle.\n{D}: $120^\\circ$ is a regular hexagon's angle.\nTip: Interior and exterior angles add to $180^\\circ$: $108 + 72 = 180$.",
    },
    {
      key: "m3-39", topic: "Number and Quantity", skill: "Percent Change", category: IES, qtype: WORD, difficulty: "medium",
      question: "The price of a jacket rose from \\$80 to \\$100. By what percent did the price increase?",
      choices: ["$20\\%$", "$25\\%$", "$80\\%$", "$125\\%$"], answer: "B",
      explanation: "Percent change $= \\frac{\\text{change}}{\\text{original}}$.\n1. Change: $100 - 80 = 20$.\n2. Divide by the original price: $\\frac{20}{80} = 0.25$.\n3. That's $25\\%$.\nAnswer: {B}, $25\\%$.\nWhy the others are wrong:\n{A}: $20\\%$ divides by the new price: $\\frac{20}{100}$.\n{C}: $80\\%$ is the old price as a percent of the new one.\n{D}: $125\\%$ is the new price as a percent of the old one.\nTip: Percent increase always divides by where you started.",
    },
    {
      key: "m3-40", topic: "Algebra", skill: "Inequalities", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A phone plan costs \\$20 per month plus \\$0.10 per text. What is the greatest number of texts Jo can send in a month and keep the bill at or below \\$35?",
      choices: ["$150$", "$200$", "$350$", "$1{,}500$"], answer: "A",
      explanation: "1. Write the inequality: $20 + 0.10t \\le 35$.\n2. Subtract the fee: $0.10t \\le 15$.\n3. Divide: $t \\le 150$.\n4. The greatest number of texts is $150$. Check: $20 + 15 = 35$.\nAnswer: {A}, $150$.\nWhy the others are wrong:\n{B}: $200$ texts cost \\$20, making the bill \\$40.\n{C}: $350 = 35 \\div 0.10$ ignores the \\$20 monthly fee.\n{D}: $1{,}500$ is $150$ with the decimal in the wrong place.\nTip: Subtract the fixed cost before dividing by the per-item cost.",
    },
    {
      key: "m3-41", topic: "Geometry", skill: "Volume", category: IES, qtype: CALC, difficulty: "medium",
      question: "What is the volume of a sphere with radius 3? (The volume of a sphere is $\\frac{4}{3}\\pi r^3$.)",
      choices: ["$12\\pi$", "$27\\pi$", "$36\\pi$", "$108\\pi$"], answer: "C",
      explanation: "1. Write the formula: $V = \\frac{4}{3}\\pi r^3$.\n2. Cube the radius: $3^3 = 27$.\n3. Multiply: $\\frac{4}{3} \\times 27 = 36$, so $V = 36\\pi$.\nAnswer: {C}, $36\\pi$.\nWhy the others are wrong:\n{A}: $12\\pi = \\frac{4}{3}\\pi(9)$ squares the radius instead of cubing it.\n{B}: $27\\pi$ forgets the $\\frac{4}{3}$.\n{D}: $108\\pi = 4 \\times 27\\pi$ forgets to divide by $3$.\nTip: Volume uses a cube ($r^3$). Area uses a square ($r^2$).",
    },
    {
      key: "m3-42", topic: "Geometry", skill: "Conic Sections", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What is the radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$?",
      choices: ["$5$", "$12$", "$25$", "$37$"], answer: "A",
      explanation: "Complete the square for $x$ and $y$ to reach $(x - h)^2 + (y - k)^2 = r^2$.\n1. Group: $(x^2 - 6x) + (y^2 + 4y) = 12$.\n2. Half of $-6$ is $-3$, squared $9$. Half of $4$ is $2$, squared $4$. Add both to each side.\n3. $(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$.\n4. $r^2 = 25$, so $r = 5$.\nAnswer: {A}, $5$.\nWhy the others are wrong:\n{B}: $12$ is the constant before completing the square.\n{C}: $25$ is $r^2$. Take the square root.\n{D}: $37 = 12 + 25$ adds the wrong numbers.\nTip: Every number you add to complete the square must be added to both sides.",
    },
    {
      key: "m3-43", topic: "Trigonometry", skill: "Trig Graphs", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What is the period of $y = \\sin(3x)$?",
      choices: ["$\\frac{\\pi}{3}$", "$\\frac{2\\pi}{3}$", "$3\\pi$", "$6\\pi$"], answer: "B",
      explanation: "The period of $\\sin(bx)$ is $\\frac{2\\pi}{b}$.\n1. Here $b = 3$.\n2. Period $= \\frac{2\\pi}{3}$.\n3. Why: the $3$ speeds the wave up, so one full cycle takes a third of the usual $2\\pi$.\nAnswer: {B}, $\\frac{2\\pi}{3}$.\nWhy the others are wrong:\n{A}: $\\frac{\\pi}{3}$ uses $\\pi$ instead of $2\\pi$ as the normal period.\n{C}: $3\\pi$ makes the wave slower, not faster.\n{D}: $6\\pi$ multiplies $2\\pi$ by $3$ instead of dividing.\nTip: A bigger number inside squeezes the graph and makes the period shorter.",
    },
    {
      key: "m3-44", topic: "Trigonometry", skill: "Law of Cosines", category: PHM, qtype: CALC, difficulty: "hard",
      question: "Two sides of a triangle have lengths 7 and 8, and the angle between them is $60^\\circ$. What is the length of the third side? (Law of cosines: $c^2 = a^2 + b^2 - 2ab\\cos C$, and $\\cos 60^\\circ = \\frac{1}{2}$.)",
      choices: ["$\\sqrt{57}$", "$\\sqrt{113}$", "$13$", "$15$"], answer: "A",
      explanation: "The law of cosines finds a side when you know two sides and the angle between them.\n1. Plug in: $c^2 = 7^2 + 8^2 - 2(7)(8)\\cos 60^\\circ$.\n2. Compute: $49 + 64 - 112 \\times \\frac{1}{2} = 113 - 56 = 57$.\n3. Take the square root: $c = \\sqrt{57}$.\nAnswer: {A}, $\\sqrt{57}$.\nWhy the others are wrong:\n{B}: $\\sqrt{113}$ skips the $-2ab\\cos C$ term, as if the angle were $90^\\circ$.\n{C}: $13$ would need $c^2 = 169$.\n{D}: $15 = 7 + 8$ adds the sides. A triangle's third side must be shorter than the other two combined.\nTip: With $C = 90^\\circ$, $\\cos C = 0$ and the law of cosines becomes the Pythagorean theorem.",
    },
    {
      key: "m3-45", topic: "Statistics and Probability", skill: "Expected Value", category: MOD, qtype: WORD, difficulty: "hard",
      question: "In a game, a player wins \\$5 with probability 0.2 and loses \\$1 with probability 0.8. What is the expected value of one play?",
      choices: ["$-\\$0.80$", "\\$0.20", "\\$1.00", "\\$4.00"], answer: "B",
      explanation: "Expected value $=$ sum of (each outcome $\\times$ its probability).\n1. Winning: $5 \\times 0.2 = 1.00$.\n2. Losing: $-1 \\times 0.8 = -0.80$.\n3. Add: $1.00 - 0.80 = 0.20$.\nAnswer: {B}, \\$0.20.\nWhy the others are wrong:\n{A}: $-\\$0.80$ counts only the losing outcome.\n{C}: \\$1.00 counts only the winning outcome.\n{D}: \\$4.00 subtracts the dollar amounts and ignores the probabilities.\nTip: Losses are negative outcomes. Include the sign when you multiply.",
    },
    {
      key: "m3-46", topic: "Statistics and Probability", skill: "Counting", category: PHM, qtype: WORD, difficulty: "medium",
      question: "How many different 2-person committees can be chosen from 6 people?",
      choices: ["$6$", "$8$", "$12$", "$15$"], answer: "D",
      explanation: "When order doesn't matter (a committee has no titles), count combinations.\n1. Ordered pairs: $6$ choices for the first person and $5$ for the second, $6 \\times 5 = 30$.\n2. Each committee was counted twice (Ana-Ben and Ben-Ana), so divide by $2$: $\\frac{30}{2} = 15$.\nAnswer: {D}, $15$.\nWhy the others are wrong:\n{A}: $6$ is the number of people, not pairs.\n{B}: $8 = 6 + 2$ isn't a counting rule.\n{C}: $12 = 6 \\times 2$ isn't a counting rule either.\nTip: $\\binom{n}{2} = \\frac{n(n - 1)}{2}$ counts pairs. Memorize it.",
    },
    {
      key: "m3-47", topic: "Statistics and Probability", skill: "Mean", category: IES, qtype: WORD, difficulty: "medium",
      question: "Kai's average on 5 tests is 82. What will his average be after he scores 94 on a sixth test?",
      choices: ["$82$", "$83$", "$83.5$", "$84$"], answer: "D",
      explanation: "Turn averages into totals, update the total, then divide again.\n1. Total of the first $5$ tests: $5 \\times 82 = 410$.\n2. Add the sixth test: $410 + 94 = 504$.\n3. New average: $504 \\div 6 = 84$.\nAnswer: {D}, $84$.\nWhy the others are wrong:\n{A}: $82$ ignores the new score, which is above average and must raise it.\n{B}: $83$ is too small a change.\n{C}: $83.5$ is not $504 \\div 6$.\nTip: Another way: the new score is $12$ above the old average, spread over $6$ tests, so the average rises $2$.",
    },
    {
      key: "m3-48", topic: "Functions", skill: "Exponential Models", category: MOD, qtype: WORD, difficulty: "hard",
      question: "A car worth \\$20,000 loses 15% of its value each year. What is its value after 2 years?",
      choices: ["\\$14,000", "\\$14,450", "\\$17,000", "\\$17,450"], answer: "B",
      explanation: "Losing $15\\%$ a year means keeping $85\\%$: multiply by $0.85$ each year.\n1. After year 1: $20{,}000 \\times 0.85 = 17{,}000$.\n2. After year 2: $17{,}000 \\times 0.85 = 14{,}450$.\nAnswer: {B}, \\$14,450.\nWhy the others are wrong:\n{A}: \\$14,000 subtracts \\$3,000 twice. The second year's loss is $15\\%$ of the smaller value, \\$17,000.\n{C}: \\$17,000 is the value after one year only.\n{D}: \\$17,450 doesn't match either step.\nTip: Percent changes compound: each year's change uses the new value.",
    },
    {
      key: "m3-49", topic: "Functions", skill: "Transformations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the vertex of the graph of $y = |x - 2| + 3$?",
      choices: ["$(-2, 3)$", "$(2, -3)$", "$(2, 3)$", "$(3, 2)$"], answer: "C",
      explanation: "$y = |x - h| + k$ has its vertex (the point of the V) at $(h, k)$.\n1. Match: $|x - 2| + 3$ gives $h = 2$ and $k = 3$.\n2. Vertex: $(2, 3)$.\n3. Check: at $x = 2$, $y = |0| + 3 = 3$, the lowest value.\nAnswer: {C}, $(2, 3)$.\nWhy the others are wrong:\n{A}: $(-2, 3)$ flips the sign of $h$. $x - 2$ shifts right.\n{B}: $(2, -3)$ flips the sign of $k$. $+3$ shifts up.\n{D}: $(3, 2)$ swaps $x$ and $y$.\nTip: Inside the bars, the sign is backward. Outside, it's what it looks like.",
    },
    {
      key: "m3-50", topic: "Algebra", skill: "Rational Equations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What value of $x$ satisfies $\\dfrac{1}{x} + \\dfrac{1}{2x} = \\dfrac{3}{4}$?",
      choices: ["$\\frac{1}{2}$", "$1$", "$2$", "$4$"], answer: "C",
      explanation: "Combine the fractions on the left with a common denominator.\n1. The common denominator is $2x$: $\\frac{1}{x} = \\frac{2}{2x}$.\n2. Add: $\\frac{2}{2x} + \\frac{1}{2x} = \\frac{3}{2x}$.\n3. Set equal: $\\frac{3}{2x} = \\frac{3}{4}$. The tops match, so the bottoms must match: $2x = 4$.\n4. Solve: $x = 2$. Check: $\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}$.\nAnswer: {C}, $2$.\nWhy the others are wrong:\n{A}: $x = \\frac{1}{2}$ gives $2 + 1 = 3$, not $\\frac{3}{4}$.\n{B}: $x = 1$ gives $1 + \\frac{1}{2} = \\frac{3}{2}$.\n{D}: $x = 4$ gives $\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{8}$.\nTip: Plugging the choices in is fast for rational equations and avoids algebra slips.",
    },
  ],
};
