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
