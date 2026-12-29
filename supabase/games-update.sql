-- Everything ACT Ascend's database still needs: the December 28 update (migrations 0012 to 0015) and the games (0016).
-- Supabase > SQL Editor > New query > paste all of this > Run. Anything already done is skipped, and it either all works or changes nothing.
do $update$ begin
  if to_regclass('public.talk_members') is null then raise exception 'Run drizzle/migrations/0009_talk_it_out.sql first, then this again.'; end if;

  if to_regclass('public.trap_picks') is null then execute $december$

-- Deleting an account takes everything the student has with it, in one step: either all of it goes or nothing does.
-- Linking each table to the account also means a tab left open somewhere can't write new rows after the account is gone.

-- Rows left by accounts that no longer exist. Nobody can see them, and the links below can't be added while they're here.
delete from public.attempts t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.sessions t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.bookmarks t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.roadmap_tasks t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.question_reports t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.visit_hours t where not exists (select 1 from auth.users u where u.id = t.user_id);
-- Feedback sent while signed out has no user_id and stays.
delete from public.feedback t where t.user_id is not null and not exists (select 1 from auth.users u where u.id = t.user_id);

-- Without these, removing each practice session reads the whole answers table, which is what made long histories slow to delete.
create index if not exists attempts_session_idx on public.attempts (session_id);
create index if not exists sessions_user_idx on public.sessions (user_id);
create index if not exists roadmap_tasks_user_idx on public.roadmap_tasks (user_id);
create index if not exists question_reports_user_idx on public.question_reports (user_id);
create index if not exists feedback_user_idx on public.feedback (user_id);

alter table public.attempts drop constraint if exists attempts_user_fkey;
alter table public.attempts add constraint attempts_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.sessions drop constraint if exists sessions_user_fkey;
alter table public.sessions add constraint sessions_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.bookmarks drop constraint if exists bookmarks_user_fkey;
alter table public.bookmarks add constraint bookmarks_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.roadmap_tasks drop constraint if exists roadmap_tasks_user_fkey;
alter table public.roadmap_tasks add constraint roadmap_tasks_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.question_reports drop constraint if exists question_reports_user_fkey;
alter table public.question_reports add constraint question_reports_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.visit_hours drop constraint if exists visit_hours_user_fkey;
alter table public.visit_hours add constraint visit_hours_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.feedback drop constraint if exists feedback_user_fkey;
alter table public.feedback add constraint feedback_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;

-- For Settings > Download your data. Admins already read all of it.
drop policy if exists "read own feedback" on public.feedback;
create policy "read own feedback" on public.feedback for select to authenticated using (user_id = auth.uid());

-- The server calls this with the service key after checking who is signed in.
create or replace function public.delete_account(uid uuid)
returns void
language plpgsql
volatile
security definer
set search_path = public
set statement_timeout = '60s'
as $$
begin
  delete from public.attempts where user_id = uid; -- first, so removing sessions has no answers left to unlink one by one
  delete from auth.users where id = uid;
end $$;
revoke all on function public.delete_account(uuid) from public, anon, authenticated;
grant execute on function public.delete_account(uuid) to service_role;

-- ACT Talk safety, plus limits so nobody can flood the site. Needs 0009 (ACT Talk) and 0012 (account data).

-- ---------------------------------------------------------------- approval, deletes and bans

alter table public.talk_members
  add column if not exists kept int not null default 0,                    -- posts the admin has approved
  add column if not exists posted_at timestamptz[] not null default '{}'; -- the last hour's posts, which deleting a post doesn't shorten
-- "deleted": its author took it down after a report, so only the admin can still read it.
alter table public.talk_posts add column if not exists deleted boolean not null default false;

-- A scrambled copy of a banned student's email, so deleting the account and signing up again doesn't undo the ban.
create table if not exists public.talk_bans (
  email_hash text primary key,
  created_at timestamptz not null default now()
);
alter table public.talk_bans enable row level security;
revoke all on public.talk_bans from anon, authenticated;
grant all on public.talk_bans to service_role;

create or replace function public.talk_email_hash(uid uuid)
returns text
language sql
stable
security definer
set search_path = public
as $$
  -- "sam+2@x.com" is the same inbox as "sam@x.com".
  select encode(sha256(convert_to(regexp_replace(lower(u.email), '\+[^@]*@', '@'), 'UTF8')), 'hex') from auth.users u where u.id = uid
$$;
revoke all on function public.talk_email_hash(uuid) from public, anon, authenticated;

