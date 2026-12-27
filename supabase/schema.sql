-- CRAVE user data: one private JSON document per authenticated customer.
-- Run this entire file in Supabase Dashboard → SQL Editor → New query.

create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

drop policy if exists "Customers can read their own CRAVE data" on public.user_data;
create policy "Customers can read their own CRAVE data"
  on public.user_data for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Customers can insert their own CRAVE data" on public.user_data;
create policy "Customers can insert their own CRAVE data"
  on public.user_data for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Customers can update their own CRAVE data" on public.user_data;
create policy "Customers can update their own CRAVE data"
  on public.user_data for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update on public.user_data to authenticated;
