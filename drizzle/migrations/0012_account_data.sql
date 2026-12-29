-- Deleting an account takes everything the student has with it, in one step: either all of it goes or nothing does.
-- Linking each table to the account also means a tab left open somewhere can't write new rows after the account is gone.

-- Rows left by accounts that no longer exist. Nobody can see them, and the links below can't be added while they're here.
delete from public.attempts t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.sessions t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.bookmarks t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.roadmap_tasks t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.question_reports t where not exists (select 1 from auth.users u where u.id = t.user_id);
delete from public.visit_hours t where not exists (select 1 from auth.users u where u.id = t.user_id);
-- Feedback sent while signed out has no user_id and stays.
delete from public.feedback t where t.user_id is not null and not exists (select 1 from auth.users u where u.id = t.user_id);

-- Without these, removing each practice session reads the whole answers table, which is what made long histories slow to delete.
create index if not exists attempts_session_idx on public.attempts (session_id);
create index if not exists sessions_user_idx on public.sessions (user_id);
create index if not exists roadmap_tasks_user_idx on public.roadmap_tasks (user_id);
create index if not exists question_reports_user_idx on public.question_reports (user_id);
create index if not exists feedback_user_idx on public.feedback (user_id);

alter table public.attempts add constraint attempts_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.sessions add constraint sessions_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.bookmarks add constraint bookmarks_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.roadmap_tasks add constraint roadmap_tasks_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.question_reports add constraint question_reports_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.visit_hours add constraint visit_hours_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.feedback add constraint feedback_user_fkey foreign key (user_id) references auth.users(id) on delete cascade;

-- For Settings > Download your data. Admins already read all of it.
create policy "read own feedback" on public.feedback for select to authenticated using (user_id = auth.uid());

-- The server calls this with the service key after checking who is signed in.
create or replace function public.delete_account(uid uuid)
returns void
language plpgsql
volatile
security definer
set search_path = public
set statement_timeout = '60s'
as $$
begin
  delete from public.attempts where user_id = uid; -- first, so removing sessions has no answers left to unlink one by one
  delete from auth.users where id = uid;
end $$;
revoke all on function public.delete_account(uuid) from public, anon, authenticated;
grant execute on function public.delete_account(uuid) to service_role;
