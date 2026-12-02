-- Visit tracking for the admin page: who is online now and who visited each day.
-- Signed-in students only. The app calls touch_presence() every couple of minutes while a tab is open.

alter table public.profiles add column if not exists last_seen_at timestamptz;

-- One row per student per hour they had the site open. Hourly (not daily) so days can be counted
-- in any time zone. Like attempts, no foreign key: deleteAccount removes these rows itself.
create table if not exists public.visit_hours (
  user_id uuid not null,
  hour timestamptz not null,
  primary key (user_id, hour)
);
create index if not exists visit_hours_hour_idx on public.visit_hours (hour);
alter table public.visit_hours enable row level security;
grant select, delete on public.visit_hours to authenticated;
grant all on public.visit_hours to service_role;
create policy "own visits" on public.visit_hours for select to authenticated using (user_id = auth.uid());
create policy "delete own visits" on public.visit_hours for delete to authenticated using (user_id = auth.uid());

create or replace function public.touch_presence()
returns void
language plpgsql
volatile
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    return;
  end if;
  update public.profiles set last_seen_at = now() where id = auth.uid();
  insert into public.visit_hours (user_id, hour) values (auth.uid(), date_trunc('hour', now())) on conflict do nothing;
end $$;
revoke all on function public.touch_presence() from public, anon;
grant execute on function public.touch_presence() to authenticated;

-- Admin totals, now with who's online (seen in the last 5 minutes) and visits counted as activity.
create or replace function public.admin_stats()
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'admins only' using errcode = '42501';
  end if;
  return json_build_object(
    'students', (select count(*) from public.profiles),
    'new_students_week', (select count(*) from public.profiles where created_at > now() - interval '7 days'),
    'answers_total', (select count(*) from public.attempts),
    'answers_week', (select count(*) from public.attempts where created_at > now() - interval '7 days'),
    'active_week', (select count(distinct user_id) from (
        select user_id from public.attempts where created_at > now() - interval '7 days'
        union select user_id from public.visit_hours where hour > now() - interval '7 days'
      ) a),
    'online_now', (select count(*) from public.profiles where last_seen_at > now() - interval '5 minutes'),
    'open_reports', (select count(*) from public.question_reports where not resolved)
  );
end $$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;

-- Students active per day: anyone who opened the site or answered a question that day.
create or replace function public.admin_daily_active(days int default 30, tz text default 'UTC')
returns table (day date, students bigint)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  today date;
  since timestamptz;
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'admins only' using errcode = '42501';
  end if;
  days := least(greatest(coalesce(days, 30), 1), 365);
  today := (now() at time zone tz)::date; -- also rejects an unknown time zone name
  since := (today - (days - 1))::timestamp at time zone tz;
  return query
    with activity as (
      select a.user_id, (a.created_at at time zone tz)::date as d from public.attempts a where a.created_at >= since
      union
      select v.user_id, (v.hour at time zone tz)::date from public.visit_hours v where v.hour >= since - interval '1 hour'
    ),
    counts as (select act.d, count(distinct act.user_id) as n from activity act group by act.d)
    select g::date, coalesce(c.n, 0)
    from generate_series(today - (days - 1), today, interval '1 day') as g
    left join counts c on c.d = g::date
    order by 1;
end $$;
revoke all on function public.admin_daily_active(int, text) from public, anon;
grant execute on function public.admin_daily_active(int, text) to authenticated;
