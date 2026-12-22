-- Talk it out: students explain and ask about a question after answering it.
-- Students never touch these tables directly. Every read and write goes through the functions below, which
-- check that the student answered the question, filter the text, hide who wrote what, and hold posts for the admin.

create table public.talk_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (nickname ~ '^[A-Za-z][A-Za-z0-9_]{2,17}$'),
  approved boolean not null default false, -- set when the admin approves a first post
  banned boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index talk_members_nickname_idx on public.talk_members (lower(nickname));

create table public.talk_posts (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  user_id uuid not null references public.talk_members(user_id) on delete cascade,
  parent_id uuid references public.talk_posts(id) on delete cascade,
  kind text not null check (kind in ('solved', 'stuck', 'reply')),
  body text not null check (char_length(body) between 10 and 800),
  status text not null default 'pending' check (status in ('pending', 'live', 'reported', 'removed')),
  cleared boolean not null default false, -- the admin read it after a report and kept it, so new reports don't hide it again
  created_at timestamptz not null default now(),
  check ((kind = 'reply') = (parent_id is not null))
);
create index talk_posts_question_idx on public.talk_posts (question_id, status);
create index talk_posts_parent_idx on public.talk_posts (parent_id);
create index talk_posts_user_idx on public.talk_posts (user_id, created_at);
create index talk_posts_status_idx on public.talk_posts (status, created_at desc);

create table public.talk_helped (
  post_id uuid not null references public.talk_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table public.talk_reports (
  post_id uuid not null references public.talk_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

alter table public.talk_members enable row level security;
alter table public.talk_posts enable row level security;
alter table public.talk_helped enable row level security;
alter table public.talk_reports enable row level security;
-- Read your own rows only (for Settings > Download your data). No insert, update or delete for students.
revoke all on public.talk_members, public.talk_posts, public.talk_helped, public.talk_reports from anon, authenticated;
grant select on public.talk_members, public.talk_posts, public.talk_helped, public.talk_reports to authenticated;
grant all on public.talk_members, public.talk_posts, public.talk_helped, public.talk_reports to service_role;
create policy "own membership" on public.talk_members for select to authenticated using (user_id = auth.uid());
create policy "own posts" on public.talk_posts for select to authenticated using (user_id = auth.uid());
create policy "own thanks" on public.talk_helped for select to authenticated using (user_id = auth.uid());
create policy "own reports" on public.talk_reports for select to authenticated using (user_id = auth.uid());

-- Why a text can't be posted, in words the student sees. Null when it's fine.
-- A first line of defense only: first posts are read by the admin, and any post can be reported.
create or replace function public.talk_problem(t text)
returns text
language sql
immutable
set search_path = public
as $$
  select case
    when t ~* '(\mkys\M|kill (your|my) ?self|\msuicid|\mself.?harm|want to die)' then
      'We can''t post this here. If you or someone you know is struggling, please call or text 988 any time. It''s free and private.'
    when t ~* '(https?:|www\.|\.(com|net|org|io|gg|me|co|tv|app|link|edu)\M)' then 'Links can''t be posted. Explain it in your own words.'
    when t ~* '(\S@\S|(^|\s)@\w)' then 'Leave out email addresses and @ names.'
    when t ~ '(\(\d{3}\)\s*\d{3}|\m\d{3}[\s.-]\d{3}[\s.-]\d{4}\M|\m1?\d{10}\M)' then 'Leave out phone numbers.'
    when t ~* '\m(snapchat|my snap|instagram|insta|discord|whatsapp|telegram|tiktok|kik|facetime|dm me|text me|call me|add me|message me|meet up|my address|i live (at|on))\M' then
      'Keep the talk here: no social accounts, contact details or meeting up.'
    when t ~* '(fuck|\mf+u+c?k+\M|shit|bitch|cunt|\mass(hole)?s?\M|\mdick(s|head)?\M|pussy|\mcock\M|bastard|slut|whore|\mfag|nigg|\mretard|\mrape|\mporn|\mnudes?\M|\mstfu\M|\mwtf\M|\mtrann(y|ies)\M|\mchink|\mspic\M|\mkike)' then
      'Please keep it school-friendly and post again.'
  end
$$;
revoke all on function public.talk_problem(text) from public, anon, authenticated;

create or replace function public.talk_answered(q uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.attempts a where a.user_id = auth.uid() and a.question_id = q)
$$;
revoke all on function public.talk_answered(uuid) from public, anon, authenticated;

-- The signed-in student's nickname, standing and how many different people they've helped.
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
    'banned', coalesce((select banned from public.talk_members where user_id = auth.uid()), false),
    'helped', (select count(distinct h.user_id) from public.talk_helped h join public.talk_posts p on p.id = h.post_id where p.user_id = auth.uid() and p.status = 'live')
  )
$$;
revoke all on function public.talk_me() from public, anon;
grant execute on function public.talk_me() to authenticated;

-- Picks a nickname. It can't be changed afterwards, so a name the admin approved stays the name people see.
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
revoke all on function public.talk_join(text) from public, anon;
grant execute on function public.talk_join(text) to authenticated;

-- Posts or replies. Returns 'live', or 'pending' while the student's first post waits for the admin.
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
    select 1 from public.talk_posts p where p.id = parent and p.question_id = q and p.parent_id is null and p.status = 'live'
  ) then
    raise exception 'That post isn''t there any more.' using errcode = 'P0001';
  end if;
  if (select count(*) from public.talk_posts p where p.user_id = auth.uid() and p.created_at > now() - interval '1 hour') >= 10 then
    raise exception 'That''s 10 posts this hour. Try again later.' using errcode = 'P0001';
  end if;
  st := case when m.approved then 'live' else 'pending' end;
  insert into public.talk_posts (question_id, user_id, parent_id, kind, body, status) values (q, auth.uid(), parent, kind, body, st);
  return st;