insert into public.talk_bans (email_hash)
  select h from (select public.talk_email_hash(user_id) as h from public.talk_members where banned) b where h is not null
  on conflict do nothing;

-- ---------------------------------------------------------------- the filter

-- Text as a reader sees it: no invisible characters, one kind of quote mark, single spaces.
create or replace function public.talk_plain(t text)
returns text
language sql
immutable
set search_path = public
as $$
  select regexp_replace(translate(regexp_replace(normalize(t, NFKC), '[\u00AD\u200B-\u200F\u2060\uFEFF]', '', 'g'), '’‘“”', '''''""'), '\s+', ' ', 'g')
$$;
revoke all on function public.talk_plain(text) from public, anon, authenticated;

create or replace function public.talk_problem(t text)
returns text
language sql
immutable
set search_path = public
as $$
  select case
    when p ~* '(\mkys\M|\mkms\M|\munaliv|\m(kill|hurt|harm|cut|cutting|hurting|harming|killing) ?(your|my) ?sel(f|ves)\M|\msuicid|\mself.?harm|\m(want|wanna|going|gonna|ready) (to )?(die|end it all|end my life|disappear forever)\M|\mend(ing)? my (own )?life\M|\mbetter off (dead|without me)\M|\m(don''?t|do not) want to (live|be alive|be here any ?more|exist)\M|\mno reason to live\M|\mi hate my (life|self)\M|\mi hate myself\M)' then
      'We can''t post this here. If you or someone you know is struggling, please call or text 988 any time. It''s free and private.'
    when p ~* '(https?:|www\.|\.(com|net|org|io|gg|me|co|tv|app|link|edu)\M|\m(dot|\(dot\)|\[dot\]) ?(com|net|org|io|gg|edu)\M)' then 'Links can''t be posted. Explain it in your own words.'
    when p ~* '(\S@\S|(^|\s)@\w|\m\w+ ?[\[(]at[\])] ?\w+|\m(gmail|yahoo|hotmail|icloud|outlook) ?(dot|\.)|\mmy (email|gmail|e-mail)\M)' then 'Leave out email addresses and @ names.'
    when p ~ '(\(\d{3}\)\s*\d{3}|\m\d{3}[\s.-]\d{3}[\s.-]\d{4}\M)' then 'Leave out phone numbers.'
    when p ~* '\m(snapchat|my snap|my sc|instagram|insta|my ig|discord|whatsapp|telegram|tiktok|roblox|kik|facetime|dm me|pm me|hmu|hit me up|text me|call me|add me|follow me|message me|my (phone )?number is|(what''?s|whats|gimme|give me|send me) your (number|snap|insta|ig|sc|email|address|phone)|(let''?s|lets|wanna|want to|we (can|could|should)|can we|could we|should we) (meet|hang|link up|video ?chat|facetime)|meet (up|me|irl|in person)|my address|i live (at|on|near|in)|where (do|are) (you|u) (live|from)|what school (do|are) (you|u)|how old (are|r) (you|u)|send (me )?(a )?(pic|pics|photo|photos|selfie))\M' then
      'Keep the talk here: no social accounts, contact details or meeting up.'
    when p ~* '(fuck|\mf+u+c?k+\M|shit|bitch|cunt|\mass(hole)?s?\M|\mdick(s|head)?\M|pussy|\mcock\M|bastard|\mslut|\mwhore|\mfag(s|got|gots)?\M|nigg|\mretard(s|ed)?\M|\mrap(e|ed|es|ing|ist|ists)\M|\mporn|\mnudes?\M|\mstfu\M|\mwtf\M|\mtrann(y|ies)\M|\mchinks?\M|\mspics?\M|\mkikes?\M)' then
      'Please keep it school-friendly and post again.'
  end
  from (select regexp_replace(public.talk_plain(t), '(moby[ -]?dick|philip k\.? dick|dick (tracy|cheney|van dyke)|spic and span|(fire|flame)[ -]retard(ed|s)?)', ' ', 'gi') as p) x
$$;
revoke all on function public.talk_problem(text) from public, anon, authenticated;

-- Not clearly against the rules, but worth a look first: the admin reads these before anyone else, whoever wrote them.
create or replace function public.talk_suspicious(t text)
returns boolean
language sql
immutable
set search_path = public
as $$
  select p ~* '(\m(meet|hang ?out|come over|link up|in person|irl|username|user name|gamertag|my handle|private(ly)?|secret|don''?t tell|your parents|home alone|boyfriend|girlfriend|dating|single|hot|sexy|cute|love you|phone|number me|zoom|address|after school|my school|my teacher)\M|\mi''?m 1[0-9]\M|\m1[0-9] ?(m|f|yo|years old)\M|\m(depress|hopeless|worthless|cutting|overdos|pills|die|dying|dead|kill|gun|weapon|drug|vap(e|ing)|drunk)|\m(hate|stupid|idiot|dumb|ugly|loser|shut up)\M)'
    or regexp_replace(p, '[\s().-]', '', 'g') ~ '\d{10}'                                           -- a phone number with odd spacing
    or p ~* '((zero|one|two|three|four|five|six|seven|eight|nine|oh)[\s,.-]+){6,}'                 -- one spelled out
    or regexp_replace(p, '[^A-Za-z]', '', 'g') ~* '(snapchat|instagram|discord|whatsapp|fuck|suicide|killyourself)' -- s.n.a.p.c.h.a.t
  from (select public.talk_plain(t) as p) x
$$;
revoke all on function public.talk_suspicious(text) from public, anon, authenticated;

-- ---------------------------------------------------------------- posting

create or replace function public.talk_join(name text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  first_name text;
begin
  if auth.uid() is null then raise exception 'Sign in first.' using errcode = 'P0001'; end if;
  if exists (select 1 from public.talk_bans b where b.email_hash = public.talk_email_hash(auth.uid())) then
    raise exception 'You can''t post any more because of an earlier post.' using errcode = 'P0001';
  end if;
  name := btrim(name);
  if name !~ '^[A-Za-z][A-Za-z0-9_]{2,17}$' then
    raise exception 'Use 3 to 18 letters, numbers or underscores, starting with a letter.' using errcode = 'P0001';
  end if;
  if public.talk_problem(replace(name, '_', ' ')) is not null or name ~* '(admin|moderator|actascend|act_ascend|teacher|staff|official|fuck|shit|nigg|bitch|cunt|fagg?ot)' then
    raise exception 'That nickname isn''t allowed. Try another.' using errcode = 'P0001';
  end if;
  select lower(split_part(btrim(p.name), ' ', 1)) into first_name from public.profiles p where p.id = auth.uid();
  if char_length(first_name) >= 3 and position(first_name in lower(name)) > 0 then
    raise exception 'Leave your real name out of it. Make something up.' using errcode = 'P0001';
  end if;
  insert into public.talk_members (user_id, nickname) values (auth.uid(), name) on conflict (user_id) do nothing;
exception when unique_violation then
  raise exception 'Someone already has that nickname.' using errcode = 'P0001';
end $$;

-- Returns 'live', or 'pending' while a post waits for the admin: until three posts are approved, and any time the text looks off.
create or replace function public.talk_post(q uuid, kind text, body text, parent uuid default null)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  m public.talk_members;
  problem text;
  st text;
  recent timestamptz[];
begin
  select * into m from public.talk_members where user_id = auth.uid() for update; -- the lock keeps the hourly limit honest
  if m.user_id is null then raise exception 'Pick a nickname first.' using errcode = 'P0001'; end if;
  if m.banned then raise exception 'You can''t post any more because of an earlier post.' using errcode = 'P0001'; end if;
  if not public.talk_answered(q) then raise exception 'Answer the question first.' using errcode = 'P0001'; end if;
  body := btrim(body);
  if char_length(body) < 10 then raise exception 'Say a little more so it helps someone.' using errcode = 'P0001'; end if;
  if char_length(body) > 800 then raise exception 'Keep it under 800 characters.' using errcode = 'P0001'; end if;
  problem := public.talk_problem(body);
  if problem is not null then raise exception '%', problem using errcode = 'P0001'; end if;
  if kind not in ('solved', 'stuck', 'reply') or (kind = 'reply') <> (parent is not null) then
    raise exception 'That post couldn''t be saved.' using errcode = 'P0001';
  end if;
  if parent is not null and not exists (
    select 1 from public.talk_posts p where p.id = parent and p.question_id = q and p.parent_id is null and p.status = 'live' and not p.deleted
  ) then
    raise exception 'That post isn''t there any more.' using errcode = 'P0001';
  end if;
  recent := array(select x from unnest(m.posted_at) x where x > now() - interval '1 hour');
  if cardinality(recent) >= 10 then
    raise exception 'That''s 10 posts this hour. Try again later.' using errcode = 'P0001';
  end if;
  update public.talk_members set posted_at = recent || now() where user_id = m.user_id;
  st := case when m.approved and not public.talk_suspicious(body) then 'live' else 'pending' end;
  insert into public.talk_posts (question_id, user_id, parent_id, kind, body, status) values (q, auth.uid(), parent, kind, body, st);
  return st;
end $$;

-- A post nobody reported goes for good. A reported one (or one with a reported reply) disappears for students, but stays readable for the admin.
create or replace function public.talk_delete(post uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.talk_posts p set deleted = true
  where p.id = post and p.user_id = auth.uid() and p.status <> 'removed'
    and exists (select 1 from public.talk_reports r join public.talk_posts x on x.id = r.post_id where x.id = p.id or x.parent_id = p.id);
  if not found then
    delete from public.talk_posts p where p.id = post and p.user_id = auth.uid() and p.status <> 'removed' and not p.deleted;
  end if;
end $$;

create or replace function public.talk_me()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object(
    'nickname', (select nickname from public.talk_members where user_id = auth.uid()),
    'approved', coalesce((select approved from public.talk_members where user_id = auth.uid()), false),
    'banned', coalesce((select banned from public.talk_members where user_id = auth.uid()), false)
      or exists (select 1 from public.talk_bans b where b.email_hash = public.talk_email_hash(auth.uid())),
    'helped', (select count(distinct h.user_id) from public.talk_helped h join public.talk_posts p on p.id = h.post_id where p.user_id = auth.uid() and p.status = 'live' and not p.deleted)
  )
$$;

-- shortcut: 1,000 posts is the most one request returns; add paging if a question ever gets near that.
create or replace function public.talk_thread(q uuid)
returns table (id uuid, parent_id uuid, kind text, body text, status text, nickname text, helper boolean, mine boolean, helped bigint, i_helped boolean, created_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.parent_id, p.kind, p.body, p.status, m.nickname,
    (select count(distinct h.user_id) from public.talk_helped h join public.talk_posts o on o.id = h.post_id where o.user_id = p.user_id and o.status = 'live' and not o.deleted) >= 10,
    p.user_id = auth.uid(),
    (select count(*) from public.talk_helped h where h.post_id = p.id),
    exists (select 1 from public.talk_helped h where h.post_id = p.id and h.user_id = auth.uid()),
    p.created_at
  from public.talk_posts p
  join public.talk_members m on m.user_id = p.user_id
  where p.question_id = q and public.talk_answered(q) and not p.deleted
    and (p.status = 'live' or (p.user_id = auth.uid() and p.status <> 'removed'))
  order by 9 desc, p.created_at desc
  limit 1000
$$;

create or replace function public.talk_feed(sort text default 'new')
returns table (id uuid, question_id uuid, subject text, topic text, kind text, body text, nickname text, answered boolean, helped bigint, replies bigint, created_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select f.id, f.question_id, f.subject, f.topic, f.kind, case when f.answered then f.body end, f.nickname, f.answered, f.helped, f.replies, f.created_at
  from (
    select p.id, p.question_id, qu.subject::text as subject, qu.topic::text as topic, p.kind, p.body, m.nickname, public.talk_answered(p.question_id) as answered,
      (select count(*) from public.talk_helped h where h.post_id = p.id) as helped,
      (select count(*) from public.talk_posts r where r.parent_id = p.id and r.status = 'live' and not r.deleted) as replies,
      p.created_at
    from public.talk_posts p
    join public.talk_members m on m.user_id = p.user_id
    join public.questions qu on qu.id = p.question_id
    where p.status = 'live' and not p.deleted and p.parent_id is null and auth.uid() is not null
  ) f
  where sort <> 'unanswered' or (f.kind = 'stuck' and f.replies = 0)
  order by case when sort = 'helpful' then f.helped end desc nulls last, f.created_at desc
  limit 50
$$;

create or replace function public.talk_thank(post uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.talk_posts p where p.id = post and p.status = 'live' and not p.deleted and p.user_id <> auth.uid() and public.talk_answered(p.question_id)) then
    raise exception 'That post isn''t there any more.' using errcode = 'P0001';
  end if;
  delete from public.talk_helped where post_id = post and user_id = auth.uid();
  if not found then insert into public.talk_helped (post_id, user_id) values (post, auth.uid()); end if;
end $$;

-- ---------------------------------------------------------------- the admin's queue

drop function if exists public.talk_queue();
create function public.talk_queue()
returns table (id uuid, question_id uuid, question_text text, kind text, body text, status text, nickname text, first_post boolean, reports bigint, created_at timestamptz, deleted boolean)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'admins only' using errcode = '42501'; end if;
  return query
    select p.id, p.question_id, q.question_text::text, p.kind, p.body, p.status, m.nickname, not m.approved,
      (select count(*) from public.talk_reports r where r.post_id = p.id), p.created_at, p.deleted
    from public.talk_posts p
    join public.talk_members m on m.user_id = p.user_id
    join public.questions q on q.id = p.question_id
    where p.status in ('pending', 'reported')
      or (p.status = 'live' and exists (select 1 from public.talk_reports r where r.post_id = p.id))
    order by (p.status = 'pending'), p.created_at
    limit 200;
end $$;
revoke all on function public.talk_queue() from public, anon;
grant execute on function public.talk_queue() to authenticated;

-- 'keep' puts a post up, and the third approved post lets its author post freely (unless the text looks off).
create or replace function public.talk_moderate(post uuid, action text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  author uuid;
  was text;
  gone boolean;
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'admins only' using errcode = '42501'; end if;
  select p.user_id, p.status, p.deleted into author, was, gone from public.talk_posts p where p.id = post;
  if author is null then return; end if;
  if action = 'keep' then
    -- Its author already took it down, so there is nothing to put back up.
    update public.talk_posts set status = case when gone then 'removed' else 'live' end, cleared = cleared or was <> 'pending' where id = post;
    if was = 'pending' then
      update public.talk_members set kept = kept + 1, approved = approved or kept + 1 >= 3 where user_id = author and not banned;
    end if;
  elsif action = 'remove' then
    update public.talk_posts set status = 'removed' where id = post;
  elsif action = 'ban' then
    update public.talk_members set banned = true, approved = false where user_id = author;
    update public.talk_posts set status = 'removed' where user_id = author;
    insert into public.talk_bans (email_hash) select h from (select public.talk_email_hash(author) as h) x where h is not null on conflict do nothing;
  else
    raise exception 'unknown action';
  end if;
  delete from public.talk_reports where post_id = post;
end $$;

-- ---------------------------------------------------------------- limits elsewhere

-- Feedback and question reports: enough for anyone with something to say, not enough to flood the site.
create or replace function public.limit_rows()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  n int;
begin
  if tg_table_name = 'question_reports' then
    select count(*) into n from public.question_reports r where r.user_id = new.user_id and r.created_at > now() - interval '1 day';
    if n >= 30 then raise exception 'That''s a lot of reports today. Try again tomorrow.' using errcode = 'P0001'; end if;
  elsif new.user_id is not null then
    select count(*) into n from public.feedback f where f.user_id = new.user_id and f.created_at > now() - interval '1 day';
    if n >= 10 then raise exception 'That''s a lot of feedback today. Try again tomorrow.' using errcode = 'P0001'; end if;
  else
    -- Signed-out visitors can't be told apart, so they share one limit.
    select count(*) into n from public.feedback f where f.user_id is null and f.created_at > now() - interval '1 hour';
    if n >= 60 then raise exception 'We''re getting a lot of feedback right now. Try again in an hour.' using errcode = 'P0001'; end if;
  end if;
  new.created_at := now(); -- A made-up date would slip past the count.
  return new;
end $$;
revoke all on function public.limit_rows() from public, anon, authenticated;
create or replace trigger limit_feedback before insert on public.feedback for each row execute function public.limit_rows();
create or replace trigger limit_reports before insert on public.question_reports for each row execute function public.limit_rows();

-- Names: 80 characters at most. A longer one from Google is shortened, so signing up still works.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name) values (new.id, left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'), 80))
  on conflict (id) do nothing;
  return new;
end $$;
alter table public.profiles drop constraint if exists profiles_name_length;
alter table public.profiles add constraint profiles_name_length check (char_length(name) <= 80) not valid;

-- "Last seen" and "joined" come from the server only: students can write just the fields on their profile form.
revoke insert, update on public.profiles from authenticated;
grant insert (id, name, test_date, target_score, daily_goal, weak_sections, onboarded), update (id, name, test_date, target_score, daily_goal, weak_sections, onboarded) on public.profiles to authenticated;

-- Trap of the Day: how many people picked each answer, and how many shared. No names, emails or accounts.

create table public.trap_picks (
  day date not null,
  choice smallint not null check (choice between 0 and 3),
  n int not null default 0,
  primary key (day, choice)
);
create table public.trap_events (
  day date not null,
  kind text not null check (kind in ('share', 'visit', 'start')), -- shared, came from a share, went on to sign up
  n int not null default 0,
  primary key (day, kind)
);
-- A scrambled device or network id, kept two days at most, only so one person can't answer over and over.
create table public.trap_seen (
  who text not null,
  what text not null,
  on_day date not null,
  n int not null default 1,
  primary key (who, what, on_day)
);
-- One random value the scrambling depends on. Nobody but these functions can read it.
create table public.trap_salt (id boolean primary key default true check (id), salt text not null default gen_random_uuid()::text || gen_random_uuid()::text);
insert into public.trap_salt default values;

alter table public.trap_picks enable row level security;
alter table public.trap_events enable row level security;
alter table public.trap_seen enable row level security;
alter table public.trap_salt enable row level security;
revoke all on public.trap_picks, public.trap_events, public.trap_seen, public.trap_salt from anon, authenticated;
grant all on public.trap_picks, public.trap_events, public.trap_seen, public.trap_salt to service_role;

-- The trap changes at midnight Central for everyone.
create or replace function public.trap_today() returns date language sql stable as $$ select (now() at time zone 'America/Chicago')::date $$;

-- Counts one use against a limit. False once the limit is passed.
create or replace function public.trap_allow(raw text, what text, most int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  k text;
  c int;
begin
  select encode(sha256(convert_to(s.salt || raw, 'UTF8')), 'hex') into k from public.trap_salt s;
  insert into public.trap_seen as t (who, what, on_day) values (k, trap_allow.what, current_date)
    on conflict (who, what, on_day) do update set n = t.n + 1 returning n into c;
  return c <= most;
end $$;
revoke all on function public.trap_allow(text, text, int) from public, anon, authenticated;

create or replace function public.trap_network()
returns text
language sql
stable
as $$
  select coalesce(h->>'cf-connecting-ip', split_part(h->>'x-forwarded-for', ',', 1), 'unknown')
  from (select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json as h) x
$$;
revoke all on function public.trap_network() from public, anon, authenticated;

-- The picks for a day, once 50 people have answered. Before that only that it's too early.
create or replace function public.trap_result(d date)
returns json
language sql
stable
security definer
set search_path = public
as $$
  select case when coalesce(sum(n), 0) >= 50
    then json_build_object('total', sum(n), 'picks', json_build_array(
      coalesce(sum(n) filter (where choice = 0), 0), coalesce(sum(n) filter (where choice = 1), 0),
      coalesce(sum(n) filter (where choice = 2), 0), coalesce(sum(n) filter (where choice = 3), 0)))
    else json_build_object('total', null, 'picks', null) end
  from public.trap_picks where day = d
$$;
revoke all on function public.trap_result(date) from public;
grant execute on function public.trap_result(date) to anon, authenticated;

-- Counts an answer once per device a day. A whole school can share one network, so that limit is high.
create or replace function public.trap_answer(d date, pick int, device uuid)
returns json
language plpgsql
security definer
set search_path = public
as $$
begin
  if pick between 0 and 3 and d between public.trap_today() - 30 and public.trap_today() then
    if public.trap_allow('d' || device, 'a' || d, 1) and public.trap_allow('n' || public.trap_network(), 'a', 400) then
      insert into public.trap_picks as t (day, choice, n) values (d, pick, 1) on conflict (day, choice) do update set n = t.n + 1;
    end if;
    delete from public.trap_seen where on_day < current_date - 1;
  end if;
  return public.trap_result(d);
end $$;
revoke all on function public.trap_answer(date, int, uuid) from public;
grant execute on function public.trap_answer(date, int, uuid) to anon, authenticated;

create or replace function public.trap_event(kind text, device uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
begin
  if kind in ('share', 'visit', 'start') and public.trap_allow('d' || device, kind, 1) and public.trap_allow('n' || public.trap_network(), kind, 400) then
    insert into public.trap_events as t (day, kind, n) values (public.trap_today(), trap_event.kind, 1) on conflict (day, kind) do update set n = t.n + 1;
  end if;
end $$;
revoke all on function public.trap_event(text, uuid) from public;
grant execute on function public.trap_event(text, uuid) to anon, authenticated;

-- Admin: the last 30 days.
create or replace function public.trap_report()
returns table (day date, plays bigint, shares bigint, visits bigint, starts bigint)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'admins only' using errcode = '42501'; end if;
  return query
    select g::date,
      (select coalesce(sum(p.n), 0) from public.trap_picks p where p.day = g::date),
      (select coalesce(sum(e.n), 0) from public.trap_events e where e.day = g::date and e.kind = 'share'),
      (select coalesce(sum(e.n), 0) from public.trap_events e where e.day = g::date and e.kind = 'visit'),
      (select coalesce(sum(e.n), 0) from public.trap_events e where e.day = g::date and e.kind = 'start')
    from generate_series(public.trap_today() - 29, public.trap_today(), interval '1 day') g
    order by 1 desc;
end $$;
revoke all on function public.trap_report() from public, anon;
grant execute on function public.trap_report() to authenticated;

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

  $december$; end if;

  if to_regclass('public.chains') is null then execute $games$

-- The games people send each other: The Climb, Set a Trap, ACT types and The Unofficial ACT.
-- Counts only: no names, emails or accounts. trap_allow and trap_network (0014) keep one person or one network from running a count up.

-- A chain is one trap that got somebody. Everyone who falls for it from the same link holds on with them until somebody beats it.
create table public.chains (
  code text primary key check (code ~ '^[a-z0-9]{10}$'),
  people int not null default 0,
  made_on date not null default current_date,
  saved_at timestamptz
);
create table public.climb_ledges (
  ledge smallint primary key check (ledge between 1 and 30),
  passed int not null default 0,
  fell int not null default 0
);
-- How a trap somebody set is doing. The question and the wrong number live in the link, not here.
create table public.baits (
  code text primary key check (code ~ '^[a-z0-9]{10}$'),
  tries int not null default 0,
  caught int not null default 0,
  made_on date not null default current_date
);
create table public.type_counts (type text primary key check (type ~ '^[A-Z]{4}$'), n int not null default 0);
create table public.game_events (
  day date not null,
  game text not null check (game in ('climb', 'bait', 'type', 'unofficial')),
  kind text not null check (kind in ('play', 'share', 'visit', 'start')), -- played, shared, came from a share, went on to sign up
  n int not null default 0,
  primary key (day, game, kind)
);

create index trap_seen_day_idx on public.trap_seen (on_day);

alter table public.chains enable row level security;
alter table public.climb_ledges enable row level security;
alter table public.baits enable row level security;
alter table public.type_counts enable row level security;
alter table public.game_events enable row level security;
revoke all on public.chains, public.climb_ledges, public.baits, public.type_counts, public.game_events from anon, authenticated;
grant all on public.chains, public.climb_ledges, public.baits, public.type_counts, public.game_events to service_role;

-- True the first time a device does something in a day, while its network is under the limit. A whole school can share one network.
create or replace function public.game_once(what text, device uuid, most int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if device is null then return false; end if;
  -- Clearing old rows now and then is enough. Doing it on every call would slow a busy day down.
  if random() < 0.02 then
    delete from public.trap_seen where on_day < current_date - 1;
    delete from public.chains where made_on < current_date - 60;
    delete from public.baits where made_on < current_date - 60;
  end if;
  return public.trap_allow('d' || device, what, 1) and public.trap_allow('n' || public.trap_network(), split_part(what, ':', 1), most);
end $$;
revoke all on function public.game_once(text, uuid, int) from public, anon, authenticated;

-- How many people are holding on, and whether somebody has pulled them up. Null for a chain nobody has fallen on.
create or replace function public.chain_see(chain text)
returns json
language sql
stable
security definer
set search_path = public
as $$ select json_build_object('people', people, 'saved', saved_at is not null) from public.chains where code = chain $$;
revoke all on function public.chain_see(text) from public;
grant execute on function public.chain_see(text) to anon, authenticated;

-- 'fell' adds one more person to the chain, 'beat' pulls everyone up, 'left' is somebody who climbed back alone.
create or replace function public.chain_move(chain text, how text, device uuid)
returns json
language plpgsql
security definer
set search_path = public
as $$
begin
  if chain ~ '^[a-z0-9]{10}$' and how in ('fell', 'beat', 'left') and public.game_once('chain:' || how || chain, device, 1000) then
    if how = 'fell' then
      insert into public.chains as r (code, people) values (chain, 1) on conflict (code) do update set people = r.people + 1 where r.saved_at is null;
    elsif how = 'beat' then
      update public.chains set saved_at = now() where code = chain and saved_at is null;
    else
      update public.chains set people = greatest(people - 1, 0), saved_at = case when people <= 1 then now() end where code = chain and saved_at is null;
    end if;
  end if;
  return public.chain_see(chain);
end $$;
revoke all on function public.chain_move(text, text, uuid) from public;
grant execute on function public.chain_move(text, text, uuid) to anon, authenticated;

-- Counts a try at a ledge. Returns the percent who fall there, once 50 people have tried it.
create or replace function public.climb_step(step int, fell boolean, device uuid)
returns int
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  pct int;
begin
  if step between 1 and 30 and climb_step.fell is not null and public.game_once('step:' || step, device, 6000) then
    insert into public.climb_ledges as c (ledge, passed, fell) values (step, (not climb_step.fell)::int, climb_step.fell::int)
      on conflict (ledge) do update set passed = c.passed + excluded.passed, fell = c.fell + excluded.fell;
  end if;
  select case when c.passed + c.fell >= 50 then round(100.0 * c.fell / (c.passed + c.fell)) end into pct from public.climb_ledges c where c.ledge = step;
  return pct;
end $$;
revoke all on function public.climb_step(int, boolean, uuid) from public;
grant execute on function public.climb_step(int, boolean, uuid) to anon, authenticated;

create or replace function public.bait_try(bait text, got boolean, device uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if bait ~ '^[a-z0-9]{10}$' and got is not null and public.game_once('bait:' || bait, device, 1000) then
    insert into public.baits as b (code, tries, caught) values (bait, 1, got::int) on conflict (code) do update set tries = b.tries + 1, caught = b.caught + excluded.caught;
  end if;
end $$;
revoke all on function public.bait_try(text, boolean, uuid) from public;
grant execute on function public.bait_try(text, boolean, uuid) to anon, authenticated;

create or replace function public.bait_counts(codes text[])
returns table (code text, tries int, caught int)
language sql
stable
security definer
set search_path = public
as $$ select b.code, b.tries, b.caught from public.baits b where b.code = any (codes[1:30]) $$;
revoke all on function public.bait_counts(text[]) from public;
grant execute on function public.bait_counts(text[]) to anon, authenticated;

-- Counts a quick type. Returns the percent who got the same one, once 50 people have a type.
create or replace function public.type_count(kind text, device uuid)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  pct int;
begin
  if kind in ('ZOOM', 'SKIM', 'CCCC', 'VIBE', 'OOPS', 'HMMM', 'TICK', 'WAIT', 'BOSS') and public.game_once('type', device, 1000) then
    insert into public.type_counts as t (type, n) values (kind, 1) on conflict (type) do update set n = t.n + 1;
  end if;
  select case when sum(t.n) >= 50 then round(100.0 * sum(t.n) filter (where t.type = kind) / sum(t.n)) end into pct from public.type_counts t;
  return pct;
end $$;
revoke all on function public.type_count(text, uuid) from public;
grant execute on function public.type_count(text, uuid) to anon, authenticated;

create or replace function public.game_event(game text, kind text, device uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
begin
  if game_event.game in ('climb', 'bait', 'type', 'unofficial') and game_event.kind in ('play', 'share', 'visit', 'start') and public.game_once('game:' || game_event.game || ':' || game_event.kind, device, 4000) then
    insert into public.game_events as t (day, game, kind, n) values (public.trap_today(), game_event.game, game_event.kind, 1) on conflict (day, game, kind) do update set n = t.n + 1;
  end if;
end $$;
revoke all on function public.game_event(text, text, uuid) from public;
grant execute on function public.game_event(text, text, uuid) to anon, authenticated;

-- Admin: the last 30 days of each game, how many people fall at each ledge, and how many got each type.
create or replace function public.game_report()
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'admins only' using errcode = '42501'; end if;
  return json_build_object(
    'games', (select coalesce(json_agg(g), '[]') from (
      select game, coalesce(sum(n) filter (where kind = 'play'), 0) plays, coalesce(sum(n) filter (where kind = 'share'), 0) shares,
        coalesce(sum(n) filter (where kind = 'visit'), 0) visits, coalesce(sum(n) filter (where kind = 'start'), 0) starts
      from public.game_events where day > public.trap_today() - 30 group by game order by 2 desc) g),
    'ledges', (select coalesce(json_agg(l), '[]') from (select ledge, passed, fell from public.climb_ledges order by ledge) l),
    'types', (select coalesce(json_agg(t), '[]') from (select type, n from public.type_counts order by n desc) t));
end $$;
revoke all on function public.game_report() from public, anon;
grant execute on function public.game_report() to authenticated;

  $games$; end if;

  perform pg_notify('pgrst', 'reload schema'); -- So the site can use the new parts right away.
end $update$;
