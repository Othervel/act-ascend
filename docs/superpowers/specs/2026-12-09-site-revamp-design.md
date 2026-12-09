# Site revamp design

## Intent
Make every page of ACT Ascend feel like one polished product and give students a far more
detailed study plan. The owner's only fixed rule: keep the colors (paper, ink, lime). They
approved "no database change" and said new features are welcome.

## Goals
- One visual system on every page: Archivo wide headlines, Inter body, existing tokens.
- A roadmap that explains itself: phases, week themes, score checkpoints, per-task time,
  the reason a task is there, the lesson to read, suggested days, a calendar view and a
  test-day checklist.
- Dashboard "Today" card fed by the roadmap.
- Practice picker shows per-topic accuracy; analytics adds a topic grid.
- Plain, short copy.

## Non-goals and anti-goals
- No database migration, no new dependencies, no color changes.
- No fake reviews, testimonials or student counts.
- Must not regress accessibility (axe clean, 44px touch targets, reduced motion respected).

## Approaches
1. Visual polish only. Cheap, but the roadmap stays thin.
2. **Chosen:** polish plus a richer roadmap derived in code from existing rows (task week,
   type, topic, completed) and the student's attempts. No Supabase step for the owner.
3. Roadmap with a migration (per-day tasks, notes). Rejected by the owner.

## Design decisions
- Roadmap detail is a pure function `describePlan(tasks, attempts, profile, now)` in
  `src/lib/roadmap.ts`, unit tested. Phases by fraction of plan: first 25% Foundation,
  to 75% Build, then Test-ready; the last week is Final week. Week theme is the week's
  practice topics joined. Score checkpoints interpolate from the current estimate to the
  goal. Minutes: practice 15, review 20, full test 175. Suggested days spread tasks
  across the week, full test on Saturday.
- Week detail drawer becomes a full panel showing why/lesson/minutes/day.
- Calendar view: week rows by day columns, toggled with the road via PillTabs.
- Test-day checklist is static content in `src/config/testday.ts`.
- Builder's call: exact layouts and copy, following the frontend-design guidance.
</content>
</invoke>
