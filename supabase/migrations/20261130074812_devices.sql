create table devices (
    id uuid primary key default gen_random_uuid(),
    serial_number text not null unique,
    description text not null,
    created_at timestamptz not null default now()   
);

alter table devices enable row level security;

create policy "anon can select devices"
    on public.devices for select
    to anon
    using (true);

create policy "anon can insert devices"
    on public.devices for insert
    to anon
    with check (true);

create policy "anon can update devices"
    on public.devices for update
    to anon
    using (true) with check (true);

create policy "anon can delete devices"
    on public.devices for delete
    to anon
    using (true);

-- seed data --

insert into devices
  (serial_number, description)
values
  ('BLA-LT-0001', 'Bridge LA Dell Latitude 3420 laptop'),
  ('BLA-LT-0002', 'Bridge LA Lenovo ThinkPad T14 laptop'),
  ('BLA-CB-0001', 'Bridge LA HP Chromebook 14');
