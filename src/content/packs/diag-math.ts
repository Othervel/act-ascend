import type { Pack } from "./types";

// Original questions written for ACT Ascend, modeled on the 2025 enhanced ACT Math section
// (4 choices, mix of Preparing for Higher Math, Integrating Essential Skills and Modeling).
// Ordered roughly easy to hard, like the real test.
const PHM = "Preparing for Higher Math";
const IES = "Integrating Essential Skills";
const MOD = "Modeling";
const CALC = "Direct Calculation";
const FIG = "Figure Interpretation";
const WORD = "Word Problem";

export const diagMath: Pack = {
  id: "diag-math",
  title: "Math diagnostic",
  subject: "math",
  description: "30 questions across every ACT math area, with diagrams. Timed at real ACT pace.",
  questions: [
    {
      key: "m01", topic: "Number and Quantity", skill: "Fractions & Decimals", category: IES, qtype: CALC, difficulty: "easy",
      question: "Which of the following is equal to $0.375$?",
      choices: ["$\\frac{3}{80}$", "$\\frac{37}{100}$", "$\\frac{3}{8}$", "$\\frac{5}{8}$"], answer: "C",
      explanation: "To match a decimal to a fraction, write the decimal over a power of 10 and simplify.\n1. $0.375$ has three decimal places, so write it over $1000$: $0.375 = \\frac{375}{1000}$.\n2. Find a number that divides both. $375 = 3 \\times 125$ and $1000 = 8 \\times 125$, so divide top and bottom by $125$: $\\frac{375}{1000} = \\frac{3}{8}$.\n3. Check by dividing: $3 \\div 8 = 0.375$. It matches.\nAnswer: {C}, $\\frac{3}{8}$.\nWhy the others are wrong:\n{A}: $\\frac{3}{80} = 0.0375$. The decimal point is one place off.\n{B}: $\\frac{37}{100} = 0.37$. Close, but it drops the last digit $5$.\n{D}: $\\frac{5}{8} = 0.625$. That is $1 - 0.375$, not $0.375$.\nTip: Memorize the eighths: $\\frac{1}{8} = 0.125$, so $\\frac{3}{8} = 3 \\times 0.125 = 0.375$ and $\\frac{5}{8} = 0.625$.",
    },
    {
      key: "m02", topic: "Algebra", skill: "Linear Equations", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What value of $x$ satisfies $5x - 3 = 2x + 12$?",
      choices: ["$3$", "$5$", "$7$", "$15$"], answer: "B",
      explanation: "Get all the $x$ terms on one side and all the plain numbers on the other.\n1. Subtract $2x$ from both sides: $5x - 2x - 3 = 12$, so $3x - 3 = 12$.\n2. Add $3$ to both sides: $3x = 15$.\n3. Divide both sides by $3$: $x = 5$.\n4. Check in the original: left side $5(5) - 3 = 22$, right side $2(5) + 12 = 22$. Both sides match.\nAnswer: {B}, $5$.\nWhy the others are wrong:\n{A}: $x = 3$ gives $12$ on the left and $18$ on the right.\n{C}: $x = 7$ gives $32$ on the left and $26$ on the right.\n{D}: $15$ is the value of $3x$. It skips the last step, dividing by $3$.\nTip: When the choices are numbers, plugging one back into the original equation is a fast way to check your work.",
    },
    {
      key: "m03", topic: "Algebra", skill: "Coordinate Plane", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/diag-line.svg",
      question: "The line shown in the standard $(x, y)$ coordinate plane passes through the two marked points. Which equation describes the line?",
      choices: ["$y = 2x - 2$", "$y = -2x + 2$", "$y = \\frac{1}{2}x - 2$", "$y = 2x + 4$"], answer: "A",
      explanation: "A line's equation in slope-intercept form is $y = mx + b$, where $m$ is the slope and $b$ is where the line crosses the $y$-axis.\n1. Find $b$: the line crosses the $y$-axis at $(0, -2)$, so $b = -2$.\n2. Find the slope from the two marked points, $(0, -2)$ and $(3, 4)$: slope $= \\frac{\\text{rise}}{\\text{run}} = \\frac{4 - (-2)}{3 - 0} = \\frac{6}{3} = 2$.\n3. Put them together: $y = 2x - 2$.\n4. Check with the other point: $2(3) - 2 = 4$. Correct.\nAnswer: {A}, $y = 2x - 2$.\nWhy the others are wrong:\n{B}: The slope is negative, but the line goes up from left to right, so its slope must be positive.\n{C}: A slope of $\\frac{1}{2}$ comes from dividing run by rise. Slope is rise over run.\n{D}: The slope is right, but $y = 2x + 4$ crosses the $y$-axis at $4$, not $-2$.\nTip: Before calculating, check the direction. A line rising to the right has a positive slope, so you can cross out any negative-slope choice right away.",
    },
    {
      key: "m04", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "easy",
      question: "A jacket that normally costs \\$80 is on sale for 25% off. A sales tax of 8% is then added to the sale price. What is the total cost of the jacket?",
      choices: ["\\$53.60", "\\$64.80", "\\$66.40", "\\$86.40"], answer: "B",
      explanation: "Apply each percent change to the right price, in order: discount first, then tax on the sale price.\n1. A 25% discount means you pay 75% of the price: $80 \\times 0.75 = 60$ dollars.\n2. An 8% tax means you pay 108% of the sale price: $60 \\times 1.08 = 64.80$ dollars.\nAnswer: {B}, \\$64.80.\nWhy the others are wrong:\n{A}: \\$53.60 subtracts both percents from the price ($80 \\times 0.67$). Tax adds to the price; it doesn't take more off.\n{C}: \\$66.40 combines the percents first ($80 \\times 0.83$). The tax applies to the sale price, not the original price.\n{D}: \\$86.40 adds tax to the full \\$80 and forgets the discount.\nTip: Turn each percent change into a multiplier: 25% off is $\\times 0.75$, 8% tax is $\\times 1.08$. Then multiply in order.",
    },
    {
      key: "m05", topic: "Number and Quantity", skill: "Ratios", category: IES, qtype: WORD, difficulty: "easy",
      question: "In a class of 32 students, the ratio of boys to girls is $3:5$. How many girls are in the class?",
      choices: ["$12$", "$15$", "$20$", "$24$"], answer: "C",
      explanation: "A ratio splits the total into equal parts.\n1. Count the parts: $3$ (boys) $+ 5$ (girls) $= 8$ parts.\n2. Find the size of one part: $32 \\div 8 = 4$ students.\n3. Girls are $5$ parts: $5 \\times 4 = 20$ girls.\n4. Check: that leaves $32 - 20 = 12$ boys, and $12:20$ simplifies to $3:5$. Correct.\nAnswer: {C}, $20$.\nWhy the others are wrong:\n{A}: $12$ is the number of boys. Read the question again: it asks for girls.\n{B}: $15$ girls would leave $17$ boys, and $17:15$ is not $3:5$.\n{D}: $24$ girls would leave $8$ boys, a ratio of $1:3$.\nTip: For ratio questions, add the ratio numbers to get the number of parts, then divide the total by that.",
    },
    {
      key: "m06", topic: "Functions", skill: "Evaluating Functions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "If $f(x) = 2x^2 - 3x + 1$, what is the value of $f(-2)$?",
      choices: ["$-1$", "$3$", "$11$", "$15$"], answer: "D",
      explanation: "To evaluate $f(-2)$, replace every $x$ with $(-2)$, in parentheses, and follow the order of operations.\n1. Substitute: $f(-2) = 2(-2)^2 - 3(-2) + 1$.\n2. Exponent first: $(-2)^2 = 4$, so the first term is $2 \\times 4 = 8$.\n3. Next term: $-3 \\times (-2) = +6$. A negative times a negative is positive.\n4. Add: $8 + 6 + 1 = 15$.\nAnswer: {D}, $15$.\nWhy the others are wrong:\n{A}: $-1$ comes from squaring $-2$ to get $-4$, which makes the first term $-8$. A negative number squared is positive.\n{B}: $3$ comes from writing $-3(-2) = -6$, so $8 - 6 + 1 = 3$. Two negatives multiply to a positive.\n{C}: $11$ forgets to multiply $4$ by $2$, giving $4 + 6 + 1$.\nTip: Always put the substituted number in parentheses, especially negatives. It keeps the signs right.",
    },
    {
      key: "m07", topic: "Geometry", skill: "Angles & Lines", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/diag-angles.svg",
      question: "In the figure, line $\\ell$ is parallel to line $m$. What is the value of $x$?",
      choices: ["$25$", "$32.5$", "$50$", "$65$"], answer: "A",
      explanation: "When two parallel lines are cut by a transversal, angles on the same side of the transversal and between the parallel lines add to $180^\\circ$.\n1. The $115^\\circ$ angle and the $(2x + 15)^\\circ$ angle are both between the parallel lines, on the same side of the transversal, so they add to $180^\\circ$: $(2x + 15) + 115 = 180$.\n2. Simplify: $2x + 130 = 180$, so $2x = 50$.\n3. Divide by $2$: $x = 25$.\n4. Check: $2(25) + 15 = 65$, and $65 + 115 = 180$. Correct.\nAnswer: {A}, $25$.\nWhy the others are wrong:\n{B}: $32.5$ solves $2x = 65$. It forgets to subtract the $15$.\n{C}: $50$ sets the two angles equal ($2x + 15 = 115$). That only works for corresponding or alternate interior angles.\n{D}: $65$ is the size of the angle, $2x + 15$. The question asks for $x$.\nTip: Parallel-line angles are always either equal or add to $180^\\circ$. If one angle looks acute and the other obtuse, they add to $180^\\circ$.",
    },
    {
      key: "m08", topic: "Statistics and Probability", skill: "Mean & Median", category: IES, qtype: WORD, difficulty: "easy",
      question: "Maya's first four test scores are 82, 90, 75 and 88. What score does she need on her fifth test to have an average (arithmetic mean) of exactly 86 on all five tests?",
      choices: ["$86$", "$88$", "$92$", "$95$"], answer: "D",
      explanation: "Work backward from the average: average $\\times$ number of items $=$ total.\n1. To average $86$ over $5$ tests, she needs a total of $5 \\times 86 = 430$ points.\n2. Add her first four scores: $82 + 90 + 75 + 88 = 335$.\n3. Subtract to find the missing score: $430 - 335 = 95$.\n4. Check: $(335 + 95) \\div 5 = 430 \\div 5 = 86$. Correct.\nAnswer: {D}, $95$.\nWhy the others are wrong:\n{A}: Scoring $86$ gives a total of $421$, which averages $84.2$. Her other scores are below $86$ on average, so she needs more than $86$.\n{B}: Scoring $88$ gives a total of $423$, which averages $84.6$.\n{C}: Scoring $92$ gives a total of $427$, which averages $85.4$.\nTip: For \"what score do I need\" questions, turn the target average into a target total. Totals are easy to add and subtract; averages are not.",
    },
    {
      key: "m09", topic: "Statistics and Probability", skill: "Data Interpretation", category: IES, qtype: FIG, difficulty: "easy", figure: "math/diag-bars.svg",
      question: "The bar graph shows how many books each of five students read over the summer. What is the mean number of books read by these students?",
      choices: ["$3$", "$4$", "$4.5$", "$5$"], answer: "D",
      explanation: "The mean is the total divided by the number of values.\n1. Read each bar: $3, 7, 4, 8$ and $3$ books.\n2. Add them: $3 + 7 + 4 + 8 + 3 = 25$ books.\n3. Divide by the $5$ students: $25 \\div 5 = 5$.\nAnswer: {D}, $5$.\nWhy the others are wrong:\n{A}: $3$ is the mode, the value that appears most often.\n{B}: $4$ is the median, the middle value once you sort them: $3, 3, 4, 7, 8$.\n{C}: $4.5$ would need a total of $22.5$ books. Recheck your bar readings and your sum.\nTip: Know the three \"middles\": mean (add and divide), median (sort and take the middle) and mode (most common). The ACT often lists all three as choices.",
    },
    {
      key: "m10", topic: "Algebra", skill: "Systems of Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $2x + y = 11$ and $x - y = 1$, what is the value of $y$?",
      choices: ["$1$", "$3$", "$4$", "$7$"], answer: "B",
      explanation: "When one equation has $+y$ and the other has $-y$, adding the equations makes $y$ disappear.\n1. Add the equations: $(2x + y) + (x - y) = 11 + 1$, so $3x = 12$.\n2. Solve: $x = 4$.\n3. Substitute into the simpler equation, $x - y = 1$: $4 - y = 1$, so $y = 3$.\n4. Check in the other equation: $2(4) + 3 = 11$. Correct.\nAnswer: {B}, $3$.\nWhy the others are wrong:\n{A}: $1$ is the right side of the second equation, not a solution.\n{C}: $4$ is $x$. The question asks for $y$.\n{D}: $7$ comes from $11 - 4$, which forgets that the first equation has $2x$, not $x$.\nTip: When you solve a system, circle the variable the question asks for. Finding $x$ first and stopping there is the most common mistake.",
    },
    {
      key: "m11", topic: "Number and Quantity", skill: "Exponents", category: PHM, qtype: CALC, difficulty: "medium",
      question: "For all nonzero $x$, $\\dfrac{(2x^3)^2 \\cdot x^4}{4x^5}$ is equivalent to:",
      choices: ["$x^5$", "$2x^5$", "$x^7$", "$x^{10}$"], answer: "A",
      explanation: "Use the exponent rules: raise each factor to the power, add exponents when multiplying, subtract them when dividing.\n1. Square the first part: $(2x^3)^2 = 2^2 \\cdot (x^3)^2 = 4x^6$. A power of a power multiplies the exponents: $3 \\times 2 = 6$.\n2. Multiply by $x^4$: $4x^6 \\cdot x^4 = 4x^{10}$. Multiplying adds exponents: $6 + 4 = 10$.\n3. Divide by $4x^5$: the $4$s cancel, and $x^{10} \\div x^5 = x^{10 - 5} = x^5$.\nAnswer: {A}, $x^5$.\nWhy the others are wrong:\n{B}: $2x^5$ leaves a stray $2$. Squaring $2$ gives $4$, which cancels exactly with the $4$ in the denominator.\n{C}: $x^7$ would need $x^{12}$ in the numerator, but the numerator simplifies to $4x^{10}$.\n{D}: $x^{10}$ is the numerator alone. It forgets to divide by $x^5$.\nTip: Remember the three rules: $x^a \\cdot x^b = x^{a+b}$, $\\frac{x^a}{x^b} = x^{a-b}$ and $(x^a)^b = x^{ab}$.",
    },
    {
      key: "m12", topic: "Algebra", skill: "Factoring", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Which of the following is a factor of $x^2 - x - 12$?",
      choices: ["$x - 4$", "$x - 3$", "$x + 4$", "$x + 6$"], answer: "A",
      explanation: "To factor $x^2 + bx + c$, find two numbers that multiply to $c$ and add to $b$.\n1. Here you need two numbers that multiply to $-12$ and add to $-1$.\n2. Try pairs: $-4$ and $3$ multiply to $-12$ and add to $-1$.\n3. So $x^2 - x - 12 = (x - 4)(x + 3)$.\n4. Check by expanding: $x^2 + 3x - 4x - 12 = x^2 - x - 12$. Correct.\nAnswer: {A}, $x - 4$.\nWhy the others are wrong:\n{B}: The factor is $x + 3$, not $x - 3$. The sign is flipped.\n{C}: $x + 4$ also has the wrong sign. With $x + 4$, the middle term would be $+x$.\n{D}: $x + 6$ would need the other factor to be $x - 2$, and $-2 + 6 = 4$, not $-1$.\nTip: A factor $x - r$ means $x = r$ makes the expression zero. Check: $4^2 - 4 - 12 = 0$, so $x - 4$ is a factor.",
    },
    {
      key: "m13", topic: "Trigonometry", skill: "Right Triangle Trig", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/diag-trig.svg",
      question: "In right triangle $ABC$ shown, $BC = 5$ and $AC = 13$. What is $\\tan A$?",
      choices: ["$\\frac{5}{13}$", "$\\frac{5}{12}$", "$\\frac{12}{13}$", "$\\frac{13}{5}$"], answer: "B",
      explanation: "Use SOH-CAH-TOA, but first find the missing side.\n1. $AC = 13$ is the hypotenuse (across from the right angle at $B$) and $BC = 5$ is a leg.\n2. Find the other leg with the Pythagorean theorem: $AB = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$.\n3. Tangent is opposite over adjacent. From angle $A$, the opposite side is $BC = 5$ and the adjacent side is $AB = 12$.\n4. So $\\tan A = \\frac{5}{12}$.\nAnswer: {B}, $\\frac{5}{12}$.\nWhy the others are wrong:\n{A}: $\\frac{5}{13}$ is opposite over hypotenuse, which is $\\sin A$.\n{C}: $\\frac{12}{13}$ is adjacent over hypotenuse, which is $\\cos A$.\n{D}: $\\frac{13}{5}$ is hypotenuse over opposite, which is $\\frac{1}{\\sin A}$.\nTip: Learn the common right triangles, $3$-$4$-$5$ and $5$-$12$-$13$. Seeing $5$ and $13$ tells you the third side is $12$ without any calculating.",
    },
    {
      key: "m14", topic: "Algebra", skill: "Quadratics", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What are all the solutions to $2x^2 - 8 = 0$?",
      choices: ["$2$ only", "$4$ only", "$-4$ and $4$", "$-2$ and $2$"], answer: "D",
      explanation: "Isolate $x^2$, then take the square root, and remember a positive number has two square roots.\n1. Add $8$ to both sides: $2x^2 = 8$.\n2. Divide by $2$: $x^2 = 4$.\n3. Take the square root: $x = 2$ or $x = -2$, because $2^2 = 4$ and $(-2)^2 = 4$.\nAnswer: {D}, $-2$ and $2$.\nWhy the others are wrong:\n{A}: It finds $2$ but misses $-2$, which also works: $2(-2)^2 - 8 = 0$.\n{B}: $4$ is the value of $x^2$, not $x$. It stops one step early.\n{C}: $\\pm 4$ also stops at $x^2 = 4$ and forgets to take the square root.\nTip: Whenever you take a square root to solve an equation, write $\\pm$. The question \"all solutions\" is a hint that there is more than one.",
    },
    {
      key: "m15", topic: "Algebra", skill: "Linear Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A phone plan charges \\$25 per month plus \\$0.10 for each text message. Last month Jordan's bill was \\$41.50. How many text messages did Jordan send?",
      choices: ["$165$", "$250$", "$415$", "$665$"], answer: "A",
      explanation: "The bill has a fixed part and a per-text part. Remove the fixed part first.\n1. Write the equation: $25 + 0.10t = 41.50$, where $t$ is the number of texts.\n2. Subtract the monthly fee: $0.10t = 16.50$.\n3. Divide by the cost per text: $t = 16.50 \\div 0.10 = 165$.\n4. Check: $25 + 0.10(165) = 25 + 16.50 = 41.50$. Correct.\nAnswer: {A}, $165$.\nWhy the others are wrong:\n{B}: $250$ is $25 \\div 0.10$. It divides the fee instead of subtracting it.\n{C}: $415$ divides the whole bill by $0.10$ without removing the \\$25 fee.\n{D}: $665$ adds the fee to the bill instead of subtracting it.\nTip: Linear cost problems follow total $=$ fixed $+$ rate $\\times$ amount. Subtract the fixed cost, then divide by the rate.",
    },
    {
      key: "m16", topic: "Statistics and Probability", skill: "Probability", category: PHM, qtype: WORD, difficulty: "medium",
      question: "A bag holds 4 red, 6 blue and 5 green marbles. Two marbles are drawn at random without replacement. What is the probability that both are red?",
      choices: ["$\\frac{2}{35}$", "$\\frac{1}{15}$", "$\\frac{16}{225}$", "$\\frac{4}{15}$"], answer: "A",
      explanation: "For \"both\" events without replacement, multiply the probabilities, and update the counts after the first draw.\n1. Total marbles: $4 + 6 + 5 = 15$.\n2. First draw red: $\\frac{4}{15}$.\n3. One red marble is now gone, so $3$ red remain out of $14$: second draw red is $\\frac{3}{14}$.\n4. Multiply: $\\frac{4}{15} \\times \\frac{3}{14} = \\frac{12}{210} = \\frac{2}{35}$.\nAnswer: {A}, $\\frac{2}{35}$.\nWhy the others are wrong:\n{B}: $\\frac{1}{15}$ does not come from multiplying the two draws. Recheck step 4: $\\frac{12}{210}$ simplifies to $\\frac{2}{35}$.\n{C}: $\\frac{16}{225} = \\frac{4}{15} \\times \\frac{4}{15}$ assumes the first marble goes back in the bag. Without replacement, the counts change.\n{D}: $\\frac{4}{15}$ is only the first draw. \"Both\" means you multiply by the second draw too.\nTip: \"Without replacement\" means subtract one from both the color count and the total before the second draw.",
    },
    {
      key: "m17", topic: "Algebra", skill: "Inequalities", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Which of the following describes all solutions of $|2x - 3| < 7$?",
      choices: ["$-5 < x < 2$", "$-2 < x < 5$", "$x < -2$ or $x > 5$", "$-2 < x < 7$"], answer: "B",
      explanation: "An absolute value less than a number means a \"sandwich\": the inside is between the negative and positive of that number.\n1. Rewrite $|2x - 3| < 7$ as $-7 < 2x - 3 < 7$.\n2. Add $3$ to all three parts: $-4 < 2x < 10$.\n3. Divide all three parts by $2$: $-2 < x < 5$.\n4. Check with $x = 0$, which should work: $|0 - 3| = 3 < 7$. Yes.\nAnswer: {B}, $-2 < x < 5$.\nWhy the others are wrong:\n{A}: The numbers are right but the signs are swapped. Test $x = 4$: $|8 - 3| = 5 < 7$, so $4$ works, but it isn't in $-5 < x < 2$.\n{C}: An \"or\" answer fits $|2x - 3| > 7$. \"Less than\" gives a single interval.\n{D}: It solves the left side but leaves the right side at $7$ without adding $3$ and dividing by $2$.\nTip: \"Less than\" is \"less thAND\": one connected interval. \"Greater than\" is \"greatOR\": two pieces going outward.",
    },
    {
      key: "m18", topic: "Geometry", skill: "Similar Triangles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/diag-similar.svg",
      question: "In the figure, $\\triangle ABC$ is similar to $\\triangle DEF$, with the side lengths shown. What is the value of $x$?",
      choices: ["$8$", "$12$", "$15$", "$20$"], answer: "C",
      explanation: "In similar triangles, every pair of matching sides has the same ratio, called the scale factor.\n1. Match the sides: $DE$ corresponds to $AB$, with lengths $10$ and $4$.\n2. Scale factor from $\\triangle ABC$ to $\\triangle DEF$: $\\frac{10}{4} = 2.5$.\n3. $x$ matches the side of length $6$, so $x = 6 \\times 2.5 = 15$.\n4. Check the ratio: $\\frac{15}{6} = 2.5$, the same as $\\frac{10}{4}$. Correct.\nAnswer: {C}, $15$.\nWhy the others are wrong:\n{A}: $\\frac{8}{6} \\approx 1.33$, which doesn't match the scale factor $2.5$.\n{B}: $12$ adds the difference $10 - 4 = 6$ to $6$. Similar triangles scale by multiplying, not adding.\n{D}: $\\frac{20}{6} \\approx 3.33$, which also doesn't match $2.5$.\nTip: Set up a proportion with matching sides in the same positions: $\\frac{x}{6} = \\frac{10}{4}$. Cross-multiply to solve.",
    },
    {
      key: "m19", topic: "Functions", skill: "Sequences", category: PHM, qtype: CALC, difficulty: "medium",
      question: "The first three terms of an arithmetic sequence are $7, 11, 15$. What is the 40th term?",
      choices: ["$159$", "$163$", "$167$", "$280$"], answer: "B",
      explanation: "In an arithmetic sequence you add the same number each time: $a_n = a_1 + (n - 1)d$.\n1. Find the common difference: $11 - 7 = 4$ and $15 - 11 = 4$, so $d = 4$.\n2. To reach the 40th term from the 1st, you add $d$ only $40 - 1 = 39$ times.\n3. $a_{40} = 7 + 39 \\times 4 = 7 + 156 = 163$.\nAnswer: {B}, $163$.\nWhy the others are wrong:\n{A}: $159 = 7 + 38 \\times 4$ adds one step too few.\n{C}: $167 = 7 + 40 \\times 4$ adds one step too many.\n{D}: $280 = 40 \\times 7$ multiplies the term number by the first term, which isn't how sequences grow.\nTip: Test the formula on a term you know. The 2nd term should be $7 + 1 \\times 4 = 11$, which confirms you use $n - 1$.",
    },
    {
      key: "m20", topic: "Geometry", skill: "Circles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/diag-arc.svg",
      question: "The circle shown has center $O$ and radius $10$. Central angle $AOB$ measures $72^\\circ$. What is the length of minor arc $AB$?",
      choices: ["$2\\pi$", "$3\\pi$", "$4\\pi$", "$20\\pi$"], answer: "C",
      explanation: "An arc is a fraction of the circumference, and that fraction is the central angle out of $360^\\circ$.\n1. Circumference: $2\\pi r = 2\\pi(10) = 20\\pi$.\n2. Fraction of the circle: $\\frac{72}{360} = \\frac{1}{5}$.\n3. Arc length: $\\frac{1}{5} \\times 20\\pi = 4\\pi$.\nAnswer: {C}, $4\\pi$.\nWhy the others are wrong:\n{A}: $2\\pi$ uses $\\pi r = 10\\pi$ as the circumference. The circumference is $2\\pi r$.\n{B}: $3\\pi$ would be $\\frac{3}{20}$ of the circle, a $54^\\circ$ angle.\n{D}: $20\\pi$ is the whole circumference, not the arc.\nTip: Arcs and sectors use the same fraction, $\\frac{\\text{angle}}{360}$. Multiply it by the circumference for arc length, or by the area for sector area.",
    },
    {
      key: "m21", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the value of $\\log_2 32 + \\log_2 \\frac{1}{4}$?",
      choices: ["$-7$", "$-3$", "$3$", "$7$"], answer: "C",
      explanation: "$\\log_b x$ asks \"what power of $b$ gives $x$?\"\n1. $\\log_2 32$: $2^5 = 32$, so it equals $5$.\n2. $\\log_2 \\frac{1}{4}$: $\\frac{1}{4} = \\frac{1}{2^2} = 2^{-2}$, so it equals $-2$.\n3. Add: $5 + (-2) = 3$.\n4. Another way: adding logs multiplies inside, so $\\log_2 \\left(32 \\times \\frac{1}{4}\\right) = \\log_2 8 = 3$.\nAnswer: {C}, $3$.\nWhy the others are wrong:\n{A}: $-7$ makes both logs negative. $\\log_2 32$ is positive because $32$ is greater than $1$.\n{B}: $-3$ flips the signs of both logs: $-5 + 2$.\n{D}: $7 = 5 + 2$ treats $\\log_2 \\frac{1}{4}$ as $+2$. A fraction between $0$ and $1$ has a negative log.\nTip: A log is negative exactly when the number inside is between $0$ and $1$. That quick sign check rules out choices fast.",
    },
    {
      key: "m22", topic: "Number and Quantity", skill: "Complex Numbers", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Given $i = \\sqrt{-1}$, what is the product $(3 + 2i)(1 - i)$?",
      choices: ["$5 - i$", "$5 + i$", "$1 - 5i$", "$3 - 2i$"], answer: "A",
      explanation: "Multiply complex numbers like binomials (FOIL), then replace $i^2$ with $-1$.\n1. First: $3 \\times 1 = 3$.\n2. Outer: $3 \\times (-i) = -3i$.\n3. Inner: $2i \\times 1 = 2i$.\n4. Last: $2i \\times (-i) = -2i^2 = -2(-1) = 2$.\n5. Combine real parts and $i$ parts: $(3 + 2) + (-3i + 2i) = 5 - i$.\nAnswer: {A}, $5 - i$.\nWhy the others are wrong:\n{B}: $5 + i$ flips the sign of the $i$ part. $-3i + 2i = -i$.\n{C}: $1 - 5i$ makes two sign errors: it treats $i^2$ as $+1$ (so $3 - 2 = 1$) and writes $2i \\times 1$ as $-2i$.\n{D}: $3 - 2i$ multiplies only $3 \\times 1$ and $2i \\times (-1)$ and skips the other two products.\nTip: $i^2 = -1$ turns the \"Last\" product into a real number. That's why the real part grows from $3$ to $5$.",
    },
    {
      key: "m23", topic: "Statistics and Probability", skill: "Combinatorics", category: PHM, qtype: WORD, difficulty: "hard",
      question: "A club of 8 members will choose a president, a vice president and a secretary. No member can hold more than one office. In how many different ways can the three offices be filled?",
      choices: ["$24$", "$56$", "$336$", "$512$"], answer: "C",
      explanation: "When the positions are different (president is not the same as secretary), order matters, so multiply the choices for each position.\n1. President: any of $8$ members.\n2. Vice president: $7$ members are left.\n3. Secretary: $6$ members are left.\n4. Multiply: $8 \\times 7 \\times 6 = 336$.\nAnswer: {C}, $336$.\nWhy the others are wrong:\n{A}: $24 = 8 \\times 3$ multiplies the members by the number of offices. That isn't a counting rule.\n{B}: $56$ counts groups of $3$ where order doesn't matter, $\\frac{336}{6}$. Here the titles make order matter.\n{D}: $512 = 8^3$ lets the same person hold more than one office.\nTip: Ask \"if I swap two people, is it a different result?\" If yes (different titles), order matters: multiply. If no (just a committee), divide by the number of ways to arrange them.",
    },
    {
      key: "m24", topic: "Functions", skill: "Exponential Growth", category: MOD, qtype: WORD, difficulty: "hard",
      question: "A culture starts with 500 bacteria and doubles every 3 hours. How many bacteria are there after 12 hours?",
      choices: ["$2{,}000$", "$4{,}000$", "$8{,}000$", "$16{,}000$"], answer: "C",
      explanation: "Exponential growth multiplies by the same factor each period.\n1. Count the doublings: $12 \\div 3 = 4$ periods of $3$ hours.\n2. Each period multiplies by $2$: $500 \\times 2^4$.\n3. $2^4 = 16$, so $500 \\times 16 = 8{,}000$.\nAnswer: {C}, $8{,}000$.\nWhy the others are wrong:\n{A}: $2{,}000 = 500 \\times 4$ multiplies by the number of doublings instead of doubling $4$ times.\n{B}: $4{,}000 = 500 \\times 2^3$ counts only $3$ doublings.\n{D}: $16{,}000 = 500 \\times 2^5$ counts $5$ doublings.\nTip: Write it out to be safe: $500 \\to 1{,}000 \\to 2{,}000 \\to 4{,}000 \\to 8{,}000$ at hours $3, 6, 9, 12$.",
    },
    {
      key: "m25", topic: "Algebra", skill: "Rational Equations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What is the solution to $\\dfrac{3}{x - 2} = \\dfrac{x}{x - 2} + 1$?",
      choices: ["$\\frac{1}{2}$", "$2$", "$\\frac{5}{2}$", "No solution"], answer: "C",
      explanation: "Clear the fractions by multiplying every term by the common denominator, then check the answer doesn't make a denominator zero.\n1. Multiply each term by $(x - 2)$: $3 = x + (x - 2)$. The $+1$ becomes $x - 2$ too.\n2. Simplify: $3 = 2x - 2$, so $2x = 5$ and $x = \\frac{5}{2}$.\n3. Check: $x = \\frac{5}{2}$ makes $x - 2 = \\frac{1}{2}$, not zero, so it's allowed.\n4. Plug in: left side $3 \\div \\frac{1}{2} = 6$, right side $\\frac{5}{2} \\div \\frac{1}{2} + 1 = 5 + 1 = 6$. Correct.\nAnswer: {C}, $\\frac{5}{2}$.\nWhy the others are wrong:\n{A}: $x = \\frac{1}{2}$ gives $-2$ on the left and $\\frac{2}{3}$ on the right.\n{B}: $x = 2$ makes the denominators zero, so it can never be a solution.\n{D}: There is a solution, $\\frac{5}{2}$, and it checks.\nTip: The most common slip is forgetting to multiply the lone $1$ by the denominator. Every term gets multiplied.",
    },
    {
      key: "m26", topic: "Functions", skill: "Quadratic Graphs", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/diag-parabola.svg",
      question: "The graph of a parabola is shown in the standard $(x, y)$ coordinate plane. Its vertex is $(2, -1)$ and it passes through $(0, 3)$. Which equation does it represent?",
      choices: ["$y = x^2 + 4x + 3$", "$y = x^2 - 4x + 5$", "$y = -x^2 + 4x - 5$", "$y = x^2 - 4x + 3$"], answer: "D",
      explanation: "Use vertex form, $y = a(x - h)^2 + k$, where $(h, k)$ is the vertex.\n1. Plug in the vertex $(2, -1)$: $y = a(x - 2)^2 - 1$.\n2. Use the point $(0, 3)$ to find $a$: $3 = a(0 - 2)^2 - 1 = 4a - 1$, so $4a = 4$ and $a = 1$.\n3. Expand: $y = (x - 2)^2 - 1 = x^2 - 4x + 4 - 1 = x^2 - 4x + 3$.\n4. Check the $y$-intercept: at $x = 0$, $y = 3$. Correct.\nAnswer: {D}, $y = x^2 - 4x + 3$.\nWhy the others are wrong:\n{A}: The vertex of $x^2 + 4x + 3$ is at $x = -\\frac{4}{2} = -2$, on the wrong side.\n{B}: $x^2 - 4x + 5$ has the right vertex $x$-value but its vertex is $(2, 1)$, and it crosses the $y$-axis at $5$.\n{C}: The negative $x^2$ term means it opens downward, but the graph opens upward.\nTip: The vertex $x$-value of $y = ax^2 + bx + c$ is $-\\frac{b}{2a}$, and the $y$-intercept is $c$. Those two checks rule out most choices.",
    },
    {
      key: "m27", topic: "Geometry", skill: "Conic Sections", category: PHM, qtype: CALC, difficulty: "hard",
      question: "The circle $x^2 + y^2 - 6x + 4y - 12 = 0$ is graphed in the standard $(x, y)$ coordinate plane. What are its center and radius?",
      choices: ["Center $(-3, 2)$, radius $5$", "Center $(-3, 2)$, radius $\\sqrt{12}$", "Center $(3, -2)$, radius $25$", "Center $(3, -2)$, radius $5$"], answer: "D",
      explanation: "Complete the square for $x$ and for $y$ to get the form $(x - h)^2 + (y - k)^2 = r^2$.\n1. Group terms and move the constant: $(x^2 - 6x) + (y^2 + 4y) = 12$.\n2. Complete each square: half of $-6$ is $-3$, and $(-3)^2 = 9$; half of $4$ is $2$, and $2^2 = 4$. Add $9$ and $4$ to both sides.\n3. $(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$.\n4. Read it off: center $(3, -2)$, and $r^2 = 25$, so $r = 5$.\nAnswer: {D}, center $(3, -2)$, radius $5$.\nWhy the others are wrong:\n{A}: The center signs are flipped. $(x - 3)^2$ means $h = 3$, not $-3$.\n{B}: Flipped center signs, and $\\sqrt{12}$ uses the constant before completing the square.\n{C}: $25$ is $r^2$. The radius is its square root.\nTip: The signs in $(x - h)^2$ are opposite the center's coordinates: $(x - 3)$ means $x = 3$, and $(y + 2)$ means $y = -2$.",
    },
    {
      key: "m28", topic: "Geometry", skill: "Area", category: IES, qtype: FIG, difficulty: "hard", figure: "math/diag-composite.svg",
      question: "The figure shows a window made of a rectangle with a semicircle on top. The rectangle is 10 feet wide and 6 feet tall, and the semicircle's diameter is the top side of the rectangle. What is the total area of the window, in square feet?",
      choices: ["$60 + 5\\pi$", "$60 + 25\\pi$", "$60 + 50\\pi$", "$60 + 12.5\\pi$"], answer: "D",
      explanation: "Split the shape into pieces you know, then add the areas.\n1. Rectangle: $10 \\times 6 = 60$ square feet.\n2. The semicircle's diameter is the $10$-foot top side, so its radius is $5$.\n3. A full circle would be $\\pi r^2 = 25\\pi$; half of it is $12.5\\pi$.\n4. Total: $60 + 12.5\\pi$ square feet.\nAnswer: {D}, $60 + 12.5\\pi$.\nWhy the others are wrong:\n{A}: $5\\pi$ is the length of the curved edge ($\\pi r$), not the area of the semicircle.\n{B}: $25\\pi$ is a whole circle. The window has only half.\n{C}: $50\\pi$ uses the diameter $10$ as the radius: $\\frac{1}{2}\\pi(10)^2$.\nTip: Whenever a circle's size is given as a diameter, halve it before using $\\pi r^2$.",
    },
    {
      key: "m29", topic: "Trigonometry", skill: "Advanced Trigonometry", category: PHM, qtype: CALC, difficulty: "hard",
      question: "If $\\sin\\theta = \\frac{3}{5}$ and $\\frac{\\pi}{2} < \\theta < \\pi$, what is $\\tan\\theta$?",
      choices: ["$-\\frac{4}{3}$", "$-\\frac{3}{4}$", "$\\frac{3}{4}$", "$\\frac{4}{3}$"], answer: "B",
      explanation: "Build a reference triangle from the sine, then use the quadrant to choose the signs.\n1. $\\sin\\theta = \\frac{3}{5}$ means opposite $= 3$ and hypotenuse $= 5$, so the adjacent side is $4$ (a $3$-$4$-$5$ triangle).\n2. $\\frac{\\pi}{2} < \\theta < \\pi$ puts $\\theta$ in Quadrant II, where $x$ is negative and $y$ is positive. So $\\cos\\theta = -\\frac{4}{5}$.\n3. $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$.\nAnswer: {B}, $-\\frac{3}{4}$.\nWhy the others are wrong:\n{A}: $-\\frac{4}{3}$ divides cosine by sine. Tangent is sine over cosine.\n{C}: $\\frac{3}{4}$ has the right size but ignores the quadrant. Tangent is negative in Quadrant II.\n{D}: $\\frac{4}{3}$ flips the fraction and ignores the sign.\nTip: \"All Students Take Calculus\": in Quadrants I, II, III and IV the positive functions are All, Sine, Tangent and Cosine.",
    },
    {
      key: "m30", topic: "Functions", skill: "Inverse Functions", category: PHM, qtype: CALC, difficulty: "hard",
      question: "If $f(x) = \\dfrac{2x + 1}{x - 3}$, which of the following is $f^{-1}(x)$?",
      choices: ["$\\dfrac{x - 3}{2x + 1}$", "$\\dfrac{3x - 1}{x + 2}$", "$\\dfrac{2x - 1}{x + 3}$", "$\\dfrac{3x + 1}{x - 2}$"], answer: "D",
      explanation: "To find an inverse, swap the roles of $x$ and $y$: write $y = f(x)$ and solve for $x$.\n1. Start with $y = \\frac{2x + 1}{x - 3}$ and multiply both sides by $x - 3$: $y(x - 3) = 2x + 1$.\n2. Expand: $xy - 3y = 2x + 1$.\n3. Gather the $x$ terms on one side: $xy - 2x = 3y + 1$, so $x(y - 2) = 3y + 1$.\n4. Divide: $x = \\frac{3y + 1}{y - 2}$. Rename the variable: $f^{-1}(x) = \\frac{3x + 1}{x - 2}$.\n5. Check: $f(4) = \\frac{9}{1} = 9$, and $f^{-1}(9) = \\frac{28}{7} = 4$. It undoes $f$.\nAnswer: {D}, $\\frac{3x + 1}{x - 2}$.\nWhy the others are wrong:\n{A}: $\\frac{x - 3}{2x + 1}$ is $\\frac{1}{f(x)}$, the reciprocal. An inverse undoes a function; it doesn't flip it.\n{B}: $\\frac{3x - 1}{x + 2}$ has sign errors. It sends $9$ to $\\frac{26}{11}$, not back to $4$.\n{C}: $\\frac{2x - 1}{x + 3}$ just flips the signs in $f$. It sends $9$ to $\\frac{17}{12}$, not $4$.\nTip: You can test any inverse choice with one number: pick $x$, compute $f(x)$, and see which choice sends it back to $x$.",
    },
  ],
};
