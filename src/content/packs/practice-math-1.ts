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
      explanation: "Do the exponent first: $2^2 = 4$. Then multiply and divide: $4 \\times 4 = 16$ and $6 \\div 3 = 2$. Finally add and subtract: $3 + 16 - 2 = 17$. Working straight left to right gives $(3 + 4) \\times 4 - 2 = 26$, which ignores the order of operations.",
    },
    {
      key: "pm02", topic: "Algebra", skill: "Linear Equations", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What value of $x$ satisfies $7(x - 2) = 3x + 10$?",
      choices: ["$3$", "$6$", "$8$", "$24$"], answer: "B",
      explanation: "Distribute: $7x - 14 = 3x + 10$. Subtract $3x$ and add $14$: $4x = 24$, so $x = 6$. If you only multiply the $x$ by 7 and write $7x - 2$, you get $x = 3$. Stopping at $4x = 24$ gives $24$.",
    },
    {
      key: "pm03", topic: "Number and Quantity", skill: "Fractions & Decimals", category: IES, qtype: WORD, difficulty: "easy",
      question: "A recipe uses $\\frac{2}{3}$ cup of sugar per batch. How many cups of sugar are needed for $4\\frac{1}{2}$ batches?",
      choices: ["$2\\frac{1}{4}$", "$2\\frac{2}{3}$", "$3$", "$6\\frac{3}{4}$"], answer: "C",
      explanation: "Multiply the amount per batch by the number of batches: $\\frac{2}{3} \\times \\frac{9}{2} = \\frac{18}{6} = 3$ cups. Dividing instead ($4\\frac{1}{2} \\div \\frac{2}{3}$) gives $6\\frac{3}{4}$.",
    },
    {
      key: "pm04", topic: "Geometry", skill: "Perimeter", category: IES, qtype: FIG, difficulty: "easy", figure: "math/pm-lshape.svg",
      question: "In the figure, every angle is a right angle, and four side lengths are given in meters. What is the perimeter of the figure, in meters?",
      choices: ["$29$", "$32$", "$34$", "$36$"], answer: "D",
      explanation: "The two unlabeled sides are $10 - 6 = 4$ (horizontal) and $8 - 5 = 3$ (vertical). The perimeter is $10 + 5 + 4 + 3 + 6 + 8 = 36$. A shortcut: the missing pieces fill in the corners exactly, so the perimeter matches a $10 \\times 8$ rectangle, $2(10 + 8) = 36$. Adding only the labeled sides gives $29$.",
    },
    {
      key: "pm05", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "easy",
      question: "The population of a town grew from 12,000 to 15,000. By what percent did the population increase?",
      choices: ["$25\\%$", "$30\\%$", "$75\\%$", "$125\\%$"], answer: "A",
      explanation: "Percent increase is the change divided by the original amount: $\\frac{15{,}000 - 12{,}000}{12{,}000} = \\frac{3{,}000}{12{,}000} = 0.25 = 25\\%$. The answer $125\\%$ is the new population as a percent of the old one, not the increase.",
    },
    {
      key: "pm06", topic: "Algebra", skill: "Slope", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the slope of the line through the points $(-3, 5)$ and $(1, -3)$ in the standard $(x, y)$ coordinate plane?",
      choices: ["$-4$", "$-2$", "$-\\frac{1}{2}$", "$2$"], answer: "B",
      explanation: "Slope is rise over run: $\\frac{-3 - 5}{1 - (-3)} = \\frac{-8}{4} = -2$. Flipping the fraction (run over rise) gives $-\\frac{1}{2}$, and losing the sign gives $2$.",
    },
    {
      key: "pm07", topic: "Statistics and Probability", skill: "Data Interpretation", category: IES, qtype: FIG, difficulty: "easy", figure: "math/pm-pie.svg",
      question: "The circle graph shows the favorite subjects of 200 students. How many more students chose Math than chose History?",
      choices: ["$15$", "$20$", "$30$", "$45$"], answer: "C",
      explanation: "Math is $30\\%$ and History is $15\\%$, a difference of $15\\%$. Then $15\\%$ of $200$ is $0.15 \\times 200 = 30$ students. The answer $15$ is the difference in percent, not in students.",
    },
    {
      key: "pm08", topic: "Algebra", skill: "Simplifying Expressions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which of the following is equivalent to $3(2x - 4) - 2(x - 5)$?",
      choices: ["$4x - 22$", "$4x - 17$", "$4x - 7$", "$4x - 2$"], answer: "D",
      explanation: "Distribute both parts: $6x - 12 - 2x + 10$. Combine like terms: $4x - 2$. The trap is $-2 \\cdot (-5)$: it is $+10$, not $-10$. Getting the sign wrong gives $4x - 22$.",
    },
    {
      key: "pm09", topic: "Geometry", skill: "Triangles", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/pm-tri-angles.svg",
      question: "In the triangle shown, two angles measure $48^\\circ$ and $67^\\circ$. What is the value of $x$?",
      choices: ["$65$", "$75$", "$113$", "$115$"], answer: "A",
      explanation: "The angles of a triangle add to $180^\\circ$, so $x = 180 - 48 - 67 = 65$. The answer $115$ is the sum of the two given angles, which is the exterior angle at the top, not the interior one.",
    },
    {
      key: "pm10", topic: "Statistics and Probability", skill: "Mean & Median", category: IES, qtype: CALC, difficulty: "easy",
      question: "What is the median of the data set $7, 3, 9, 4, 12, 5$?",
      choices: ["$5$", "$6$", "$6.\\overline{6}$", "$7$"], answer: "B",
      explanation: "Put the numbers in order: $3, 4, 5, 7, 9, 12$. With six numbers, the median is the mean of the middle two: $\\frac{5 + 7}{2} = 6$. The value $6.\\overline{6}$ is the mean ($40 \\div 6$), not the median.",
    },
    {
      key: "pm11", topic: "Number and Quantity", skill: "Rates", category: IES, qtype: WORD, difficulty: "easy",
      question: "A car travels 168 miles on 6 gallons of gas. At the same rate, how many miles can it travel on 10 gallons?",
      choices: ["$174$", "$252$", "$280$", "$1{,}008$"], answer: "C",
      explanation: "The car gets $168 \\div 6 = 28$ miles per gallon, so 10 gallons take it $28 \\times 10 = 280$ miles. Multiplying $168$ by $6$ gives $1{,}008$, which uses the rate upside down.",
    },
    {
      key: "pm12", topic: "Functions", skill: "Composition", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $f(x) = x^2 - 4x$ and $g(x) = 2x + 1$, what is $f(g(2))$?",
      choices: ["$-7$", "$-3$", "$1$", "$5$"], answer: "D",
      explanation: "Work from the inside out. $g(2) = 2(2) + 1 = 5$. Then $f(5) = 25 - 20 = 5$. Doing them in the other order, $g(f(2)) = g(-4) = -7$, is the most common mistake.",
    },
    {
      key: "pm13", topic: "Statistics and Probability", skill: "Scatterplots & Trends", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/pm-scatter.svg",
      question: "The scatterplot shows hours studied and test scores for 12 students, with a line of best fit. The line passes through $(0, 55)$ and $(8, 95)$. Based on the line, what score would be predicted for a student who studies 7 hours?",
      choices: ["$90$", "$93$", "$95$", "$97$"], answer: "A",
      explanation: "The slope is $\\frac{95 - 55}{8 - 0} = 5$ points per hour, so the line is $y = 5x + 55$. At $x = 7$: $5(7) + 55 = 90$. The predictions come from the line, not from the nearest dot.",
    },
    {
      key: "pm14", topic: "Algebra", skill: "Systems of Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $3x + 2y = 16$ and $x = y + 2$, what is the value of $x + y$?",
      choices: ["$4$", "$6$", "$8$", "$10$"], answer: "B",
      explanation: "Substitute $x = y + 2$: $3(y + 2) + 2y = 16$, so $5y + 6 = 16$ and $y = 2$. Then $x = 4$, and $x + y = 6$. The answer $4$ is just $x$.",
    },
    {
      key: "pm15", topic: "Geometry", skill: "Pythagorean Theorem", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-ladder.svg",
      question: "A 13-foot ladder leans against a vertical wall, with its base 5 feet from the wall, as shown. How high up the wall, $h$, does the ladder reach, in feet?",
      choices: ["$8$", "$10$", "$12$", "$14$"], answer: "C",
      explanation: "The ladder is the hypotenuse of a right triangle: $5^2 + h^2 = 13^2$, so $h^2 = 169 - 25 = 144$ and $h = 12$. Subtracting the lengths ($13 - 5 = 8$) doesn't work for sides of a right triangle.",
    },
    {
      key: "pm16", topic: "Number and Quantity", skill: "Exponents & Radicals", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the value of $8^{\\frac{2}{3}}$?",
      choices: ["$\\frac{1}{4}$", "$2$", "$\\frac{16}{3}$", "$4$"], answer: "D",
      explanation: "A fractional exponent means root, then power: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 2^2 = 4$. Multiplying $8 \\times \\frac{2}{3}$ gives $\\frac{16}{3}$, which treats the exponent as a factor.",
    },
    {
      key: "pm17", topic: "Algebra", skill: "Quadratics", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the sum of the solutions of $x^2 - 5x - 14 = 0$?",
      choices: ["$5$", "$7$", "$9$", "$14$"], answer: "A",
      explanation: "Factor: $(x - 7)(x + 2) = 0$, so $x = 7$ or $x = -2$. Their sum is $7 + (-2) = 5$. (For $x^2 + bx + c = 0$, the solutions always add to $-b$.) The answer $9$ forgets that one solution is negative.",
    },
    {
      key: "pm18", topic: "Statistics and Probability", skill: "Probability", category: PHM, qtype: WORD, difficulty: "medium",
      question: "Two fair six-sided dice are rolled. What is the probability that the sum of the numbers rolled is 8?",
      choices: ["$\\frac{1}{9}$", "$\\frac{5}{36}$", "$\\frac{1}{6}$", "$\\frac{2}{9}$"], answer: "B",
      explanation: "There are $6 \\times 6 = 36$ equally likely outcomes. The sums of 8 are $(2,6), (3,5), (4,4), (5,3), (6,2)$: 5 outcomes. The probability is $\\frac{5}{36}$. Remember that $(3,5)$ and $(5,3)$ are different rolls. Missing one of the five gives $\\frac{4}{36} = \\frac{1}{9}$.",
    },
    {
      key: "pm19", topic: "Geometry", skill: "Volume", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-cylinder.svg",
      question: "The right circular cylinder shown has a radius of 3 inches and a height of 10 inches. What is its volume, in cubic inches?",
      choices: ["$30\\pi$", "$60\\pi$", "$90\\pi$", "$300\\pi$"], answer: "C",
      explanation: "The volume of a cylinder is $\\pi r^2 h = \\pi (3^2)(10) = 90\\pi$. Using $2\\pi r h$ gives $60\\pi$, which is the curved surface area, not the volume.",
    },
    {
      key: "pm20", topic: "Algebra", skill: "Linear Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A tree is 4 feet tall when it is planted and grows 1.5 feet per year. Which equation gives the tree's height $h$, in feet, $t$ years after planting?",
      choices: ["$h = 4t + 1.5$", "$h = 5.5t$", "$h = 4 - 1.5t$", "$h = 1.5t + 4$"], answer: "D",
      explanation: "The starting height (4 feet) is the constant, and the growth rate (1.5 feet per year) multiplies $t$: $h = 1.5t + 4$. Switching the two numbers would mean the tree grows 4 feet per year.",
    },
    {
      key: "pm21", topic: "Functions", skill: "Reading Graphs", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/pm-graph.svg",
      question: "The graph of $y = f(x)$ is shown, made of straight segments joining the marked points. What is the value of $f(-2) + f(3)$?",
      choices: ["$2$", "$3$", "$4$", "$5$"], answer: "A",
      explanation: "From the graph, $f(-2) = 3$. For $f(3)$, the segment from $(2, 1)$ to $(4, -3)$ drops 2 for each 1 to the right, so $f(3) = 1 - 2 = -1$. The sum is $3 + (-1) = 2$.",
    },
    {
      key: "pm22", topic: "Algebra", skill: "Inequalities", category: MOD, qtype: WORD, difficulty: "medium",
      question: "Sam has \\$60 saved and adds \\$15 each week. What is the least number of weeks until Sam has more than \\$200?",
      choices: ["$9$", "$10$", "$13$", "$14$"], answer: "B",
      explanation: "Solve $60 + 15w > 200$: $15w > 140$, so $w > 9.\\overline{3}$. The number of weeks must be a whole number, so the least is $10$. After 9 weeks Sam has only \\$195. Ignoring the \\$60 starting amount gives $14$.",
    },
    {
      key: "pm23", topic: "Number and Quantity", skill: "Exponents & Radicals", category: PHM, qtype: CALC, difficulty: "easy",
      question: "Which of the following is equal to $\\sqrt{72}$?",
      choices: ["$2\\sqrt{6}$", "$3\\sqrt{2}$", "$6\\sqrt{2}$", "$8\\sqrt{3}$"], answer: "C",
      explanation: "Find the largest perfect square factor: $72 = 36 \\times 2$, so $\\sqrt{72} = \\sqrt{36}\\sqrt{2} = 6\\sqrt{2}$. Check: $(6\\sqrt{2})^2 = 36 \\times 2 = 72$.",
    },
    {
      key: "pm24", topic: "Geometry", skill: "Distance & Midpoint", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/pm-segment.svg",
      question: "Points $A(-3, 4)$ and $B(5, -2)$ are shown in the standard $(x, y)$ coordinate plane. What is the length of $\\overline{AB}$?",
      choices: ["$7$", "$8$", "$9$", "$10$"], answer: "D",
      explanation: "The horizontal change is $5 - (-3) = 8$ and the vertical change is $-2 - 4 = -6$. By the distance formula, $AB = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$. The answer $8$ is only the horizontal distance.",
    },
    {
      key: "pm25", topic: "Trigonometry", skill: "Right Triangle Trig", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-elevation.svg",
      question: "From a point on level ground 40 feet from the base of a tree, the angle of elevation to the top of the tree is $35^\\circ$, as shown. Which expression gives the height $h$ of the tree, in feet?",
      choices: ["$40\\tan 35^\\circ$", "$40\\sin 35^\\circ$", "$40\\cos 35^\\circ$", "$\\dfrac{40}{\\tan 35^\\circ}$"], answer: "A",
      explanation: "The height is opposite the $35^\\circ$ angle, and the 40 feet is adjacent to it. Tangent relates them: $\\tan 35^\\circ = \\frac{h}{40}$, so $h = 40\\tan 35^\\circ$. Sine and cosine would need the hypotenuse (the line of sight), which isn't given.",
    },
    {
      key: "pm26", topic: "Functions", skill: "Domain & Range", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the domain of $f(x) = \\dfrac{\\sqrt{x - 3}}{x - 5}$?",
      choices: ["$x > 3$", "$x \\ge 3$ and $x \\ne 5$", "$x \\ne 5$", "All real numbers"], answer: "B",
      explanation: "Two rules apply. The square root needs $x - 3 \\ge 0$, so $x \\ge 3$. The denominator can't be zero, so $x \\ne 5$. Together: $x \\ge 3$ and $x \\ne 5$. Note $x = 3$ is allowed because $\\sqrt{0} = 0$.",
    },
    {
      key: "pm27", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "medium",
      question: "A store raises the price of a jacket by 20%. A month later, it lowers the new price by 20%. Compared with the original price, the final price is:",
      choices: ["4% higher", "the same", "20% lower", "4% lower"], answer: "D",
      explanation: "Try an original price of \\$100. After a 20% increase it is \\$120. A 20% decrease takes off 20% of \\$120, which is \\$24, leaving \\$96. That is 4% below the original. The two changes don't cancel because the second 20% is taken from a larger number.",
    },
    {
      key: "pm28", topic: "Statistics and Probability", skill: "Spread & Box Plots", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-box.svg",
      question: "The box plot summarizes the ages of the members of a hiking club. What is the interquartile range of the ages?",
      choices: ["$6$", "$11$", "$12$", "$29$"], answer: "C",
      explanation: "The interquartile range is the third quartile minus the first quartile, the width of the box: $30 - 18 = 12$. The range (max minus min) is $41 - 12 = 29$. The answer $6$ is the distance from the first quartile to the median.",
    },
    {
      key: "pm29", topic: "Functions", skill: "Sequences", category: PHM, qtype: CALC, difficulty: "medium",
      question: "The first three terms of a geometric sequence are $3, 6, 12$. What is the 8th term?",
      choices: ["$384$", "$768$", "$1{,}536$", "$6{,}561$"], answer: "A",
      explanation: "Each term is double the one before, so the $n$th term is $3 \\cdot 2^{n-1}$. The 8th term is $3 \\cdot 2^7 = 3 \\cdot 128 = 384$. Using $2^8$ instead of $2^7$ gives $768$.",
    },
    {
      key: "pm30", topic: "Geometry", skill: "Circles & Polygons", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/pm-inscribed.svg",
      question: "A square is inscribed in a circle with center $O$ and radius 5, as shown. What is the area of the square?",
      choices: ["$25$", "$50$", "$100$", "$25\\pi$"], answer: "B",
      explanation: "The square's diagonal is a diameter of the circle: $2 \\times 5 = 10$. A square with diagonal $d$ has side $\\frac{d}{\\sqrt{2}}$, so its area is $\\frac{d^2}{2} = \\frac{100}{2} = 50$. Treating the radius as the side gives $25$, and $100$ uses the diameter as the side.",
    },
    {
      key: "pm31", topic: "Algebra", skill: "Rational Expressions", category: PHM, qtype: CALC, difficulty: "hard",
      question: "For all $x$ where the expression is defined, $\\dfrac{x^2 - 9}{x^2 + 5x + 6}$ is equivalent to:",
      choices: ["$\\dfrac{x + 3}{x + 2}$", "$\\dfrac{x - 3}{x + 3}$", "$\\dfrac{x - 3}{x + 2}$", "$\\dfrac{-9}{5x + 6}$"], answer: "C",
      explanation: "Factor the top and bottom: $\\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)}$. Cancel the common factor $(x + 3)$ to get $\\frac{x - 3}{x + 2}$. Canceling the $x^2$ terms directly, as in the last choice, isn't allowed because they are terms being added, not factors.",
    },
    {
      key: "pm32", topic: "Functions", skill: "Exponential Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A car is worth \\$24,000 and loses 15% of its value each year. Which expression gives its value, in dollars, after $t$ years?",
      choices: ["$24{,}000(0.15)^t$", "$24{,}000 - 0.15t$", "$24{,}000(1.15)^t$", "$24{,}000(0.85)^t$"], answer: "D",
      explanation: "Losing 15% each year means keeping 85% of the value, so you multiply by $0.85$ once per year: $24{,}000(0.85)^t$. Multiplying by $0.15$ would keep only 15% each year, and $1.15$ would be growth.",
    },
    {
      key: "pm33", topic: "Trigonometry", skill: "Graphs of Trig Functions", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/pm-sine.svg",
      question: "Which of the following equations could have the graph shown in the standard $(x, y)$ coordinate plane?",
      choices: ["$y = 3\\sin(2x)$", "$y = 2\\sin(3x)$", "$y = 3\\sin\\left(\\frac{x}{2}\\right)$", "$y = 6\\sin(2x)$"], answer: "A",
      explanation: "The graph rises to 3 and falls to $-3$, so the amplitude is 3. One full wave takes $\\pi$, and for $y = a\\sin(bx)$ the period is $\\frac{2\\pi}{b}$, so $b = 2$. That gives $y = 3\\sin(2x)$. The choice $6\\sin(2x)$ would reach 6, and $3\\sin\\left(\\frac{x}{2}\\right)$ would take $4\\pi$ for one wave.",
    },
    {
      key: "pm34", topic: "Number and Quantity", skill: "Complex Numbers", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Given $i = \\sqrt{-1}$, what is the value of $i^{23}$?",
      choices: ["$-1$", "$-i$", "$i$", "$1$"], answer: "B",
      explanation: "Powers of $i$ repeat every 4: $i, -1, -i, 1$. Since $23 = 4 \\cdot 5 + 3$, $i^{23} = i^3 = -i$.",
    },
    {
      key: "pm35", topic: "Algebra", skill: "Mixture Problems", category: MOD, qtype: WORD, difficulty: "hard",
      question: "How many liters of a 20% acid solution must be added to 10 liters of a 50% acid solution to make a 30% acid solution?",
      choices: ["$5$", "$10$", "$20$", "$25$"], answer: "C",
      explanation: "Track the acid. With $x$ liters added: $0.20x + 0.50(10) = 0.30(x + 10)$. So $0.2x + 5 = 0.3x + 3$, which gives $2 = 0.1x$ and $x = 20$. Check: $4 + 5 = 9$ liters of acid in $30$ liters is $30\\%$.",
    },
    {
      key: "pm36", topic: "Geometry", skill: "Area", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-trapezoid.svg",
      question: "The trapezoid shown has parallel sides of 8 and 14 centimeters and a height of 5 centimeters. What is its area, in square centimeters?",
      choices: ["$22$", "$40$", "$44$", "$55$"], answer: "D",
      explanation: "The area of a trapezoid is the average of the parallel sides times the height: $\\frac{8 + 14}{2} \\times 5 = 11 \\times 5 = 55$. Using only the shorter base gives $8 \\times 5 = 40$, and $22$ is just the sum of the bases.",
    },
    {
      key: "pm37", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What value of $x$ satisfies $\\log_3 (x + 1) = 4$?",
      choices: ["$11$", "$63$", "$80$", "$81$"], answer: "C",
      explanation: "Rewrite the log as an exponent: $x + 1 = 3^4 = 81$, so $x = 80$. The answer $81$ forgets to subtract 1, and $11$ comes from $3 \\cdot 4 - 1$.",
    },
    {
      key: "pm38", topic: "Statistics and Probability", skill: "Sets & Venn Diagrams", category: IES, qtype: FIG, difficulty: "easy", figure: "math/pm-venn.svg",
      question: "The Venn diagram shows how many of 40 students play soccer, basketball, both or neither. How many students play basketball?",
      choices: ["$10$", "$17$", "$22$", "$32$"], answer: "B",
      explanation: "Everyone inside the basketball circle plays basketball: the 10 who play only basketball plus the 7 who play both, for $17$. The answer $10$ leaves out the students who play both sports.",
    },
    {
      key: "pm39", topic: "Algebra", skill: "Rate Problems", category: MOD, qtype: WORD, difficulty: "hard",
      question: "Pipe A can fill a tank in 6 hours, and pipe B can fill the same tank in 3 hours. Working together, how many hours do the two pipes take to fill the tank?",
      choices: ["$2$", "$3$", "$4.5$", "$9$"], answer: "A",
      explanation: "Add the rates: pipe A fills $\\frac{1}{6}$ of the tank per hour and pipe B fills $\\frac{1}{3}$. Together they fill $\\frac{1}{6} + \\frac{2}{6} = \\frac{1}{2}$ per hour, so the job takes $2$ hours. Averaging the times gives $4.5$, but two pipes must be faster than either one alone.",
    },
    {
      key: "pm40", topic: "Geometry", skill: "Similar Triangles", category: IES, qtype: FIG, difficulty: "medium", figure: "math/pm-shadow.svg",
      question: "At the same time of day, a 6-foot-tall person casts a 4-foot shadow and a tree casts an 18-foot shadow, as shown. What is the height $h$ of the tree, in feet?",
      choices: ["$12$", "$24$", "$27$", "$30$"], answer: "C",
      explanation: "The sun's rays make similar triangles, so height and shadow have the same ratio: $\\frac{6}{4} = \\frac{h}{18}$. Then $h = 18 \\times 1.5 = 27$. Flipping the ratio gives $12$.",
    },
    {
      key: "pm41", topic: "Functions", skill: "Transformations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "The graph of $y = f(x)$ is shifted 3 units to the left and 2 units down. Which equation describes the new graph?",
      choices: ["$y = f(x - 3) - 2$", "$y = f(x + 3) + 2$", "$y = f(x - 2) + 3$", "$y = f(x + 3) - 2$"], answer: "D",
      explanation: "A shift left by 3 replaces $x$ with $x + 3$ (inside changes act opposite to how they look). A shift down by 2 subtracts 2 outside. So $y = f(x + 3) - 2$. Writing $f(x - 3)$ would shift right.",
    },
    {
      key: "pm42", topic: "Statistics and Probability", skill: "Spread & Box Plots", category: IES, qtype: CALC, difficulty: "medium",
      question: "Each data set below has a mean of 5. Which data set has the largest standard deviation?",
      choices: ["$5, 5, 5, 5$", "$4, 5, 5, 6$", "$3, 5, 5, 7$", "$1, 5, 5, 9$"], answer: "D",
      explanation: "Standard deviation measures how far the values typically are from the mean. In $1, 5, 5, 9$ the outer values are 4 away from the mean, farther than in any other set. The set $5, 5, 5, 5$ has a standard deviation of 0.",
    },
    {
      key: "pm43", topic: "Statistics and Probability", skill: "Conditional Probability", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/pm-table.svg",
      question: "The table shows how 120 students answered a survey question. If one 11th grader is chosen at random, what is the probability that the student answered Yes?",
      choices: ["$\\frac{7}{20}$", "$\\frac{7}{12}$", "$\\frac{3}{5}$", "$\\frac{7}{10}$"], answer: "D",
      explanation: "Only 11th graders count, so the total is 60. Of them, 42 answered Yes: $\\frac{42}{60} = \\frac{7}{10}$. Dividing by all 120 students gives $\\frac{7}{20}$, and dividing by all 70 Yes answers gives $\\frac{3}{5}$.",
    },
    {
      key: "pm44", topic: "Trigonometry", skill: "Trig Identities", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $\\cos\\theta = 0.6$ and $0^\\circ < \\theta < 90^\\circ$, what is the value of $\\sin(90^\\circ - \\theta)$?",
      choices: ["$0.6$", "$0.8$", "$1.25$", "$1.\\overline{6}$"], answer: "A",
      explanation: "Sine of an angle equals cosine of its complement: $\\sin(90^\\circ - \\theta) = \\cos\\theta = 0.6$. The answer $0.8$ is $\\sin\\theta$ itself.",
    },
    {
      key: "pm45", topic: "Functions", skill: "Exponential Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "Nadia deposits \\$2,000 in an account that earns 5% interest compounded once a year. If she makes no other deposits or withdrawals, how much is in the account after 3 years?",
      choices: ["\\$2,300.00", "\\$2,315.25", "\\$2,431.01", "\\$2,500.00"], answer: "B",
      explanation: "Each year the balance is multiplied by $1.05$: $2{,}000(1.05)^3 = 2{,}000 \\times 1.157625 = 2{,}315.25$ dollars. \\$2,300.00 is simple interest, which ignores interest earned on interest. \\$2,431.01 is four years of growth.",
    },
    {
      key: "pm46", topic: "Functions", skill: "Quadratic Models", category: MOD, qtype: FIG, difficulty: "medium", figure: "math/pm-projectile.svg",
      question: "A ball is thrown straight up. Its height, in feet, after $t$ seconds is $h(t) = -16t^2 + 64t$, as shown in the graph. What is the greatest height the ball reaches, in feet?",
      choices: ["$32$", "$48$", "$64$", "$128$"], answer: "C",
      explanation: "The highest point is the vertex, at $t = -\\frac{64}{2(-16)} = 2$ seconds. Then $h(2) = -16(4) + 64(2) = -64 + 128 = 64$ feet, which matches the top of the graph.",
    },
    {
      key: "pm47", topic: "Algebra", skill: "Literal Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "The formula $A = P(1 + rt)$ gives the amount $A$ in an account earning simple interest. Which equation is solved for $r$?",
      choices: ["$r = \\dfrac{A - P}{Pt}$", "$r = \\left(\\dfrac{A}{P} - 1\\right)t$", "$r = \\dfrac{A}{Pt} - 1$", "$r = \\dfrac{A - 1}{Pt}$"], answer: "A",
      explanation: "Distribute: $A = P + Prt$. Subtract $P$: $A - P = Prt$. Divide by $Pt$: $r = \\frac{A - P}{Pt}$. In the second choice, $t$ multiplies when it should divide.",
    },
    {
      key: "pm48", topic: "Geometry", skill: "Polygons", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/pm-hexagon.svg",
      question: "The figure shows a regular hexagon. What is the value of $x$?",
      choices: ["$60$", "$72$", "$108$", "$120$"], answer: "D",
      explanation: "The interior angles of a hexagon add to $(6 - 2) \\times 180^\\circ = 720^\\circ$. In a regular hexagon they are all equal, so each is $720 \\div 6 = 120^\\circ$. The answer $60$ is an exterior angle, and $108$ is the interior angle of a regular pentagon.",
    },
    {
      key: "pm49", topic: "Algebra", skill: "Nonlinear Systems", category: PHM, qtype: CALC, difficulty: "hard",
      question: "The graphs of $y = x^2$ and $y = 2x + 3$ intersect at two points. What is the sum of the $y$-coordinates of those points?",
      choices: ["$2$", "$8$", "$10$", "$12$"], answer: "C",
      explanation: "Set the equations equal: $x^2 = 2x + 3$, so $x^2 - 2x - 3 = 0$ and $(x - 3)(x + 1) = 0$. The points are $(3, 9)$ and $(-1, 1)$, so the $y$-coordinates add to $10$. The answer $2$ is the sum of the $x$-coordinates.",
    },
    {
      key: "pm50", topic: "Algebra", skill: "Systems of Equations", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A theater sells adult tickets for \\$12 and student tickets for \\$8. One night it sold 150 tickets for a total of \\$1,520. How many adult tickets were sold?",
      choices: ["$70$", "$80$", "$90$", "$110$"], answer: "B",
      explanation: "Let $a$ be adult tickets, so $150 - a$ are student tickets. Then $12a + 8(150 - a) = 1{,}520$, so $4a + 1{,}200 = 1{,}520$ and $a = 80$. Check: $80 \\times 12 + 70 \\times 8 = 960 + 560 = 1{,}520$. The answer $70$ is the number of student tickets.",
    },
  ],
};
