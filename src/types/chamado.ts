export const CATEGORIAS = ['Hardware', 'Software', 'Acesso', 'Sistema', 'Outros'] as const
export const PRIORIDADES = ['Baixa', 'Média', 'Alta'] as const
export const STATUS = ['Aberto', 'Em andamento', 'Resolvido'] as const

export type Categoria = (typeof CATEGORIAS)[number]
export type Prioridade = (typeof PRIORIDADES)[number]
export type Status = (typeof STATUS)[number]

export interface Chamado {
  id: string
  titulo: string
  descricao: string
  categoria: Categoria
  prioridade: Prioridade
  status: Status
  user_id: string
  created_at: string
  updated_at: string
}

export type ChamadoInput = Pick<Chamado, 'titulo' | 'descricao' | 'categoria' | 'prioridade' | 'status'>

export interface Filtros {
  busca: string
  status: Status | ''
  prioridade: Prioridade | ''
  categoria: Categoria | ''
}
