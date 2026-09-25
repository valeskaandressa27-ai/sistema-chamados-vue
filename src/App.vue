<script setup lang="ts">
import { useRoute } from 'vue-router'
import AppLayout from '@/components/AppLayout.vue'
import ToastHost from '@/components/ToastHost.vue'

const route = useRoute()
</script>

<template>
  <RouterView v-if="route.meta.publica" />
  <AppLayout v-else><RouterView /></AppLayout>
  <ToastHost />
</template>
