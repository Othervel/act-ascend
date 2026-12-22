-- Security pass: the database grades answers, answer keys stay hidden until a student answers,
-- profile fields have limits, feedback and reports are rate limited, and has_role only answers about yourself.
-- Needs 0008_learning_signals (and 0009_talk_it_out) first (confidence and mistake columns). Apply together with the app release that
-- calls submit_answers and question_keys: older app builds insert attempts directly and read correct_index, which this stops.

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
-- answers: [{"question_id": uuid, "selected": int or null, "seconds": int, "confidence": 1-3 or null}, ...]
-- Tests (diagnostic, full_test) get no keys back, so a student can't peek and then change a test answer.
create or replace function public.submit_answers(answers jsonb, p_session uuid default null, p_mode text default 'untimed')
returns table (attempt_id uuid, question_id uuid, correct boolean, correct_index int, explanation text)
language plpgsql volatile security definer set search_path = public as $$
#variable_conflict use_column
declare
  uid uuid := auth.uid();
  hide boolean := p_mode in ('diagnostic', 'full_test');
begin
  if uid is null then
    raise exception 'sign in first' using errcode = '42501';
  end if;
  if jsonb_typeof(answers) is distinct from 'array' or jsonb_array_length(answers) not between 1 and 200 then
    raise exception 'send 1 to 200 answers' using errcode = '22023';
  end if;
  if p_mode not in ('untimed', 'timed', 'smart', 'review', 'diagnostic', 'full_test', 'missed', 'bookmarks', 'daily') then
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
    select (e->>'question_id')::uuid as qid, (e->>'selected')::int as sel, (e->>'seconds')::int as secs, (e->>'confidence')::int as conf, t.ord
    from jsonb_array_elements(answers) with ordinality as t(e, ord)
  ),
  graded as (
    select gen_random_uuid() as aid, i.qid, i.ord, q.correct_index as key, q.explanation as expl,
      case when i.sel between 0 and jsonb_array_length(q.choices) - 1 then i.sel end as sel,
      least(greatest(coalesce(i.secs, 0), 0), 3600) as secs,
      case when i.conf between 1 and 3 then i.conf end as conf
    from input i
    join public.questions q on q.id = i.qid
  ),
  saved as (
    insert into public.attempts (id, user_id, question_id, selected_index, correct, time_spent_sec, confidence, mode, session_id)
    select g.aid, uid, g.qid, g.sel, coalesce(g.sel = g.key, false), g.secs, g.conf, p_mode, p_session
    from graded g
    returning 1
  )
  select g.aid, g.qid,
    case when hide then null else coalesce(g.sel = g.key, false) end,
    case when hide then null else g.key end,
    case when hide then null else g.expl end
  from graded g order by g.ord;
end $$;
revoke all on function public.submit_answers(jsonb, uuid, text) from public, anon;
grant execute on function public.submit_answers(jsonb, uuid, text) to authenticated;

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
