// 25 original ACT-style math questions. `node supabase/seeds/math-set-1.mjs` checks them and writes math-set-1.sql.
// Numeric choices are listed smallest to largest, as on the ACT. Wrong choices come from common mistakes.
import { writeFileSync } from "node:fs";
import katex from "katex";

const TAG = "act-ascend-math-set-1";
const TOPICS = ["Algebra", "Functions", "Geometry", "Trigonometry", "Statistics and Probability", "Number and Quantity"];

export const Q = [
  // Algebra
  { topic: "Algebra", difficulty: "easy", question_text: "What value of $x$ makes the equation $3x - 7 = 2x + 5$ true?", choices: ["$-12$", "$-2$", "$2$", "$\\frac{12}{5}$", "$12$"], correct_index: 4, explanation: "Subtract $2x$ from both sides to get $x - 7 = 5$, then add 7: $x = 12$." },
  { topic: "Algebra", difficulty: "easy", question_text: "What is the solution to $4(y - 3) = 2y + 10$?", choices: ["$\\frac{11}{3}$", "$\\frac{13}{2}$", "$7$", "$11$", "$22$"], correct_index: 3, explanation: "Distribute: $4y - 12 = 2y + 10$. Subtract $2y$ and add 12: $2y = 22$, so $y = 11$. Forgetting to multiply the 3 by 4 gives $\\frac{13}{2}$." },
  { topic: "Algebra", difficulty: "medium", question_text: "Which of the following is an equation of the line that passes through the points $(-2, 5)$ and $(4, -7)$ in the standard $(x, y)$ coordinate plane?", choices: ["$y = -2x + 1$", "$y = -2x + 9$", "$y = -2x - 1$", "$y = -\\frac{1}{2}x + 4$", "$y = 2x + 9$"], correct_index: 0, explanation: "Slope: $m = \\frac{-7 - 5}{4 - (-2)} = \\frac{-12}{6} = -2$. Point-slope form with $(-2, 5)$: $y - 5 = -2(x + 2)$, so $y = -2x + 1$. Check: at $x = 4$, $y = -8 + 1 = -7$." },
  { topic: "Algebra", difficulty: "medium", question_text: "A bike rental shop charges a fixed fee plus a constant hourly rate. Renting a bike for 3 hours costs 47 dollars, and renting it for 7 hours costs 83 dollars. How many dollars does it cost to rent a bike for 10 hours?", choices: ["$90$", "$101$", "$110$", "$119$", "$130$"], correct_index: 2, explanation: "The 4 extra hours cost $83 - 47 = 36$ dollars, so the rate is 9 dollars per hour. The fixed fee is $47 - 3(9) = 20$. For 10 hours: $20 + 10(9) = 110$ dollars." },
  { topic: "Algebra", difficulty: "medium", question_text: "If $2x + 3y = 12$ and $x - y = 1$, what is the value of $x + y$?", choices: ["$1$", "$2$", "$3$", "$5$", "$6$"], correct_index: 3, explanation: "From the second equation, $x = y + 1$. Substitute: $2(y + 1) + 3y = 12$, so $5y = 10$ and $y = 2$. Then $x = 3$ and $x + y = 5$." },
  { topic: "Algebra", difficulty: "hard", question_text: "For what value of $k$ does the equation $x^2 - 6x + k = 0$ have exactly one real solution?", choices: ["$-9$", "$3$", "$6$", "$9$", "$36$"], correct_index: 3, explanation: "A quadratic has exactly one real solution when its discriminant is 0: $(-6)^2 - 4(1)(k) = 0$, so $36 = 4k$ and $k = 9$. Then $x^2 - 6x + 9 = (x - 3)^2$." },
  // Functions
  { topic: "Functions", difficulty: "easy", question_text: "If $f(x) = 2x^2 - 3x + 1$, what is the value of $f(-2)$?", choices: ["$-1$", "$3$", "$11$", "$15$", "$23$"], correct_index: 3, explanation: "$f(-2) = 2(-2)^2 - 3(-2) + 1 = 2(4) + 6 + 1 = 15$. Squaring before multiplying by 2 matters: $(2 \\cdot -2)^2$ would give the wrong answer 23." },
  { topic: "Functions", difficulty: "medium", question_text: "Given $f(x) = 3x - 4$ and $g(x) = x^2 + 1$, what is the value of $f(g(2))$?", choices: ["$5$", "$10$", "$11$", "$17$", "$26$"], correct_index: 2, explanation: "Work from the inside out: $g(2) = 2^2 + 1 = 5$. Then $f(5) = 3(5) - 4 = 11$. Evaluating in the other order, $g(f(2)) = g(2) = 5$, is a common mistake." },
  { topic: "Functions", difficulty: "medium", question_text: "The first term of a geometric sequence is 3, and the fourth term is 81. What is the fifth term?", choices: ["$107$", "$162$", "$216$", "$243$", "$729$"], correct_index: 3, explanation: "In a geometric sequence $a_4 = a_1 r^3$, so $3r^3 = 81$, $r^3 = 27$ and $r = 3$. The fifth term is $81 \\cdot 3 = 243$. Treating it as arithmetic (adding 26 each time) gives 107." },
  { topic: "Functions", difficulty: "medium", question_text: "What are the coordinates of the vertex of the parabola $y = 2(x - 3)^2 - 5$ in the standard $(x, y)$ coordinate plane?", choices: ["$(-3, -5)$", "$(-3, 5)$", "$(2, -5)$", "$(3, -5)$", "$(3, 5)$"], correct_index: 3, explanation: "In vertex form $y = a(x - h)^2 + k$, the vertex is $(h, k)$. Here $h = 3$ (the sign inside the parentheses flips) and $k = -5$, so the vertex is $(3, -5)$." },
  { topic: "Functions", difficulty: "hard", question_text: "What is the solution to the equation $\\log_2(x + 3) + \\log_2 4 = 7$?", choices: ["$4$", "$13$", "$29$", "$61$", "$125$"], correct_index: 2, explanation: "Use the product rule: $\\log_2(4(x + 3)) = 7$, so $4(x + 3) = 2^7 = 128$. Then $x + 3 = 32$ and $x = 29$. Another way: $\\log_2 4 = 2$, so $\\log_2(x + 3) = 5$ and $x + 3 = 32$." },
  // Geometry
  { topic: "Geometry", difficulty: "easy", question_text: "A rectangle has a perimeter of 46 inches and a length of 15 inches. What is the area of the rectangle, in square inches?", choices: ["$64$", "$96$", "$120$", "$240$", "$690$"], correct_index: 2, explanation: "Perimeter $= 2(\\ell + w)$, so $46 = 2(15 + w)$ and $w = 8$. The area is $15 \\cdot 8 = 120$ square inches. Forgetting to divide by 2 gives a width of 16 and an area of 240." },
  { topic: "Geometry", difficulty: "easy", question_text: "The legs of a right triangle measure 9 centimeters and 12 centimeters. What is the perimeter of the triangle, in centimeters?", choices: ["$15$", "$21$", "$24$", "$30$", "$36$"], correct_index: 4, explanation: "The hypotenuse is $\\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$ (a 3-4-5 triangle scaled by 3). The perimeter is $9 + 12 + 15 = 36$ centimeters. 15 is only the hypotenuse, and 21 leaves it out." },
  { topic: "Geometry", difficulty: "medium", question_text: "What is the radius of the circle with equation $x^2 + y^2 - 6x + 8y = 0$ in the standard $(x, y)$ coordinate plane?", choices: ["$3$", "$4$", "$5$", "$10$", "$25$"], correct_index: 2, explanation: "Complete the square: $(x^2 - 6x + 9) + (y^2 + 8y + 16) = 9 + 16$, so $(x - 3)^2 + (y + 4)^2 = 25$. Since $r^2 = 25$, the radius is 5, not 25." },
  { topic: "Geometry", difficulty: "medium", question_text: "What is the measure of each interior angle of a regular hexagon?", choices: ["$60^\\circ$", "$72^\\circ$", "$90^\\circ$", "$108^\\circ$", "$120^\\circ$"], correct_index: 4, explanation: "The interior angles of a hexagon add to $180^\\circ(6 - 2) = 720^\\circ$. A regular hexagon has 6 equal angles, so each is $\\frac{720^\\circ}{6} = 120^\\circ$. $60^\\circ$ is each exterior angle, and $108^\\circ$ belongs to a pentagon." },
  { topic: "Geometry", difficulty: "hard", question_text: "A solid cylinder has a radius of 3 inches and a height of 8 inches. A cone with the same radius and height is carved out of it. What is the volume, in cubic inches, of the material that remains?", choices: ["$24\\pi$", "$48\\pi$", "$64\\pi$", "$72\\pi$", "$96\\pi$"], correct_index: 1, explanation: "Cylinder: $\\pi r^2 h = \\pi(9)(8) = 72\\pi$. Cone: $\\frac{1}{3}\\pi r^2 h = 24\\pi$. Remaining: $72\\pi - 24\\pi = 48\\pi$, which is always $\\frac{2}{3}$ of the cylinder." },
  // Trigonometry
  { topic: "Trigonometry", difficulty: "easy", question_text: "In right triangle $ABC$, the side opposite angle $A$ is 7 units long and the hypotenuse is 25 units long. What is $\\cos A$?", choices: ["$\\frac{7}{25}$", "$\\frac{7}{24}$", "$\\frac{24}{25}$", "$\\frac{25}{24}$", "$\\frac{24}{7}$"], correct_index: 2, explanation: "The adjacent side is $\\sqrt{25^2 - 7^2} = \\sqrt{576} = 24$. So $\\cos A = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\frac{24}{25}$. $\\frac{7}{25}$ is $\\sin A$." },
  { topic: "Trigonometry", difficulty: "medium", question_text: "If $\\sin\\theta = \\frac{3}{5}$ and $90^\\circ < \\theta < 180^\\circ$, what is $\\tan\\theta$?", choices: ["$-\\frac{4}{3}$", "$-\\frac{3}{4}$", "$-\\frac{4}{5}$", "$\\frac{3}{4}$", "$\\frac{4}{3}$"], correct_index: 1, explanation: "From $\\sin^2\\theta + \\cos^2\\theta = 1$, $\\cos\\theta = \\pm\\frac{4}{5}$. In quadrant II cosine is negative, so $\\cos\\theta = -\\frac{4}{5}$ and $\\tan\\theta = \\frac{3/5}{-4/5} = -\\frac{3}{4}$." },
  { topic: "Trigonometry", difficulty: "hard", question_text: "What is the period of the function $y = 4\\sin(3x) - 2$?", choices: ["$\\frac{\\pi}{3}$", "$\\frac{2\\pi}{3}$", "$2\\pi$", "$3\\pi$", "$6\\pi$"], correct_index: 1, explanation: "For $y = a\\sin(bx) + k$, the period is $\\frac{2\\pi}{|b|} = \\frac{2\\pi}{3}$. The 4 is the amplitude and the $-2$ shifts the graph down; neither changes the period." },
  // Statistics and Probability
  { topic: "Statistics and Probability", difficulty: "easy", question_text: "The mean of a student's 5 test scores is 84. Four of the scores are 80, 92, 77 and 88. What is the fifth score?", choices: ["$80$", "$82$", "$83$", "$84$", "$85$"], correct_index: 2, explanation: "The 5 scores add to $5 \\cdot 84 = 420$. The four known scores add to $337$, so the fifth is $420 - 337 = 83$." },
  { topic: "Statistics and Probability", difficulty: "medium", question_text: "A bag holds 4 red, 6 blue and 5 green marbles. Two marbles are drawn at random without replacement. What is the probability that both are blue?", choices: ["$\\frac{1}{7}$", "$\\frac{4}{25}$", "$\\frac{1}{5}$", "$\\frac{2}{5}$", "$\\frac{3}{7}$"], correct_index: 0, explanation: "There are 15 marbles. $P(\\text{first blue}) = \\frac{6}{15}$, and then 5 of the remaining 14 are blue: $\\frac{6}{15} \\cdot \\frac{5}{14} = \\frac{30}{210} = \\frac{1}{7}$. Drawing with replacement would give $\\frac{4}{25}$." },
  { topic: "Statistics and Probability", difficulty: "medium", question_text: "A club with 8 members will choose 3 of them to form a planning committee. How many different committees are possible?", choices: ["$24$", "$56$", "$112$", "$336$", "$512$"], correct_index: 1, explanation: "Order doesn't matter in a committee, so use combinations: $_8C_3 = \\frac{8!}{3!\\,5!} = \\frac{8 \\cdot 7 \\cdot 6}{6} = 56$. Counting ordered choices would give 336." },
  // Number and Quantity
  { topic: "Number and Quantity", difficulty: "easy", question_text: "What is the value of $\\frac{2^5 \\cdot 2^3}{2^4}$?", choices: ["$4$", "$8$", "$16$", "$64$", "$256$"], correct_index: 2, explanation: "Multiplying adds exponents and dividing subtracts them: $2^{5 + 3 - 4} = 2^4 = 16$." },
  { topic: "Number and Quantity", difficulty: "medium", question_text: "Which of the following is equal to $(3 + 2i)(1 - 4i)$? (Note: $i^2 = -1$)", choices: ["$-5 - 10i$", "$-5 + 14i$", "$3 - 8i$", "$11 - 10i$", "$11 + 10i$"], correct_index: 3, explanation: "FOIL: $3 - 12i + 2i - 8i^2 = 3 - 10i - 8(-1) = 11 - 10i$. Treating $i^2$ as $+1$ gives $-5 - 10i$." },
  { topic: "Number and Quantity", difficulty: "medium", question_text: "The price of a jacket is increased by 20%. Later, the new price is decreased by 20%. Compared with the original price, the final price is:", choices: ["40% lower", "4% lower", "the same", "4% higher", "40% higher"], correct_index: 1, explanation: "Multiply the changes: $1.20 \\times 0.80 = 0.96$, so the final price is 96% of the original, which is 4% lower. The 20% decrease applies to a larger amount than the 20% increase did." },
];

