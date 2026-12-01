create table attendance (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid not null,
  class_id uuid not null,
  checked_in_at timestamptz not null default now(),
  unique (student_id, class_id)
);

create index on attendance (class_id);

alter table attendance enable row level security;

create policy "anon can read attendance"
on public.attendance for select
to anon
using (true);

create policy "anon can insert attendance"
on public.attendance for insert
to anon
with check (true);

create policy "anon can update attendance"
on public.attendance for update
to anon
using (true)
with check (true);

create policy "anon can delete attendance"
on public.attendance for delete
to anon
using (true);

insert into attendance
  (student_id, class_id)
values
  ('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'),
  ('22222222-2222-2222-2222-222222222222', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'),
  ('33333333-3333-3333-3333-333333333333', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb');
