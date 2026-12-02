-- Site feedback: anyone (signed in or not) can submit; only admins can read.
create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid default auth.uid(),
  rating int check (rating between 1 and 5),
  message text not null check (char_length(message) between 1 and 2000),
  email text check (email is null or char_length(email) <= 200),
  page text check (page is null or char_length(page) <= 200),
  created_at timestamptz not null default now()
);
grant insert on public.feedback to anon, authenticated;
grant select on public.feedback to authenticated;
grant all on public.feedback to service_role;
alter table public.feedback enable row level security;
create policy "anyone can send feedback" on public.feedback for insert to anon, authenticated with check (user_id is null or user_id = auth.uid());
create policy "admins read feedback" on public.feedback for select to authenticated using (public.has_role(auth.uid(),'admin'));
