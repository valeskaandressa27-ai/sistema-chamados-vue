<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { supabaseConfigurado } from '@/lib/supabase'

const { solicitarRecuperacao } = useAuth()
const email = ref('')
const erro = ref('')
const sucesso = ref('')
const carregando = ref(false)

async function enviarLink() {
  erro.value = ''
  sucesso.value = ''
  if (!email.value.trim()) {
    erro.value = 'Informe o e-mail cadastrado.'
    return
  }
  carregando.value = true
  try {
    await solicitarRecuperacao(email.value.trim())
    sucesso.value = 'Se esse e-mail estiver cadastrado, você receberá um link para criar uma nova senha. Verifique também o spam.'
  } catch (e) {
    erro.value = (e as Error).message
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="card login-card" novalidate @submit.prevent="enviarLink">
      <h1>Recuperar senha</h1>
      <p class="muted">Informe o e-mail da sua conta. Enviaremos um link para criar uma nova senha.</p>
      <p v-if="!supabaseConfigurado" class="alert erro">O serviço de autenticação não está configurado.</p>
      <label class="field">
        <span>E-mail</span>
        <input v-model="email" type="email" autocomplete="email" required />
      </label>
      <p v-if="erro" class="alert erro">{{ erro }}</p>
      <p v-if="sucesso" class="alert sucesso">{{ sucesso }}</p>
      <button class="btn primary block" :disabled="carregando || !supabaseConfigurado">
        {{ carregando ? 'Enviando...' : 'Enviar link de recuperação' }}
      </button>
      <p class="cadastro-link"><RouterLink to="/login">Voltar ao login</RouterLink></p>
    </form>
  </div>
</template>
