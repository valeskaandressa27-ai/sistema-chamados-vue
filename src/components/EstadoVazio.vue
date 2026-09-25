<script setup lang="ts">
defineProps<{ tipo: 'carregando' | 'erro' | 'vazio'; texto?: string }>()
defineEmits<{ tentar: [] }>()
</script>

<template>
  <div class="estado" :class="tipo">
    <template v-if="tipo === 'carregando'"><span class="spinner" /> Carregando...</template>
    <template v-else-if="tipo === 'erro'">
      <p>{{ texto || 'Não foi possível carregar os dados.' }}</p>
      <button class="btn" @click="$emit('tentar')">Tentar novamente</button>
    </template>
    <template v-else><slot>{{ texto }}</slot></template>
  </div>
</template>
