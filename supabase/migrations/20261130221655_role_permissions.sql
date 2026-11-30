-- ROLE_PERMISSIONS TABLE --

create table if not exists public.role_permissions (
  role public.user_role not null,
  permission text not null,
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
insert into public.role_permissions (role, permission)
values
  ('admin', 'edit_classes'),
  ('admin', 'manage_users'),
  ('admin', 'view_reports'),
  ('instructor', 'edit_classes'),
  ('instructor', 'view_classes'),
  ('instructor', 'take_attendance'),
  ('volunteer', 'view_classes'),
  ('volunteer', 'take_attendance'),
  ('technician', 'view_classes'),
  ('technician', 'manage_equipment'),
  ('student', 'view_classes'),
  ('student', 'enroll_in_classes');