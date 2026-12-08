-- Tabela de captação e gestão de leads para a página Link na Bio + Painel /admin
-- Execute este script no SQL Editor do seu projeto Supabase (é seguro reexecutar)

create table if not exists public.leads_tiro (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome_completo text not null,
  whatsapp text not null,
  modalidade text not null,
  possui_cr_armamento text not null,
  mensagem text,
  status text not null default 'novo' check (status in ('novo', 'em_atendimento', 'concluido')),
  origem text not null default 'link_bio'
);

-- Caso a tabela já tenha sido criada anteriormente sem a coluna status, adiciona com segurança:
alter table public.leads_tiro
  add column if not exists status text not null default 'novo';

-- Garante a constraint de valores válidos para status
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'leads_tiro_status_check'
  ) then
    alter table public.leads_tiro
      add constraint leads_tiro_status_check
      check (status in ('novo', 'em_atendimento', 'concluido'));
  end if;
end $$;

-- Habilita Row Level Security (RLS)
alter table public.leads_tiro enable row level security;

-- 1. Visitantes públicos podem apenas enviar novos leads (INSERT)
drop policy if exists "Permitir envio publico de leads" on public.leads_tiro;
create policy "Permitir envio publico de leads"
  on public.leads_tiro
  for insert
  to anon, authenticated
  with check (true);

-- 2. Apenas usuários autenticados (Painel /admin) podem visualizar leads (SELECT)
drop policy if exists "Permitir leitura apenas para usuarios autenticados" on public.leads_tiro;
create policy "Permitir leitura apenas para usuarios autenticados"
  on public.leads_tiro
  for select
  to authenticated
  using (true);

-- 3. Apenas usuários autenticados (Painel /admin) podem atualizar status (UPDATE)
drop policy if exists "Permitir atualizacao apenas para usuarios autenticados" on public.leads_tiro;
create policy "Permitir atualizacao apenas para usuarios autenticados"
  on public.leads_tiro
  for update
  to authenticated
  using (true)
  with check (true);

-- 4. Apenas usuários autenticados (Painel /admin) podem excluir leads (DELETE)
drop policy if exists "Permitir exclusao apenas para usuarios autenticados" on public.leads_tiro;
create policy "Permitir exclusao apenas para usuarios autenticados"
  on public.leads_tiro
  for delete
  to authenticated
  using (true);

-- Índices para ordenação e filtros rápidos no painel
create index if not exists idx_leads_tiro_created_at
  on public.leads_tiro (created_at desc);

create index if not exists idx_leads_tiro_status
  on public.leads_tiro (status);

-- DICA: Para criar o acesso do Alessandro ao painel /admin:
-- No painel do Supabase, vá em Authentication -> Users -> Add user -> Create new user
-- e defina o e-mail e a senha de acesso do instrutor.