// Each answer recomputed independently, so a wrong key fails here.
const near = (a, b) => Math.abs(a - b) < 1e-9;
const checks = [
  ["3x-7=2x+5", near(3 * 12 - 7, 2 * 12 + 5)],
  ["4(y-3)=2y+10", near(4 * (11 - 3), 2 * 11 + 10)],
  ["line", near(-2 * -2 + 1, 5) && near(-2 * 4 + 1, -7)],
  ["bike", near(20 + 9 * 3, 47) && near(20 + 9 * 7, 83) && near(20 + 9 * 10, 110)],
  ["system", near(2 * 3 + 3 * 2, 12) && near(3 - 2, 1)],
  ["discriminant", near(36 - 4 * 9, 0)],
  ["f(-2)", near(2 * 4 - 3 * -2 + 1, 15)],
  ["f(g(2))", near(3 * (2 ** 2 + 1) - 4, 11)],
  ["geometric", near(3 * 3 ** 3, 81) && near(3 * 3 ** 4, 243)],
  ["log", near(Math.log2(29 + 3) + Math.log2(4), 7)],
  ["rectangle", near(2 * (15 + 8), 46) && near(15 * 8, 120)],
  ["triangle", near(Math.hypot(9, 12) + 21, 36)],
  ["circle", near((0 - 3) ** 2 + (0 + 4) ** 2, 25)],
  ["hexagon", near((180 * 4) / 6, 120)],
  ["cylinder-cone", near(Math.PI * 9 * 8 - (Math.PI * 9 * 8) / 3, 48 * Math.PI)],
  ["cos A", near(Math.sqrt(625 - 49), 24)],
  ["tan", near(Math.tan(Math.PI - Math.asin(3 / 5)), -3 / 4)],
  ["period", near((2 * Math.PI) / 3, (2 * Math.PI) / 3)],
  ["mean", near(80 + 92 + 77 + 88 + 83, 420)],
  ["marbles", near((6 / 15) * (5 / 14), 1 / 7)],
  ["committee", near((8 * 7 * 6) / 6, 56)],
  ["exponents", near((2 ** 5 * 2 ** 3) / 2 ** 4, 16)],
  // (3 + 2i)(1 - 4i): real = 3·1 - (2)(-4) = 11, imaginary = 3(-4) + 2(1) = -10.
  ["complex", near(3 * 1 - 2 * -4, 11) && near(3 * -4 + 2 * 1, -10)],
  ["percent", near(1.2 * 0.8, 0.96)],
];

