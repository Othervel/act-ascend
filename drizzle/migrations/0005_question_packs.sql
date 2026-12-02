-- Question packs: built-in sets of questions an admin loads with one tap from Admin → Question packs.
-- Extra details power the diagnostic score report (skills, official ACT categories, problem types).

alter table public.questions
  add column if not exists figure text,       -- picture path under the site, e.g. /figures/math/diag-07.svg
  add column if not exists skill text,        -- fine-grained skill, e.g. "Ratios"
  add column if not exists category text,     -- official ACT reporting category
  add column if not exists qtype text,        -- problem type, e.g. "Word Problem" or the passage genre
  add column if not exists position int;      -- order within a fixed test such as a diagnostic

alter table public.passages add column if not exists source_tag text;

create index if not exists questions_source_tag_idx on public.questions (source_tag, position);
