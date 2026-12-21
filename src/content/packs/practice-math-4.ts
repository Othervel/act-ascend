import type { Pack } from "./types";

// Original practice questions written for ACT Ascend in the style of the enhanced ACT Math section.
const PHM = "Preparing for Higher Math";
const IES = "Integrating Essential Skills";
const MOD = "Modeling";
const CALC = "Direct Calculation";
const FIG = "Figure Interpretation";
const WORD = "Word Problem";

export const practiceMath4: Pack = {
  id: "practice-math-4",
  title: "Math practice set 4 (trig focus)",
  subject: "math",
  description: "25 questions, 10 on trigonometry, plus matrices, vectors, residuals and other skills the earlier sets skip.",
  questions: [
    {
      key: "m4-01", topic: "Trigonometry", skill: "Radian Measure", category: PHM, qtype: CALC, difficulty: "easy",
      question: "What is the radian measure of an angle that measures $252^\\circ$?",
      choices: ["$\\frac{7}{5}$", "$\\frac{7\\pi}{10}$", "$\\frac{5\\pi}{7}$", "$\\frac{7\\pi}{5}$"], answer: "D",
      explanation: "Degrees and radians measure the same turn, and $180^\\circ = \\pi$ radians.\n1. To go from degrees to radians, multiply by $\\frac{\\pi}{180}$: $252 \\cdot \\frac{\\pi}{180}$.\n2. Simplify $\\frac{252}{180}$ by dividing the top and bottom by $36$: $\\frac{7}{5}$.\n3. The angle is $\\frac{7\\pi}{5}$ radians.\nAnswer: {D}, $\\frac{7\\pi}{5}$.\nWhy the others are wrong:\n{A}: $\\frac{7}{5}$ divides by $180$ but drops the $\\pi$.\n{B}: $\\frac{7\\pi}{10}$ divides by $360$ instead of $180$. A full turn of $360^\\circ$ is $2\\pi$, not $\\pi$.\n{C}: $\\frac{5\\pi}{7}$ has the fraction upside down: $\\frac{180}{252}$ instead of $\\frac{252}{180}$.\nTip: Compare with $180^\\circ$ first. $252^\\circ$ is more than $180^\\circ$, so the answer must be more than $\\pi$. Only one choice is.",
    },
    {
      key: "m4-02", topic: "Statistics and Probability", skill: "Weighted Mean", category: IES, qtype: WORD, difficulty: "easy",
      question: "The 12 people in a morning pottery class have a mean age of 40 years. The 18 people in the evening class have a mean age of 25 years. What is the mean age, in years, of all 30 people?",
      choices: ["$25$", "$31$", "$32.5$", "$34$"], answer: "B",
      explanation: "A mean is a total divided by a count, so rebuild each class's total first.\n1. Morning total: $12 \\times 40 = 480$ years.\n2. Evening total: $18 \\times 25 = 450$ years.\n3. Add the totals and divide by all $30$ people: $\\frac{480 + 450}{30} = \\frac{930}{30} = 31$.\nAnswer: {B}, $31$.\nWhy the others are wrong:\n{A}: $25$ is the mean of the larger class only.\n{C}: $32.5$ averages the two means, $\\frac{40 + 25}{2}$. That works only when the groups are the same size.\n{D}: $34$ switches the group sizes: $\\frac{18 \\times 40 + 12 \\times 25}{30}$.\nTip: A combined mean is pulled toward the bigger group. Here the evening class is bigger, so the answer must be closer to $25$ than to $40$.",
    },
    {
      key: "m4-03", topic: "Functions", skill: "Piecewise Functions", category: PHM, qtype: CALC, difficulty: "easy",
      question: "If $f(x) = \\begin{cases} x + 2 & \\text{if } x < 4 \\\\ x^2 - 6 & \\text{if } x \\ge 4 \\end{cases}$, what is $f(4)$?",
      choices: ["$2$", "$6$", "$10$", "$16$"], answer: "C",
      explanation: "A piecewise function has different rules for different inputs. Pick the rule first, then calculate.\n1. The input is $4$. Is $4 < 4$? No. Is $4 \\ge 4$? Yes, because $\\ge$ includes \"equal to.\"\n2. Use the second rule: $f(4) = 4^2 - 6$.\n3. Calculate: $16 - 6 = 10$.\nAnswer: {C}, $10$.\nWhy the others are wrong:\n{A}: $2$ picks the right rule but works out $4^2$ as $4 \\times 2 = 8$, then $8 - 6 = 2$.\n{B}: $6 = 4 + 2$ uses the first rule, which doesn't include $x = 4$.\n{D}: $16 = 6 + 10$ adds the results of both rules. Only one rule applies to each input.\nTip: At a boundary number, look for the inequality sign with the line under it. That rule owns the boundary.",
    },
    {
      key: "m4-04", topic: "Trigonometry", skill: "Arc Length", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m4-gate-arc.svg",
      question: "The figure shows, from above, a gate 8 feet long that swings open through an angle of $\\frac{3\\pi}{4}$ radians. How many feet does the free end of the gate travel?",
      choices: ["$3\\pi$", "$6\\pi$", "$12\\pi$", "$24\\pi$"], answer: "B",
      explanation: "The free end moves along an arc of a circle. The hinge is the center and the gate is the radius.\n1. When the angle is in radians, arc length is $s = r\\theta$.\n2. Here $r = 8$ and $\\theta = \\frac{3\\pi}{4}$.\n3. Multiply: $s = 8 \\cdot \\frac{3\\pi}{4} = 6\\pi$.\nAnswer: {B}, $6\\pi$.\nWhy the others are wrong:\n{A}: $3\\pi$ cuts the radius to $4$, as if the $8$-foot gate were a diameter.\n{C}: $12\\pi$ uses the diameter, $16$, in place of the radius: $16 \\cdot \\frac{3\\pi}{4}$.\n{D}: $24\\pi$ is the area the gate sweeps, $\\frac{1}{2}r^2\\theta = \\frac{1}{2}(64)\\frac{3\\pi}{4}$. That's in square feet, not feet.\nTip: Arc length uses $r$ once ($r\\theta$). Sector area uses $r$ twice ($\\frac{1}{2}r^2\\theta$). Both need the angle in radians.",
    },
    {
      key: "m4-05", topic: "Trigonometry", skill: "Inverse Trig", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m4-ramp.svg",
      question: "The skateboard ramp shown has a surface 9 feet long and rises 4 feet. Which expression gives the measure of angle $\\theta$?",
      choices: ["$\\sin^{-1}\\left(\\frac{4}{9}\\right)$", "$\\cos^{-1}\\left(\\frac{4}{9}\\right)$", "$\\tan^{-1}\\left(\\frac{4}{9}\\right)$", "$\\dfrac{1}{\\sin\\left(\\frac{4}{9}\\right)}$"], answer: "A",
      explanation: "You know two sides and want an angle, so you need an inverse trig function.\n1. Name the sides from $\\theta$: the $4$-foot rise is opposite $\\theta$, and the $9$-foot surface is the hypotenuse.\n2. Opposite and hypotenuse go with sine: $\\sin\\theta = \\frac{4}{9}$.\n3. Undo the sine to get the angle: $\\theta = \\sin^{-1}\\left(\\frac{4}{9}\\right)$.\nAnswer: {A}, $\\sin^{-1}\\left(\\frac{4}{9}\\right)$.\nWhy the others are wrong:\n{B}: Cosine uses the side next to $\\theta$, which is the ground, not the $4$-foot rise.\n{C}: Tangent is opposite over adjacent, but $9$ is the hypotenuse, not the adjacent side.\n{D}: This reads the $-1$ as \"one over.\" In $\\sin^{-1}$, the $-1$ means \"the angle whose sine is.\"\nTip: Regular trig turns an angle into a ratio. Inverse trig turns a ratio back into an angle.",
    },
    {
      key: "m4-06", topic: "Trigonometry", skill: "Angle of Depression", category: MOD, qtype: WORD, difficulty: "medium",
      question: "Yusuf's drone hovers 60 meters above the surface of a lake. From the drone, the angle of depression to a buoy on the water is $28^\\circ$. Which expression gives the horizontal distance, in meters, from the point directly below the drone to the buoy?",
      choices: ["$60\\tan 28^\\circ$", "$\\dfrac{60}{\\cos 28^\\circ}$", "$\\dfrac{60}{\\tan 28^\\circ}$", "$\\dfrac{60}{\\sin 28^\\circ}$"], answer: "C",
      explanation: "An angle of depression is measured down from a horizontal line, not from the vertical.\n1. Sketch a right triangle: the drone is $60$ m above the water, and the distance $d$ runs along the water to the buoy.\n2. The horizontal line at the drone is parallel to the water, so the angle at the buoy is also $28^\\circ$ (alternate interior angles).\n3. From the buoy, the $60$ m height is opposite and $d$ is adjacent: $\\tan 28^\\circ = \\frac{60}{d}$.\n4. Solve for $d$: $d = \\frac{60}{\\tan 28^\\circ}$, about $113$ m.\nAnswer: {C}, $\\frac{60}{\\tan 28^\\circ}$.\nWhy the others are wrong:\n{A}: $60\\tan 28^\\circ$ multiplies when it should divide. You get this if you put the $28^\\circ$ between the vertical line and the line of sight.\n{B}: $\\frac{60}{\\cos 28^\\circ}$ measures the angle from the vertical and finds the slanted line of sight.\n{D}: $\\frac{60}{\\sin 28^\\circ}$ is the straight-line distance from the drone to the buoy, not the distance along the water.\nTip: Move the angle of depression to the object on the ground. It has the same measure there, and the triangle is easier to read.",
    },
    {
      key: "m4-07", topic: "Number and Quantity", skill: "Matrices", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix}$ and $N = \\begin{bmatrix} 5 & 0 \\\\ 2 & -3 \\end{bmatrix}$, what is the entry in row 2, column 1 of the product $MN$?",
      choices: ["$-5$", "$6$", "$8$", "$23$"], answer: "D",
      explanation: "Each entry of a matrix product comes from a row of the first matrix and a column of the second.\n1. For row 2, column 1 of $MN$, take row 2 of $M$: $3, 4$.\n2. Take column 1 of $N$: $5, 2$.\n3. Multiply matching numbers and add: $3(5) + 4(2) = 15 + 8 = 23$.\nAnswer: {D}, $23$.\nWhy the others are wrong:\n{A}: $-5 = 2(2) + (-3)(3)$ comes from multiplying in the wrong order, $NM$.\n{B}: $6 = 3 \\times 2$ just multiplies the two entries sitting in row 2, column 1.\n{C}: $8 = 2(5) + (-1)(2)$ uses row 1 of $M$ instead of row 2.\nTip: Say \"row times column.\" Row number comes from the first matrix, column number from the second.",
    },
    {
      key: "m4-08", topic: "Geometry", skill: "Similar Triangles", category: IES, qtype: FIG, difficulty: "medium", figure: "math/m4-nested.svg",
      question: "In triangle $ABC$ shown, $\\overline{DE}$ is parallel to $\\overline{BC}$, $AD = 6$, $DB = 4$ and $DE = 9$. What is the length $x$ of $\\overline{BC}$?",
      choices: ["$13$", "$13.5$", "$15$", "$22.5$"], answer: "C",
      explanation: "The parallel lines make a small triangle, $ADE$, that is similar to the whole triangle, $ABC$.\n1. Find the whole side $AB$: $AD + DB = 6 + 4 = 10$.\n2. Match small to whole for both pairs: $\\frac{AD}{AB} = \\frac{DE}{BC}$, so $\\frac{6}{10} = \\frac{9}{x}$.\n3. Cross multiply: $6x = 90$, so $x = 15$.\nAnswer: {C}, $15$.\nWhy the others are wrong:\n{A}: $13 = 9 + 4$ adds $DB$. Similar triangles grow by multiplying, not adding.\n{B}: $13.5$ comes from $\\frac{4}{6} = \\frac{9}{x}$, which compares the two parts of $AB$ with each other.\n{D}: $22.5$ comes from $\\frac{4}{10} = \\frac{9}{x}$, which uses $DB$ as if it were a side of the small triangle.\nTip: Redraw nested triangles side by side. Then you can see that you need the whole side, $10$, and not the leftover piece, $4$.",
    },
    {
      key: "m4-09", topic: "Functions", skill: "Average Rate of Change", category: MOD, qtype: WORD, difficulty: "medium",
      question: "During a storm, the water level in a creek, in centimeters, $t$ hours after the rain begins is modeled by $L(t) = 0.5t^2 + 2t + 30$. What is the average rate of change of the water level, in centimeters per hour, from $t = 2$ to $t = 6$?",
      choices: ["$\\frac{1}{6}$", "$6$", "$10$", "$24$"], answer: "B",
      explanation: "Average rate of change is the change in output divided by the change in input. It's the slope between two points.\n1. Level at $t = 2$: $0.5(4) + 2(2) + 30 = 36$ cm.\n2. Level at $t = 6$: $0.5(36) + 2(6) + 30 = 60$ cm.\n3. Divide the changes: $\\frac{60 - 36}{6 - 2} = \\frac{24}{4} = 6$ cm per hour.\nAnswer: {B}, $6$.\nWhy the others are wrong:\n{A}: $\\frac{1}{6}$ is upside down: change in time over change in level. Its units would be hours per centimeter.\n{C}: $10 = \\frac{60}{6}$ divides the final level by the final time and ignores the starting point.\n{D}: $24$ is how much the level rose in total. It still has to be divided by the $4$ hours.\nTip: Let the units guide you. \"Centimeters per hour\" means centimeters on top and hours on the bottom.",
    },
    {
      key: "m4-10", topic: "Trigonometry", skill: "Amplitude & Midline", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m4-wave.svg",
      question: "The graph of a trigonometric function is shown in the standard $(x, y)$ coordinate plane. What are the amplitude and the midline of the graph?",
      choices: ["Amplitude $6$; midline $y = 2$", "Amplitude $5$; midline $y = 0$", "Amplitude $3$; midline $y = 2$", "Amplitude $2$; midline $y = 3$"], answer: "C",
      explanation: "The midline is halfway between the highest and lowest values. The amplitude is the distance from the midline to either one.\n1. Read the graph: the maximum is $5$ and the minimum is $-1$.\n2. Midline: the average of those values, $\\frac{5 + (-1)}{2} = 2$, so $y = 2$.\n3. Amplitude: from the midline up to the maximum, $5 - 2 = 3$.\nAnswer: {C}, amplitude $3$; midline $y = 2$.\nWhy the others are wrong:\n{A}: $6$ is the full height from bottom to top, $5 - (-1)$. Amplitude is half of that.\n{B}: This uses the maximum, $5$, as the amplitude, which works only if the wave is centered on the $x$-axis.\n{D}: This has the right two numbers in each other's place.\nTip: Amplitude is half of (max minus min). Midline is half of (max plus min).",
    },
    {
      key: "m4-11", topic: "Statistics and Probability", skill: "Residuals", category: MOD, qtype: WORD, difficulty: "medium",
      question: "A bike courier uses the line of best fit $\\hat{y} = 4x + 9$ to predict the time, in minutes, needed for a delivery $x$ miles away. A delivery 6 miles away actually took 28 minutes. What is the residual for this delivery, in minutes?",
      choices: ["$-5$", "$4$", "$5$", "$33$"], answer: "A",
      explanation: "A residual tells how far the actual value is from the prediction: actual minus predicted.\n1. Predicted time for $x = 6$: $4(6) + 9 = 33$ minutes.\n2. Actual time: $28$ minutes.\n3. Residual: $28 - 33 = -5$. The delivery was $5$ minutes faster than predicted.\nAnswer: {A}, $-5$.\nWhy the others are wrong:\n{B}: $4 = 28 - 24$ leaves the $+9$ out of the prediction.\n{C}: $5$ subtracts in the wrong order, predicted minus actual.\n{D}: $33$ is the predicted time, not the residual.\nTip: Check the sign with the story. If the actual value is below the line, the residual is negative.",
    },
    {
      key: "m4-12", topic: "Geometry", skill: "Tangents & Inscribed Angles", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m4-tangent.svg",
      question: "In the figure, line segment $\\overline{PA}$ is tangent at $A$ to the circle with center $O$. Segment $\\overline{PO}$ crosses the circle at $B$, and $C$ is a point on the circle. If $\\angle APO$ measures $34^\\circ$, what is the measure of $\\angle ACB$?",
      choices: ["$28^\\circ$", "$34^\\circ$", "$56^\\circ$", "$73^\\circ$"], answer: "A",
      explanation: "Work in two moves: use the tangent to get the central angle, then use the central angle to get the inscribed angle.\n1. A tangent is perpendicular to the radius it touches, so $\\angle OAP = 90^\\circ$.\n2. The angles of triangle $OAP$ add to $180^\\circ$: $\\angle AOP = 180 - 90 - 34 = 56^\\circ$.\n3. $\\angle AOB$ is that same angle, a central angle on minor arc $AB$.\n4. $\\angle ACB$ is an inscribed angle on the same arc, so it's half: $56 \\div 2 = 28^\\circ$.\nAnswer: {A}, $28^\\circ$.\nWhy the others are wrong:\n{B}: $34^\\circ$ copies the angle at $P$. Those two angles aren't a matching pair.\n{C}: $56^\\circ$ is the central angle $\\angle AOB$. The inscribed angle is half as big.\n{D}: $73^\\circ = \\frac{180 - 34}{2}$ treats triangle $OAP$ as isosceles and misses the right angle at $A$.\nTip: When you see a tangent, draw the radius to the point where it touches and mark a right angle there.",
    },
    {
      key: "m4-13", topic: "Trigonometry", skill: "Pythagorean Identity", category: PHM, qtype: CALC, difficulty: "medium",
      question: "For all $\\theta$ where $\\cos\\theta \\ne 0$, the expression $\\dfrac{3 - 3\\sin^2\\theta}{\\cos\\theta}$ is equivalent to:",
      choices: ["$3\\cos^2\\theta$", "$3\\cos\\theta$", "$3$", "$-3\\cos\\theta$"], answer: "B",
      explanation: "The key fact is the Pythagorean identity: $\\sin^2\\theta + \\cos^2\\theta = 1$.\n1. Factor out the $3$ on top: $3 - 3\\sin^2\\theta = 3(1 - \\sin^2\\theta)$.\n2. Rearrange the identity: $1 - \\sin^2\\theta = \\cos^2\\theta$. The top is now $3\\cos^2\\theta$.\n3. Cancel one $\\cos\\theta$: $\\frac{3\\cos^2\\theta}{\\cos\\theta} = 3\\cos\\theta$.\nAnswer: {B}, $3\\cos\\theta$.\nWhy the others are wrong:\n{A}: $3\\cos^2\\theta$ is only the top. It forgets to divide by $\\cos\\theta$.\n{C}: $3$ comes from replacing $1 - \\sin^2\\theta$ with $\\cos\\theta$, as if $\\sin\\theta + \\cos\\theta = 1$. The identity needs the squares.\n{D}: $-3\\cos\\theta$ has a sign slip. It uses $\\sin^2\\theta - 1$, which is $-\\cos^2\\theta$.\nTip: Test an easy angle. At $\\theta = 60^\\circ$ the expression is $\\frac{3 - 3(0.75)}{0.5} = 1.5$, and $3\\cos 60^\\circ = 1.5$ matches.",
    },
    {
      key: "m4-14", topic: "Functions", skill: "Composition", category: PHM, qtype: FIG, difficulty: "medium", figure: "math/m4-compose.svg",
      question: "The graph of $y = f(x)$ and a table of values for $g(x)$ are shown. What is $g(f(4))$?",
      choices: ["$2$", "$5$", "$6$", "$8$"], answer: "D",
      explanation: "Work from the inside out. The output of $f$ becomes the input of $g$.\n1. Find $f(4)$ on the graph: at $x = 4$ the point is $(4, 2)$, so $f(4) = 2$.\n2. Now find $g(2)$ in the table: under $x = 2$, $g(x) = 8$.\n3. So $g(f(4)) = g(2) = 8$.\nAnswer: {D}, $8$.\nWhy the others are wrong:\n{A}: $2$ is $f(4)$. It stops after the first step.\n{B}: $5$ is $f(g(4)) = f(3)$, the two functions in the wrong order.\n{C}: $6 = f(4) \\times g(4) = 2 \\times 3$ multiplies the outputs. Composition isn't multiplication.\nTip: Start with the function closest to the number. Write its answer down before you touch the second function.",
    },
    {
      key: "m4-15", topic: "Number and Quantity", skill: "Vectors", category: PHM, qtype: CALC, difficulty: "medium",
      question: "If $\\mathbf{u} = \\langle 3, -2 \\rangle$ and $\\mathbf{v} = \\langle 2, 14 \\rangle$, what is the magnitude of $\\mathbf{u} + \\mathbf{v}$?",
      choices: ["$13$", "$\\sqrt{257}$", "$17$", "$\\sqrt{13} + 10\\sqrt{2}$"], answer: "A",
      explanation: "Add the vectors first. Then find the length of the result with the Pythagorean theorem.\n1. Add matching parts: $\\langle 3 + 2,\\ -2 + 14 \\rangle = \\langle 5, 12 \\rangle$.\n2. Magnitude is $\\sqrt{x^2 + y^2}$: $\\sqrt{5^2 + 12^2} = \\sqrt{25 + 144}$.\n3. $\\sqrt{169} = 13$.\nAnswer: {A}, $13$.\nWhy the others are wrong:\n{B}: $\\sqrt{257}$ is the magnitude of $\\mathbf{u} - \\mathbf{v} = \\langle 1, -16 \\rangle$. It subtracts instead of adding.\n{C}: $17 = 5 + 12$ adds the two parts instead of using the Pythagorean theorem.\n{D}: $\\sqrt{13} + 10\\sqrt{2}$ finds each magnitude first and adds them. That works only if both vectors point the same way.\nTip: Magnitude is just the hypotenuse of a right triangle whose legs are the vector's two parts.",
    },
    {
      key: "m4-16", topic: "Geometry", skill: "Similar Solids", category: IES, qtype: CALC, difficulty: "medium",
      question: "Two candles have similar shapes. The ratio of their surface areas is $4:25$. What is the ratio of their volumes?",
      choices: ["$2:5$", "$4:25$", "$8:125$", "$64:15{,}625$"], answer: "C",
      explanation: "For similar solids, lengths have ratio $a:b$, areas have ratio $a^2:b^2$, and volumes have ratio $a^3:b^3$.\n1. You're given areas, so take square roots to get the length ratio: $\\sqrt{4} : \\sqrt{25} = 2 : 5$.\n2. Cube the length ratio to get volumes: $2^3 : 5^3$.\n3. That's $8 : 125$.\nAnswer: {C}, $8:125$.\nWhy the others are wrong:\n{A}: $2:5$ is the ratio of the heights or widths. It stops after the square root.\n{B}: $4:25$ is the area ratio again. Volume grows faster than area.\n{D}: $64:15{,}625$ cubes the area ratio without taking the square root first.\nTip: Always pass through the length ratio. Square root an area ratio, cube root a volume ratio, then build what you need.",
    },
    {
      key: "m4-17", topic: "Statistics and Probability", skill: "Independence", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/m4-museum.svg",
      question: "The table shows how many of a museum's 200 visitors on one day were members and how many rented an audio guide. One visitor is chosen at random. Are the events \"is a member\" and \"rented a guide\" independent?",
      choices: [
        "Yes; $P(\\text{guide} \\mid \\text{member})$ and $P(\\text{guide})$ are both $0.35$.",
        "Yes; $P(\\text{guide and member})$ is $0.14$, which is not $0$.",
        "No; $P(\\text{guide} \\mid \\text{member})$ is $0.35$, but $P(\\text{member} \\mid \\text{guide})$ is $0.40$.",
        "No; $P(\\text{guide and member})$ is $0.14$, but $P(\\text{guide})$ is $0.35$.",
      ],
      answer: "A",
      explanation: "Two events are independent when knowing one doesn't change the chance of the other.\n1. Chance of a guide for anyone: $P(\\text{guide}) = \\frac{70}{200} = 0.35$.\n2. Chance of a guide once you know the visitor is a member. Use only the $80$ members: $P(\\text{guide} \\mid \\text{member}) = \\frac{28}{80} = 0.35$.\n3. The chances match, so being a member tells you nothing about renting a guide. The events are independent.\nAnswer: {A}, yes; both probabilities are $0.35$.\nWhy the others are wrong:\n{B}: The verdict is right, but the reason isn't. A nonzero overlap, $\\frac{28}{200} = 0.14$, only shows that both events can happen together.\n{C}: Both numbers are right ($\\frac{28}{70} = 0.40$), but they're the two reversed conditionals. Those don't have to match for independence.\n{D}: $0.14$ is the chance of both events, out of all $200$ visitors. Compare the chance of a guide among members, out of $80$, instead.\nTip: Test for independence with \"given.\" If $P(X \\mid Y) = P(X)$, the events are independent.",
    },
    {
      key: "m4-18", topic: "Trigonometry", skill: "Law of Sines", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/m4-law-sines.svg",
      question: "In triangle $ABC$ shown, $\\angle A$ measures $45^\\circ$, $\\angle C$ measures $75^\\circ$ and $BC = 8$. What is the length $x$ of $\\overline{AC}$? (Law of sines: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$, where side $a$ is opposite $\\angle A$, and so on.)",
      choices: ["$\\frac{8\\sqrt{6}}{3}$", "$4\\sqrt{3}$", "$4\\sqrt{6}$", "$\\frac{32}{3}$"], answer: "C",
      explanation: "The law of sines pairs each side with the angle across from it, so find the angle across from $x$ first.\n1. $\\overline{AC}$ is across from $\\angle B$, which isn't given: $B = 180 - 45 - 75 = 60^\\circ$.\n2. Pair each side with its opposite angle: $\\frac{x}{\\sin 60^\\circ} = \\frac{8}{\\sin 45^\\circ}$.\n3. Solve: $x = \\frac{8\\sin 60^\\circ}{\\sin 45^\\circ} = 8 \\cdot \\frac{\\sqrt{3}/2}{\\sqrt{2}/2} = \\frac{8\\sqrt{3}}{\\sqrt{2}}$.\n4. Multiply the top and bottom by $\\sqrt{2}$: $\\frac{8\\sqrt{6}}{2} = 4\\sqrt{6}$, about $9.8$.\nAnswer: {C}, $4\\sqrt{6}$.\nWhy the others are wrong:\n{A}: $\\frac{8\\sqrt{6}}{3} = \\frac{8\\sin 45^\\circ}{\\sin 60^\\circ}$ has the ratio upside down. It makes $x$ shorter than $8$, but $x$ is across from the larger angle.\n{B}: $4\\sqrt{3} = 8\\sin 60^\\circ$ treats $8$ as the hypotenuse of a right triangle. This triangle has no right angle.\n{D}: $\\frac{32}{3} = 8 \\cdot \\frac{60}{45}$ compares the angles themselves. Sides are proportional to the sines of the angles.\nTip: Bigger angle, longer side. Since $60^\\circ > 45^\\circ$, $x$ must be more than $8$, which rules out two choices.",
    },
    {
      key: "m4-19", topic: "Functions", skill: "Transformations", category: PHM, qtype: FIG, difficulty: "hard", figure: "math/m4-stretch.svg",
      question: "The graphs of $y = f(x)$ (solid) and $y = g(x)$ (dashed) are shown in the standard $(x, y)$ coordinate plane. Which equation gives $g(x)$ in terms of $f$?",
      choices: ["$g(x) = f(2(x - 1))$", "$g(x) = f\\left(\\frac{1}{2}x - 1\\right)$", "$g(x) = f\\left(\\frac{1}{2}(x + 1)\\right)$", "$g(x) = f\\left(\\frac{1}{2}(x - 1)\\right)$"], answer: "D",
      explanation: "Match corner points. The heights stay the same, so only the $x$-values changed.\n1. Corners of $f$: $(0, 0)$, $(1, 3)$, $(3, 1)$. Matching corners of $g$: $(1, 0)$, $(3, 3)$, $(7, 1)$.\n2. Width: $f$ spans $3$ units and $g$ spans $6$. The graph is stretched to twice its width, which puts $\\frac{1}{2}$ with the $x$.\n3. Shift: stretching sends the corner at $x = 0$ to $x = 0$, but $g$ starts at $x = 1$. So $g$ also moves right $1$, which is $x - 1$ inside the parentheses.\n4. Check with $(7, 1)$: $\\frac{1}{2}(7 - 1) = 3$, and $f(3) = 1$. It works.\nAnswer: {D}, $g(x) = f\\left(\\frac{1}{2}(x - 1)\\right)$.\nWhy the others are wrong:\n{A}: A $2$ inside squeezes the graph to half its width. It should be $\\frac{1}{2}$.\n{B}: $\\frac{1}{2}x - 1 = \\frac{1}{2}(x - 2)$, which shifts the graph right $2$, not $1$.\n{C}: $x + 1$ shifts the graph left. $g$ starts to the right of $f$.\nTip: Changes inside the parentheses act backward on $x$. When you're unsure, plug in one corner of $g$ and see which choice gives the matching height.",
    },
    {
      key: "m4-20", topic: "Trigonometry", skill: "Law of Cosines", category: PHM, qtype: CALC, difficulty: "hard",
      question: "A triangle has sides of length 4, 5 and 7. What is the cosine of its largest angle? (Law of cosines: $c^2 = a^2 + b^2 - 2ab\\cos C$, where side $c$ is opposite $\\angle C$.)",
      choices: ["$-\\frac{1}{5}$", "$\\frac{1}{5}$", "$\\frac{5}{7}$", "$\\frac{29}{35}$"], answer: "A",
      explanation: "The largest angle is across from the longest side, so $c$ must be $7$.\n1. Substitute: $7^2 = 4^2 + 5^2 - 2(4)(5)\\cos C$.\n2. Simplify: $49 = 41 - 40\\cos C$.\n3. Subtract $41$: $8 = -40\\cos C$.\n4. Divide by $-40$: $\\cos C = -\\frac{8}{40} = -\\frac{1}{5}$.\nAnswer: {A}, $-\\frac{1}{5}$.\nWhy the others are wrong:\n{B}: $\\frac{1}{5}$ loses the negative sign in the last step.\n{C}: $\\frac{5}{7}$ is the cosine of the angle across from the side of length $5$: $\\frac{16 + 49 - 25}{56}$.\n{D}: $\\frac{29}{35}$ is the cosine of the smallest angle, across from the side of length $4$: $\\frac{25 + 49 - 16}{70}$.\nTip: Compare $c^2$ with $a^2 + b^2$ first. Here $49 > 41$, so the angle is obtuse and its cosine must be negative.",
    },
    {
      key: "m4-21", topic: "Algebra", skill: "Discriminant", category: PHM, qtype: CALC, difficulty: "hard",
      question: "For which values of $k$ does the equation $2x^2 + kx + 18 = 0$ have no real solutions?",
      choices: ["$k < 12$", "$k < -12$ or $k > 12$", "$-12 \\le k \\le 12$", "$-12 < k < 12$"], answer: "D",
      explanation: "The discriminant, $b^2 - 4ac$, counts real solutions. When it's negative, there are none.\n1. Here $a = 2$, $b = k$ and $c = 18$, so the discriminant is $k^2 - 4(2)(18) = k^2 - 144$.\n2. No real solutions means $k^2 - 144 < 0$, so $k^2 < 144$.\n3. A square is less than $144$ when the number is between $-12$ and $12$: $-12 < k < 12$.\nAnswer: {D}, $-12 < k < 12$.\nWhy the others are wrong:\n{A}: $k < 12$ takes the square root but misses the negative side. Try $k = -20$: $400 - 144$ is positive, so there are two solutions.\n{B}: This reverses the inequality. These values give two real solutions.\n{C}: This includes $k = 12$ and $k = -12$, where the discriminant is $0$ and there is one real solution.\nTip: $k^2 < 144$ gives a \"between\" answer, and $k^2 > 144$ gives an \"or\" answer. Testing $k = 0$ helps you check.",
    },
    {
      key: "m4-22", topic: "Trigonometry", skill: "Sinusoidal Models", category: MOD, qtype: WORD, difficulty: "hard",
      question: "Leilani tracks a buoy that bobs up and down in the waves. Its height above the lake floor goes from a high of 11 meters to a low of 7 meters and back to 11 meters every 8 seconds. At time $t = 0$ seconds the buoy is at its highest point. Which function models its height, in meters, with angles in radians?",
      choices: ["$h(t) = 2\\cos(8t) + 9$", "$h(t) = 2\\cos\\left(\\frac{\\pi}{4}t\\right) + 9$", "$h(t) = 2\\cos\\left(\\frac{\\pi}{4}t\\right) + 11$", "$h(t) = 4\\cos\\left(\\frac{\\pi}{4}t\\right) + 9$"], answer: "B",
      explanation: "Build $h(t) = A\\cos(Bt) + D$ one piece at a time. Cosine fits because it starts at its maximum.\n1. Midline $D$: halfway between $11$ and $7$ is $\\frac{11 + 7}{2} = 9$.\n2. Amplitude $A$: from the midline to the top is $11 - 9 = 2$.\n3. The period is $8$ seconds, and period $= \\frac{2\\pi}{B}$. So $B = \\frac{2\\pi}{8} = \\frac{\\pi}{4}$.\n4. Check: $h(0) = 2(1) + 9 = 11$, and $h(4) = 2\\cos\\pi + 9 = 7$.\nAnswer: {B}, $h(t) = 2\\cos\\left(\\frac{\\pi}{4}t\\right) + 9$.\nWhy the others are wrong:\n{A}: This puts the period, $8$, straight in as $B$. The wave would then repeat every $\\frac{2\\pi}{8}$ seconds, less than one second.\n{C}: This uses the maximum, $11$, as the midline, so the buoy would reach $13$ meters.\n{D}: $4$ is the full distance from low to high. The amplitude is half of that.\nTip: Test two easy times, the high at $t = 0$ and the low half a period later. A wrong model usually misses one of them.",
    },
    {
      key: "m4-23", topic: "Functions", skill: "Logarithms", category: PHM, qtype: CALC, difficulty: "medium",
      question: "For all positive $a$ and $b$, which expression is equivalent to $\\log_2 \\dfrac{a^3}{a + b}$?",
      choices: [
        "$(\\log_2 a)^3 - \\log_2 (a + b)$",
        "$3\\log_2 a - \\log_2 (a + b)$",
        "$3\\log_2 a - \\log_2 a - \\log_2 b$",
        "$\\dfrac{3\\log_2 a}{\\log_2 (a + b)}$",
      ],
      answer: "B",
      explanation: "Use two log rules: division becomes subtraction, and a power moves to the front.\n1. Division rule: $\\log_2 \\frac{a^3}{a + b} = \\log_2 a^3 - \\log_2 (a + b)$.\n2. Power rule: $\\log_2 a^3 = 3\\log_2 a$.\n3. No rule splits a log of a sum, so $\\log_2 (a + b)$ stays as it is.\nAnswer: {B}, $3\\log_2 a - \\log_2 (a + b)$.\nWhy the others are wrong:\n{A}: $(\\log_2 a)^3$ puts the power on the whole log. The $3$ belongs only to the $a$, so it moves out front.\n{C}: This splits $\\log_2 (a + b)$ into $\\log_2 a + \\log_2 b$, but that sum equals $\\log_2 (ab)$.\n{D}: This divides two logs. The log of a quotient is a subtraction.\nTip: Try $a = 4$ and $b = 4$. The original is $\\log_2 \\frac{64}{8} = 3$, and $3\\log_2 4 - \\log_2 8 = 6 - 3 = 3$ matches.",
    },
    {
      key: "m4-24", topic: "Trigonometry", skill: "Trig Equations", category: PHM, qtype: CALC, difficulty: "hard",
      question: "How many solutions does the equation $2\\sin^2\\theta = \\sqrt{3}\\,\\sin\\theta$ have for $0 \\le \\theta < 2\\pi$?",
      choices: ["$2$", "$3$", "$4$", "$5$"], answer: "C",
      explanation: "Treat $\\sin\\theta$ like a variable. Move everything to one side and factor.\n1. $2\\sin^2\\theta - \\sqrt{3}\\,\\sin\\theta = 0$ factors as $\\sin\\theta\\,(2\\sin\\theta - \\sqrt{3}) = 0$.\n2. First factor: $\\sin\\theta = 0$ at $\\theta = 0$ and $\\theta = \\pi$.\n3. Second factor: $\\sin\\theta = \\frac{\\sqrt{3}}{2}$ at $\\theta = \\frac{\\pi}{3}$ and $\\theta = \\frac{2\\pi}{3}$, since sine is positive in Quadrants I and II.\n4. Count them: $0, \\frac{\\pi}{3}, \\frac{2\\pi}{3}, \\pi$ is $4$ solutions.\nAnswer: {C}, $4$.\nWhy the others are wrong:\n{A}: $2$ comes from dividing both sides by $\\sin\\theta$. That throws away every solution where $\\sin\\theta = 0$.\n{B}: $3$ uses only the angle a calculator gives for $\\sin\\theta = \\frac{\\sqrt{3}}{2}$, which is $\\frac{\\pi}{3}$, and misses $\\frac{2\\pi}{3}$.\n{D}: $5$ also counts $2\\pi$, but $\\theta < 2\\pi$ leaves that endpoint out.\nTip: Don't divide by something that could be zero. Factor it out and set each factor equal to $0$.",
    },
    {
      key: "m4-25", topic: "Geometry", skill: "Ellipses", category: MOD, qtype: WORD, difficulty: "hard",
      question: "Amara draws a plan for an elliptical garden in the standard $(x, y)$ coordinate plane, where 1 unit is 1 meter. The garden is 10 meters wide in the $x$-direction and 16 meters long in the $y$-direction. It lies in the first quadrant and just touches both axes. Which equation describes its edge?",
      choices: [
        "$\\dfrac{(x - 5)^2}{100} + \\dfrac{(y - 8)^2}{256} = 1$",
        "$\\dfrac{(x - 5)^2}{64} + \\dfrac{(y - 8)^2}{25} = 1$",
        "$\\dfrac{(x + 5)^2}{25} + \\dfrac{(y + 8)^2}{64} = 1$",
        "$\\dfrac{(x - 5)^2}{25} + \\dfrac{(y - 8)^2}{64} = 1$",
      ],
      answer: "D",
      explanation: "An ellipse with center $(h, k)$ is $\\frac{(x - h)^2}{p^2} + \\frac{(y - k)^2}{q^2} = 1$. Here $p$ and $q$ are the distances from the center to the edge, which is half of each full width.\n1. Half-widths: $p = 10 \\div 2 = 5$ in the $x$-direction, and $q = 16 \\div 2 = 8$ in the $y$-direction.\n2. Center: the garden touches both axes, so its center is $5$ units right of the $y$-axis and $8$ units above the $x$-axis, at $(5, 8)$.\n3. Substitute and square the half-widths: $\\frac{(x - 5)^2}{25} + \\frac{(y - 8)^2}{64} = 1$.\n4. Check the point $(0, 8)$ on the $y$-axis: $\\frac{25}{25} + 0 = 1$.\nAnswer: {D}, $\\frac{(x - 5)^2}{25} + \\frac{(y - 8)^2}{64} = 1$.\nWhy the others are wrong:\n{A}: $100$ and $256$ are the squares of the full width and length. Use half of each.\n{B}: This swaps the two half-widths, so the garden would be $16$ meters wide and $10$ meters long.\n{C}: The plus signs put the center at $(-5, -8)$, in the third quadrant.\nTip: Test one point you're sure is on the edge, such as $(0, 8)$. Only the correct equation gives $1$.",
    },
  ],
};
