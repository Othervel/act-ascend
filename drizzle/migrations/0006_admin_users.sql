-- Admin → Students: each student's email (from the private auth table), name, join date, last visit and answer count.
-- Admins only; needs 0004_visits.sql for last_seen_at.

create or replace function public.admin_users()
returns table (id uuid, email text, name text, created_at timestamptz, last_seen_at timestamptz, answers bigint)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'admins only' using errcode = '42501';
  end if;
  return query
    select p.id, u.email::text, p.name, p.created_at, p.last_seen_at,
      (select count(*) from public.attempts a where a.user_id = p.id)
    from public.profiles p
    join auth.users u on u.id = p.id
    order by p.created_at desc;
end $$;
revoke all on function public.admin_users() from public, anon;
grant execute on function public.admin_users() to authenticated;
