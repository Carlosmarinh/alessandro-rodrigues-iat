-- Tabela de captação de leads para a página Link na Bio
-- Execute este script no SQL Editor do seu projeto Supabase

create table if not exists public.leads_tiro (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome_completo text not null,
  whatsapp text not null,
  modalidade text not null,
  possui_cr_armamento text not null,
  mensagem text,
  origem text not null default 'link_bio'
);

-- Habilita Row Level Security (RLS)
alter table public.leads_tiro enable row level security;

-- Permite que visitantes anônimos (chave anon) enviem o formulário (apenas INSERT)
create policy "Permitir envio publico de leads"
  on public.leads_tiro
  for insert
  to anon, authenticated
  with check (true);

-- Leitura restrita a usuários autenticados (painel administrativo / dashboard)
create policy "Permitir leitura apenas para usuarios autenticados"
  on public.leads_tiro
  for select
  to authenticated
  using (true);

-- Índice para ordenação rápida por data no painel
create index if not exists idx_leads_tiro_created_at
  on public.leads_tiro (created_at desc);
