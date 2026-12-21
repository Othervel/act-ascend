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

Passed:
- No pack leans on one narrow skill: the most repeated skill is at most 17% of a pack.
- Every topic in each section appears in every full pack.
- The correct letter is spread evenly (each letter is 20–30% of a pack's answers).

Gaps to fix in the next packs:
- **Too few hard questions in English and Science**: 3–5 of 50, against 7–11 in Math and Reading. The next English and Science packs should aim for about 10 hard questions.
- **Only one Science pack**, and only 7 Conflicting Viewpoints questions in it.
- **Trigonometry has 3 questions per Math pack.** That roughly matches the test's weighting, but it's thin for a student drilling that topic.
