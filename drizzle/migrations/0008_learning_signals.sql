-- Learning signals on each answer, used for spaced review, calibration and mistake analysis.
-- Both are optional: the app keeps working (without these features) until this is applied.

alter table public.attempts
  add column if not exists confidence smallint check (confidence between 1 and 3), -- 3 sure, 2 think so, 1 guessing
  add column if not exists mistake text check (mistake in ('concept', 'misread', 'calculation', 'careless', 'time')); -- the student's own tag for a wrong answer
