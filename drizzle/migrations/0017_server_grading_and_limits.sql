-- Security pass: the database grades answers, answer keys stay hidden until a student answers,
-- profile fields have limits, and has_role only answers about yourself.
-- Run supabase/games-update.sql (migrations 0012 to 0016) first: this file needs their columns and replaces
-- nothing they add. Apply together with the app release that saves answers through submit_answers and reads keys
-- through question_keys: older app builds insert attempts directly and read correct_index, which this stops.

-- One transaction: if any step fails nothing changes, so the old app keeps working and the file can be run again.
begin;
do $$ begin
  if to_regclass('public.chains') is null then raise exception 'Run supabase/games-update.sql first, then this again.'; end if;
end $$;

-- 1. Answer keys. Students read every question column except correct_index and explanation.
-- A column added to questions later needs its own grant, or students' question loads fail.
revoke select on public.questions from authenticated;
do $$ begin
  execute (select format('grant select (%s) on public.questions to authenticated', string_agg(quote_ident(column_name), ', '))
    from information_schema.columns
    where table_schema = 'public' and table_name = 'questions' and column_name not in ('correct_index', 'explanation'));
end $$;

-- has_role only answers about the caller, so nobody can probe whether another account is an admin.
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select _user_id = auth.uid() and exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke all on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated;

-- Keys for questions the student has already answered (admins get every key).
create or replace function public.question_keys(ids uuid[])
returns table (id uuid, correct_index int, explanation text)
language sql stable security definer set search_path = public as $$
  select q.id, q.correct_index, q.explanation
  from public.questions q
  where q.id = any(ids)
    and (public.has_role(auth.uid(), 'admin')
      or exists (select 1 from public.attempts a where a.question_id = q.id and a.user_id = auth.uid()))
$$;
revoke all on function public.question_keys(uuid[]) from public, anon;
grant execute on function public.question_keys(uuid[]) to authenticated;

-- 2. Grading. Attempts are written only here, graded against the stored key.
-- answers: [{"id": uuid, "question_id": uuid, "selected": int or null, "seconds": int, "confidence": 1-3 or null,
--            "mode": text, "session_id": uuid or null, "at": when it was answered}, ...]; every field but question_id is optional.
-- The app makes each id itself, so sending an answer twice saves it once: the first one stands, unless p_overwrite
-- is set and it's a test answer (a test answer can change until its section ends).
-- Each row comes back as saved. Tests (diagnostic, full_test) get no key back, so a student can't peek mid-test.
drop function if exists public.submit_answers(jsonb, uuid, text);
create or replace function public.submit_answers(answers jsonb, p_session uuid default null, p_mode text default 'untimed', p_overwrite boolean default false)
returns table (attempt_id uuid, question_id uuid, correct boolean, correct_index int, explanation text)
language plpgsql volatile security definer set search_path = public as $$
#variable_conflict use_column
declare
  uid uuid := auth.uid();
  bad_session uuid;
