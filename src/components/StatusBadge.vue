<script setup lang="ts">
defineProps<{ valor: string; tipo: 'status' | 'prioridade' }>()
</script>

<template>
  <span class="badge" :class="`${tipo}-${valor.toLowerCase().replace(' ', '-').replace('é', 'e')}`">{{ valor }}</span>
</template>
