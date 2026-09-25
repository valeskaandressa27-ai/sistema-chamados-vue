<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { alterarStatus, buscarChamado, excluirChamado } from '@/services/chamadosService'
import { STATUS, type Chamado, type Status } from '@/types/chamado'
import { useToast } from '@/composables/useToast'
import { formatarData } from '@/utils/format'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EstadoVazio from '@/components/EstadoVazio.vue'
import StatusBadge from '@/components/StatusBadge.vue'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const id = route.params.id as string
const chamado = ref<Chamado | null>(null)
const carregando = ref(true)
const erro = ref(false)
const confirmando = ref(false)
const excluindo = ref(false)

async function carregar() {
  carregando.value = true
  erro.value = false
  try {
    chamado.value = await buscarChamado(id)
    if (!chamado.value) erro.value = true
  } catch {
    erro.value = true
  } finally {
    carregando.value = false
  }
}
onMounted(carregar)

async function mudarStatus(e: Event) {
  const novo = (e.target as HTMLSelectElement).value as Status
  try {
    chamado.value = await alterarStatus(id, novo)
    toast.sucesso('Status atualizado.')
  } catch {
    toast.erro('Não foi possível alterar o status.')
    await carregar()
  }
}

async function excluir() {
  excluindo.value = true
  try {
    await excluirChamado(id)
    toast.sucesso('Chamado excluído com sucesso.')
    router.push('/chamados')
  } catch {
    toast.erro('Não foi possível excluir o chamado.')
    excluindo.value = false
  }
}
</script>

<template>
  <EstadoVazio v-if="carregando" tipo="carregando" />
  <EstadoVazio v-else-if="erro || !chamado" tipo="erro" texto="Chamado não encontrado." @tentar="carregar" />
  <template v-else>
    <div class="row between">
      <h1>{{ chamado.titulo }}</h1>
      <div class="row">
        <RouterLink :to="`/chamados/${chamado.id}/editar`" class="btn">Editar</RouterLink>
        <button class="btn danger" @click="confirmando = true">Excluir</button>
      </div>
    </div>
    <div class="card detalhe">
      <p class="descricao">{{ chamado.descricao }}</p>
      <dl>
        <div><dt>Categoria</dt><dd>{{ chamado.categoria }}</dd></div>
        <div><dt>Prioridade</dt><dd><StatusBadge :valor="chamado.prioridade" tipo="prioridade" /></dd></div>
        <div><dt>Status</dt>
          <dd><select :value="chamado.status" aria-label="Alterar status" @change="mudarStatus"><option v-for="s in STATUS" :key="s">{{ s }}</option></select></dd>
        </div>
        <div><dt>Criado em</dt><dd>{{ formatarData(chamado.created_at) }}</dd></div>
        <div><dt>Atualizado em</dt><dd>{{ formatarData(chamado.updated_at) }}</dd></div>
      </dl>
    </div>
    <RouterLink to="/chamados">Voltar para a lista</RouterLink>
    <ConfirmDialog v-if="confirmando" titulo="Excluir chamado?" texto="Esta ação remove o chamado de forma permanente." :carregando="excluindo" @confirmar="excluir" @cancelar="confirmando = false" />
  </template>
</template>
