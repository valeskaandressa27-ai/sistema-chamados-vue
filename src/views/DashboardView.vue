<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { resumoDashboard } from '@/services/chamadosService'
import type { Chamado } from '@/types/chamado'
import EstadoVazio from '@/components/EstadoVazio.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { formatarData } from '@/utils/format'

const carregando = ref(true)
const erro = ref(false)
const resumo = ref({ total: 0, abertos: 0, andamento: 0, resolvidos: 0 })
const recentes = ref<Chamado[]>([])

async function carregar() {
  carregando.value = true
  erro.value = false
  try {
    const { recentes: r, ...numeros } = await resumoDashboard()
    resumo.value = numeros
    recentes.value = r
  } catch {
    erro.value = true
  } finally {
    carregando.value = false
  }
}
onMounted(carregar)
</script>

<template>
  <h1>Dashboard</h1>
  <EstadoVazio v-if="carregando" tipo="carregando" />
  <EstadoVazio v-else-if="erro" tipo="erro" @tentar="carregar" />
  <template v-else>
    <div class="stats">
      <div class="stat"><strong>{{ resumo.total }}</strong><span>Total de chamados</span></div>
      <div class="stat aberto"><strong>{{ resumo.abertos }}</strong><span>Abertos</span></div>
      <div class="stat andamento"><strong>{{ resumo.andamento }}</strong><span>Em andamento</span></div>
      <div class="stat resolvido"><strong>{{ resumo.resolvidos }}</strong><span>Resolvidos</span></div>
    </div>
    <h2>Chamados recentes</h2>
    <EstadoVazio v-if="!recentes.length" tipo="vazio">
      Nenhum chamado ainda. <RouterLink to="/chamados/novo">Abra o primeiro chamado</RouterLink>.
    </EstadoVazio>
    <ul v-else class="card recentes">
      <li v-for="c in recentes" :key="c.id">
        <RouterLink :to="`/chamados/${c.id}`">{{ c.titulo }}</RouterLink>
        <span class="muted">{{ formatarData(c.created_at) }}</span>
        <StatusBadge :valor="c.status" tipo="status" />
      </li>
    </ul>
  </template>
</template>
