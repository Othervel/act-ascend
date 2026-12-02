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
      explanation: "$0.375 = \\frac{375}{1000}$, and dividing the top and bottom by $125$ gives $\\frac{3}{8}$. Check: $3 \\div 8 = 0.375$. $\\frac{37}{100} = 0.37$ is close but not equal.",
    },
    {
      key: "m02", topic: "Algebra", skill: "Linear Equations", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What value of $x$ satisfies $5x - 3 = 2x + 12$?",
      choices: ["$3$", "$5$", "$7$", "$15$"], answer: "B",
      explanation: "Subtract $2x$ from both sides: $3x - 3 = 12$. Add $3$: $3x = 15$. Divide by $3$: $x = 5$. Choosing $15$ forgets the last step of dividing by $3$.",
    },
    {
      key: "m03", topic: "Algebra", skill: "Coordinate Plane", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/diag-line.svg",
      question: "The line shown in the standard $(x, y)$ coordinate plane passes through the two marked points. Which equation describes the line?",
      choices: ["$y = 2x - 2$", "$y = -2x + 2$", "$y = \\frac{1}{2}x - 2$", "$y = 2x + 4$"], answer: "A",
      explanation: "The line crosses the $y$-axis at $(0, -2)$, so the $y$-intercept is $-2$. From $(0,-2)$ to $(3, 4)$ the line rises $6$ while running $3$, so the slope is $\\frac{6}{3} = 2$. That gives $y = 2x - 2$. The slope $\\frac{1}{2}$ comes from dividing run by rise instead of rise by run.",
    },
    {
      key: "m04", topic: "Number and Quantity", skill: "Percentages", category: IES, qtype: WORD, difficulty: "easy",
      question: "A jacket that normally costs \\$80 is on sale for 25% off. A sales tax of 8% is then added to the sale price. What is the total cost of the jacket?",
      choices: ["\\$53.60", "\\$64.80", "\\$66.40", "\\$86.40"], answer: "B",
      explanation: "The sale price is $80 \\times 0.75 = 60$ dollars. Adding 8% tax: $60 \\times 1.08 = 64.80$ dollars. \\$66.40 comes from adding the percents first ($80 \\times 0.83$), which applies the tax to the wrong price.",
    },
    {
      key: "m05", topic: "Number and Quantity", skill: "Ratios", category: IES, qtype: WORD, difficulty: "easy",
      question: "In a class of 32 students, the ratio of boys to girls is $3:5$. How many girls are in the class?",
      choices: ["$12$", "$15$", "$20$", "$24$"], answer: "C",
      explanation: "The ratio has $3 + 5 = 8$ parts, so each part is $32 \\div 8 = 4$ students. Girls make up $5$ parts: $5 \\times 4 = 20$. The answer $12$ is the number of boys.",
    },
    {
      key: "m06", topic: "Functions", skill: "Evaluating Functions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "If $f(x) = 2x^2 - 3x + 1$, what is the value of $f(-2)$?",
      choices: ["$-1$", "$3$", "$11$", "$15$"], answer: "D",
      explanation: "$f(-2) = 2(-2)^2 - 3(-2) + 1 = 2(4) + 6 + 1 = 15$. A common slip is $-3(-2) = -6$, which gives $3$.",
    },
    {
      key: "m07", topic: "Geometry", skill: "Angles & Lines", category: PHM, qtype: FIG, difficulty: "easy", figure: "math/diag-angles.svg",
      question: "In the figure, line $\\ell$ is parallel to line $m$. What is the value of $x$?",
      choices: ["$25$", "$32.5$", "$50$", "$65$"], answer: "A",
      explanation: "The $115^\\circ$ angle and the $(2x + 15)^\\circ$ angle are on the same side of the transversal and between the parallel lines, so they add to $180^\\circ$: $2x + 15 = 65$, so $x = 25$. Setting the angles equal gives $x = 50$, which would only be right for corresponding or alternate angles.",
    },
    {
      key: "m08", topic: "Statistics and Probability", skill: "Mean & Median", category: IES, qtype: WORD, difficulty: "easy",
      question: "Maya's first four test scores are 82, 90, 75 and 88. What score does she need on her fifth test to have an average (arithmetic mean) of exactly 86 on all five tests?",
      choices: ["$86$", "$88$", "$92$", "$95$"], answer: "D",
      explanation: "An average of $86$ over $5$ tests needs a total of $5 \\times 86 = 430$ points. Her first four add to $82 + 90 + 75 + 88 = 335$. She needs $430 - 335 = 95$.",
    },
    {
      key: "m09", topic: "Statistics and Probability", skill: "Data Interpretation", category: IES, qtype: FIG, difficulty: "easy", figure: "math/diag-bars.svg",
      question: "The bar graph shows how many books each of five students read over the summer. What is the mean number of books read by these students?",
      choices: ["$3$", "$4$", "$4.5$", "$5$"], answer: "D",
      explanation: "The bars show $3, 7, 4, 8$ and $3$ books. The total is $25$, and $25 \\div 5 = 5$. The value $4$ is the median and $3$ is the mode, not the mean.",
    },
    {
      key: "m10", topic: "Algebra", skill: "Systems of Equations", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $2x + y = 11$ and $x - y = 1$, what is the value of $y$?",
      choices: ["$1$", "$3$", "$4$", "$7$"], answer: "B",
      explanation: "Add the two equations to cancel $y$: $3x = 12$, so $x = 4$. Then $4 - y = 1$ gives $y = 3$. The answer $4$ is the value of $x$, not $y$.",
    },
    {
      key: "m11", topic: "Number and Quantity", skill: "Exponents", category: PHM, qtype: CALC, difficulty: "medium",
      question: "For all nonzero $x$, $\\dfrac{(2x^3)^2 \\cdot x^4}{4x^5}$ is equivalent to:",
      choices: ["$x^5$", "$2x^5$", "$x^7$", "$x^{10}$"], answer: "A",
      explanation: "$(2x^3)^2 = 4x^6$. Multiplying by $x^4$ gives $4x^{10}$. Dividing by $4x^5$ gives $x^{10-5} = x^5$. A common slip is writing $(x^3)^2 = x^5$ instead of $x^6$, which leads to $x^4$, not a choice; adding exponents when multiplying and multiplying them when raising a power to a power is the key step.",
    },
    {
      key: "m12", topic: "Algebra", skill: "Factoring", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Which of the following is a factor of $x^2 - x - 12$?",
      choices: ["$x - 4$", "$x - 3$", "$x + 4$", "$x + 6$"], answer: "A",
      explanation: "Find two numbers that multiply to $-12$ and add to $-1$: $-4$ and $3$. So $x^2 - x - 12 = (x - 4)(x + 3)$, and $x - 4$ is a factor. $x + 4$ has the right number with the wrong sign.",
    },
    {
      key: "m13", topic: "Trigonometry", skill: "Right Triangle Trig", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/diag-trig.svg",
      question: "In right triangle $ABC$ shown, $BC = 5$ and $AC = 13$. What is $\\tan A$?",
      choices: ["$\\frac{5}{13}$", "$\\frac{5}{12}$", "$\\frac{12}{13}$", "$\\frac{13}{5}$"], answer: "B",
      explanation: "First find $AB$ with the Pythagorean theorem: $AB = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$. Tangent is opposite over adjacent: $\\tan A = \\frac{BC}{AB} = \\frac{5}{12}$. $\\frac{5}{13}$ is $\\sin A$.",
    },
    {
      key: "m14", topic: "Algebra", skill: "Quadratics", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What are all the solutions to $2x^2 - 8 = 0$?",
      choices: ["$2$ only", "$4$ only", "$-4$ and $4$", "$-2$ and $2$"], answer: "D",
      explanation: "Add $8$ and divide by $2$: $x^2 = 4$. Both $2$ and $-2$ square to $4$, so the solutions are $-2$ and $2$. Stopping at $x^2 = 4$ and reading off $4$ is a common slip.",
    },
    {
      key: "m15", topic: "Algebra", skill: "Linear Models", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A phone plan charges \\$25 per month plus \\$0.10 for each text message. Last month Jordan's bill was \\$41.50. How many text messages did Jordan send?",
      choices: ["$165$", "$250$", "$415$", "$665$"], answer: "A",
      explanation: "The texts cost $41.50 - 25 = 16.50$ dollars. At $0.10$ dollars each, that is $16.50 \\div 0.10 = 165$ texts. $415$ comes from dividing the whole bill by $0.10$ without removing the monthly fee.",
    },
    {
      key: "m16", topic: "Statistics and Probability", skill: "Probability", category: PHM, qtype: WORD, difficulty: "medium",
      question: "A bag holds 4 red, 6 blue and 5 green marbles. Two marbles are drawn at random without replacement. What is the probability that both are red?",
      choices: ["$\\frac{2}{35}$", "$\\frac{1}{15}$", "$\\frac{16}{225}$", "$\\frac{4}{15}$"], answer: "A",
      explanation: "There are $15$ marbles. The first draw is red with probability $\\frac{4}{15}$. Then $3$ red remain out of $14$, so the second is red with probability $\\frac{3}{14}$. Multiply: $\\frac{4}{15} \\cdot \\frac{3}{14} = \\frac{12}{210} = \\frac{2}{35}$. $\\frac{16}{225}$ is the answer if the first marble were put back.",
    },
    {
      key: "m17", topic: "Algebra", skill: "Inequalities", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Which of the following describes all solutions of $|2x - 3| < 7$?",
      choices: ["$-5 < x < 2$", "$-2 < x < 5$", "$x < -2$ or $x > 5$", "$-2 < x < 7$"], answer: "B",
      explanation: "$|2x - 3| < 7$ means $-7 < 2x - 3 < 7$. Add $3$: $-4 < 2x < 10$. Divide by $2$: $-2 < x < 5$. \"Or\" answers are for \"greater than\" absolute value inequalities.",
    },
    {
      key: "m18", topic: "Geometry", skill: "Similar Triangles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/diag-similar.svg",
      question: "In the figure, $\\triangle ABC$ is similar to $\\triangle DEF$, with the side lengths shown. What is the value of $x$?",
      choices: ["$8$", "$12$", "$15$", "$20$"], answer: "C",
      explanation: "Corresponding sides are in the same ratio. $DE$ matches $AB$, so the scale factor is $\\frac{10}{4} = 2.5$. Then $x = 6 \\times 2.5 = 15$. The answer $12$ adds $6$ instead of multiplying by the scale factor.",
    },
    {
      key: "m19", topic: "Functions", skill: "Sequences", category: PHM, qtype: CALC, difficulty: "medium",
      question: "The first three terms of an arithmetic sequence are $7, 11, 15$. What is the 40th term?",
      choices: ["$159$", "$163$", "$167$", "$280$"], answer: "B",
      explanation: "The common difference is $4$. The $n$th term is $7 + (n - 1) \\cdot 4$, so the 40th term is $7 + 39 \\cdot 4 = 163$. Using $40$ instead of $39$ steps gives $167$.",
    },
    {
      key: "m20", topic: "Geometry", skill: "Circles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/diag-arc.svg",
      question: "The circle shown has center $O$ and radius $10$. Central angle $AOB$ measures $72^\\circ$. What is the length of minor arc $AB$?",
      choices: ["$2\\pi$", "$3\\pi$", "$4\\pi$", "$20\\pi$"], answer: "C",
      explanation: "The full circumference is $2\\pi(10) = 20\\pi$. A $72^\\circ$ angle is $\\frac{72}{360} = \\frac{1}{5}$ of the circle, so the arc is $\\frac{20\\pi}{5} = 4\\pi$. $20\\pi$ is the whole circumference.",
    },
    {
      key: "m21", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "What is the value of $\\log_2 32 + \\log_2 \\frac{1}{4}$?",
      choices: ["$-7$", "$-3$", "$3$", "$7$"], answer: "C",
      explanation: "$\\log_2 32 = 5$ because $2^5 = 32$, and $\\log_2 \\frac{1}{4} = -2$ because $2^{-2} = \\frac{1}{4}$. The sum is $5 + (-2) = 3$. You can also combine: $\\log_2 (32 \\cdot \\frac{1}{4}) = \\log_2 8 = 3$.",
    },
    {
      key: "m22", topic: "Number and Quantity", skill: "Complex Numbers", category: PHM, qtype: CALC, difficulty: "medium",
      question: "Given $i = \\sqrt{-1}$, what is the product $(3 + 2i)(1 - i)$?",
      choices: ["$5 - i$", "$5 + i$", "$1 - 5i$", "$3 - 2i$"], answer: "A",
      explanation: "Multiply out: $3 - 3i + 2i - 2i^2$. Since $i^2 = -1$, $-2i^2 = 2$. Combine: $(3 + 2) + (-3i + 2i) = 5 - i$.",
    },
    {
      key: "m23", topic: "Statistics and Probability", skill: "Combinatorics", category: PHM, qtype: WORD, difficulty: "hard",
      question: "A club of 8 members will choose a president, a vice president and a secretary. No member can hold more than one office. In how many different ways can the three offices be filled?",
      choices: ["$24$", "$56$", "$336$", "$512$"], answer: "C",
      explanation: "Order matters because the offices are different: $8$ choices for president, then $7$, then $6$, so $8 \\cdot 7 \\cdot 6 = 336$. $56$ counts unordered groups of $3$, and $512 = 8^3$ lets one person hold several offices.",
    },
    {
      key: "m24", topic: "Functions", skill: "Exponential Growth", category: MOD, qtype: WORD, difficulty: "hard",
      question: "A culture starts with 500 bacteria and doubles every 3 hours. How many bacteria are there after 12 hours?",
      choices: ["$2{,}000$", "$4{,}000$", "$8{,}000$", "$16{,}000$"], answer: "C",
      explanation: "In $12$ hours the culture doubles $12 \\div 3 = 4$ times: $500 \\cdot 2^4 = 500 \\cdot 16 = 8{,}000$. $2{,}000$ multiplies by $4$ (the number of doublings) instead of doubling $4$ times.",
    },
    {
      key: "m25", topic: "Algebra", skill: "Rational Equations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "What is the solution to $\\dfrac{3}{x - 2} = \\dfrac{x}{x - 2} + 1$?",
      choices: ["$\\frac{1}{2}$", "$2$", "$\\frac{5}{2}$", "No solution"], answer: "C",
      explanation: "Multiply every term by $x - 2$: $3 = x + (x - 2)$, so $3 = 2x - 2$ and $x = \\frac{5}{2}$. This doesn't make a denominator zero, so it works. $x = 2$ would divide by zero, so it can never be a solution.",
    },
    {
      key: "m26", topic: "Functions", skill: "Quadratic Graphs", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/diag-parabola.svg",
      question: "The graph of a parabola is shown in the standard $(x, y)$ coordinate plane. Its vertex is $(2, -1)$ and it passes through $(0, 3)$. Which equation does it represent?",
      choices: ["$y = x^2 + 4x + 3$", "$y = x^2 - 4x + 5$", "$y = -x^2 + 4x - 5$", "$y = x^2 - 4x + 3$"], answer: "D",
      explanation: "Vertex form is $y = a(x - 2)^2 - 1$. Using $(0, 3)$: $3 = 4a - 1$, so $a = 1$. Expanding $y = (x - 2)^2 - 1$ gives $y = x^2 - 4x + 3$. Check: its zeros are $x = 1$ and $x = 3$, matching the graph. $x^2 + 4x + 3$ has its vertex at $x = -2$ instead.",
    },
    {
      key: "m27", topic: "Geometry", skill: "Conic Sections", category: PHM, qtype: CALC, difficulty: "hard",
      question: "The circle $x^2 + y^2 - 6x + 4y - 12 = 0$ is graphed in the standard $(x, y)$ coordinate plane. What are its center and radius?",
      choices: ["Center $(-3, 2)$, radius $5$", "Center $(-3, 2)$, radius $\\sqrt{12}$", "Center $(3, -2)$, radius $25$", "Center $(3, -2)$, radius $5$"], answer: "D",
      explanation: "Complete the square: $(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4$, so $(x - 3)^2 + (y + 2)^2 = 25$. The center is $(3, -2)$ and the radius is $\\sqrt{25} = 5$. Radius $25$ forgets the square root; center $(-3, 2)$ flips the signs.",
    },
    {
      key: "m28", topic: "Geometry", skill: "Area", category: IES, qtype: FIG, difficulty: "hard", figure: "math/diag-composite.svg",
      question: "The figure shows a window made of a rectangle with a semicircle on top. The rectangle is 10 feet wide and 6 feet tall, and the semicircle's diameter is the top side of the rectangle. What is the total area of the window, in square feet?",
      choices: ["$60 + 5\\pi$", "$60 + 25\\pi$", "$60 + 50\\pi$", "$60 + 12.5\\pi$"], answer: "D",
      explanation: "The rectangle is $10 \\times 6 = 60$. The semicircle has radius $5$, so its area is $\\frac{1}{2}\\pi(5)^2 = 12.5\\pi$. Total: $60 + 12.5\\pi$. $25\\pi$ is a whole circle, and $50\\pi$ uses the diameter as the radius.",
    },
    {
      key: "m29", topic: "Trigonometry", skill: "Advanced Trigonometry", category: PHM, qtype: CALC, difficulty: "hard",
      question: "If $\\sin\\theta = \\frac{3}{5}$ and $\\frac{\\pi}{2} < \\theta < \\pi$, what is $\\tan\\theta$?",
      choices: ["$-\\frac{4}{3}$", "$-\\frac{3}{4}$", "$\\frac{3}{4}$", "$\\frac{4}{3}$"], answer: "B",
      explanation: "From $\\sin\\theta = \\frac{3}{5}$, the reference triangle is $3$-$4$-$5$, so $|\\cos\\theta| = \\frac{4}{5}$. In Quadrant II cosine is negative, so $\\cos\\theta = -\\frac{4}{5}$ and $\\tan\\theta = \\frac{3/5}{-4/5} = -\\frac{3}{4}$. Forgetting the quadrant gives $\\frac{3}{4}$.",
    },
    {
      key: "m30", topic: "Functions", skill: "Inverse Functions", category: PHM, qtype: CALC, difficulty: "hard",
      question: "If $f(x) = \\dfrac{2x + 1}{x - 3}$, which of the following is $f^{-1}(x)$?",
      choices: ["$\\dfrac{x - 3}{2x + 1}$", "$\\dfrac{3x - 1}{x + 2}$", "$\\dfrac{2x - 1}{x + 3}$", "$\\dfrac{3x + 1}{x - 2}$"], answer: "D",
      explanation: "Write $y = \\frac{2x + 1}{x - 3}$ and solve for $x$: $y(x - 3) = 2x + 1$, so $xy - 3y = 2x + 1$, then $x(y - 2) = 3y + 1$ and $x = \\frac{3y + 1}{y - 2}$. Swapping letters: $f^{-1}(x) = \\frac{3x + 1}{x - 2}$. Check: $f(4) = 9$ and $\\frac{3(9) + 1}{9 - 2} = 4$. The reciprocal $\\frac{x - 3}{2x + 1}$ is a common mix-up.",
    },
  ],
};
