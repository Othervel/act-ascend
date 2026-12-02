-- Site-wide counts for the admin page. Runs as the owner so it can count every student,
-- but only answers admins and only returns totals, never anyone's rows.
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
    'active_week', (select count(distinct user_id) from public.attempts where created_at > now() - interval '7 days'),
    'open_reports', (select count(*) from public.question_reports where not resolved)
  );
end $$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
