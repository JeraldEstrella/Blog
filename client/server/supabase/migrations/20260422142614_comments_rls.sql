alter table public.comments enable row level security;

-- anyone can read comments
create policy "Public read comments"
on public.comments
for select
using (true);

-- users can create their own comments
create policy "Create own comment"
on public.comments
for insert
with check (auth.uid() = author_id);

-- users can update own comments
create policy "Update own comment"
on public.comments
for update
using (auth.uid() = author_id);

-- users can delete own comments
create policy "Delete own comment"
on public.comments
for delete
using (auth.uid() = author_id);