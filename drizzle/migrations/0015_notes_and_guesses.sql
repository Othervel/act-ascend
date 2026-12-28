-- Notes to yourself, "fixed" labels on corrected questions, and our score guess against the real score.

create table public.question_notes (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  note text not null check (char_length(note) between 1 and 200),
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
alter table public.question_notes enable row level security;
revoke all on public.question_notes from anon;
grant select, insert, update, delete on public.question_notes to authenticated;
grant all on public.question_notes to service_role;
create policy "own notes" on public.question_notes for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Set when a student's report leads to a correction. Students see the date on the question.
alter table public.questions add column if not exists fixed_on date;

create table public.score_guesses (
  user_id uuid not null references auth.users(id) on delete cascade,
  test_date date not null,
  estimate int not null check (estimate between 1 and 36),
  low int not null check (low between 1 and 36),
  high int not null check (high between 1 and 36),
  guessed_at timestamptz not null default now(),
  real_score int check (real_score between 1 and 36),
  real_at timestamptz,
  primary key (user_id, test_date)
);
alter table public.score_guesses enable row level security;
revoke all on public.score_guesses from anon, authenticated;
grant select, delete on public.score_guesses to authenticated;
grant all on public.score_guesses to service_role;
create policy "own guesses" on public.score_guesses for select to authenticated using (user_id = auth.uid());
create policy "delete own guesses" on public.score_guesses for delete to authenticated using (user_id = auth.uid());

-- Keeps the latest estimate from the week before the test. It can't change once test day starts.
create or replace function public.save_guess(estimate int, low int, high int)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  t date;
begin
  select p.test_date into t from public.profiles p where p.id = auth.uid();
  if t is null or public.trap_today() not between t - 7 and t - 1 then return; end if;
  insert into public.score_guesses as g (user_id, test_date, estimate, low, high) values (auth.uid(), t, estimate, low, high)
    on conflict (user_id, test_date) do update set estimate = excluded.estimate, low = excluded.low, high = excluded.high, guessed_at = now()
    where g.real_score is null;
end $$;
revoke all on function public.save_guess(int, int, int) from public, anon;
grant execute on function public.save_guess(int, int, int) to authenticated;

-- The student's choice: adds the real score next to our guess, once.
create or replace function public.save_real_score(t date, score int)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.trap_today() <= t then raise exception 'Come back after your test.' using errcode = 'P0001'; end if;
  update public.score_guesses g set real_score = score, real_at = now() where g.user_id = auth.uid() and g.test_date = t and g.real_score is null;
end $$;
revoke all on function public.save_real_score(date, int) from public, anon;
grant execute on function public.save_real_score(date, int) to authenticated;

-- How close the guesses were. Nothing under 50 real scores, then only in steps of 10, so no single score can be worked out from a change.
create or replace function public.guess_report()
returns json
language sql
stable
security definer
set search_path = public
as $$
  with all_real as (select estimate, low, high, real_score, row_number() over (order by real_at, user_id) as k, count(*) over () as total from public.score_guesses where real_score is not null),
  counted as (select * from all_real where total >= 50 and k <= total / 10 * 10)
  select case when count(*) = 0 then null else json_build_object(
    'students', count(*),
    'average_miss', round(avg(abs(estimate - real_score)), 1),
    'within_2', round(100.0 * count(*) filter (where abs(estimate - real_score) <= 2) / count(*)),
    'in_range', round(100.0 * count(*) filter (where real_score between low and high) / count(*))) end
  from counted
$$;
revoke all on function public.guess_report() from public;
grant execute on function public.guess_report() to anon, authenticated;
