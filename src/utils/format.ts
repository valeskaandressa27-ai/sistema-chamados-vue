export function formatarData(iso: string): string {
  return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
}
export function idCurto(id: string): string {
  return id.slice(0, 8)
}
