-- Private exam content. Only the service role can read or write these tables.
-- anon and authenticated have no policies and no grants. RLS is forced.

create table if not exists public.exam_sets (
  id uuid primary key default gen_random_uuid(),
  n integer not null check (n > 0),
  track_id text not null,
  title text not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (track_id, n)
);

create index if not exists exam_sets_n_idx on public.exam_sets (n);

create table if not exists public.exam_parts (
  id uuid primary key default gen_random_uuid(),
  set_id uuid not null references public.exam_sets (id) on delete cascade,
  n integer not null check (n > 0),
  skill text not null check (skill in ('hoeren', 'lesen', 'schreiben', 'sprechen', 'sprachbausteine')),
  teil integer not null check (teil > 0),
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (set_id, skill, teil)
);

create index if not exists exam_parts_lookup_idx on public.exam_parts (n, skill, teil);

create table if not exists public.exam_assets (
  id uuid primary key default gen_random_uuid(),
  set_id uuid not null references public.exam_sets (id) on delete cascade,
  clip_id text not null,
  storage_path text not null,
  kind text not null default 'clip' check (kind in ('clip', 'cue')),
  skill text,
  teil integer,
  created_at timestamptz not null default now(),
  unique (set_id, clip_id)
);

alter table public.exam_sets enable row level security;
alter table public.exam_parts enable row level security;
alter table public.exam_assets enable row level security;

alter table public.exam_sets force row level security;
alter table public.exam_parts force row level security;
alter table public.exam_assets force row level security;

revoke all on table public.exam_sets from public, anon, authenticated;
revoke all on table public.exam_parts from public, anon, authenticated;
revoke all on table public.exam_assets from public, anon, authenticated;

grant all on table public.exam_sets to service_role;
grant all on table public.exam_parts to service_role;
grant all on table public.exam_assets to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types, type)
values (
  'exam-audio',
  'exam-audio',
  false,
  52428800,
  array['audio/mpeg', 'audio/mp4', 'audio/wav', 'audio/ogg', 'audio/webm', 'audio/x-m4a']::text[],
  'STANDARD'
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;
