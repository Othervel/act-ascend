-- Security checks for the row-level security and grading rules. Fails loudly on the first broken rule.
-- Run on a throwaway Postgres (never on Supabase), from the repo root:
--   createdb act_test && for f in drizzle/tests/supabase-stub.sql drizzle/migrations/0*.sql drizzle/tests/security.sql; do psql -v ON_ERROR_STOP=1 -q -d act_test -f "$f" || break; done
-- Prints "security checks passed" when every rule holds.

create function pg_temp.denied(stmt text) returns void language plpgsql as $$
begin
  execute stmt;
  raise exception 'NOT DENIED: %', stmt using errcode = 'P0002';
exception when others then
  if sqlstate = 'P0002' then raise; end if;
end $$;
create function pg_temp.check(ok boolean, what text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'FAILED: %', what; end if;
end $$;
grant execute on all functions in schema pg_temp to anon, authenticated;

insert into auth.users (id, raw_user_meta_data) values
  ('00000000-0000-0000-0000-00000000000a', '{}'),
  ('00000000-0000-0000-0000-00000000000b', jsonb_build_object('full_name', repeat('N', 500)));
insert into public.user_roles (user_id, role) values ('00000000-0000-0000-0000-00000000000a', 'admin');
insert into public.questions (id, subject, topic, difficulty, question_text, choices, correct_index, explanation) values
  ('10000000-0000-0000-0000-000000000001', 'math', 'Algebra', 'easy', '1+1?', '["1","2","3","4"]', 1, 'Two.'),
  ('10000000-0000-0000-0000-000000000002', 'math', 'Algebra', 'easy', '2+2?', '["4","5","6","7"]', 0, 'Four.');
select pg_temp.check((select char_length(name) from public.profiles where id = '00000000-0000-0000-0000-00000000000b') = 80, 'sign-up name is capped');

-- Student
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000b', false);
select pg_temp.denied('select correct_index from public.questions');
select pg_temp.denied('select explanation from public.questions');
select pg_temp.check((select count(*) from public.questions) = 2, 'students read question text');
select pg_temp.check((select count(*) from public.question_keys(array['10000000-0000-0000-0000-000000000001'::uuid])) = 0, 'no key before answering');
select pg_temp.denied($q$insert into public.attempts (question_id, correct) values ('10000000-0000-0000-0000-000000000001', true)$q$);
select pg_temp.denied('update public.attempts set correct = true');
select pg_temp.denied($q$insert into public.user_roles (user_id, role) values ('00000000-0000-0000-0000-00000000000b', 'admin')$q$);
select pg_temp.denied($q$insert into public.questions (subject, topic, difficulty, question_text, choices, correct_index) values ('math','x','easy','x','["a"]',0)$q$);
select pg_temp.denied('select public.admin_users()');
select pg_temp.check(not public.has_role('00000000-0000-0000-0000-00000000000a', 'admin'), 'has_role answers only about yourself');
select pg_temp.check((select correct from public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000001","selected":3}]')) = false, 'wrong answer graded wrong');
select pg_temp.check((select correct from public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000002","selected":0,"seconds":99999,"confidence":3}]', null, 'smart')) = true, 'right answer graded right');
select pg_temp.check((select confidence from public.attempts where question_id = '10000000-0000-0000-0000-000000000002') = 3, 'confidence saved');
select pg_temp.check((select correct from public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000001","selected":99}]')) = false, 'out-of-range answer graded wrong');
select pg_temp.check((select max(time_spent_sec) from public.attempts) = 3600, 'time spent is capped');
select pg_temp.check((select correct_index from public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000002","selected":1}]', null, 'full_test')) is null, 'tests get no key back');
select public.change_test_answer((select id from public.attempts where mode = 'full_test'), 0, 30);
select pg_temp.check((select correct from public.attempts where mode = 'full_test'), 'changed test answer is regraded');
select pg_temp.denied($q$select public.change_test_answer((select id from public.attempts where mode = 'smart'), 1)$q$);
select public.tag_mistake((select id from public.attempts where selected_index = 3), 'careless');
select pg_temp.check((select mistake from public.attempts where selected_index = 3) = 'careless', 'mistake tag saved');
select pg_temp.denied($q$select public.tag_mistake((select id from public.attempts where selected_index = 3), 'hacked')$q$);
select pg_temp.denied($q$update public.attempts set mistake = 'concept'$q$);
select pg_temp.check((select count(*) from public.question_keys(array['10000000-0000-0000-0000-000000000001'::uuid])) = 1, 'key after answering');
-- Answers saved from the device's queue: the app's own ids, so a resend saves once and the first answer stands.
select pg_temp.check((select correct from public.submit_answers('[{"id":"20000000-0000-0000-0000-000000000001","question_id":"10000000-0000-0000-0000-000000000002","selected":0,"mode":"daily"}]')), 'queued answer graded');
select pg_temp.check((select correct from public.submit_answers('[{"id":"20000000-0000-0000-0000-000000000001","question_id":"10000000-0000-0000-0000-000000000002","selected":1,"mode":"daily"}]', null, 'untimed', true)), 'a resend keeps the first practice answer');
select pg_temp.check((select mode from public.attempts where id = '20000000-0000-0000-0000-000000000001') = 'daily', 'each answer keeps its own mode');
select pg_temp.check((select correct from public.submit_answers('[{"id":"20000000-0000-0000-0000-000000000002","question_id":"10000000-0000-0000-0000-000000000002","selected":1,"mode":"full_test"}]')) is null, 'queued test answer hides the key');
select public.submit_answers('[{"id":"20000000-0000-0000-0000-000000000002","question_id":"10000000-0000-0000-0000-000000000002","selected":0,"mode":"full_test"}]', null, 'untimed', true);
select pg_temp.check((select correct from public.attempts where id = '20000000-0000-0000-0000-000000000002'), 'a test answer can change');
select public.submit_answers('[{"id":"20000000-0000-0000-0000-000000000003","question_id":"10000000-0000-0000-0000-000000000001","selected":1,"at":"2001-01-01"}]');
select pg_temp.check((select created_at > now() - interval '1 minute' from public.attempts where id = '20000000-0000-0000-0000-000000000003'), 'answers cannot be dated far back');
select pg_temp.denied($q$select public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000001","selected":1,"session_id":"30000000-0000-0000-0000-000000000009"}]')$q$);
select pg_temp.denied($q$select public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000002","selected":0}]', null, 'hacker')$q$);
select pg_temp.denied($q$select public.submit_answers('[]')$q$);
select pg_temp.denied($q$select public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000002","selected":0}]', gen_random_uuid())$q$);
select pg_temp.denied('update public.profiles set daily_goal = 2000000000 where id = auth.uid()');
select pg_temp.denied($q$update public.profiles set name = repeat('A', 81) where id = auth.uid()$q$);
select pg_temp.denied($q$update public.profiles set test_date = '1900-01-01' where id = auth.uid()$q$);
select pg_temp.denied($q$update public.profiles set weak_sections = '{math,nonsense}' where id = auth.uid()$q$);
select pg_temp.denied($q$insert into public.question_reports (question_id, message) select '10000000-0000-0000-0000-000000000001', 'r' from generate_series(1, 31)$q$);
select pg_temp.denied($q$insert into public.feedback (message) select 'f' from generate_series(1, 11)$q$);
reset role;
insert into public.attempts (user_id, question_id, correct) select '00000000-0000-0000-0000-00000000000b', '10000000-0000-0000-0000-000000000001', false from generate_series(1, 1000);
set role authenticated;
select pg_temp.denied($q$select public.submit_answers('[{"question_id":"10000000-0000-0000-0000-000000000002","selected":0}]')$q$);

-- Admin (here, another student)
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select pg_temp.check((select count(*) from public.submit_answers('[{"id":"20000000-0000-0000-0000-000000000002","question_id":"10000000-0000-0000-0000-000000000002","selected":1,"mode":"full_test"}]', null, 'untimed', true)) = 0, 'someone else''s answer id saves nothing');
reset role;
select pg_temp.check((select correct from public.attempts where id = '20000000-0000-0000-0000-000000000002'), 'someone else''s answer is unchanged');
set role authenticated;
select pg_temp.denied($q$select public.tag_mistake((select id from public.attempts where selected_index = 3), 'concept')$q$);
select pg_temp.denied($q$select public.change_test_answer((select id from public.attempts where mode = 'full_test'), 1)$q$);
select pg_temp.check((select count(*) from public.question_keys(array['10000000-0000-0000-0000-000000000001'::uuid, '10000000-0000-0000-0000-000000000002'])) = 2, 'admins read every key');
update public.questions set correct_index = 2 where id = '10000000-0000-0000-0000-000000000001';
select pg_temp.check((select k.correct_index from public.question_keys(array['10000000-0000-0000-0000-000000000001'::uuid]) k) = 2, 'admins edit keys');

-- Signed out
reset role; set role anon;
select set_config('request.jwt.claim.sub', '', false);
select pg_temp.denied($q$select public.has_role('00000000-0000-0000-0000-00000000000a', 'admin')$q$);
select pg_temp.denied($q$select public.submit_answers('[]')$q$);
select pg_temp.denied('select * from public.feedback');
select pg_temp.denied($q$insert into public.feedback (message) select 'anon' from generate_series(1, 61)$q$);
reset role;
select 'security checks passed';
