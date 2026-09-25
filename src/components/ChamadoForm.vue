<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { CATEGORIAS, PRIORIDADES, STATUS, type ChamadoInput } from '@/types/chamado'

const props = defineProps<{ inicial?: ChamadoInput; salvando: boolean; rotulo: string }>()
const emit = defineEmits<{ salvar: [dados: ChamadoInput]; cancelar: [] }>()

const form = reactive<ChamadoInput>({
  titulo: '', descricao: '', categoria: 'Software', prioridade: 'Média', status: 'Aberto',
})
const erros = ref<Partial<Record<keyof ChamadoInput, string>>>({})

watch(() => props.inicial, (v) => { if (v) Object.assign(form, v) }, { immediate: true })

function validar(): boolean {
  const e: typeof erros.value = {}
  const titulo = form.titulo.trim()
  if (!titulo) e.titulo = 'Informe o título do chamado.'
  else if (titulo.length < 3) e.titulo = 'O título precisa ter pelo menos 3 caracteres.'
  else if (titulo.length > 120) e.titulo = 'O título pode ter no máximo 120 caracteres.'
  if (!form.descricao.trim()) e.descricao = 'Descreva o problema.'
  else if (form.descricao.trim().length < 10) e.descricao = 'Descreva com pelo menos 10 caracteres.'
  erros.value = e
  return Object.keys(e).length === 0
}

function enviar() {
  if (validar()) emit('salvar', { ...form, titulo: form.titulo.trim(), descricao: form.descricao.trim() })
}
</script>

<template>
  <form class="card form" novalidate @submit.prevent="enviar">
    <label class="field">
      <span>Título</span>
      <input v-model="form.titulo" type="text" maxlength="120" :aria-invalid="!!erros.titulo" />
      <small v-if="erros.titulo" class="erro-campo">{{ erros.titulo }}</small>
    </label>
    <label class="field">
      <span>Descrição</span>
      <textarea v-model="form.descricao" rows="5" :aria-invalid="!!erros.descricao" />
      <small v-if="erros.descricao" class="erro-campo">{{ erros.descricao }}</small>
    </label>
    <div class="grid3">
      <label class="field"><span>Categoria</span>
        <select v-model="form.categoria"><option v-for="c in CATEGORIAS" :key="c">{{ c }}</option></select>
      </label>
      <label class="field"><span>Prioridade</span>
        <select v-model="form.prioridade"><option v-for="p in PRIORIDADES" :key="p">{{ p }}</option></select>
      </label>
      <label class="field"><span>Status</span>
        <select v-model="form.status"><option v-for="s in STATUS" :key="s">{{ s }}</option></select>
      </label>
    </div>
    <div class="row end">
      <button type="button" class="btn" @click="emit('cancelar')">Cancelar</button>
      <button type="submit" class="btn primary" :disabled="salvando">{{ salvando ? 'Salvando...' : rotulo }}</button>
    </div>
  </form>
</template>
