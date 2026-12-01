-- ROLE_PERMISSIONS TABLE --

create table if not exists public.role_permissions (
  role public.user_role not null,
  permission text not null,
  allowed boolean not null default false,
  primary key (role, permission)
);
alter table public.role_permissions enable row level security;

-- Open policies for now, matching profiles. These will be narrowed once auth exists.
create policy "Allow public role_permissions reads"
on public.role_permissions
for select
to anon, authenticated
using (true);

create policy "Allow public role_permissions inserts"
on public.role_permissions
for insert
to anon, authenticated
with check (true);

create policy "Allow public role_permissions updates"
on public.role_permissions
for update
to anon, authenticated
using (true)
with check (true);

create policy "Allow public role_permissions deletes"
on public.role_permissions
for delete
to anon, authenticated
using (true);
-- Sample permissions per role.
insert into public.role_permissions (role, permission, allowed)
values
  ('admin', 'edit_classes', true),
  ('admin', 'manage_users', true),
  ('admin', 'view_reports', true),
  ('instructor', 'edit_classes', true),
  ('instructor', 'view_classes', true),
  ('instructor', 'take_attendance', true),
  ('volunteer', 'view_classes', true),
  ('volunteer', 'take_attendance', true),
  ('volunteer', 'edit_classes', false),
  ('technician', 'view_classes', true),
  ('technician', 'manage_equipment', true),
  ('student', 'view_classes', true),
  ('student', 'enroll_in_classes', true);