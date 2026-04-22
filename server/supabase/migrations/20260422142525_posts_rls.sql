alter table public.posts enable row level security;

-- anyone can read posts
create policy "Public read posts"
on public.posts
for select
using (true);

-- only owner can create
create policy "Create own post"
on public.posts
for insert
with check (auth.uid() = author_id);

-- only owner can update
create policy "Update own post"
on public.posts
for update
using (auth.uid() = author_id);

-- only owner can delete
create policy "Delete own post"
on public.posts
for delete
using (auth.uid() = author_id);