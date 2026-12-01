create type student_level as enum ('beginner', 'intermediate', 'advanced');

create table students (
  student_id uuid primary key,
  year_of_birth int,
  zip_code text check (zip_code ~ '^[0-9]{5}(-[0-9]{4})?$'),
  is_returning boolean not null default false,
  level student_level,
  created_at timestamptz not null default now()
);

alter table students enable row level security;

create policy "anon can read students"
on public.students for select
to anon
using (true);

create policy "anon can insert students"
on public.students for insert
to anon
with check (true);

create policy "anon can update students"
on public.students for update
to anon
using (true)
with check (true);

create policy "anon can delete students"
on public.students for delete
to anon
using (true);

insert into students
  (student_id, year_of_birth, zip_code, level)
values
  ('11111111-1111-1111-1111-111111111111', 1952, '90024', 'beginner'),
  ('22222222-2222-2222-2222-222222222222', 1948, '90012-3456', 'intermediate'),
  ('33333333-3333-3333-3333-333333333333', 1960, '91101', 'advanced');
