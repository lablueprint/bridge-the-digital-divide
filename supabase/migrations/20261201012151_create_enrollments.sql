create table enrollments (
  student_id uuid,
  class_id uuid,
  enrolled_at timestamptz not null default now(),
  primary key (student_id, class_id)
);

create index on enrollments (class_id);

alter table enrollments enable row level security;

create policy "anon can read enrollments"
on public.enrollments for select
to anon
using (true);

create policy "anon can insert enrollments"
on public.enrollments for insert
to anon
with check (true);

create policy "anon can update enrollments"
on public.enrollments for update
to anon
using (true)
with check (true);

create policy "anon can delete enrollments"
on public.enrollments for delete
to anon
using (true);

insert into enrollments
  (student_id, class_id)
values
  ('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'),
  ('22222222-2222-2222-2222-222222222222', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'),
  ('33333333-3333-3333-3333-333333333333', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb');
