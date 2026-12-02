// 25 more original ACT-style math questions, in the admin Bulk import JSON format (4 choices, like the current ACT).
// `node supabase/seeds/math-set-2.mjs` checks the math renders and writes math-set-2.json to paste into Admin → Bulk import.
// Numeric choices go smallest to largest; wrong choices come from common mistakes.
import { writeFileSync } from "node:fs";
import katex from "katex";

const q = (topic, difficulty, question, choices, correct, explanation) => ({ subject: "math", topic, difficulty, question, choices, correct, explanation });

export const Q = [
  // Algebra
  q("Algebra", "easy", "What value of $x$ satisfies $5x + 4 = 3x - 10$?", ["$-7$", "$-3$", "$3$", "$7$"], "A", "Subtract $3x$ from both sides: $2x + 4 = -10$. Subtract 4: $2x = -14$, so $x = -7$."),
  q("Algebra", "medium", "What value of $x$ satisfies $\\frac{x + 2}{3} = \\frac{x - 4}{2}$?", ["$2$", "$8$", "$14$", "$16$"], "D", "Cross-multiply: $2(x + 2) = 3(x - 4)$, so $2x + 4 = 3x - 12$ and $x = 16$. Check: both sides equal 6."),
  q("Algebra", "medium", "Which of the following is the solution set of $-3x + 5 > 17$?", ["$x > 4$", "$x > -4$", "$x < 4$", "$x < -4$"], "D", "Subtract 5: $-3x > 12$. Dividing by a negative number flips the inequality: $x < -4$. Forgetting to flip gives $x > -4$."),
  q("Algebra", "medium", "A theater sells adult tickets for 12 dollars each and student tickets for 8 dollars each. One night it sold 150 tickets for a total of 1,560 dollars. How many adult tickets were sold?", ["$60$", "$75$", "$90$", "$105$"], "C", "Let $a$ be adult tickets, so $150 - a$ are student tickets. Then $12a + 8(150 - a) = 1560$, so $4a + 1200 = 1560$ and $a = 90$. Check: $90(12) + 60(8) = 1080 + 480 = 1560$."),
  q("Algebra", "hard", "What are the solutions of $2x^2 - 5x - 3 = 0$?", ["$-3$ and $\\frac{1}{2}$", "$-\\frac{1}{2}$ and $3$", "$-1$ and $\\frac{3}{2}$", "$1$ and $-\\frac{3}{2}$"], "B", "Factor: $2x^2 - 5x - 3 = (2x + 1)(x - 3)$. Set each factor to 0: $x = -\\frac{1}{2}$ or $x = 3$."),
  // Functions
  q("Functions", "easy", "If $h(t) = 4 - t^2$, what is the value of $h(3)$?", ["$-5$", "$-2$", "$1$", "$13$"], "A", "$h(3) = 4 - 3^2 = 4 - 9 = -5$. Squaring $-3$ instead of subtracting $3^2$ gives the wrong answer 13, and $4 - 2(3)$ gives $-2$."),
  q("Functions", "medium", "What is the domain of $f(x) = \\sqrt{x - 5}$?", ["$x \\geq -5$", "$x \\geq 0$", "$x \\geq 5$", "All real numbers"], "C", "The expression under a square root cannot be negative, so $x - 5 \\geq 0$, which means $x \\geq 5$."),
  q("Functions", "medium", "The 3rd term of an arithmetic sequence is 11, and the 8th term is 31. What is the 20th term?", ["$75$", "$79$", "$83$", "$91$"], "B", "From the 3rd to the 8th term is 5 steps: $d = \\frac{31 - 11}{5} = 4$. The 1st term is $11 - 2(4) = 3$. The 20th term is $3 + 19(4) = 79$. Using 20 steps instead of 19 gives 83."),
  q("Functions", "hard", "A colony of bacteria doubles in size every 4 hours. If there are 500 bacteria now, how many will there be 24 hours from now?", ["3,000", "8,000", "16,000", "32,000"], "D", "24 hours is $\\frac{24}{4} = 6$ doubling periods, so the colony becomes $500 \\cdot 2^6 = 500 \\cdot 64 = 32{,}000$. Multiplying 500 by 6 gives 3,000, which treats doubling as adding."),
  // Geometry
  q("Geometry", "easy", "Two angles are supplementary. One angle measures $38^\\circ$ more than the other. What is the measure of the larger angle?", ["$52^\\circ$", "$71^\\circ$", "$109^\\circ$", "$128^\\circ$"], "C", "Supplementary angles add to $180^\\circ$: $x + (x + 38) = 180$, so $x = 71$. The larger angle is $71^\\circ + 38^\\circ = 109^\\circ$."),
  q("Geometry", "medium", "What is the distance between the points $(-1, 4)$ and $(5, -4)$ in the standard $(x, y)$ coordinate plane?", ["$4$", "$6$", "$8$", "$10$"], "D", "The horizontal change is 6 and the vertical change is 8. Distance $= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$."),
  q("Geometry", "medium", "A circle has a radius of 9 centimeters. What is the length, in centimeters, of an arc with a central angle of $80^\\circ$?", ["$2\\pi$", "$4\\pi$", "$8\\pi$", "$18\\pi$"], "B", "Arc length is the fraction of the circumference: $\\frac{80}{360} \\cdot 2\\pi(9) = \\frac{2}{9} \\cdot 18\\pi = 4\\pi$. $18\\pi$ is the whole circumference."),
  q("Geometry", "hard", "At the same time of day, a 6-foot-tall person casts a shadow 4 feet long and a tree casts a shadow 26 feet long. How tall, in feet, is the tree?", ["$17\\frac{1}{3}$", "$28$", "$39$", "$52$"], "C", "The triangles are similar, so $\\frac{6}{4} = \\frac{h}{26}$. Then $h = \\frac{6 \\cdot 26}{4} = 39$ feet. Setting up the ratio upside down gives $17\\frac{1}{3}$."),
  q("Geometry", "hard", "A sphere has a volume of $36\\pi$ cubic inches. What is its surface area, in square inches?", ["$9\\pi$", "$12\\pi$", "$27\\pi$", "$36\\pi$"], "D", "$\\frac{4}{3}\\pi r^3 = 36\\pi$ gives $r^3 = 27$, so $r = 3$. Surface area $= 4\\pi r^2 = 4\\pi(9) = 36\\pi$."),
  // Trigonometry
  q("Trigonometry", "easy", "In a right triangle, one acute angle measures $30^\\circ$ and the hypotenuse is 14 units long. How long is the side opposite the $30^\\circ$ angle?", ["$7$", "$7\\sqrt{2}$", "$7\\sqrt{3}$", "$14$"], "A", "In a 30-60-90 triangle, the side opposite $30^\\circ$ is half the hypotenuse: $\\frac{14}{2} = 7$. $7\\sqrt{3}$ is the side opposite $60^\\circ$."),
  q("Trigonometry", "medium", "If $\\tan\\theta = \\frac{5}{12}$ and $0^\\circ < \\theta < 90^\\circ$, what is $\\sin\\theta$?", ["$\\frac{5}{13}$", "$\\frac{5}{12}$", "$\\frac{12}{13}$", "$\\frac{13}{12}$"], "A", "Tangent is opposite over adjacent, so draw legs 5 and 12. The hypotenuse is $\\sqrt{25 + 144} = 13$. So $\\sin\\theta = \\frac{5}{13}$. $\\frac{12}{13}$ is $\\cos\\theta$."),
  q("Trigonometry", "medium", "What is the amplitude of the graph of $y = -3\\cos(2x) + 1$?", ["$-3$", "$1$", "$2$", "$3$"], "D", "Amplitude is the absolute value of the number in front of cosine: $|-3| = 3$. The negative sign only flips the graph, the 2 changes the period, and the $+1$ shifts it up."),
  q("Trigonometry", "hard", "A 20-foot ladder leans against a vertical wall and makes a $65^\\circ$ angle with the level ground. Which expression gives the height, in feet, where the ladder touches the wall?", ["$20\\cos 65^\\circ$", "$20\\sin 65^\\circ$", "$20\\tan 65^\\circ$", "$\\frac{20}{\\sin 65^\\circ}$"], "B", "The ladder is the hypotenuse and the height is opposite the $65^\\circ$ angle. $\\sin 65^\\circ = \\frac{h}{20}$, so $h = 20\\sin 65^\\circ$. $20\\cos 65^\\circ$ is the distance from the wall along the ground."),
  // Statistics and Probability
  q("Statistics and Probability", "easy", "What is the median of the data set 7, 3, 12, 9, 3, 10?", ["$3$", "$7\\frac{1}{3}$", "$8$", "$9$"], "C", "In order: 3, 3, 7, 9, 10, 12. With an even count, the median is the mean of the two middle values: $\\frac{7 + 9}{2} = 8$. 3 is the mode and $7\\frac{1}{3}$ is the mean."),
  q("Statistics and Probability", "medium", "A box holds 5 blue marbles and 3 green marbles. Two marbles are drawn at random without replacement. What is the probability that both are green?", ["$\\frac{3}{28}$", "$\\frac{9}{64}$", "$\\frac{1}{4}$", "$\\frac{3}{8}$"], "A", "First draw: $\\frac{3}{8}$. With one green gone, second draw: $\\frac{2}{7}$. Multiply: $\\frac{3}{8} \\cdot \\frac{2}{7} = \\frac{6}{56} = \\frac{3}{28}$. $\\frac{9}{64}$ assumes the marble is put back."),
  q("Statistics and Probability", "medium", "The 20 students in one class have a mean test score of 75. The 30 students in another class have a mean score of 85. What is the mean score of all 50 students combined?", ["$78$", "$79$", "$80$", "$81$"], "D", "Total points: $20(75) + 30(85) = 1500 + 2550 = 4050$. Mean: $\\frac{4050}{50} = 81$. Averaging 75 and 85 to get 80 ignores that the classes are different sizes."),
  q("Statistics and Probability", "hard", "A game costs 2 dollars to play. A player rolls one fair six-sided die and wins 9 dollars on a roll of 6 and nothing otherwise. What is the expected net gain, in dollars, per game?", ["$-2$", "$-0.5$", "$0.5$", "$1.5$"], "B", "Expected winnings: $\\frac{1}{6} \\cdot 9 = 1.5$ dollars. Subtract the 2-dollar cost: $1.5 - 2 = -0.5$. On average, a player loses 50 cents per game."),
  // Number and Quantity
  q("Number and Quantity", "easy", "What is the value of $\\frac{3}{4} + \\frac{5}{6}$?", ["$\\frac{5}{8}$", "$\\frac{4}{5}$", "$\\frac{19}{12}$", "$\\frac{19}{10}$"], "C", "Use the common denominator 12: $\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}$. Adding tops and bottoms gives $\\frac{8}{10} = \\frac{4}{5}$, which is wrong."),
  q("Number and Quantity", "medium", "Which of the following is equal to $\\sqrt{72} + \\sqrt{50}$?", ["$\\sqrt{122}$", "$11\\sqrt{2}$", "$13\\sqrt{2}$", "$30\\sqrt{2}$"], "B", "Simplify each root: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$ and $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$. Add like terms: $11\\sqrt{2}$. Square roots don't add as $\\sqrt{72 + 50}$."),
  q("Number and Quantity", "hard", "Which of the following is equal to $\\frac{1}{2 - i}$? (Note: $i^2 = -1$)", ["$\\frac{2 + i}{5}$", "$\\frac{2 - i}{5}$", "$\\frac{2 + i}{3}$", "$2 + i$"], "A", "Multiply the top and bottom by the conjugate $2 + i$: $\\frac{2 + i}{(2 - i)(2 + i)} = \\frac{2 + i}{4 - i^2} = \\frac{2 + i}{5}$. Using $i^2 = 1$ by mistake gives a denominator of 3."),
];

