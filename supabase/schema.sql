create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.startup_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  title text not null,
  input jsonb not null,
  report jsonb not null,
  mode text not null check (mode in ('founder', 'investor', 'developer')),
  model text not null,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  report_id uuid not null references public.startup_reports(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, report_id)
);

create table if not exists public.history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  report_id uuid references public.startup_reports(id) on delete set null,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  user_id uuid primary key references public.users(id) on delete cascade,
  default_model text not null default 'llama-3.3-70b-versatile',
  default_mode text not null default 'founder' check (default_mode in ('founder', 'investor', 'developer')),
  theme text not null default 'dark' check (theme in ('dark', 'light')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.email, ''),
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;

  insert into public.settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists startup_reports_touch_updated_at on public.startup_reports;
create trigger startup_reports_touch_updated_at
  before update on public.startup_reports
  for each row execute function public.touch_updated_at();

drop trigger if exists settings_touch_updated_at on public.settings;
create trigger settings_touch_updated_at
  before update on public.settings
  for each row execute function public.touch_updated_at();

alter table public.users enable row level security;
alter table public.startup_reports enable row level security;
alter table public.favorites enable row level security;
alter table public.history enable row level security;
alter table public.settings enable row level security;

create policy "Users can read themselves" on public.users
  for select using (auth.uid() = id);

create policy "Users can update themselves" on public.users
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Reports are visible to owner or public" on public.startup_reports
  for select using (is_public or auth.uid() = user_id);

create policy "Users can create reports" on public.startup_reports
  for insert with check (auth.uid() = user_id or user_id is null);

create policy "Users can update own reports" on public.startup_reports
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can delete own reports" on public.startup_reports
  for delete using (auth.uid() = user_id);

create policy "Users can manage own favorites" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own history" on public.history
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own settings" on public.settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists startup_reports_user_created_idx on public.startup_reports(user_id, created_at desc);
create index if not exists startup_reports_public_idx on public.startup_reports(is_public) where is_public = true;
create index if not exists favorites_user_idx on public.favorites(user_id);
create index if not exists history_user_created_idx on public.history(user_id, created_at desc);
