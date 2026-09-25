import { ref } from 'vue'

export interface Toast { id: number; tipo: 'sucesso' | 'erro'; texto: string }

const toasts = ref<Toast[]>([])
let contador = 0

function mostrar(tipo: Toast['tipo'], texto: string) {
  const id = ++contador
  toasts.value.push({ id, tipo, texto })
  setTimeout(() => { toasts.value = toasts.value.filter((t) => t.id !== id) }, 4000)
}

export function useToast() {
  return {
    toasts,
    sucesso: (texto: string) => mostrar('sucesso', texto),
    erro: (texto: string) => mostrar('erro', texto),
  }
}