const NUM = (s) => { const m = /^\$(-?[\d.]+)(?:\\frac\{(\d+)\}\{(\d+)\})?\$$/.exec(s); return m ? Number(m[1]) + (m[2] ? Number(m[2]) / Number(m[3]) : 0) : null; };
const problems = [];
Q.forEach((x, i) => {
  if (x.choices.length !== 4 || !"ABCD".includes(x.correct)) problems.push(`#${i + 1}: needs 4 choices and A-D`);
  if (new Set(x.choices).size !== 4) problems.push(`#${i + 1}: duplicate choices`);
  const nums = x.choices.map(NUM);
  if (nums.every((n) => n !== null) && nums.some((n, j) => j > 0 && n <= nums[j - 1])) problems.push(`#${i + 1}: numeric choices not ascending`);
  for (const t of [x.question, x.explanation, ...x.choices]) {
    if ((t.match(/\$/g)?.length ?? 0) % 2) problems.push(`#${i + 1}: unmatched $ in ${t}`);
    for (const [, m] of t.matchAll(/\$([^$]+)\$/g)) { try { katex.renderToString(m, { throwOnError: true }); } catch (e) { problems.push(`#${i + 1}: KaTeX ${e.message}`); } }
  }
});
if (Q.length !== 25) problems.push(`expected 25 questions, got ${Q.length}`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(new URL("./math-set-2.json", import.meta.url), "[\n" + Q.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n");
  const tally = (k) => Object.entries(Q.reduce((a, x) => ({ ...a, [x[k]]: (a[x[k]] ?? 0) + 1 }), {})).map(([a, b]) => `${a} ${b}`).join(", ");
  console.log(`wrote math-set-2.json: ${Q.length} questions\nanswers: ${tally("correct")}\ntopics: ${tally("topic")}\ndifficulty: ${tally("difficulty")}`);
}
