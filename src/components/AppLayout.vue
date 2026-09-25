<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { user, logout } = useAuth()

async function sair() {
  await logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="shell">
    <aside class="nav">
      <div class="brand">Chamados</div>
      <nav>
        <RouterLink to="/dashboard">Dashboard</RouterLink>
        <RouterLink to="/chamados" exact-active-class="" :class="{ 'router-link-active': $route.path === '/chamados' || /^\/chamados\/(?!novo)/.test($route.path) }">Chamados</RouterLink>
        <RouterLink to="/chamados/novo">Novo chamado</RouterLink>
        <button class="link-btn" @click="sair">Sair</button>
      </nav>
      <div class="nav-user" :title="user?.email">{{ user?.email }}</div>
    </aside>
    <main class="content"><slot /></main>
  </div>
</template>
