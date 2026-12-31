import type { Subject } from "@/config/app";

/**
 * YouTube lessons shown in practice, the roadmap and Study tools. Embedding uses YouTube's own player, which
 * credits and links the channel. `topic` matches a TOPICS name and `skills` match the `skill` on questions;
 * leave both out for a whole-section overview. Summaries are our own words, so students who can't play the
 * video still get the lesson. `when` narrows a lesson to questions whose text it matches, for skills that cover several rules.
 */
export type Lesson = { youtubeId: string; title: string; subject: Subject; topic?: string; skills?: string[]; when?: RegExp; summary: string[] };

const lesson = (subject: Subject, topic: string, skills: string[] | undefined, youtubeId: string, title: string, summary: string[]): Lesson => ({ subject, topic, ...(skills && { skills }), youtubeId, title, summary });
const math = (topic: string, skills: string[], id: string, title: string, summary: string[]) => lesson("math", topic, skills, id, title, summary);
const english = (topic: string, skills: string[], id: string, title: string, summary: string[]) => lesson("english", topic, skills, id, title, summary);

export const LESSONS: Lesson[] = [
  {
    youtubeId: "TZUkkTvMelE",
    title: "How to master ACT English",
    subject: "english",
    summary: [
      "Know the format: 50 questions in 35 minutes, about 40 seconds each. Each question tests an underlined part of a passage.",
      "Most points come from a short list of rules: commas, semicolons, colons, apostrophes, subject-verb agreement, pronouns, verb tense, modifiers and parallel structure. Learn those first.",
      "Read the whole sentence, not just the underlined part. The error often depends on words before or after it.",
      "When several choices are grammatically correct, pick the shortest one that keeps the meaning. Wordy and repetitive choices are usually wrong.",
      "\"NO CHANGE\" is a real answer. Pick it when the original has no error, not as a guess.",
      "For questions about the writer's goal, transitions or whether to add a sentence, answer exactly what is asked and check it fits the paragraph's main point.",
      "After each practice set, write down the rule behind every miss. Patterns in your mistakes show what to study next.",
    ],
  },
  {
    youtubeId: "cU3Ey6daR8c",
    title: "ACT Math review: 12 concepts and strategies",
    subject: "math",
    summary: [
      "The ACT reuses the same core ideas: linear equations, quadratics, functions, triangles, circles, percents, probability and basic trig.",
      "Write down the formula before you plug in. Most careless misses come from skipping steps in your head.",
      "Plugging in the answer choices or picking easy numbers often beats setting up algebra.",
      "Questions get harder as you go, so move quickly early and save time for the last 15.",
    ],
  },
  {
    youtubeId: "lsQJL7_BKeg",
    title: "5 ACT Reading tips from a perfect scorer",
    subject: "reading",
    summary: [
      "You get about 8 to 9 minutes per passage. Pick a pace before test day and check the clock after each passage.",
      "Read for the main idea and the structure, not every detail. You can go back for details when a question asks.",
      "Every right answer is supported by the passage. If you can't point to the line that proves it, it's probably wrong.",
      "Do the passage types you're best at first, so a hard passage can't eat your time.",
    ],
  },
  {
    youtubeId: "QPLlwe-gGmU",
    title: "How to beat the ACT Science section",
    subject: "science",
    summary: [
      "ACT Science is mostly reading charts and tables, not memorized science. Go to the figure the question names.",
      "Skip the long intro text at first. Read the question, find the data, and only read the text when you need it.",
      "Check axis labels and units before answering. Many wrong choices use the right number with the wrong variable.",
      "Leave the Conflicting Viewpoints passage for last if it slows you down; it's the one passage that needs real reading.",
    ],
  },

  // Math: Algebra
  math("Algebra", ["Linear Equations", "Literal Equations", "Simplifying Expressions"], "AE6pq_MERmQ", "Linear equation problems on the ACT", [
    "Do the same thing to both sides until the variable is alone: clear fractions first, then combine like terms.",
    "To solve for one letter in a formula, treat every other letter as a number and isolate the one you want.",
    "Check by plugging your answer back into the original equation.",
  ]),
  { ...math("Algebra", ["Absolute Value", "Absolute Value Inequalities", "Inequalities"], "5BdHT60StHM", "Solving absolute value inequalities (and vs or)", [
    "Solve an inequality like an equation, but flip the sign when you multiply or divide by a negative.",
    "|x| < a means -a < x < a (an \"and\" between two bounds). |x| > a means x < -a or x > a (an \"or\").",
    "On a number line, use an open circle for < or > and a closed circle for ≤ or ≥.",
  ]), when: /\|/ },
  math("Algebra", ["Systems of Equations", "Mixture Problems", "Rate Problems"], "cBGkbg7Bw5w", "Systems of equations word problems", [
    "Name one variable per unknown, then write one equation per fact in the problem.",
    "Use substitution when a variable is already alone; use elimination when coefficients line up.",
    "Mixture and rate problems follow amount × rate = total, so build each equation from that.",
  ]),
  math("Algebra", ["Nonlinear Systems"], "SYsf5hD30aQ", "Solving quadratic systems", [
    "Solve the linear equation for one variable and substitute it into the quadratic.",
    "You get a quadratic in one variable. Its solutions are the x-values where the graphs cross.",
    "A line can meet a parabola in 0, 1 or 2 points, so check how many solutions make sense.",
  ]),
  math("Algebra", ["Slope", "Perpendicular Lines", "Linear Models", "Linear Functions", "Coordinate Plane"], "FQFoXyiYizk", "ACT Math: slope and linear equations", [
    "Slope is rise over run: (y₂ − y₁) / (x₂ − x₁).",
    "In y = mx + b, m is the slope and b is the y-intercept. Rewrite other forms into this one.",
    "Parallel lines share a slope. Perpendicular slopes are negative reciprocals, like 2 and −1/2.",
    "In word problems, slope is the rate (per hour, per item) and the intercept is the starting value.",
  ]),
  math("Algebra", ["Polynomials", "Factoring"], "Kayk83FxXqA", "Factor a polynomial to find its zeros", [
    "Factor out the greatest common factor first, then factor what's left.",
    "Set each factor equal to zero: if (x − 3)(x + 2) = 0, the zeros are 3 and −2.",
    "Try grouping when there are four terms, and watch for a difference of squares, a² − b² = (a − b)(a + b).",
  ]),
  math("Algebra", ["Quadratics"], "puWdJ-s9y_Y", "Solving quadratic equations (5 methods)", [
    "Get everything on one side so it equals zero, then factor if you can.",
    "If it won't factor, use the quadratic formula: x = (−b ± √(b² − 4ac)) / 2a.",
    "The discriminant b² − 4ac tells you how many real solutions there are: positive two, zero one, negative none.",
  ]),
  math("Algebra", ["Rational Expressions"], "uVpsz-xpnPo", "Simplifying rational expressions", [
    "Factor the top and the bottom completely, then cancel factors that match.",
    "Only cancel whole factors, never single terms that are added or subtracted.",
    "Any value that makes the original denominator zero is excluded from the domain.",
  ]),
  math("Algebra", ["Rational Equations"], "Ee86ofbOA48", "Solving rational equations", [
    "Multiply every term by the least common denominator to clear the fractions.",
    "Solve the equation that's left, which is usually linear or quadratic.",
    "Check each answer: throw out any that makes a denominator zero.",
  ]),

  math("Algebra", ["Inequalities", "Linear Inequalities", "Graphing Inequalities"], "rIl2USa8XPY", "How to solve linear inequalities", [
    "Solve it like an equation, but flip the sign when you multiply or divide by a negative.",
    "For a compound inequality like −3 < 2x + 1 ≤ 9, do the same step to all three parts.",
    "On a number line, use an open circle for < or > and a closed circle for ≤ or ≥.",
    "\"At most\" means ≤ and \"at least\" means ≥. In word problems, check whether to round up or down.",
  ]),
  math("Algebra", ["Discriminant"], "k-TDe0OP2XY", "Number of solutions using the discriminant", [
    "For ax² + bx + c = 0, the discriminant is b² − 4ac.",
    "Positive means two real solutions, zero means one and negative means none.",
    "If the question asks for an unknown like k, write b² − 4ac with k in it, then solve the inequality.",
  ]),
  math("Algebra", ["Factor Theorem"], "KVoqJ2NJJEE", "Remainder theorem and factor theorem practice", [
    "If x − c is a factor of a polynomial, plugging in c gives 0.",
    "To find a missing coefficient, plug in c, set the result equal to 0 and solve.",
    "When you divide by x − c, the remainder is the value you get by plugging in c.",
  ]),

  // Math: Functions
  math("Functions", ["Composition", "Composite Functions", "Evaluating Functions", "Function Evaluation"], "ZFPkQkURSxk", "Composite functions", [
    "f(3) means replace every x in f with 3.",
    "f(g(x)) works from the inside out: find g(x) first, then put that result into f.",
    "f(g(x)) and g(f(x)) are usually different, so read the order carefully.",
  ]),
  math("Functions", ["Inverse Functions", "Domain & Range"], "tZRfNSZ1Gww", "Domain, composite and inverse functions", [
    "The domain is every input that works: no zero denominators and no negative numbers under a square root.",
    "To find an inverse, swap x and y, then solve for y.",
    "An inverse undoes the function, so its domain and range are the original's range and domain.",
  ]),
  math("Functions", ["Exponential Functions", "Exponential Growth", "Exponential Models"], "Te5gnUWf1r8", "Exponential growth and decay word problems", [
    "Exponential models look like y = a(1 + r)ᵗ: a is the starting amount and r is the percent change per period.",
    "Growth uses 1 + r (like 1.05 for 5%). Decay uses 1 − r (like 0.8 for a 20% drop).",
    "If the change happens more than once per year, adjust the exponent to match the number of periods.",
  ]),
  math("Functions", ["Logarithms"], "LRbi_pMX1DM", "Logarithms: rules, properties and solving", [
    "log_b(x) = y means bʸ = x. Rewriting in exponent form solves most ACT log questions.",
    "Product, quotient and power rules: log(xy) = log x + log y, log(x/y) = log x − log y, log(xⁿ) = n log x.",
    "To solve, condense to a single log on each side, then rewrite as an exponent.",
  ]),
  math("Functions", ["Sequences"], "2ZHj4vxIFC0", "Arithmetic vs geometric sequences on the ACT", [
    "Arithmetic sequences add the same number each time: aₙ = a₁ + (n − 1)d.",
    "Geometric sequences multiply by the same number each time: aₙ = a₁ · rⁿ⁻¹.",
    "Check the differences first; if they aren't constant, check the ratios.",
  ]),
  math("Functions", ["Transformations", "Quadratic Graphs"], "gMAJWLCZ-ww", "Function transformations explained", [
    "f(x) + k moves the graph up k; f(x − h) moves it right h (the sign inside is the opposite of the move).",
    "−f(x) flips over the x-axis; f(−x) flips over the y-axis. a·f(x) stretches it when a > 1.",
    "In vertex form y = a(x − h)² + k, the vertex is (h, k) and a sets the width and direction.",
  ]),

  math("Functions", ["Piecewise Functions", "Reading Graphs"], "DLaVrLSM4iw", "Piecewise functions from equations and graphs", [
    "Check which condition your x fits, then use only that rule.",
    "At a boundary, use the rule whose sign includes it (≤ or ≥).",
    "To read f(3) from a graph, go to x = 3 and read the height of the graph there.",
  ]),
  math("Functions", ["Quadratic Models"], "tf4gMKgiGr8", "Maximum height of a ball: quadratic word problem", [
    "The highest or lowest point of a parabola is its vertex, at x = −b / 2a.",
    "That x is the time. Plug it back into the equation to get the height.",
    "Read carefully whether the question wants when it happens or how high it gets.",
  ]),
  math("Functions", ["Rational Functions"], "73jE1aqEtCM", "Holes and vertical asymptotes of rational functions", [
    "Factor the top and the bottom first.",
    "A factor that cancels makes a hole, not an asymptote.",
    "Set what's left of the bottom equal to zero to find the vertical asymptotes.",
  ]),
  math("Functions", ["Rates from Graphs"], "_4Ht5qeLqmk", "Rate of change from a time-distance graph", [
    "On a distance-time graph, speed is the slope: change in distance over change in time.",
    "A flat part means stopped.",
    "Average speed is the total distance divided by the total time, stops included.",
  ]),

  // Math: Geometry
  math("Geometry", ["Angles", "Angles & Lines"], "Ac6Nsi_iy54", "ACT Geometry: parallel lines with a transversal", [
    "A transversal across parallel lines makes only two angle sizes, and they add to 180°.",
    "Angles on a straight line add to 180°, and the angles in a triangle add to 180°.",
    "Matching (corresponding) angles are equal, and so are alternate interior angles.",
  ]),
  math("Geometry", ["Triangles", "Pythagorean Theorem", "Similar Triangles", "3-D Figures"], "4V9h8ELa4lc", "Angles, the Pythagorean theorem and similar triangles", [
    "In a right triangle, a² + b² = c², where c is the side across from the right angle.",
    "Learn the common triples 3-4-5, 5-12-13 and 8-15-17 (and their multiples) to skip the math.",
    "Similar triangles have matching angles, so their sides are in the same ratio. Set up a proportion.",
  ]),
  math("Geometry", ["Area", "Perimeter", "Perimeter & Area", "Composite Figures", "Composite Area"], "ftVlHIEmTEA", "ACT Math: common area formulas", [
    "Rectangle lw, triangle ½bh, trapezoid ½(b₁ + b₂)h, circle πr².",
    "Split an odd shape into rectangles and triangles, or subtract a cut-out from a bigger shape.",
    "Perimeter is the distance around; only count the outside edges.",
  ]),
  math("Geometry", ["Volume", "Volume & Density"], "eBAq_caikJ4", "Surface area and volume review", [
    "Prisms and cylinders: volume = base area × height (cylinder πr²h).",
    "Cones and pyramids are one third of the matching prism: ⅓ × base area × height.",
    "Surface area is the total area of every face, so add up each face separately.",
  ]),
  math("Geometry", ["Arcs & Sectors", "Arc Length"], "qFYSmNYFk1A", "ACT Math: sector area and arc length", [
    "Circumference is 2πr and area is πr².",
    "An arc or sector is a fraction of the whole circle: central angle ÷ 360°.",
    "Arc length = (angle/360) × 2πr; sector area = (angle/360) × πr².",
  ]),
  math("Geometry", ["Conic Sections", "Ellipses"], "okysj7hEeB8", "ACT Geometry: equations of circles and ellipses", [
    "A circle is (x − h)² + (y − k)² = r²: center (h, k), radius r (not r²).",
    "If the equation isn't in that form, complete the square for x and for y.",
    "An ellipse has different denominators under x and y; their square roots are the half-widths.",
  ]),
  math("Geometry", ["Distance & Midpoint", "Distance", "Midpoint"], "e7d0wbDCwjk", "The distance formula and midpoint formula", [
    "Midpoint: average the x's and average the y's.",
    "Distance: √((x₂ − x₁)² + (y₂ − y₁)²). It's the Pythagorean theorem on the coordinate grid.",
    "If you know a midpoint and one endpoint, work backward: the other endpoint is the same step past the midpoint.",
  ]),

  math("Geometry", ["Circles"], "Fzaof9cX-PM", "Circles: area, circumference, arcs and inscribed angles", [
    "Circumference is 2πr and area is πr². If you're given one, solve for r first.",
    "An arc is a fraction of the circumference: central angle ÷ 360°.",
    "An inscribed angle is half of the arc it opens to.",
  ]),
  math("Geometry", ["Chords", "Circles & Polygons"], "Bczg2VIDfhE", "Circles: chords, radius and diameter", [
    "A radius drawn perpendicular to a chord cuts the chord in half.",
    "That makes a right triangle: distance to the chord, half the chord, and the radius as the hypotenuse.",
    "The diagonal of a square or rectangle inside a circle is the circle's diameter.",
  ]),
  math("Geometry", ["Tangents & Inscribed Angles"], "nd46bA9DKE0", "Central angles, inscribed angles, tangents and chords", [
    "A tangent meets the radius at 90°, so look for a right triangle.",
    "A central angle equals its arc. An inscribed angle is half of its arc.",
    "Two inscribed angles that open to the same arc are equal.",
  ]),
  math("Geometry", ["Polygons"], "YccC1tEnkSM", "Interior angles of any polygon", [
    "The interior angles of a polygon with n sides add to (n − 2) × 180°.",
    "In a regular polygon every angle is equal, so divide that sum by n.",
    "The exterior angles always add to 360°.",
  ]),
  math("Geometry", ["Rotations"], "NhtTKhP3d6s", "Rotations of 90, 180 and 270 degrees", [
    "90° counterclockwise about the origin: (x, y) becomes (−y, x).",
    "180°: (x, y) becomes (−x, −y).",
    "90° clockwise: (x, y) becomes (y, −x). A quick sketch catches sign mistakes.",
  ]),

  // Math: Trigonometry
  math("Trigonometry", ["Right Triangle Trig", "Right Triangle Trigonometry"], "cVKe_Ih0Vtw", "Sin, cos and tan of right triangles (SOHCAHTOA)", [
    "SOH CAH TOA: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent.",
    "Label the sides from the angle you're given before picking a ratio.",
    "sin²θ + cos²θ = 1 and tan θ = sin θ / cos θ cover most identity questions.",
  ]),
  math("Trigonometry", ["Special Right Triangles"], "-l1xwn7zNZ4", "Special right triangles: 30-60-90 and 45-45-90", [
    "45-45-90 sides are x, x, x√2.",
    "30-60-90 sides are x, x√3, 2x. The shortest side is across from 30°.",
    "Find which side you know, solve for x, then scale the others.",
  ]),
  math("Trigonometry", ["Law of Cosines", "Law of Sines"], "AcPbqw9qHvQ", "Law of sines and law of cosines", [
    "Use these for triangles without a right angle. The ACT usually gives you the formula.",
    "Law of sines: a/sin A = b/sin B. Use it when you know an angle and the side across from it.",
    "Law of cosines: c² = a² + b² − 2ab cos C. Use it with two sides and the angle between them, or all three sides.",
  ]),
  math("Trigonometry", ["Unit Circle", "Advanced Trigonometry"], "H0QveRy8OgY", "Trigonometric graphs and the unit circle", [
    "On the unit circle, a point at angle θ is (cos θ, sin θ).",
    "Know the signs by quadrant: all positive in I, sine in II, tangent in III, cosine in IV.",
    "For y = a sin(bx) + d, amplitude is |a|, period is 2π/b and d shifts the midline.",
  ]),

  math("Trigonometry", ["Trig Graphs", "Graphs of Trig Functions"], "bm8oYKKlCXI", "How to graph sine and cosine functions", [
    "In y = a sin(bx) + d, the amplitude is |a| and d moves the graph up or down.",
    "The period is 2π/b, so sin(3x) repeats every 2π/3.",
    "Sine starts at its middle height; cosine starts at its highest point.",
  ]),
  math("Trigonometry", ["Amplitude & Midline"], "_ZcGEwMOTDc", "Amplitude, period and midline from a graph", [
    "The midline is halfway between the highest and lowest points: (max + min) / 2.",
    "The amplitude is the distance from the midline to the top: (max − min) / 2.",
    "The period is how far along x the graph goes before it repeats.",
  ]),
  math("Trigonometry", ["Sinusoidal Models"], "7q9eHwP2Smw", "Interpreting trig graphs in real situations", [
    "The midline is the average level and the amplitude is how far it swings from there.",
    "The period is the time for one full cycle. In the equation, b = 2π / period.",
    "Check your equation with the starting value to choose between sine and cosine.",
  ]),
  math("Trigonometry", ["Trig Identities"], "35fxto48HZY", "Cofunction identities: examples and practice", [
    "Sine and cosine swap for angles that add to 90°: sin(90° − θ) = cos θ.",
    "The same works for tangent and cotangent.",
    "In a right triangle, the sine of one acute angle is the cosine of the other.",
  ]),
  math("Trigonometry", ["Pythagorean Identity"], "EY7BZWqS0UM", "Pythagorean trig identities", [
    "sin²θ + cos²θ = 1, so 1 − sin²θ = cos²θ and 1 − cos²θ = sin²θ.",
    "Factor out a common number first: 3 − 3sin²θ = 3(1 − sin²θ) = 3cos²θ.",
    "Then cancel what the top and bottom share.",
  ]),
  math("Trigonometry", ["Angle of Depression"], "7ONj6TKvi2g", "Angles of elevation and depression", [
    "Both angles are measured from a horizontal line, never from the vertical.",
    "The angle of depression from the top equals the angle of elevation from the bottom.",
    "Draw the right triangle, label the sides, then pick sine, cosine or tangent.",
  ]),
  math("Trigonometry", ["Inverse Trig"], "OnLMQ1c8bGg", "Using trigonometry to find angles", [
    "Use an inverse function when you know two sides and want the angle.",
    "Pick the ratio first: if sin θ = 4/9, then θ = sin⁻¹(4/9).",
    "sin⁻¹ means \"the angle whose sine is,\" not 1 / sin.",
  ]),
  math("Trigonometry", ["Area of a Triangle"], "_i9t-ldjG7o", "Area of a triangle with trigonometry", [
    "With two sides and the angle between them, area = ½ab sin C.",
    "The angle has to be the one between the two sides you use.",
    "sin 30° = ½ comes up often, so know it by heart.",
  ]),
  math("Trigonometry", ["Trig Equations"], "hBk7OnEYPcw", "How to solve trigonometric equations", [
    "Move everything to one side and factor. Don't divide by sin θ or cos θ, or you lose solutions.",
    "Set each factor equal to zero and solve for the sine or cosine.",
    "Use the unit circle to count every angle in the range you're given.",
  ]),

  // Math: Number and Quantity
  math("Number and Quantity", ["Percentages", "Percent Change", "Simple Interest", "Fractions & Percents", "Percents"], "PR6RCtpMlEE", "ACT Math: percent problems", [
    "\"Percent of\" means multiply: 30% of 80 is 0.3 × 80.",
    "Percent change = (new − old) / old. Always divide by the original amount.",
    "Simple interest is I = Prt. Two percent changes in a row don't add; multiply the factors instead.",
  ]),
  math("Number and Quantity", ["Ratios", "Ratios & Proportions", "Rates", "Unit Conversion"], "s0RBRkehzwo", "Unit rates, ratios and proportions", [
    "Set up a proportion with matching units in the same spot, then cross-multiply.",
    "A unit rate is an amount per one: divide the total by the number of units.",
    "Convert units by multiplying by fractions equal to 1, like 60 min / 1 hr, so units cancel.",
  ]),
  math("Number and Quantity", ["Exponents", "Exponents & Radicals", "Exponent Rules", "Rational Exponents"], "KIxoYTYiZj0", "Mastering exponent and radical simplification", [
    "Multiply same bases by adding exponents; divide by subtracting; raise a power by multiplying.",
    "x⁰ = 1, x⁻ⁿ = 1/xⁿ, and x^(1/n) is the nth root of x.",
    "Simplify radicals by pulling out perfect squares: √72 = √36 · √2 = 6√2.",
  ]),
  math("Number and Quantity", ["Complex Numbers"], "oO0bfYpBKEw", "ACT Math: complex and imaginary numbers", [
    "i = √−1, so i² = −1. Powers of i repeat every four: i, −1, −i, 1.",
    "Add and multiply like binomials, then replace i² with −1.",
    "To divide, multiply top and bottom by the conjugate (a + bi becomes a − bi).",
  ]),

  math("Number and Quantity", ["Matrices", "Determinants"], "FNKj6N6pBgw", "ACT Math: multiplying matrices and determinants", [
    "To multiply, go across a row of the first matrix and down a column of the second, then add the products.",
    "The entry in row 2, column 1 uses row 2 of the first and column 1 of the second.",
    "The determinant of a 2 × 2 matrix is ad − bc.",
  ]),
  math("Number and Quantity", ["Vectors"], "3Hv-7OOvdK0", "Vectors on the ACT", [
    "Add vectors by adding matching parts: ⟨3, −2⟩ + ⟨2, 14⟩ = ⟨5, 12⟩.",
    "Multiplying by a number multiplies both parts.",
    "The length (magnitude) of ⟨a, b⟩ is √(a² + b²).",
  ]),
  math("Number and Quantity", ["Scientific Notation"], "yX6Mq9whsX0", "Scientific notation: multiplying and dividing", [
    "Handle the front numbers and the powers of 10 separately.",
    "Multiply powers of 10 by adding exponents; divide by subtracting them.",
    "If the front number isn't between 1 and 10, move the decimal and adjust the exponent.",
  ]),
  math("Number and Quantity", ["Fractions", "Fractions & Decimals"], "GvLIEiqxS6s", "Fractions: add, subtract, multiply and divide", [
    "To add or subtract, rewrite with a common denominator first.",
    "To multiply, go straight across. To divide, flip the second fraction and multiply.",
    "Turn mixed numbers into improper fractions before you multiply.",
    "To turn a decimal into a fraction, write it over 10, 100 or 1,000 and simplify.",
  ]),

  // Math: Statistics and Probability
  math("Statistics and Probability", ["Conditional Probability", "Sets & Venn Diagrams"], "ebhGxECUTXY", "Conditional probability: tables, trees and Venn diagrams", [
    "Probability = favorable outcomes / total outcomes.",
    "\"Given that\" shrinks the total to just that group: P(A | B) = P(A and B) / P(B).",
    "In a two-way table, find the row or column for the given condition and use its total as the denominator.",
  ]),
  math("Statistics and Probability", ["Counting", "Combinatorics"], "TG48TVsbgHw", "ACT Math: permutations and combinations", [
    "Fundamental counting principle: multiply the number of choices at each step.",
    "Use permutations when order matters (president, vice president) and combinations when it doesn't (a committee).",
    "nCr = n! / (r!(n − r)!). Your calculator has nPr and nCr buttons.",
  ]),
  math("Statistics and Probability", ["Mean", "Averages", "Median", "Mean & Median", "Mean & Standard Deviation", "Spread"], "hh-BTKjDhz4", "ACT Math: mean, median and mode", [
    "Mean = sum ÷ count. If you know the mean and the count, you know the sum.",
    "Median is the middle value after sorting; with an even count, average the two middle ones.",
    "Standard deviation measures spread. Adding the same number to every value doesn't change it.",
  ]),
  math("Statistics and Probability", ["Spread & Box Plots", "Histograms", "Data Interpretation"], "y92-K4NtJFc", "Box plots, dot plots and histograms", [
    "A box plot shows the minimum, Q1, median, Q3 and maximum. The box is the middle 50%.",
    "Range = max − min; interquartile range = Q3 − Q1.",
    "In a histogram, bar heights are counts for each interval, so add bars to answer \"how many\" questions.",
  ]),
  math("Statistics and Probability", ["Scatterplots & Trends"], "QY2dlLZhp0A", "Scatter plots and lines of best fit", [
    "Points rising left to right show a positive relationship; falling shows a negative one.",
    "The line of best fit's slope is the predicted change in y for each one-unit increase in x.",
    "Use the line to estimate values, not to prove one thing causes another.",
  ]),
  math("Statistics and Probability", ["Expected Value"], "CBgCR1kHSUI", "Expected value of a probability distribution", [
    "Expected value = sum of (each value × its probability).",
    "The probabilities in a distribution must add up to 1, which helps you find a missing one.",
    "Expected value is a long-run average, so it doesn't have to be one of the possible outcomes.",
  ]),

  math("Statistics and Probability", ["Probability"], "lWAdPyvm400", "Probability: independent and dependent events", [
    "Probability = outcomes you want ÷ all possible outcomes.",
    "For \"and,\" multiply. Without replacement, the second total is one smaller.",
    "For \"not\" or \"at least one,\" find the opposite and subtract from 1.",
    "Two dice have 36 outcomes. List the pairs that work.",
  ]),
  math("Statistics and Probability", ["Independence"], "sjnlPi_O9UU", "Independent events with two-way tables", [
    "Two events are independent when one doesn't change the chance of the other.",
    "Test it: P(A and B) should equal P(A) × P(B).",
    "Or compare P(A | B) with P(A). If they match, the events are independent.",
  ]),
  math("Statistics and Probability", ["Residuals"], "pNQqKWkovbE", "Calculating a residual", [
    "Residual = actual value − predicted value.",
    "Get the predicted value by plugging x into the line of best fit.",
    "A positive residual means the actual point sits above the line.",
  ]),

  // English: Grammar and Usage
  english("Grammar and Usage", ["Subject-Verb Agreement"], "GbftslsNi1o", "ACT English: subject-verb agreement", [
    "Find the real subject and cross out phrases in between, like \"of the students\" or \"along with her friends.\"",
    "Singular subjects take singular verbs (the box of pens is), plural take plural (the boxes are).",
    "Each, every, everyone, neither and either are singular.",
  ]),
  english("Grammar and Usage", ["Pronouns", "Pronoun Case"], "HC5GVNcKo2E", "Pronoun case", [
    "Use subject pronouns (I, he, she, they, who) for the doer and object pronouns (me, him, her, them, whom) after verbs and prepositions.",
    "With a pair like \"my friend and I,\" drop the other person and see which sounds right alone.",
    "A pronoun must clearly point to one noun and match it in number: \"the company\" is it, not they.",
  ]),
  english("Grammar and Usage", ["Verb Tense", "Verb Forms"], "9lfwu6YNwyU", "ACT verb tense", [
    "Keep the tense consistent with the rest of the sentence and paragraph unless the timeline changes.",
    "Look for time clues like \"yesterday,\" \"since 2010\" or \"by next year.\"",
    "After have, has or had use the past participle: \"had gone,\" never \"had went.\"",
  ]),
  english("Grammar and Usage", ["Word Choice", "Idioms", "Commonly Confused Words"], "C84qd1TPCZs", "ACT English: effective word choice and diction", [
    "Pick the word with the exact meaning the sentence needs, not just one that sounds formal.",
    "Watch commonly confused words: affect/effect, than/then, its/it's.",
    "Idiom questions test which preposition goes with a word, like \"capable of\" or \"different from.\"",
  ]),

  { ...english("Grammar and Usage", ["Pronouns", "Relative Pronouns"], "XPdr9W-V1zk", "ACT English: who, whom, that and which", [
    "Use who for the person doing the action and whom for the person receiving it.",
    "Try he or him in its place: he goes with who, him goes with whom.",
    "Who is for people and which is for things. Whose shows possession.",
    "\"Which\" with a comma adds extra information; \"that\" with no comma is needed for the meaning.",
  ]), when: /\b(who|whom|which)\b/i },
  english("Grammar and Usage", ["Pronoun Clarity", "Clarity"], "rFuswt2-j8A", "Vague pronoun reference", [
    "Every it, they, this or which must point to one clear noun.",
    "If two nouns could fit, replace the pronoun with the noun.",
    "The clearest choice is often the one that names the thing.",
  ]),

  // English: Punctuation
  english("Punctuation", ["Commas", "Unnecessary Commas"], "Qn5uX7s5UW8", "Comma rules for the ACT", [
    "Use a comma with a FANBOYS word (for, and, nor, but, or, yet, so) to join two complete sentences.",
    "Set off extra information with a pair of commas; the sentence should still work if you remove it.",
    "Never put a single comma between a subject and its verb or between a verb and its object.",
  ]),
  english("Punctuation", ["Semicolons"], "6VCqmpv2lFY", "The two semicolon rules for ACT English", [
    "A semicolon joins two complete sentences, just like a period would.",
    "It can also separate list items that already contain commas.",
    "If either side can't stand alone as a sentence, a semicolon is wrong.",
  ]),
  english("Punctuation", ["Colons", "Dashes"], "du3GqalErEM", "ACT Grammar: colons and dashes", [
    "A colon must follow a complete sentence and introduces a list, explanation or example.",
    "Dashes work like a pair of commas around extra information; don't mix a dash with a comma.",
    "A list or explanation that finishes the sentence can also follow a single dash.",
  ]),
  english("Punctuation", ["Apostrophes"], "My6oGvkHnfY", "When to use apostrophes", [
    "Apostrophes show possession (the dog's bowl) or a missing letter (it's = it is).",
    "Plural possessives put the apostrophe after the s: the students' lockers.",
    "Possessive pronouns never use one: its, theirs, yours, whose.",
  ]),

  english("Punctuation", ["Quotation Punctuation"], "F_yYYoqkZl8", "Quotation mark rules", [
    "Put a comma before a quotation when words like \"she said\" introduce it.",
    "Commas and periods go inside the closing quotation mark in American English.",
    "Skip the comma when the quotation flows into your sentence, as after \"that.\"",
  ]),

  // English: Sentence Structure
  english("Sentence Structure", ["Run-ons & Comma Splices", "Run-on Sentences", "Fragments"], "FfFV71fqNqI", "Fragments, run-ons and comma splices", [
    "A complete sentence needs a subject and a verb, and it can't start with a word that makes it depend on another clause.",
    "Two complete sentences joined by only a comma is a comma splice. Fix it with a period, a semicolon or a comma plus FANBOYS.",
    "Fix a fragment by joining it to the sentence next to it.",
  ]),
  english("Sentence Structure", ["Modifiers"], "2SJjwmFjZI4", "Misplaced and dangling modifiers", [
    "A describing phrase must sit right next to the thing it describes.",
    "If a sentence starts with a phrase like \"Walking to school,\" the next words must name who was walking.",
    "Move the modifier or rewrite the subject so the meaning is clear.",
  ]),
  english("Sentence Structure", ["Parallelism", "Parallel Structure"], "345me9_OY7o", "ACT English grammar: parallelism", [
    "Items in a list or comparison must have the same form: \"to run, to swim and to bike,\" not \"to run, swimming and to bike.\"",
    "Pairs like either/or, not only/but also and both/and need matching structures on each side.",
    "Read the list items one by one after the shared words to hear the mismatch.",
  ]),

  // English: Organization
  english("Organization", ["Transitions"], "iiP2CLTvssE", "ACT English: transition questions", [
    "Read the sentence before and the sentence with the transition, then decide how they relate.",
    "Same direction: also, furthermore, similarly. Contrast: however, yet, in contrast. Cause: therefore, as a result.",
    "If two choices mean the same thing, neither is right.",
  ]),
  english("Organization", ["Sentence Order", "Topic Sentences", "Conclusions", "Supporting Details"], "sfZnZ5HiBMs", "ACT English: passage organization", [
    "A topic sentence introduces what the whole paragraph is about, not one detail in it.",
    "To place a sentence, look for clues: pronouns, time words and ideas that must come before or after.",
    "A good conclusion ties back to the paragraph's or passage's main point instead of adding something new.",
  ]),

  // English: Rhetorical Skills
  english("Rhetorical Skills", ["Adding & Deleting", "Writer's Purpose", "Supporting Details"], "jEfnq3nMa2E", "Adding and deleting sentences questions", [
    "Decide yes or no first: does the sentence fit the paragraph's main focus?",
    "Then pick the reason that matches what the sentence actually does in that spot.",
    "For \"writer's goal\" questions, the answer must do exactly what the question asks, nothing more.",
  ]),
  english("Rhetorical Skills", ["Concision"], "v4_cz-fjSPU", "ACT English: the concise rule", [
    "When choices are all grammatically correct, the shortest clear one is usually right.",
    "Cut repeated ideas: \"annual yearly event\" says the same thing twice.",
    "Omitting the underlined part is often correct when it adds nothing.",
  ]),
  english("Rhetorical Skills", ["Word Choice", "Tone & Style"], "YBy3JKaL3u8", "ACT English rhetorical questions in 5 minutes", [
    "Match the passage's tone: avoid slang in a formal essay and stiff language in a casual one.",
    "Choose the most specific word that fits the context.",
    "Read the question stem closely; rhetorical questions tell you exactly what effect they want.",
  ]),

  // Reading strategies
  lesson("reading", "Main Ideas", undefined, "6MwB6wJHrI8", "How to answer big-picture reading questions", [
    "After each paragraph, sum it up in a few words in your head. Those notes add up to the main idea.",
    "The right main-idea answer covers the whole passage; choices that fit one paragraph are too narrow.",
    "Watch for extreme words like \"always\" or \"proves\" when the passage is more cautious.",
  ]),
  lesson("reading", "Supporting Details", undefined, "UXuHoltkNl4", "How to skim for ACT Reading", [
    "Skim first sentences and key words to build a map of where each topic is in the passage.",
    "For a detail question, use your map to jump to the right paragraph and reread just those lines.",
    "Match the answer to the text, not to what you remember.",
  ]),
  lesson("reading", "Inferences", undefined, "RC0nNTPfu_I", "Decoding inference questions on ACT Reading", [
    "An inference is a small step from what the passage says, not a big guess.",
    "Find the lines the question is about and ask what they must mean.",
    "If an answer needs outside knowledge or goes beyond the text, cross it out.",
  ]),
  lesson("reading", "Author's Purpose", undefined, "3B1ga7hAOGM", "ACT Reading strategies: 6 question types", [
    "Spot the question type first: detail, main idea, inference, purpose, vocabulary or comparison.",
    "Purpose questions ask why a detail is there. Look at what comes right before and after it.",
    "Tone answers should match the author's attitude in the passage as a whole.",
  ]),
  lesson("reading", "Vocabulary in Context", undefined, "Ui_UqZKlCTU", "ACT Reading strategies for slow readers", [
    "For vocabulary in context, cover the word and think of your own replacement, then match it to a choice.",
    "The common meaning of a word is often the trap; the passage may use a less common one.",
    "If you read slowly, answer line-reference questions first since they don't need the whole passage.",
  ]),

  // Science strategies
  lesson("science", "Data Interpretation", undefined, "NXdIFK9XVcs", "ACT Science: data representation strategy", [
    "Go straight to the figure the question names and find the variables on the axes.",
    "Describe the trend in a few words: as X goes up, Y goes up, down or levels off.",
    "For values between or beyond the data, follow the trend to estimate.",
  ]),
  lesson("science", "Research Summaries", undefined, "mVLt3WC24tU", "ACT Science: research summaries", [
    "Find what the scientists changed (independent variable), what they measured (dependent) and what stayed the same (controls).",
    "Compare experiments by spotting the one thing that's different between them.",
    "Questions about a new trial want the design that changes only one variable.",
  ]),
  lesson("science", "Conflicting Viewpoints", undefined, "ZNozHLeTV5A", "ACT Science: conflicting viewpoints step by step", [
    "Read one viewpoint at a time and write a one-line summary of each scientist's claim.",
    "Note where they agree as well as where they disagree; questions ask about both.",
    "For new evidence, decide which claim it supports by checking it against each summary.",
  ]),
];

/**
 * The lesson for a question's skill, else its topic's strategy lesson, else the subject's overview.
 * `text` is the question and its choices, for lessons that only fit some of a skill's questions.
 */
export function lessonFor(subject: string, topic?: string | null, skill?: string | null, text = ""): Lesson | undefined {
  const mine = LESSONS.filter((l) => l.subject === subject);
  const taught = skill ? mine.filter((l) => l.skills?.includes(skill) && (!l.when || l.when.test(text))) : [];
  return (
    taught.find((l) => l.when) ??
    taught.find((l) => l.topic === topic) ??
    taught[0] ??
    mine.find((l) => topic && l.topic === topic && !l.skills) ??
    mine.find((l) => !l.topic)
  );
}
