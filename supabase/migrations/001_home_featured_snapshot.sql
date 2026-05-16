-- Execute no SQL Editor do Supabase (ou via CLI) para persistência em produção.
-- Caso use apenas arquivo local (data/home-featured.json), pode ignorar.

create table if not exists public.home_featured_snapshot (
  id int primary key default 1,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.home_featured_snapshot enable row level security;

-- Leitura pública opcional: descomente se quiser GET direto do cliente sem API route
-- create policy "public read featured" on public.home_featured_snapshot for select using (id = 1);

comment on table public.home_featured_snapshot is 'JSON da vitrine de produtos da home (The Monkeys Burger)';
