import { supabase } from '@/lib/supabase'
import type { Chamado, ChamadoInput, Filtros, Status } from '@/types/chamado'

const TABELA = 'chamados'

function checar<T>(res: { data: T | null; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message)
  return res.data as T
}

export async function listarChamados(f?: Partial<Filtros>): Promise<Chamado[]> {
  let q = supabase.from(TABELA).select('*').order('created_at', { ascending: false })
  if (f?.busca?.trim()) q = q.ilike('titulo', `%${f.busca.trim()}%`)
  if (f?.status) q = q.eq('status', f.status)
  if (f?.prioridade) q = q.eq('prioridade', f.prioridade)
  if (f?.categoria) q = q.eq('categoria', f.categoria)
  return checar(await q)
}

export async function buscarChamado(id: string): Promise<Chamado | null> {
  return checar(await supabase.from(TABELA).select('*').eq('id', id).maybeSingle())
}

export async function criarChamado(input: ChamadoInput, userId: string): Promise<Chamado> {
  return checar(await supabase.from(TABELA).insert({ ...input, user_id: userId }).select().single())
}

export async function atualizarChamado(id: string, input: Partial<ChamadoInput>): Promise<Chamado> {
  return checar(await supabase.from(TABELA).update(input).eq('id', id).select().single())
}

export const alterarStatus = (id: string, status: Status) => atualizarChamado(id, { status })

export async function excluirChamado(id: string): Promise<void> {
  const { error } = await supabase.from(TABELA).delete().eq('id', id)
  if (error) throw new Error(error.message)
}

async function contar(status?: Status): Promise<number> {
  let q = supabase.from(TABELA).select('id', { count: 'exact', head: true })
  if (status) q = q.eq('status', status)
  const { count, error } = await q
  if (error) throw new Error(error.message)
  return count ?? 0
}

export async function resumoDashboard() {
  const [total, abertos, andamento, resolvidos, recentes] = await Promise.all([
    contar(), contar('Aberto'), contar('Em andamento'), contar('Resolvido'),
    supabase.from(TABELA).select('*').order('created_at', { ascending: false }).limit(5),
  ])
  return { total, abertos, andamento, resolvidos, recentes: checar(recentes) as Chamado[] }
}