begin
  if uid is null then
    raise exception 'sign in first' using errcode = '42501';
  end if;
  if jsonb_typeof(answers) is distinct from 'array' or jsonb_array_length(answers) not between 1 and 200 then
    raise exception 'send 1 to 200 answers' using errcode = '22023';
  end if;
  answers := (select jsonb_agg(jsonb_build_object(
      'id', coalesce(e->>'id', gen_random_uuid()::text), 'mode', coalesce(e->>'mode', p_mode),
      'session_id', case when e ? 'session_id' then e->>'session_id' else p_session::text end) || (e - 'id' - 'mode' - 'session_id') order by t.ord)
    from jsonb_array_elements(answers) with ordinality as t(e, ord));
  if exists (select 1 from jsonb_array_elements(answers) e
      where e->>'mode' not in ('untimed', 'timed', 'smart', 'review', 'diagnostic', 'full_test', 'missed', 'bookmarks', 'daily')) then
    raise exception 'unknown mode' using errcode = '22023';
  end if;
  select (e->>'session_id')::uuid into bad_session from jsonb_array_elements(answers) e
    where e->>'session_id' is not null
      and not exists (select 1 from public.sessions s where s.id = (e->>'session_id')::uuid and s.user_id = uid)
    limit 1;
  if bad_session is not null then
    -- 23503 like a missing foreign key, so the app's save queue retries the answer without its set.
    raise exception 'session_id % is not yours', bad_session using errcode = '23503';
  end if;
  -- A full test is 180 questions, so these only stop scripts. Answers can be dated up to a day back, so the daily count catches those.
  if (select count(*) from public.attempts a where a.user_id = uid and a.created_at > now() - interval '1 hour') >= 1000
    or (select count(*) from public.attempts a where a.user_id = uid and a.created_at > now() - interval '1 day') >= 5000 then
    raise exception 'Too many answers. Take a break and try again soon.' using errcode = '54000';
  end if;

  insert into public.attempts as a (id, user_id, question_id, selected_index, correct, time_spent_sec, confidence, mode, session_id, created_at)
  select g.id, uid, q.id, v.sel, coalesce(v.sel = q.correct_index, false), g.secs, g.conf, g.mode, g.sid, g.at
  from (
    select (e->>'id')::uuid as id, (e->>'question_id')::uuid as qid, e->>'mode' as mode, (e->>'session_id')::uuid as sid,
      (e->>'selected')::int as sel0,
      least(greatest(coalesce((e->>'seconds')::int, 0), 0), 3600) as secs,
      case when (e->>'confidence')::int between 1 and 3 then (e->>'confidence')::int end as conf,
      case when (e->>'at')::timestamptz between now() - interval '1 day' and now() then (e->>'at')::timestamptz else now() end as at
    from jsonb_array_elements(answers) e
  ) g
  join public.questions q on q.id = g.qid
  cross join lateral (select case when g.sel0 between 0 and jsonb_array_length(q.choices) - 1 then g.sel0 end as sel) v
  on conflict (id) do update
    set selected_index = excluded.selected_index, correct = excluded.correct, time_spent_sec = excluded.time_spent_sec
    where p_overwrite and a.user_id = uid and a.question_id = excluded.question_id and a.mode in ('diagnostic', 'full_test');

  return query
  select a.id, a.question_id,
    case when a.mode in ('diagnostic', 'full_test') then null else a.correct end,
    case when a.mode in ('diagnostic', 'full_test') then null else q.correct_index end,
    case when a.mode in ('diagnostic', 'full_test') then null else q.explanation end
  from jsonb_array_elements(answers) with ordinality as t(e, ord)
  join public.attempts a on a.id = (e->>'id')::uuid and a.user_id = uid
  join public.questions q on q.id = a.question_id
  order by t.ord;
end $$;
revoke all on function public.submit_answers(jsonb, uuid, text, boolean) from public, anon;
grant execute on function public.submit_answers(jsonb, uuid, text, boolean) to authenticated;

-- Tests let a student go back and change an answer within a section; only test answers can change, and they are regraded here.
create or replace function public.change_test_answer(p_attempt uuid, p_selected int, p_seconds int default 0)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  update public.attempts a
  set selected_index = case when p_selected between 0 and jsonb_array_length(q.choices) - 1 then p_selected end,
      correct = coalesce(p_selected = q.correct_index, false),
      time_spent_sec = least(greatest(coalesce(p_seconds, 0), 0), 3600)
  from public.questions q
  where a.id = p_attempt and a.user_id = auth.uid() and a.mode in ('diagnostic', 'full_test') and q.id = a.question_id;
  if not found then
    raise exception 'not your test answer' using errcode = '42501';
  end if;
end $$;
revoke all on function public.change_test_answer(uuid, int, int) from public, anon;
grant execute on function public.change_test_answer(uuid, int, int) to authenticated;

-- The student's own tag for why an answer was wrong (the column's check lists the allowed tags).
create or replace function public.tag_mistake(p_attempt uuid, p_mistake text)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  update public.attempts set mistake = p_mistake where id = p_attempt and user_id = auth.uid();
  if not found then
    raise exception 'not your answer' using errcode = '42501';
  end if;
end $$;
revoke all on function public.tag_mistake(uuid, text) from public, anon;
grant execute on function public.tag_mistake(uuid, text) to authenticated;

-- Students can still read and delete their own attempts, but not write or edit them.
revoke insert, update on public.attempts from authenticated;

-- 3. Profile limits, matching the goals form. Clean existing rows first so the checks apply.
-- Names (80 characters) and the feedback and report limits come from the December 28 update (in supabase/games-update.sql).
update public.profiles set daily_goal = least(greatest(daily_goal, 5), 200) where daily_goal not between 5 and 200;
update public.profiles set test_date = null where test_date not between date '2020-01-01' and date '2035-12-31';
update public.profiles set weak_sections = array(
    select w from unnest(weak_sections) w where w in ('english', 'math', 'reading', 'science'))
  where not weak_sections <@ array['english', 'math', 'reading', 'science'];
alter table public.profiles
  drop constraint if exists profiles_daily_goal_range,
  drop constraint if exists profiles_test_date_range,
  drop constraint if exists profiles_weak_sections_known,
  add constraint profiles_daily_goal_range check (daily_goal between 5 and 200),
  add constraint profiles_test_date_range check (test_date is null or test_date between date '2020-01-01' and date '2035-12-31'),
  add constraint profiles_weak_sections_known check (weak_sections <@ array['english', 'math', 'reading', 'science']);

commit;
