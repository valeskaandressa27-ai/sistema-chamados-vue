<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { supabaseConfigurado } from '@/lib/supabase'

const router = useRouter()
const { login } = useAuth()
const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

async function entrar() {
  erro.value = ''
  if (!email.value.trim() || !senha.value) { erro.value = 'Informe e-mail e senha.'; return }
  carregando.value = true
  try {
    await login(email.value.trim(), senha.value)
    router.push({ name: 'dashboard' })
  } catch (e) {
    erro.value = (e as Error).message
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="card login-card" novalidate @submit.prevent="entrar">
      <h1>Sistema de Chamados</h1>
      <p class="muted">Entre para registrar e acompanhar chamados de suporte.</p>
      <p v-if="!supabaseConfigurado" class="alert erro">Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env.</p>
      <label class="field"><span>E-mail</span><input v-model="email" type="email" autocomplete="email" /></label>
      <label class="field"><span>Senha</span><input v-model="senha" type="password" autocomplete="current-password" /></label>
      <p class="cadastro-link recuperar-link"><RouterLink to="/recuperar-senha">Esqueci minha senha</RouterLink></p>
      <p v-if="erro" class="alert erro">{{ erro }}</p>
      <button class="btn primary block" :disabled="carregando || !supabaseConfigurado">{{ carregando ? 'Entrando...' : 'Entrar' }}</button>
      <p class="cadastro-link">Ainda não tem uma conta? <RouterLink to="/cadastre-se">Cadastre-se</RouterLink></p>
    </form>
  </div>
</template>
