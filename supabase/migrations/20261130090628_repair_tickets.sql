create type repair_status as enum (
  'received', 'quoted', 'approved', 'parts_ordered',
  'completed', 'picked_up', 'cancelled'
);

create table repair_tickets (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid not null,
    device_id uuid references devices(id) on delete restrict,
    device_description text not null,
    issue text not null,
    status repair_status not null default 'received',
    diagnosis_notes text,
    quote_amount numeric(10,2) check (quote_amount >= 0),
    technician_id uuid,
    created_at timestamptz not null default now()
);


alter table repair_tickets enable row level security;

create policy "anon can select repair_tickets"
    on public.repair_tickets for select
    to anon
    using (true);

create policy "anon can insert repair_tickets"
    on public.repair_tickets for insert
    to anon
    with check (true);

create policy "anon can update repair_tickets"
    on public.repair_tickets for update
    to anon
    using (true) with check (true);

create policy "anon can delete repair_tickets"
    on public.repair_tickets for delete
    to anon
    using (true);

-- seed data --

-- ticket for a Bridge LA laptop (has a device_id)
insert into repair_tickets
  (profile_id, device_id, device_description, issue, status, diagnosis_notes, quote_amount, technician_id)
values
  (
    (select id from users where username = 'kianbaghai'),
    (select id from devices where serial_number = 'BLA-LT-0001'),
    'Bridge LA Dell Latitude 3420 laptop',
    'Screen flickers and goes black after a few minutes',
    'quoted',
    'Loose display cable; replacement cable needed',
    45.00,
    (select id from users where username = 'gokulnamibiar')
  );

-- tickets for personal devices (no device_id)
insert into repair_tickets
  (profile_id, device_description, issue, status)
values
  (
    (select id from users where username = 'gokulnamibiar'),
    'Personal HP Pavilion 15 laptop',
    'Battery drains within a couple of hours',
    'received'
  ),
  (
    (select id from users where username = 'kianbaghai'),
    'Personal Acer Aspire 5 laptop',
    'Will not boot past the logo screen',
    'received'
  );
