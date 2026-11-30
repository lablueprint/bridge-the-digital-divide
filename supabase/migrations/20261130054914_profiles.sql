-- PROFILES TABLE --

-- Defined before profiles and role_permissions, since both columns use this type.
create type public.user_role as enum (
  'student',
  'admin',
  'instructor',
  'volunteer',
  'technician'
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text unique,
  phone text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'es')),
  role public.user_role not null default 'student',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Open policies for now. role_permissions will narrow these once auth exists.
create policy "Allow public profiles reads"
on public.profiles
for select
to anon, authenticated
using (true);

create policy "Allow public profiles inserts"
on public.profiles
for insert
to anon, authenticated
with check (true);

create policy "Allow public profiles updates"
on public.profiles
for update
to anon, authenticated
using (true)
with check (true);

create policy "Allow public profiles deletes"
on public.profiles
for delete
to anon, authenticated
using (true);

-- One profile for every role. Email is omitted for the student because it is optional.
insert into public.profiles (first_name, last_name, email, phone, preferred_language, role)
values
  ('Ana', 'Lopez', null, '2135550101', 'es', 'student'),
  ('Jordan', 'Lee', 'jordan.lee@example.com', '2135550102', 'en', 'admin'),
  ('Priya', 'Shah', 'priya.shah@example.com', '2135550103', 'en', 'instructor'),
  ('Sam', 'Nguyen', 'sam.nguyen@example.com', null, 'es', 'volunteer'),
  ('Chris', 'Ortiz', 'chris.ortiz@example.com', '2135550105', 'en', 'technician');
