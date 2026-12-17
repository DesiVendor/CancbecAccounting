-- Canbec Accounting booking system.
-- Tables live in a private "canbec" schema that the Supabase API does not expose.
-- The website talks to the database only through the canbec_* functions below,
-- which validate every booking (service, business hours, overlaps) on their own.

create extension if not exists btree_gist with schema extensions;
create extension if not exists pgcrypto with schema extensions;

create schema if not exists canbec;
revoke all on schema canbec from public, anon, authenticated;

create table canbec.services (
  slug     text primary key,
  name     text not null,
  minutes  int  not null check (minutes between 15 and 240),
  price    int  not null check (price >= 0),
  active   boolean not null default true
);

insert into canbec.services (slug, name, minutes, price) values
  ('free-initial-consultation',      'Free initial consultation',                      30,   0),
  ('gst-hst-qst-filing',             'GST/HST & QST Filing Consultation',              30,   0),
  ('personal-income-tax-return',     'Personal Income Tax Return',                     30,  60),
  ('personal-tax-consultation',      'Personal Tax Consultation',                      30,  40),
  ('self-employed-income-tax',       'Self-Employed Income Tax',                       60,  80),
  ('bookkeeping-accounting',         'Bookkeeping & Accounting Consultation',          60,  80),
  ('corporate-tax-return',           'Corporate Tax Return (T2 / CO-17)',              60, 300),
  ('business-registration-startup',  'Business Registration & Startup Consultation',   45,  60),
  ('cra-revenu-quebec-notices',      'CRA & Revenu Québec Tax Notices',                30,  50);

create table canbec.bookings (
  id           uuid primary key default gen_random_uuid(),
  ref          text not null unique,
  service_slug text not null references canbec.services(slug),
  service_name text not null,
  price        int  not null,
  starts_at    timestamptz not null,
  ends_at      timestamptz not null,
  name         text not null,
  email        text not null,
  phone        text not null,
  notes        text,
  status       text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at   timestamptz not null default now(),
  cancelled_at timestamptz,
  check (ends_at > starts_at),
  -- Two confirmed appointments can never overlap.
  constraint bookings_no_overlap exclude using gist (
    tstzrange(starts_at, ends_at) with &&
  ) where (status = 'confirmed')
);
create index bookings_starts_at_idx on canbec.bookings (starts_at);

-- Holds the bcrypt hash of the staff password for the /admin page.
create table canbec.settings (
  key   text primary key,
  value text not null
);

alter table canbec.services enable row level security;
alter table canbec.bookings enable row level security;
alter table canbec.settings enable row level security;

