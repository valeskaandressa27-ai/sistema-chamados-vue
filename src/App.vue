<script setup lang="ts">
import { useRoute } from 'vue-router'
import AppLayout from '@/components/AppLayout.vue'
import EstadoVazio from '@/components/EstadoVazio.vue'
import ToastHost from '@/components/ToastHost.vue'

const route = useRoute()
</script>

<template>
  <!-- Enquanto a sessão é verificada ainda não há rota: evita piscar o menu privado -->
  <EstadoVazio v-if="!route.matched.length" tipo="carregando" />
  <RouterView v-else-if="route.meta.publica" />
  <AppLayout v-else><RouterView /></AppLayout>
  <ToastHost />
</template>
