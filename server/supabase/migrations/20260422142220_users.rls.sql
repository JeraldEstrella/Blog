-- enable RLS
alter table public.users enable row level security;

-- policies
create policy "Users can read all profiles"
on public.users
for select
using (true);

create policy "Users can insert their own profile"
on public.users
for insert
with check (auth.uid() = id);

create policy "Users can update own profile"
on public.users
for update
using (auth.uid() = id);