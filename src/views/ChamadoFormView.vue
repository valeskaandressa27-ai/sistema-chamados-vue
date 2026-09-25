<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { atualizarChamado, buscarChamado, criarChamado } from '@/services/chamadosService'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import type { ChamadoInput } from '@/types/chamado'
import ChamadoForm from '@/components/ChamadoForm.vue'
import EstadoVazio from '@/components/EstadoVazio.vue'

const route = useRoute()
const router = useRouter()
const { user } = useAuth()
const toast = useToast()

const id = computed(() => route.params.id as string | undefined)
const editando = computed(() => Boolean(id.value))
const inicial = ref<ChamadoInput>()
const carregando = ref(editando.value)
const erro = ref(false)
const salvando = ref(false)

async function carregar() {
  if (!id.value) return
  carregando.value = true
  erro.value = false
  try {
    const c = await buscarChamado(id.value)
    if (!c) { erro.value = true; return }
    inicial.value = { titulo: c.titulo, descricao: c.descricao, categoria: c.categoria, prioridade: c.prioridade, status: c.status }
  } catch {
    erro.value = true
  } finally {
    carregando.value = false
  }
}
onMounted(carregar)

async function salvar(dados: ChamadoInput) {
  salvando.value = true
  try {
    if (id.value) {
      await atualizarChamado(id.value, dados)
      toast.sucesso('Chamado atualizado com sucesso.')
      router.push(`/chamados/${id.value}`)
    } else {
      await criarChamado(dados, user.value!.id)
      toast.sucesso('Chamado criado com sucesso.')
      router.push('/chamados')
    }
  } catch {
    toast.erro('Não foi possível salvar o chamado. Tente novamente.')
  } finally {
    salvando.value = false
  }
}
</script>

<template>
  <h1>{{ editando ? 'Editar chamado' : 'Novo chamado' }}</h1>
  <EstadoVazio v-if="carregando" tipo="carregando" />
  <EstadoVazio v-else-if="erro" tipo="erro" texto="Chamado não encontrado." @tentar="carregar" />
  <ChamadoForm v-else :inicial="inicial" :salvando="salvando" :rotulo="editando ? 'Salvar alterações' : 'Criar chamado'" @salvar="salvar" @cancelar="router.back()" />
</template>
