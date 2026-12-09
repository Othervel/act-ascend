# Site revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish every page into one visual system and make the roadmap detailed, with no database change.

**Architecture:** Roadmap detail comes from a pure, tested `describePlan` in `src/lib/roadmap.ts` built from existing `roadmap_tasks` rows, attempts and the profile. Per-topic accuracy is a tested `topicAccuracy` in `src/lib/stats.ts`, used by the dashboard, practice picker and analytics. Visual changes stay in the existing shared components (`src/components/act/ui.tsx`, `AppShell.tsx`).

**Tech Stack:** TanStack Start, React 19, Tailwind v4, shadcn/ui, Motion, vitest.

**Spec:** `docs/superpowers/specs/2026-12-09-site-revamp-design.md`

## Global Constraints
- Keep every color token in `src/styles.css` as it is. No new dependencies. No migrations.
- Respect reduced motion; 44px touch targets on coarse pointers; axe clean.
- No fake testimonials, reviews or user counts. Sentence-case, plain copy.
- Formulas stay in `src/config/formulas.ts`, grammar rules in `src/config/grammar.ts`.

## Review Focus
- A plan with 1 week (test date next week): phase must be "Final week", checkpoint equals goal.
- No goal score (`target_score` null): checkpoints are omitted, not NaN.
- No attempts yet: "why" text says the topic is untried instead of "0 of 0".
- Tasks for a topic with no formulas or grammar rules: no "review first" link.
- Test date in the past or missing: plan still renders with 4 weeks and no countdown.

---

### Task 1: Plan description logic

**Files:** Modify `src/lib/roadmap.ts`; create `src/config/testday.ts`; test `src/test/roadmap.test.ts`.

**Interfaces — produces:**
```ts
export type Phase = "Foundation" | "Build" | "Test-ready" | "Final week";
export type TaskDetail = { minutes: number; day: string; why: string; reviewFirst: string | null };
export type WeekDetail = { week: number; phase: Phase; theme: string; checkpoint: number | null; minutes: number };
export function phaseFor(week: number, weeks: number): Phase;
export function taskMinutes(type: PlanTask["type"]): number;          // practice 15, review 20, full_test 125
export function weekDetails(tasks: { week: number; type: string; topic: string | null }[], start: number | null, goal: number | null): WeekDetail[];
export function taskDetail(task: { week: number; type: string; topic: string | null }, index: number, attempts: { topic?: string | null; correct: boolean }[]): TaskDetail;
export const TEST_DAY: { title: string; items: string[] }[];         // in testday.ts
```

- [ ] Write tests: `phaseFor(1,1)==="Final week"`, `phaseFor(1,8)==="Foundation"`, `phaseFor(4,8)==="Build"`, `phaseFor(7,8)==="Test-ready"`; `taskMinutes("full_test")===125`; `weekDetails` checkpoints rise from start to goal and the last equals goal, and are `null` when goal or start is null; theme joins the week's practice topics with " + " and is "Full test and review" when the week has none; `taskDetail` why is "You got 4 of 10 right on Algebra." for 10 attempts with 4 correct, and "You haven't tried Algebra yet." with none; `reviewFirst` is "/tools" for a topic with formulas or grammar rules else null; full_test day is "Saturday".
- [ ] Run `npx vitest run src/test/roadmap.test.ts`; expect FAIL.
- [ ] Implement. Days: practice/review tasks are spread across Mon, Wed, Fri, Sun by index within the week.
- [ ] Run tests; expect PASS. Commit.

### Task 2: Topic accuracy

**Files:** Modify `src/lib/stats.ts`; test `src/test/stats.test.ts`.

**Produces:** `export function topicAccuracy(list: { topic?: string | null; correct: boolean }[]): Map<string, { right: number; total: number; pct: number }>`

- [ ] Test: two Algebra attempts, one correct → `{ right: 1, total: 2, pct: 50 }`; null topics ignored.
- [ ] Implement, run, commit.

### Task 3: Roadmap page

**Files:** Modify `src/routes/_authenticated/roadmap.tsx`.

**Consumes:** Task 1.

- [ ] Header with phase strip (four phases, current highlighted), hours left this week, score checkpoint.
- [ ] Road stop labels show the week theme and phase.
- [ ] Week drawer rows show minutes, suggested day, why, and a "Review first" link to `/tools`.
- [ ] PillTabs toggle "Road" / "Calendar"; calendar is week rows with Mon–Sun columns placing tasks by suggested day.
- [ ] Final-week panel with the `TEST_DAY` checklist; "Refresh with my latest results" panel when the current week is complete.
- [ ] Verify with Playwright mock (`scratchpad/e2e`), axe clean. Commit.

### Task 4: Dashboard, practice picker, analytics

**Files:** `src/routes/_authenticated/dashboard.tsx`, `practice/index.tsx`, `analytics.tsx`.

**Consumes:** Tasks 1 and 2.

- [ ] Dashboard "Today" card: the first incomplete roadmap task with its minutes and a Start link; build-plan prompt when there's no plan.
- [ ] Practice topic chips show `pct%` from `topicAccuracy`, weakest marked.
- [ ] Analytics topic grid: every topic in TOPICS as a cell shaded by accuracy, with the number printed in it.
- [ ] Verify with Playwright mock and axe. Commit.

### Task 5: Sitewide polish

**Files:** `src/components/act/ui.tsx`, `AppShell.tsx`, `src/styles.css` (no token changes), session, tools, bookmarks, settings, auth, legal pages.

- [ ] `PageTitle` uses `display-wide`; consistent section spacing.
- [ ] Session results screen leads with score and next step; explanation block styled.
- [ ] CSS view transitions on route change, disabled under reduced motion.
- [ ] Screenshot each page at phone and desktop; fix what looks off. Commit.

### Task 6: Verify and ship
- [ ] `npx tsc --noEmit -p .`, `npx vitest run`, `npx eslint --rule 'prettier/prettier: off' src` all clean.
- [ ] Code review of the branch diff; fix findings.
- [ ] Send screenshots to the owner, then push.
</content>
