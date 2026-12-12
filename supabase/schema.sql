create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reference text not null unique,
  services jsonb not null default '[]'::jsonb,
  service_name text not null default '',
  total_price numeric(12,2) not null default 0,
  total_duration integer not null default 0,
  staff text not null,
  booking_date date not null,
  booking_time time not null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  customer_notes text not null default '',
  status text not null default 'Confirmed' check (status in ('Confirmed','Cancelled')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "profile select own or admin" on public.profiles;
create policy "profile select own or admin" on public.profiles for select to authenticated
using (id=auth.uid() or public.is_admin());

drop policy if exists "profile insert own customer" on public.profiles;
create policy "profile insert own customer" on public.profiles for insert to authenticated
with check (id=auth.uid() and role='customer');

drop policy if exists "booking select own or admin" on public.bookings;
create policy "booking select own or admin" on public.bookings for select to authenticated
using (user_id=auth.uid() or public.is_admin());

drop policy if exists "booking insert own" on public.bookings;
create policy "booking insert own" on public.bookings for insert to authenticated
with check (user_id=auth.uid());

drop policy if exists "booking update own or admin" on public.bookings;
create policy "booking update own or admin" on public.bookings for update to authenticated
using (user_id=auth.uid() or public.is_admin())
with check (user_id=auth.uid() or public.is_admin());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public
as $$
begin
  insert into public.profiles(id,full_name,role)
  values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''),'customer')
  on conflict(id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- After registering your admin account, promote its UUID:
-- update public.profiles set role='admin' where id='YOUR_AUTH_USER_UUID';
