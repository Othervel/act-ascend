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