-- Busy time ranges between two instants (no personal data).
create or replace function public.canbec_busy(p_from timestamptz, p_to timestamptz)
returns table (starts_at timestamptz, ends_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select b.starts_at, b.ends_at
  from canbec.bookings b
  where b.status = 'confirmed'
    and b.starts_at < p_to and b.ends_at > p_from
    and p_to - p_from <= interval '62 days'
  order by b.starts_at;
$$;

create or replace function public.canbec_create_booking(
  p_service text, p_starts_at timestamptz,
  p_name text, p_email text, p_phone text, p_notes text
) returns table (ref text, starts_at timestamptz, ends_at timestamptz, service_name text, price int)
language plpgsql volatile security definer set search_path = ''
as $$
declare
  s canbec.services;
  v_end timestamptz;
  v_local timestamp;
  v_local_end timestamp;
  v_ref text;
begin
  select * into s from canbec.services where slug = p_service and active;
  if not found then raise exception 'invalid_service'; end if;

  p_name  := btrim(coalesce(p_name, ''));
  p_email := lower(btrim(coalesce(p_email, '')));
  p_phone := btrim(coalesce(p_phone, ''));
  p_notes := nullif(btrim(coalesce(p_notes, '')), '');
  if length(p_name) < 2 or length(p_name) > 100 then raise exception 'invalid_name'; end if;
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(p_email) > 200 then raise exception 'invalid_email'; end if;
  if length(regexp_replace(p_phone, '\D', '', 'g')) < 10 or length(p_phone) > 30 then raise exception 'invalid_phone'; end if;
  if p_notes is not null and length(p_notes) > 1000 then raise exception 'invalid_notes'; end if;

  v_end := p_starts_at + make_interval(mins => s.minutes);
  v_local := p_starts_at at time zone 'America/Montreal';
  v_local_end := v_end at time zone 'America/Montreal';

  -- Rules: Mon–Fri, 9:00–18:00 Montreal time, on a 30-minute grid,
  -- at least 2 hours ahead, at most 60 days ahead.
  if extract(isodow from v_local) > 5
     or v_local::time < time '09:00'
     or v_local_end::time > time '18:00'
     or v_local_end::date <> v_local::date
     or extract(minute from v_local)::int % 30 <> 0
     or extract(second from v_local) <> 0 then
    raise exception 'outside_hours';
  end if;
  if p_starts_at < now() + interval '2 hours' or p_starts_at > now() + interval '60 days' then
    raise exception 'outside_window';
  end if;

  -- One upcoming appointment per email per day keeps the calendar fair.
  if exists (
    select 1 from canbec.bookings b
    where b.email = p_email and b.status = 'confirmed'
      and (b.starts_at at time zone 'America/Montreal')::date = v_local::date
  ) then
    raise exception 'duplicate_day';
  end if;

  v_ref := 'CB-' || upper(substr(encode(extensions.gen_random_bytes(6), 'hex'), 1, 6));

  begin
    insert into canbec.bookings (ref, service_slug, service_name, price, starts_at, ends_at, name, email, phone, notes)
    values (v_ref, s.slug, s.name, s.price, p_starts_at, v_end, p_name, p_email, p_phone, p_notes);
  exception when exclusion_violation then
    raise exception 'slot_taken';
  end;

  return query select v_ref, p_starts_at, v_end, s.name, s.price;
end;
$$;

-- Client self-service cancel: needs the reference and the email used to book,
-- and at least 24 hours' notice (the booking policy).
create or replace function public.canbec_cancel_booking(p_ref text, p_email text)
returns text
language plpgsql volatile security definer set search_path = ''
as $$
declare b canbec.bookings;
begin
  select * into b from canbec.bookings
  where ref = upper(btrim(p_ref)) and email = lower(btrim(p_email));
  if not found then return 'not_found'; end if;
  if b.status = 'cancelled' then return 'already_cancelled'; end if;
  if b.starts_at < now() + interval '24 hours' then return 'too_late'; end if;
  update canbec.bookings set status = 'cancelled', cancelled_at = now() where id = b.id;
  return 'cancelled';
end;
$$;

create or replace function public.canbec_lookup_booking(p_ref text, p_email text)
returns table (ref text, service_name text, price int, starts_at timestamptz, ends_at timestamptz, status text)
language sql stable security definer set search_path = ''
as $$
  select b.ref, b.service_name, b.price, b.starts_at, b.ends_at, b.status
  from canbec.bookings b
  where b.ref = upper(btrim(p_ref)) and b.email = lower(btrim(p_email));
$$;

create or replace function canbec.admin_ok(p_key text) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from canbec.settings
    where key = 'admin_password_hash'
      and value = extensions.crypt(coalesce(p_key, ''), value)
  );
$$;

create or replace function public.canbec_admin_list(p_key text, p_from timestamptz, p_to timestamptz)
returns setof canbec.bookings
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not canbec.admin_ok(p_key) then raise exception 'unauthorized'; end if;
  return query select * from canbec.bookings
    where starts_at >= p_from and starts_at < p_to order by starts_at;
end;
$$;

create or replace function public.canbec_admin_cancel(p_key text, p_id uuid)
returns text
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if not canbec.admin_ok(p_key) then raise exception 'unauthorized'; end if;
  update canbec.bookings set status = 'cancelled', cancelled_at = now()
    where id = p_id and status = 'confirmed';
  return case when found then 'cancelled' else 'not_found' end;
end;
$$;

revoke all on function public.canbec_busy(timestamptz, timestamptz) from public;
revoke all on function public.canbec_create_booking(text, timestamptz, text, text, text, text) from public;
revoke all on function public.canbec_cancel_booking(text, text) from public;
revoke all on function public.canbec_lookup_booking(text, text) from public;
revoke all on function public.canbec_admin_list(text, timestamptz, timestamptz) from public;
revoke all on function public.canbec_admin_cancel(text, uuid) from public;
revoke all on function canbec.admin_ok(text) from public;

grant execute on function public.canbec_busy(timestamptz, timestamptz) to anon;
grant execute on function public.canbec_create_booking(text, timestamptz, text, text, text, text) to anon;
grant execute on function public.canbec_cancel_booking(text, text) to anon;
grant execute on function public.canbec_lookup_booking(text, text) to anon;
grant execute on function public.canbec_admin_list(text, timestamptz, timestamptz) to anon;
grant execute on function public.canbec_admin_cancel(text, uuid) to anon;

-- Set the staff password (run once, outside version control):
-- insert into canbec.settings (key, value)
-- values ('admin_password_hash', extensions.crypt('<password>', extensions.gen_salt('bf')))
-- on conflict (key) do update set value = excluded.value;
