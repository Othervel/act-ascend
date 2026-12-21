# Study research behind the plan, review and practice features

The sources below were read as search excerpts, not in full. Check the original before quoting a number in public copy.

| Finding | What the site does | Source |
|---|---|---|
| Retesters gained about 1.1 Composite points on average, English the most (1.7), Math the least (0.9), with wide variation | The FAQ promises a small gain, and untried topics start with English | ACT R2274, "Six Things About Score Gains From Retesting" |
| Practice testing beats rereading (g about 0.5) | Every study task is a question set | Yang et al. 2021, pubmed.gov/33683913 |
| Spaced review beats cramming, and the best gap grows with time until the test | Review boxes of 1, 3, 7, 16 and 35 days | Cepeda et al. 2008, pubmed.ncbi.nlm.nih.gov/19076480 |
| Mixed math practice beats blocked practice (d about 0.8) | Today's set mixes sections and topics | Rohrer et al. 2020, ies.ed.gov/ncee/wwc/Study/88770 |
| Worked examples help (g about 0.5) | Step-by-step explanations | Barbieri et al. 2023, doi 10.1007/s10648-023-09745-1 |
| Detailed feedback helps more than right/wrong (d about 0.5) | Each wrong choice is explained | Wisniewski et al. 2020, doi 10.3389/fpsyg.2019.03087 |

Our own design choices, not findings:

- Science stays out of plans and full tests unless the student picks it, because it isn't in the Composite.
- The last full test is at least five days before the real one, and every question still in review comes back five days before it.
- Timed sets use one clock for the whole set, like the real test, and show answers at the end.

Left out because the evidence doesn't support them: "never change your answer" (Kruger et al. 2005) and learning styles (Pashler et al. 2008).

## Interface

Figma Community refuses automated visitors, so no shared designs were used. These principles come from Figma's own guides (UI design best practices, Fitts' law, button states):

- One main action: "Start today's set" is the only lime button on the light dashboard.
- Show things when they matter: the Science tile appears only for students who take or practice Science, and unfinished diagnostics are hidden.
- Easy targets: the confidence buttons are 48px tall.
- Orientation: roadmap weeks with a full test are labeled.
