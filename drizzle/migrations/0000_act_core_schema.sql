
create type public.app_role as enum ('admin','user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles readable" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  test_date date,
  target_score int check (target_score between 1 and 36),
  daily_goal int not null default 20,
  weak_sections text[] not null default '{}',
  onboarded boolean not null default false,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile select" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile insert" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid());
create policy "own profile delete" on public.profiles for delete to authenticated using (id = auth.uid());

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table public.passages (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('english','math','reading','science')),
  title text not null,
  body text not null,
  figure_url text,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.passages to authenticated;
grant all on public.passages to service_role;
alter table public.passages enable row level security;
create policy "passages readable" on public.passages for select to authenticated using (true);
create policy "admins write passages" on public.passages for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('english','math','reading','science')),
  topic text not null,
  difficulty text not null check (difficulty in ('easy','medium','hard')),
  passage_id uuid references public.passages(id) on delete set null,
  question_text text not null,
  choices jsonb not null,
  correct_index int not null,
  explanation text,
  source_tag text,
  created_at timestamptz not null default now()
);
create index on public.questions (subject, topic, difficulty);
grant select, insert, update, delete on public.questions to authenticated;
grant all on public.questions to service_role;
alter table public.questions enable row level security;
create policy "questions readable" on public.questions for select to authenticated using (true);
create policy "admins write questions" on public.questions for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  type text not null check (type in ('diagnostic','practice','full_test')),
  subject text,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  score_json jsonb
);
grant select, insert, update, delete on public.sessions to authenticated;
grant all on public.sessions to service_role;
alter table public.sessions enable row level security;
create policy "own sessions" on public.sessions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_index int,
  correct boolean not null,
  time_spent_sec int not null default 0,
  mode text not null default 'practice',
  session_id uuid references public.sessions(id) on delete set null,
  created_at timestamptz not null default now()
);
create index on public.attempts (user_id, created_at);
grant select, insert, update, delete on public.attempts to authenticated;
grant all on public.attempts to service_role;
alter table public.attempts enable row level security;
create policy "own attempts" on public.attempts for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table public.bookmarks (
  user_id uuid not null default auth.uid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
grant select, insert, update, delete on public.bookmarks to authenticated;
grant all on public.bookmarks to service_role;
alter table public.bookmarks enable row level security;
create policy "own bookmarks" on public.bookmarks for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table public.roadmap_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  week int not null,
  title text not null,
  topic text,
  type text not null default 'practice',
  completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.roadmap_tasks to authenticated;
grant all on public.roadmap_tasks to service_role;
alter table public.roadmap_tasks enable row level security;
create policy "own roadmap" on public.roadmap_tasks for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table public.question_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 1000),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.question_reports to authenticated;
grant all on public.question_reports to service_role;
alter table public.question_reports enable row level security;
create policy "insert own report" on public.question_reports for insert to authenticated with check (user_id = auth.uid());
create policy "read own or admin" on public.question_reports for select to authenticated using (user_id = auth.uid() or public.has_role(auth.uid(),'admin'));
create policy "admin update reports" on public.question_reports for update to authenticated using (public.has_role(auth.uid(),'admin'));
