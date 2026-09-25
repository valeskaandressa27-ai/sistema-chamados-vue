<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { excluirChamado, listarChamados } from '@/services/chamadosService'
import { CATEGORIAS, PRIORIDADES, STATUS, type Chamado, type Filtros } from '@/types/chamado'
import { useToast } from '@/composables/useToast'
import { formatarData, idCurto } from '@/utils/format'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EstadoVazio from '@/components/EstadoVazio.vue'
import StatusBadge from '@/components/StatusBadge.vue'

const toast = useToast()
const chamados = ref<Chamado[]>([])
const carregando = ref(true)
const erro = ref(false)
const filtros = reactive<Filtros>({ busca: '', status: '', prioridade: '', categoria: '' })
const alvo = ref<Chamado | null>(null)
const excluindo = ref(false)
let timer: ReturnType<typeof setTimeout>

async function carregar() {
  carregando.value = true
  erro.value = false
  try {
    chamados.value = await listarChamados(filtros)
  } catch {
    erro.value = true
  } finally {
    carregando.value = false
  }
}

// Espera o usuário parar de digitar antes de consultar o banco
watch(filtros, () => { clearTimeout(timer); timer = setTimeout(carregar, 300) })
onMounted(carregar)

function limpar() { Object.assign(filtros, { busca: '', status: '', prioridade: '', categoria: '' }) }

async function confirmarExclusao() {
  if (!alvo.value) return
  excluindo.value = true
  try {
    await excluirChamado(alvo.value.id)
    toast.sucesso('Chamado excluído com sucesso.')
    alvo.value = null
    await carregar()
  } catch {
    toast.erro('Não foi possível excluir o chamado.')
  } finally {
    excluindo.value = false
  }
}
</script>

<template>
  <div class="row between">
    <h1>Chamados</h1>
    <RouterLink to="/chamados/novo" class="btn primary">Novo chamado</RouterLink>
  </div>

  <div class="filtros card">
    <input v-model="filtros.busca" type="search" placeholder="Buscar por título" aria-label="Buscar por título" />
    <select v-model="filtros.status" aria-label="Status"><option value="">Todos os status</option><option v-for="s in STATUS" :key="s">{{ s }}</option></select>
    <select v-model="filtros.prioridade" aria-label="Prioridade"><option value="">Todas as prioridades</option><option v-for="p in PRIORIDADES" :key="p">{{ p }}</option></select>
    <select v-model="filtros.categoria" aria-label="Categoria"><option value="">Todas as categorias</option><option v-for="c in CATEGORIAS" :key="c">{{ c }}</option></select>
    <button class="btn" @click="limpar">Limpar</button>
  </div>

  <EstadoVazio v-if="carregando" tipo="carregando" />
  <EstadoVazio v-else-if="erro" tipo="erro" @tentar="carregar" />
  <EstadoVazio v-else-if="!chamados.length" tipo="vazio">
    Nenhum chamado encontrado. <RouterLink to="/chamados/novo">Abrir chamado</RouterLink>
  </EstadoVazio>
  <table v-else class="tabela">
    <thead>
      <tr><th>ID</th><th>Título</th><th>Categoria</th><th>Prioridade</th><th>Status</th><th>Data</th><th>Ações</th></tr>
    </thead>
    <tbody>
      <tr v-for="c in chamados" :key="c.id">
        <td data-label="ID" class="mono">{{ idCurto(c.id) }}</td>
        <td data-label="Título" class="titulo">{{ c.titulo }}</td>
        <td data-label="Categoria">{{ c.categoria }}</td>
        <td data-label="Prioridade"><StatusBadge :valor="c.prioridade" tipo="prioridade" /></td>
        <td data-label="Status"><StatusBadge :valor="c.status" tipo="status" /></td>
        <td data-label="Data">{{ formatarData(c.created_at) }}</td>
        <td data-label="Ações" class="acoes">
          <RouterLink :to="`/chamados/${c.id}`">Visualizar</RouterLink>
          <RouterLink :to="`/chamados/${c.id}/editar`">Editar</RouterLink>
          <button class="link-btn danger-text" @click="alvo = c">Excluir</button>
        </td>
      </tr>
    </tbody>
  </table>

  <ConfirmDialog v-if="alvo" titulo="Excluir chamado?" :texto="`O chamado “${alvo.titulo}” será removido de forma permanente.`" :carregando="excluindo" @confirmar="confirmarExclusao" @cancelar="alvo = null" />
</template>
