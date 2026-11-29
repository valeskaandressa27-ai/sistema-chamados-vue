<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { supabaseConfigurado } from '@/lib/supabase'

const router = useRouter()
const { cadastrar } = useAuth()
const nome = ref('')
const email = ref('')
const senha = ref('')
const confirmarSenha = ref('')
const erro = ref('')
const sucesso = ref('')
const carregando = ref(false)

async function criarConta() {
  erro.value = ''
  sucesso.value = ''
  if (!nome.value.trim() || !email.value.trim() || !senha.value || !confirmarSenha.value) {
    erro.value = 'Preencha todos os campos.'
    return
  }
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
    const resultado = await cadastrar(nome.value, email.value.trim(), senha.value)
    if (resultado.precisaConfirmarEmail) {
      sucesso.value = 'Conta criada. Verifique sua caixa de entrada e confirme o e-mail antes de entrar.'
    } else {
      await router.push({ name: 'dashboard' })
    }
  } catch (e) {
    const mensagem = (e as Error).message
    erro.value = mensagem.toLowerCase().includes('already registered')
      ? 'Este e-mail já possui uma conta. Faça login.'
      : mensagem
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="card login-card" novalidate @submit.prevent="criarConta">
      <h1>Criar conta</h1>
      <p class="muted">Cadastre-se para acessar o Sistema de Chamados.</p>
      <p v-if="!supabaseConfigurado" class="alert erro">O serviço de autenticação não está configurado.</p>
      <label class="field">
        <span>Nome</span>
        <input v-model="nome" type="text" autocomplete="name" maxlength="100" />
      </label>
      <label class="field">
        <span>E-mail</span>
        <input v-model="email" type="email" autocomplete="email" />
      </label>
      <label class="field">
        <span>Senha</span>
        <input v-model="senha" type="password" autocomplete="new-password" />
      </label>
      <label class="field">
        <span>Confirmar senha</span>
        <input v-model="confirmarSenha" type="password" autocomplete="new-password" />
      </label>
      <p class="muted senha-ajuda">Use pelo menos 8 caracteres.</p>
      <p v-if="erro" class="alert erro">{{ erro }}</p>
      <p v-if="sucesso" class="alert sucesso">{{ sucesso }}</p>
      <button class="btn primary block" :disabled="carregando || !supabaseConfigurado">
        {{ carregando ? 'Criando conta...' : 'Criar conta' }}
      </button>
      <p class="cadastro-link">Já tem uma conta? <RouterLink to="/login">Entrar</RouterLink></p>
    </form>
  </div>
</template>
