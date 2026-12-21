# Question bank: research rules and diversity audit

## Rules for writing new questions

Research is for understanding how the ACT tests a skill, never for copying.

1. Before writing, study how the ACT tests the skill: official specifications and free sample questions on act.org, plus reputable prep explanations of common traps.
2. Name the underlying skill (for example, "write a linear equation from a rate described in words").
3. Write a brand-new scenario, numbers, passage or data set. Never reword an existing question.
4. Write the answer choices so each wrong one matches a real student mistake.
5. Solve it independently, then check the answer and the explanation a second time.
6. Never say or imply that a question comes from an official ACT test.
7. Log the research in the table below.

### Research log

| Source | URL | Topic | What it showed | How it shaped the questions |
| --- | --- | --- | --- | --- |
| ACT, enhanced test design framework | https://www.act.org/content/dam/act/unsecured/documents/R2519-Design-Framework-for-the-ACT-Enhancements-2026-02.pdf | All sections | Section lengths, reporting categories, Science optional | Pack sizes, categories and the Composite formula |
| ACT, Preparing for the ACT 2025–2026 | https://www.act.org/content/dam/act/unsecured/documents/Preparing-for-the-ACT-e.pdf | All sections | Official question formats and directions | Question formats and directions |
| ACT College and Career Readiness Standards, English and Science (read only as search excerpts; the full pages were not reachable) | https://www.act.org/content/act/en/college-and-career-readiness/standards/english-standards.html | English, Science | Upper bands ask for transitions and wording chosen from the whole essay's purpose, and exact use of sophisticated words | English set 4: conclusion, whole-essay purpose and connotation questions. The Science excerpts gave no skill wording, so Science set 2 targets the gaps in the audit below |
| ACT, College and Career Readiness Standards, Math and Science (search excerpts only) | https://www.act.org/content/dam/act/unsecured/documents/CCRS-ScienceStandards.pdf | Math, Science | Right-triangle ratios sit in the 28-32 band, the unit circle and trig graphs in 33-36; top Science bands combine several displays | Math set 4 difficulty and 10 trigonometry skills; Science set 3 combining and design questions |
| Haladyna, Downing and Rodriguez 2002, item-writing review (search excerpts only) | https://bookdown.org/stefanmosjos/manualesitems/_book/haladyna-2002.html | All sections | Wrong choices should be plausible and alike in content and length | Every wrong choice in both sets comes from one named mistake |

Add a row whenever new research shapes a pack.

## Diversity audit (December 2026)

Reproduce it with `bun scripts/audit-packs.ts`.

| Pack | Questions | Distinct skills | Most repeated skill | Hard questions |
| --- | --- | --- | --- | --- |
| Math diagnostic | 30 | 30 | 1 (3%) | 8 |
| English diagnostic | 30 | 20 | Transitions, 3 (10%) | 4 |
| Reading diagnostic | 24 | 16 | Locating Details, 4 (17%) | 4 |
| English practice 1 | 25 | 20 | 3 (12%) | 3 |
| Math practice 1 | 50 | 45 | 2 (4%) | 8 |
| Reading practice 1 | 25 | 16 | 3 (12%) | 3 |
| English practice 2 | 50 | 19 | Transitions, 5 (10%) | 5 |
| Math practice 2 | 50 | 43 | 2 (4%) | 8 |
| Reading practice 2 | 50 | 19 | 6 (12%) | 11 |
| Science practice 1 | 50 | 25 | Reading Graphs, 5 (10%) | 4 |
| English practice 3 | 50 | 23 | Commas, 6 (12%) | 3 |
| Math practice 3 | 50 | 48 | 2 (4%) | 7 |
| Reading practice 3 | 50 | 18 | 7 (14%) | 9 |
| English practice 4 | 25 | 17 | Semicolons, 3 (12%) | 9 |
| Science practice 2 | 25 | 17 | Evaluating Hypotheses, 3 (12%) | 10 |
| Math practice 4 | 25 | 25 | 1 (4%) | 8 |
| Science practice 3 | 25 | 22 | Combining Results, 2 (8%) | 9 |

Passed:
- No pack leans on one narrow skill: the most repeated skill is at most 17% of a pack.
- Every topic in each section appears in every full pack.
- The right answer is the single longest choice in at most 36% of any pack (chance is about 25%). Reading packs were at 60-88% until December 2026, when wrong choices were lengthened; a test now fails any pack above 40%.
- The correct letter is spread evenly (each letter is 20–30% of a pack's answers).

Gaps to fix in the next packs:
- **Hard questions in English and Science**: the 50-question packs have only 3-5 each. English set 4 (9 of 25) and Science set 2 (10 of 25) start to close this; keep about a third of new questions hard.
- **Science has 100 questions in three packs.** Set 3 added longer passages, an engineering design test and more experiment-design questions. It is still the smallest section.
- **Trigonometry** was thin, at about 3 questions per Math pack. Math set 4 adds 10 on skills no earlier pack covered.
