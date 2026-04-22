
-- =========================
-- 1. ADD / UPDATE COLUMNS
-- =========================

alter table public.posts
add column if not exists author_id uuid;

alter table public.posts
add column if not exists title text;

alter table public.posts
add column if not exists category text;

alter table public.posts
add column if not exists description text;

alter table public.posts
add column if not exists content text;

alter table public.posts
add column if not exists created_at timestamptz default now();


-- =========================
-- 2. CONSTRAINTS
-- =========================

-- ensure author_id is always required
alter table public.posts
alter column author_id set not null;

-- =========================
-- 3. ENABLE RLS
-- =========================

alter table public.posts enable row level security;


-- =========================
-- 4. RLS POLICIES
-- =========================

-- anyone can read posts
create policy "Anyone can read posts"
on public.posts
for select
using (true);


-- only logged-in user can create their own post
create policy "Users can insert own posts"
on public.posts
for insert
with check (auth.uid() = author_id);


-- only owner can update
create policy "Users can update own posts"
on public.posts
for update
using (auth.uid() = author_id);


-- only owner can delete
create policy "Users can delete own posts"
on public.posts
for delete
using (auth.uid() = author_id);
