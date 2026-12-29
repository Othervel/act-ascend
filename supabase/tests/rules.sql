\set QUIET on
create function pg_temp.ok(what text, yes boolean) returns void language plpgsql as $$ begin if yes is not true then raise exception 'FAILED: %', what; end if; end $$;
create function pg_temp.fails(what text, sql text) returns void language plpgsql as $$
begin
  begin execute sql; exception when others then return; end;
  raise exception 'FAILED: % should be refused', what;
end $$;
grant execute on all functions in schema pg_temp to public;
insert into auth.users (id, email) values ('00000000-0000-0000-0000-00000000000a', 'admin@x.com'), ('00000000-0000-0000-0000-000000000001', 'Sam@x.com'), ('00000000-0000-0000-0000-000000000002', 'b@x.com');
insert into user_roles (user_id, role) values ('00000000-0000-0000-0000-00000000000a', 'admin');
insert into questions (id, subject, topic, difficulty, question_text, choices, correct_index) values ('00000000-0000-0000-0000-0000000000f1', 'math', 'Algebra', 'easy', 'q', '["a","b","c","d"]', 0);
insert into attempts (user_id, question_id, correct) select id, '00000000-0000-0000-0000-0000000000f1', true from auth.users;

-- The filter
select pg_temp.ok('blocks: ' || t, talk_problem(t) is not null) from unnest(array['i want to die honestly', 'i dont want to be here anymore', 'Kill yourself loser', 'im gonna kms if i fail', 'my number is five five', 'lets meet at the library', 'whats your snap', 'hmu later ok', 'me at gmail dot com', 'sam (at) mail thing', 'call 405-555-0199 now', 'how old are you anyway', 's​uicide is on my mind', 'you are a dickhead', 'where do you live']) t;
select pg_temp.ok('allows: ' || t, talk_problem(t) is null) from unnest(array['The passage about Moby-Dick is about obsession', 'Plug 1000000000 into the function', 'The rapeseed oil experiment controls for heat', 'Fire-retardant fabric is the control group', 'The lines meet at the point (2, 3)', 'I live by the rule: isolate x first', 'I got stuck after I factored it', 'Charles Dickens uses a comma here', 'Mass times acceleration is the assumption']) t;
select pg_temp.ok('holds: ' || t, talk_suspicious(t)) from unnest(array['405 555 01 99 ok', 'four oh five five five five oh one nine nine', 'd i s c o r d is better', 'im 15 btw lol', 'you are so stupid']) t;
select pg_temp.ok('no hold: ' || t, not talk_suspicious(t)) from unnest(array['Distribute the 3 first, then combine like terms', 'The slope is 4 and the intercept is -2']) t;

set role authenticated;
set request.uid = '00000000-0000-0000-0000-000000000001';
select talk_join('MathOwl');
select pg_temp.ok('first posts wait', talk_post('00000000-0000-0000-0000-0000000000f1', 'solved', 'Distribute first, then combine ' || k) = 'pending') from generate_series(1, 3) k;
set request.uid = '00000000-0000-0000-0000-00000000000a';
select talk_moderate(id, 'keep') from (select id from talk_queue() limit 2) x;
set request.uid = '00000000-0000-0000-0000-000000000001';
select pg_temp.ok('two approved is not enough', talk_post('00000000-0000-0000-0000-0000000000f1', 'solved', 'Another way to see it is this') = 'pending');
set request.uid = '00000000-0000-0000-0000-00000000000a';
select talk_moderate(id, 'keep') from talk_queue();
set request.uid = '00000000-0000-0000-0000-000000000001';
select pg_temp.ok('approved posts go live', talk_post('00000000-0000-0000-0000-0000000000f1', 'solved', 'Now this one is live right away') = 'live');
select pg_temp.ok('odd text still waits', talk_post('00000000-0000-0000-0000-0000000000f1', 'solved', 'im 15 btw and this was easy') = 'pending');

-- Report, then delete: gone for students, still there for the admin
set request.uid = '00000000-0000-0000-0000-000000000002';
select talk_report(id) from talk_thread('00000000-0000-0000-0000-0000000000f1') where body like 'Now this one%';
set request.uid = '00000000-0000-0000-0000-000000000001';
select talk_delete(id) from talk_thread('00000000-0000-0000-0000-0000000000f1') where body like 'Now this one%';
select pg_temp.ok('author no longer sees it', not exists (select 1 from talk_thread('00000000-0000-0000-0000-0000000000f1') where body like 'Now this one%'));
set request.uid = '00000000-0000-0000-0000-00000000000a';
select pg_temp.ok('admin still reads it', exists (select 1 from talk_queue() where body like 'Now this one%' and deleted and reports = 1));

