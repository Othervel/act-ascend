-- Admin Stats charts: questions answered and students who signed in, per day, in the admin's time zone.
-- Admin-only, returns counts, never rows. Needs 0004_visits.sql for visit_hours.
create or replace function public.admin_daily_series(days int default 30, tz text default 'UTC')
returns table (day date, answers bigint, visitors bigint)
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
    with a as (
      select (t.created_at at time zone tz)::date as d, count(*) as n
      from public.attempts t where t.created_at >= since group by 1
    ),
    v as (
      select (h.hour at time zone tz)::date as d, count(distinct h.user_id) as n
      from public.visit_hours h where h.hour >= since - interval '1 hour' group by 1
    )
    select g::date, coalesce(a.n, 0), coalesce(v.n, 0)
    from generate_series(today - (days - 1), today, interval '1 day') as g
    left join a on a.d = g::date
    left join v on v.d = g::date
    order by 1;
end $$;
revoke all on function public.admin_daily_series(int, text) from public, anon;
grant execute on function public.admin_daily_series(int, text) to authenticated;