end $$;
revoke all on function public.talk_post(uuid, text, text, uuid) from public, anon;
grant execute on function public.talk_post(uuid, text, text, uuid) to authenticated;

-- The talk under one question. Nothing until the student has answered it. Never returns who wrote a post, only the nickname.
create or replace function public.talk_thread(q uuid)
returns table (id uuid, parent_id uuid, kind text, body text, status text, nickname text, helper boolean, mine boolean, helped bigint, i_helped boolean, created_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.parent_id, p.kind, p.body, p.status, m.nickname,
    (select count(distinct h.user_id) from public.talk_helped h join public.talk_posts o on o.id = h.post_id where o.user_id = p.user_id and o.status = 'live') >= 10,
    p.user_id = auth.uid(),
    (select count(*) from public.talk_helped h where h.post_id = p.id),
    exists (select 1 from public.talk_helped h where h.post_id = p.id and h.user_id = auth.uid()),
    p.created_at
  from public.talk_posts p
  join public.talk_members m on m.user_id = p.user_id
  where p.question_id = q and public.talk_answered(q)
    and (p.status = 'live' or (p.user_id = auth.uid() and p.status <> 'removed'))
  order by 9 desc, p.created_at
  limit 200
$$;
revoke all on function public.talk_thread(uuid) from public, anon;
grant execute on function public.talk_thread(uuid) to authenticated;

-- ACT Talk page. sort: 'new', 'helpful' or 'unanswered' (stuck posts nobody replied to). The text stays hidden until the question is answered.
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
      (select count(*) from public.talk_posts r where r.parent_id = p.id and r.status = 'live') as replies,
      p.created_at
    from public.talk_posts p
    join public.talk_members m on m.user_id = p.user_id
    join public.questions qu on qu.id = p.question_id
    where p.status = 'live' and p.parent_id is null and auth.uid() is not null
  ) f
  where sort <> 'unanswered' or (f.kind = 'stuck' and f.replies = 0)
  order by case when sort = 'helpful' then f.helped end desc nulls last, f.created_at desc
  limit 50
$$;
revoke all on function public.talk_feed(text) from public, anon;
grant execute on function public.talk_feed(text) to authenticated;

-- "This helped", on and off. Not on your own posts.
create or replace function public.talk_thank(post uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.talk_posts p where p.id = post and p.status = 'live' and p.user_id <> auth.uid() and public.talk_answered(p.question_id)) then
    raise exception 'That post isn''t there any more.' using errcode = 'P0001';
  end if;
  delete from public.talk_helped where post_id = post and user_id = auth.uid();
  if not found then insert into public.talk_helped (post_id, user_id) values (post, auth.uid()); end if;
end $$;
revoke all on function public.talk_thank(uuid) from public, anon;
grant execute on function public.talk_thank(uuid) to authenticated;

-- One report hides a post until the admin reads it, unless the admin already read it and kept it.
create or replace function public.talk_report(post uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.talk_posts p where p.id = post and p.status = 'live' and p.user_id <> auth.uid() and public.talk_answered(p.question_id)) then
    raise exception 'That post isn''t there any more.' using errcode = 'P0001';
  end if;
  if (select count(*) from public.talk_reports r where r.user_id = auth.uid() and r.created_at > now() - interval '1 day') >= 20 then
    raise exception 'That''s a lot of reports today. Use the Feedback button to tell us what''s going on.' using errcode = 'P0001';
  end if;
  insert into public.talk_reports (post_id, user_id) values (post, auth.uid()) on conflict do nothing;
  update public.talk_posts set status = 'reported' where id = post and not cleared;
end $$;
revoke all on function public.talk_report(uuid) from public, anon;
grant execute on function public.talk_report(uuid) to authenticated;

create or replace function public.talk_delete(post uuid)
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.talk_posts where id = post and user_id = auth.uid()
$$;
revoke all on function public.talk_delete(uuid) from public, anon;
grant execute on function public.talk_delete(uuid) to authenticated;

-- Admin: posts waiting for a decision, reported ones first. A kept post that gets reported again shows up too.
create or replace function public.talk_queue()
returns table (id uuid, question_id uuid, question_text text, kind text, body text, status text, nickname text, first_post boolean, reports bigint, created_at timestamptz)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'admins only' using errcode = '42501'; end if;
  return query
    select p.id, p.question_id, q.question_text::text, p.kind, p.body, p.status, m.nickname, not m.approved,
      (select count(*) from public.talk_reports r where r.post_id = p.id), p.created_at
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

-- Admin: 'keep' puts a post up and lets its author post freely from then on, 'remove' takes it down,
-- 'ban' also takes down everything else its author wrote and stops them posting.
create or replace function public.talk_moderate(post uuid, action text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  author uuid;
  was text;
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'admins only' using errcode = '42501'; end if;
  select p.user_id, p.status into author, was from public.talk_posts p where p.id = post;
  if author is null then return; end if;
  if action = 'keep' then
    update public.talk_posts set status = 'live', cleared = cleared or was <> 'pending' where id = post;
    update public.talk_members set approved = true where user_id = author and not banned;
  elsif action = 'remove' then
    update public.talk_posts set status = 'removed' where id = post;
  elsif action = 'ban' then
    update public.talk_members set banned = true, approved = false where user_id = author;
    update public.talk_posts set status = 'removed' where user_id = author;
  else
    raise exception 'unknown action';
  end if;
  delete from public.talk_reports where post_id = post;
end $$;
revoke all on function public.talk_moderate(uuid, text) from public, anon;
grant execute on function public.talk_moderate(uuid, text) to authenticated;
