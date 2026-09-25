-- Sistema de Chamados: execute no SQL Editor do Supabase
create table if not exists public.chamados (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (char_length(titulo) between 3 and 120),
  descricao text not null,
  categoria text not null check (categoria in ('Hardware','Software','Acesso','Sistema','Outros')),
  prioridade text not null default 'Média' check (prioridade in ('Baixa','Média','Alta')),
  status text not null default 'Aberto' check (status in ('Aberto','Em andamento','Resolvido')),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists chamados_user_created_idx on public.chamados (user_id, created_at desc);

create or replace function public.set_updated_at() returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists chamados_set_updated_at on public.chamados;
create trigger chamados_set_updated_at before update on public.chamados
for each row execute function public.set_updated_at();

alter table public.chamados enable row level security;

create policy "chamados_select_own" on public.chamados for select to authenticated using (auth.uid() = user_id);
create policy "chamados_insert_own" on public.chamados for insert to authenticated with check (auth.uid() = user_id);
create policy "chamados_update_own" on public.chamados for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "chamados_delete_own" on public.chamados for delete to authenticated using (auth.uid() = user_id);