-- Deleting doesn't reset the hourly limit
set request.uid = '00000000-0000-0000-0000-000000000001';
select talk_delete(id) from talk_thread('00000000-0000-0000-0000-0000000000f1') where mine;
select talk_post('00000000-0000-0000-0000-0000000000f1', 'solved', 'Filling up the hour with post ' || k) from generate_series(1, 4) k;
select pg_temp.fails('an 11th post in an hour', $$select talk_post('00000000-0000-0000-0000-0000000000f1', 'solved', 'One more post than allowed')$$);

-- A ban outlives the account
set request.uid = '00000000-0000-0000-0000-00000000000a';
select talk_moderate(id, 'ban') from talk_queue() where body like 'Now this one%';
reset role;
delete from auth.users where id = '00000000-0000-0000-0000-000000000001';
insert into auth.users (id, email) values ('00000000-0000-0000-0000-000000000003', 'sam+new@x.com');
set role authenticated;
set request.uid = '00000000-0000-0000-0000-000000000003';
select pg_temp.ok('told they are banned', (talk_me()->>'banned')::boolean);
select pg_temp.fails('joining again after a ban', $$select talk_join('NewOwl')$$);
select pg_temp.fails('reading the ban list', $$select * from talk_bans$$);

-- Profiles and floods
update profiles set name = 'Sam', test_date = trap_today() + 1 where id = auth.uid();
select pg_temp.fails('faking last seen', $$update profiles set last_seen_at = now() where id = auth.uid()$$);
insert into profiles (id, name) values (auth.uid(), 'Sam') on conflict (id) do update set id = excluded.id, name = excluded.name;
select pg_temp.fails('a very long name', $$update profiles set name = repeat('x', 81) where id = auth.uid()$$);
insert into feedback (message, created_at) select 'hi', now() - interval '3 days' from generate_series(1, 10);
select pg_temp.fails('an 11th feedback in a day', $$insert into feedback (message) values ('hi')$$);

-- Score guesses
select save_guess(24, 22, 26);
select pg_temp.ok('guess saved', (select estimate from score_guesses) = 24);
select pg_temp.fails('real score before the test', $$select save_real_score(trap_today() + 1, 25)$$);
select pg_temp.fails('writing a guess directly', $$update score_guesses set estimate = 36$$);
insert into question_notes (question_id, note) values ('00000000-0000-0000-0000-0000000000f1', 'check the sign');
set request.uid = '00000000-0000-0000-0000-000000000002';
select pg_temp.ok('notes are private', not exists (select 1 from question_notes));
select pg_temp.fails('writing a note for someone else', $$insert into question_notes (user_id, question_id, note) values ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-0000000000f1', 'x')$$);

-- Traps, signed out
set role anon; set request.uid = '';
select pg_temp.ok('hidden under 50', trap_answer(trap_today(), 1, '00000000-0000-0000-0000-0000000000d1')->>'total' is null);
select trap_answer(trap_today(), 1, '00000000-0000-0000-0000-0000000000d1') from generate_series(1, 60);
select pg_temp.ok('one device counts once', trap_result(trap_today())->>'total' is null);
select trap_answer(trap_today(), 2, gen_random_uuid()) from generate_series(1, 49);
select pg_temp.ok('shown at 50', trap_result(trap_today())::text = '{"total" : 50, "picks" : [0, 1, 49, 0]}');
select trap_answer(trap_today() + 1, 2, gen_random_uuid());
select trap_answer(trap_today(), 2, gen_random_uuid()) from generate_series(1, 600);
select pg_temp.ok('one network is capped', (trap_result(trap_today())->>'total')::int = 400);
select trap_event('share', '00000000-0000-0000-0000-0000000000d1');
select pg_temp.fails('reading the device list', $$select * from trap_seen$$);
select pg_temp.fails('the admin report signed out', $$select * from trap_report()$$);
select pg_temp.ok('no score report under 50', guess_report() is null);
reset role;
select pg_temp.ok('no future day counted', not exists (select 1 from trap_picks where day > trap_today()));
insert into auth.users (id, email) select gen_random_uuid(), 'r' || k || '@x.com' from generate_series(1, 57) k;
insert into score_guesses (user_id, test_date, estimate, low, high, real_score, real_at) select id, '2026-10-01', 24, 22, 26, 25, now() from auth.users where email like 'r%';
select pg_temp.ok('report counts in tens', (guess_report()->>'students')::int = 50 and (guess_report()->>'average_miss')::numeric = 1);
\echo All database rules hold.