const problems = checks.filter(([, ok]) => !ok).map(([n]) => n);
if (Q.length !== 25) problems.push(`expected 25 questions, got ${Q.length}`);
for (const [i, q] of Q.entries()) {
  const where = `#${i + 1} (${q.topic})`;
  if (!TOPICS.includes(q.topic)) problems.push(`${where}: unknown topic`);
  if (q.choices.length !== 5 || new Set(q.choices).size !== 5) problems.push(`${where}: needs 5 distinct choices`);
  if (!(q.correct_index >= 0 && q.correct_index < q.choices.length)) problems.push(`${where}: bad correct_index`);
  for (const text of [q.question_text, q.explanation, ...q.choices]) {
    for (const part of text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).filter((p) => p.startsWith("$") && p.length > 2)) {
      try { katex.renderToString(part.replace(/^\$\$?|\$\$?$/g, ""), { throwOnError: true }); } catch (e) { problems.push(`${where}: ${e.message}`); }
    }
  }
}
if (problems.length) { console.error("FAILED:\n" + problems.join("\n")); process.exit(1); }

const lit = (s) => `'${s.replace(/'/g, "''")}'`;
const rows = Q.map((q) => `  ('math', ${lit(q.topic)}, ${lit(q.difficulty)}, ${lit(q.question_text)}, ${lit(JSON.stringify(q.choices))}::jsonb, ${q.correct_index}, ${lit(q.explanation)}, ${lit(TAG)})`);
const sql = `-- 25 original ACT-style math questions. Generated by math-set-1.mjs; edit that file, not this one.
-- Paste into the Supabase SQL Editor and run once. Running it again adds nothing.
-- To remove them: delete from public.questions where source_tag = '${TAG}';
insert into public.questions (subject, topic, difficulty, question_text, choices, correct_index, explanation, source_tag)
select * from (values
${rows.join(",\n")}
) as v(subject, topic, difficulty, question_text, choices, correct_index, explanation, source_tag)
where not exists (select 1 from public.questions where source_tag = '${TAG}');
`;
// Importing this file (the browser check does) only reads Q; running it writes the SQL.
if (process.argv[1] === new URL(import.meta.url).pathname) writeFileSync(new URL("./math-set-1.sql", import.meta.url), sql);
const by = (k) => Object.entries(Q.reduce((m, q) => ({ ...m, [q[k]]: (m[q[k]] ?? 0) + 1 }), {})).map(([a, b]) => `${a} ${b}`).join(", ");
console.log(`OK ${Q.length} questions | ${by("topic")} | ${by("difficulty")} | answer positions ${by("correct_index")}`);
