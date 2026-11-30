<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'
import { useAuth, recuperacaoEmAndamento } from '@/composables/useAuth'

const router = useRouter()
const { atualizarSenha } = useAuth()
const senha = ref('')
const confirmarSenha = ref('')
const erro = ref('')
const sucesso = ref('')
const carregando = ref(false)
const validandoLink = ref(true)
const linkValido = ref(false)

onMounted(async () => {
  const { data, error } = await supabase.auth.getSession()
  linkValido.value = recuperacaoEmAndamento.value && Boolean(data.session) && !error
  if (!linkValido.value) {
    erro.value = 'Este link é inválido ou expirou. Solicite uma nova recuperação de senha.'
  }
  validandoLink.value = false
})

async function salvarNovaSenha() {
  erro.value = ''
  sucesso.value = ''
  if (senha.value.length < 8) {
    erro.value = 'A senha deve ter pelo menos 8 caracteres.'
    return
  }
  if (senha.value !== confirmarSenha.value) {
    erro.value = 'As senhas não coincidem.'
    return
  }
  carregando.value = true
  try {
    await atualizarSenha(senha.value)
    sucesso.value = 'Senha atualizada com sucesso. Você será direcionado ao login.'
    await supabase.auth.signOut()
    window.setTimeout(() => router.replace({ name: 'login' }), 1400)
  } catch (e) {
    erro.value = (e as Error).message
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="card login-card" novalidate @submit.prevent="salvarNovaSenha">
      <h1>Definir nova senha</h1>
      <p class="muted">Crie uma senha nova para acessar o Sistema de Chamados.</p>
      <p v-if="validandoLink" class="muted">Validando link de recuperação...</p>
      <template v-else-if="linkValido">
        <label class="field">
          <span>Nova senha</span>
          <input v-model="senha" type="password" autocomplete="new-password" required />
        </label>
        <label class="field">
          <span>Confirmar nova senha</span>
          <input v-model="confirmarSenha" type="password" autocomplete="new-password" required />
        </label>
        <p class="muted senha-ajuda">Use pelo menos 8 caracteres.</p>
        <p v-if="erro" class="alert erro">{{ erro }}</p>
        <p v-if="sucesso" class="alert sucesso">{{ sucesso }}</p>
        <button class="btn primary block" :disabled="carregando">
          {{ carregando ? 'Salvando...' : 'Salvar nova senha' }}
        </button>
      </template>
      <template v-else>
        <p class="alert erro">{{ erro }}</p>
        <RouterLink class="btn block" to="/recuperar-senha">Solicitar novo link</RouterLink>
      </template>
    </form>
  </div>
</template>
