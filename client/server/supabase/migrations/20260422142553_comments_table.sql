create table public.comments (
  id uuid primary key default gen_random_uuid(),

  post_id uuid not null
    references public.posts(id)
    on delete cascade,

  author_id uuid not null
    references public.users(id)
    on delete cascade,

  content text not null,

  parent_id uuid
    references public.comments(id)
    on delete cascade,

  created_at timestamptz default now(),

  -- prevent empty comments
  constraint comments_content_not_empty
    check (char_length(content) > 0)
);