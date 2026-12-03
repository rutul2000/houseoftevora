-- Run once in Supabase SQL Editor (after schema.sql).
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text, last_name text, email text, phone text, created_at timestamptz default now());
alter table profiles enable row level security;
create policy "read own profile" on profiles for select using (auth.uid() = id);
create policy "update own profile" on profiles for update using (auth.uid() = id);

-- Copies the sign-up details into profiles automatically.
create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, first_name, last_name, email, phone)
  values (new.id, new.raw_user_meta_data->>'first_name', new.raw_user_meta_data->>'last_name', new.email, new.raw_user_meta_data->>'phone');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

create table wholesale_requests (
  id uuid primary key default gen_random_uuid(), name text not null, whatsapp text not null, message text,
  status text not null default 'new', created_at timestamptz default now());
alter table wholesale_requests enable row level security;
-- Visitors can submit (not read). You read requests in Table Editor → wholesale_requests.
create policy "anyone can submit wholesale request" on wholesale_requests for insert to anon, authenticated
  with check (char_length(name) between 2 and 80 and whatsapp ~ '^\+91[6-9][0-9]{9}$' and coalesce(char_length(message),0) <= 500 and status = 'new');
