-- Security pass: the database grades answers, answer keys stay hidden until a student answers,
-- profile fields have limits, feedback and reports are rate limited, and has_role only answers about yourself.
-- Apply together with the app release that calls submit_answers and question_keys: older app builds
-- insert attempts directly and read correct_index, which this migration stops.

-- One transaction: if any step fails nothing changes, so the old app keeps working and the file can be run again.
begin;

-- 1. Answer keys. Students read every question column except correct_index and explanation.
revoke select on public.questions from authenticated;
grant select (id, subject, topic, difficulty, passage_id, question_text, choices, source_tag, created_at, figure, skill, category, qtype, position)
  on public.questions to authenticated;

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
-- answers: [{"question_id": uuid, "selected": int or null}, ...]; p_seconds goes on the first answer.
create or replace function public.submit_answers(answers jsonb, p_session uuid default null, p_mode text default 'untimed', p_seconds int default 0)
returns table (question_id uuid, correct boolean, correct_index int, explanation text)
language plpgsql volatile security definer set search_path = public as $$
#variable_conflict use_column
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'sign in first' using errcode = '42501';
  end if;
  if jsonb_typeof(answers) is distinct from 'array' or jsonb_array_length(answers) not between 1 and 200 then
    raise exception 'send 1 to 200 answers' using errcode = '22023';
  end if;
  if p_mode not in ('untimed', 'timed', 'diagnostic', 'full_test', 'missed', 'bookmarks', 'daily') then
    raise exception 'unknown mode' using errcode = '22023';
  end if;
  if p_session is not null and not exists (select 1 from public.sessions s where s.id = p_session and s.user_id = uid) then
    raise exception 'not your session' using errcode = '42501';
  end if;
  -- A full test is 180 questions, so 1,000 an hour only stops scripts.
  if (select count(*) from public.attempts a where a.user_id = uid and a.created_at > now() - interval '1 hour') >= 1000 then
    raise exception 'Too many answers in the last hour. Take a break and try again soon.' using errcode = '54000';
  end if;

  return query
  with input as (
    select (e->>'question_id')::uuid as qid, (e->>'selected')::int as sel, t.ord
    from jsonb_array_elements(answers) with ordinality as t(e, ord)
  ),
  graded as (
    select i.qid, i.ord, q.correct_index as key, q.explanation as expl,
      case when i.sel between 0 and jsonb_array_length(q.choices) - 1 then i.sel end as sel
    from input i
    join public.questions q on q.id = i.qid
  ),
  saved as (
    insert into public.attempts (user_id, question_id, selected_index, correct, time_spent_sec, mode, session_id)
    select uid, g.qid, g.sel, coalesce(g.sel = g.key, false),
      case when g.ord = 1 then least(greatest(coalesce(p_seconds, 0), 0), 3600) else 0 end,
      p_mode, p_session
    from graded g
    returning 1
  )
  select g.qid, coalesce(g.sel = g.key, false), g.key, g.expl from graded g order by g.ord;
end $$;
revoke all on function public.submit_answers(jsonb, uuid, text, int) from public, anon;
grant execute on function public.submit_answers(jsonb, uuid, text, int) to authenticated;

-- Students can still read and delete their own attempts, but not write or edit them.
revoke insert, update on public.attempts from authenticated;

-- 3. Profile limits, matching the goals form. Clean existing rows first so the checks apply.
update public.profiles set name = left(name, 60) where char_length(name) > 60;
update public.profiles set daily_goal = least(greatest(daily_goal, 5), 200) where daily_goal not between 5 and 200;
update public.profiles set test_date = null where test_date not between date '2020-01-01' and date '2035-12-31';
update public.profiles set weak_sections = array(
    select w from unnest(weak_sections) w where w in ('english', 'math', 'reading', 'science'))
  where not weak_sections <@ array['english', 'math', 'reading', 'science'];
alter table public.profiles
  add constraint profiles_name_length check (name is null or char_length(name) <= 60),
  add constraint profiles_daily_goal_range check (daily_goal between 5 and 200),
  add constraint profiles_test_date_range check (test_date is null or test_date between date '2020-01-01' and date '2035-12-31'),
  add constraint profiles_weak_sections_known check (weak_sections <@ array['english', 'math', 'reading', 'science']);

-- New accounts: keep a long sign-up name from breaking the name limit.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name) values (new.id, left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'), 60))
  on conflict (id) do nothing;
  return new;
end $$;

-- 4. Rate limits on what students and visitors can send.
-- shortcut: signed-out feedback shares one site-wide budget (no identity to count by); add a CAPTCHA if real visitors hit it.
create or replace function public.limit_feedback() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.user_id is not null then
    if (select count(*) from public.feedback where user_id = new.user_id and created_at > now() - interval '1 hour') >= 5 then
      raise exception 'You''ve sent a lot of feedback this hour. Try again later.' using errcode = '54000';
    end if;
  elsif (select count(*) from public.feedback where user_id is null and created_at > now() - interval '10 minutes') >= 20 then
    raise exception 'Feedback is busy right now. Try again in a few minutes.' using errcode = '54000';
  end if;
  return new;
end $$;
drop trigger if exists limit_feedback on public.feedback;
create trigger limit_feedback before insert on public.feedback for each row execute function public.limit_feedback();

create or replace function public.limit_question_reports() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.question_reports where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'You''ve sent a lot of reports today. Try again tomorrow.' using errcode = '54000';
  end if;
  return new;
end $$;
drop trigger if exists limit_question_reports on public.question_reports;
create trigger limit_question_reports before insert on public.question_reports for each row execute function public.limit_question_reports();

commit;
