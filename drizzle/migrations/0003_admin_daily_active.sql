-- Students active per day for the admin Stats chart: anyone who answered at least one question
-- that day, counted in the admin's own time zone. Admin-only, and returns counts, never rows.
create or replace function public.admin_daily_active(days int default 30, tz text default 'UTC')
returns table (day date, students bigint)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  today date;
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'admins only' using errcode = '42501';
  end if;
  days := least(greatest(coalesce(days, 30), 1), 365);
  today := (now() at time zone tz)::date; -- also rejects an unknown time zone name
  return query
    with counts as (
      select (a.created_at at time zone tz)::date as d, count(distinct a.user_id) as n
      from public.attempts a
      where a.created_at >= ((today - (days - 1))::timestamp at time zone tz)
      group by 1
    )
    select g::date, coalesce(c.n, 0)
    from generate_series(today - (days - 1), today, interval '1 day') as g
    left join counts c on c.d = g::date
    order by 1;
end $$;
revoke all on function public.admin_daily_active(int, text) from public, anon;
grant execute on function public.admin_daily_active(int, text) to authenticated;
