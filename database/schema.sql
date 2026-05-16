-- Supabase/PostgreSQL schema for Tema8 Booking MVP.
-- Run this file in the Supabase SQL editor when you are ready to create the database objects.

-- Extensions
create extension if not exists pgcrypto;
create extension if not exists btree_gist;

-- Shared updated_at trigger function
create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Profiles for application users. Each profile mirrors one auth.users row.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_role_check check (role in ('user', 'admin'))
);

-- Resources available for booking.
create table public.resources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null,
  location text,
  capacity integer,
  equipment text[],
  description text,
  accent text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint resources_type_check check (type in ('Кабинет', 'Комната', 'Оборудование'))
);

-- Bookings for resources. Active bookings cannot overlap for the same resource.
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid not null references public.resources(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  purpose text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_status_check check (status in ('active', 'cancelled', 'completed')),
  constraint bookings_time_check check (ends_at > starts_at),
  constraint bookings_no_active_overlap exclude using gist (
    resource_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  )
  where (status = 'active')
);

-- Audit log for important user and admin actions.
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb,
  created_at timestamptz not null default now()
);

-- Helpful indexes for common reads.
create index bookings_user_id_idx on public.bookings(user_id);
create index bookings_resource_id_idx on public.bookings(resource_id);
create index bookings_starts_at_idx on public.bookings(starts_at);
create index resources_is_active_idx on public.resources(is_active);
create index audit_logs_user_id_idx on public.audit_logs(user_id);
create index audit_logs_created_at_idx on public.audit_logs(created_at);

-- updated_at triggers.
create trigger update_profiles_updated_at
before update on public.profiles
for each row
execute function public.update_updated_at_column();

create trigger update_resources_updated_at
before update on public.resources
for each row
execute function public.update_updated_at_column();

create trigger update_bookings_updated_at
before update on public.bookings
for each row
execute function public.update_updated_at_column();

-- Admin helper. SECURITY DEFINER avoids recursive RLS checks while reading profiles.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- Prevent regular users from changing their own role.
create or replace function public.prevent_profile_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.role is distinct from new.role and not public.is_admin() then
    raise exception 'Only admins can change profile roles';
  end if;

  return new;
end;
$$;

create trigger prevent_profile_role_change
before update on public.profiles
for each row
execute function public.prevent_profile_role_change();

-- Automatically create a profile when a new auth user is created.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name')
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.resources enable row level security;
alter table public.bookings enable row level security;
alter table public.audit_logs enable row level security;

-- API grants for authenticated users. RLS policies below still control row access.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.resources to authenticated;
grant select, insert, update, delete on public.bookings to authenticated;
grant select, insert on public.audit_logs to authenticated;

-- profiles policies
create policy "Users can view their own profile"
on public.profiles
for select
to authenticated
using (id = auth.uid());

create policy "Users can update their own profile"
on public.profiles
for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Admins can view all profiles"
on public.profiles
for select
to authenticated
using (public.is_admin());

-- Allows future admin panel screens to edit user profiles.
create policy "Admins can update all profiles"
on public.profiles
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- resources policies
create policy "Authenticated users can view active resources"
on public.resources
for select
to authenticated
using (is_active = true);

create policy "Admins can view all resources"
on public.resources
for select
to authenticated
using (public.is_admin());

create policy "Admins can create resources"
on public.resources
for insert
to authenticated
with check (public.is_admin());

create policy "Admins can update resources"
on public.resources
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can delete resources"
on public.resources
for delete
to authenticated
using (public.is_admin());

-- bookings policies
create policy "Users can view their own bookings"
on public.bookings
for select
to authenticated
using (user_id = auth.uid());

create policy "Users can create bookings for themselves"
on public.bookings
for insert
to authenticated
with check (user_id = auth.uid());

create policy "Users can update their own bookings"
on public.bookings
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Admins can view all bookings"
on public.bookings
for select
to authenticated
using (public.is_admin());

create policy "Admins can create bookings"
on public.bookings
for insert
to authenticated
with check (public.is_admin());

create policy "Admins can update bookings"
on public.bookings
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can delete bookings"
on public.bookings
for delete
to authenticated
using (public.is_admin());

-- audit_logs policies
create policy "Admins can view audit logs"
on public.audit_logs
for select
to authenticated
using (public.is_admin());

create policy "Users can create audit logs for themselves"
on public.audit_logs
for insert
to authenticated
with check (user_id = auth.uid());

-- Seed resources matching the current frontend mock data.
insert into public.resources (name, type, location, capacity, equipment, accent, is_active)
values
  ('Кабинет 101', 'Кабинет', 'Корпус A, 1 этаж', 4, array['Доска', 'Монитор'], '#1c7c54', true),
  ('Переговорная 204', 'Комната', 'Корпус B, 2 этаж', 10, array['Проектор', 'Видеосвязь'], '#2563eb', true),
  ('Аудио лаборатория', 'Комната', 'Медиацентр', 6, array['Микрофоны', 'Звуковая карта'], '#b45309', true),
  ('Комплект ноутбуков', 'Оборудование', 'Ресурсный центр', 8, array['8 ноутбуков', 'Зарядная станция'], '#7c3aed', true),
  ('Мобильный проектор', 'Оборудование', 'Кабинет выдачи', 1, array['HDMI', 'Пульт', 'Экран'], '#dc2626', true);
