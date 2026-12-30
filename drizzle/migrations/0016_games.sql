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
