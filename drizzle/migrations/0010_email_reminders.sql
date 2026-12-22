-- Practice reminders by email. A row means the student turned them on; turning them off deletes it.
-- The daily job (src/lib/reminders-task.ts) sends nothing until the site has an email key, so this is safe to apply early.

create table public.email_reminders (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  token uuid not null unique default gen_random_uuid(), -- in the "stop these emails" link, so it works signed out
  sent smallint not null default 0, -- emails since the last practice
  last_sent_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.email_reminders enable row level security;
revoke all on public.email_reminders from anon, authenticated;
grant select, delete, insert (user_id) on public.email_reminders to authenticated;
grant all on public.email_reminders to service_role;
create policy "read own reminder" on public.email_reminders for select to authenticated using (user_id = auth.uid());
create policy "turn on own reminder" on public.email_reminders for insert to authenticated with check (user_id = auth.uid());
create policy "turn off own reminder" on public.email_reminders for delete to authenticated using (user_id = auth.uid());

-- Picks who gets a reminder now and marks them as sent in the same step, so a repeated run can't email anyone twice.
-- Skips students who practiced in the last 20 hours or whose test has passed, and stops after 5 emails in a row without practice.
create or replace function public.reminders_claim(lim int)
returns table (email text, first_name text, token uuid, days_left int)
language sql
volatile
security definer
set search_path = public
as $$
  with due as (
    select r.user_id, last.at as practiced
    from public.email_reminders r
    join public.profiles p on p.id = r.user_id
    left join lateral (select max(a.created_at) as at from public.attempts a where a.user_id = r.user_id) last on true
    where (p.test_date is null or p.test_date::date >= current_date)
      and (last.at is null or last.at < now() - interval '20 hours')
      and (r.last_sent_at is null or r.last_sent_at < now() - interval '20 hours')
      and r.created_at < now() - interval '12 hours'
      and (r.sent < 5 or last.at > r.last_sent_at)
    order by r.last_sent_at nulls first
    limit lim
    for update of r skip locked
  ), marked as (
    update public.email_reminders r
    set sent = case when due.practiced > r.last_sent_at then 1 else r.sent + 1 end, last_sent_at = now()
    from due where r.user_id = due.user_id
    returning r.user_id, r.token
  )
  select u.email::text, split_part(btrim(coalesce(p.name, '')), ' ', 1), m.token, p.test_date::date - current_date
  from marked m
  join auth.users u on u.id = m.user_id
  join public.profiles p on p.id = m.user_id
  where u.email is not null
$$;
revoke all on function public.reminders_claim(int) from public, anon, authenticated;
grant execute on function public.reminders_claim(int) to service_role;

-- The link in each email. Whoever has the token can only turn that one reminder off.
create or replace function public.reminders_stop(t uuid)
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.email_reminders where token = t
$$;
revoke all on function public.reminders_stop(uuid) from public;
grant execute on function public.reminders_stop(uuid) to anon, authenticated;
