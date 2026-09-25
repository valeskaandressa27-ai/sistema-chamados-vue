<script setup lang="ts">
defineProps<{ titulo: string; texto: string; carregando?: boolean }>()
defineEmits<{ confirmar: []; cancelar: [] }>()
</script>

<template>
  <div class="overlay" @click.self="$emit('cancelar')">
    <div class="dialog" role="alertdialog" aria-modal="true">
      <h2>{{ titulo }}</h2>
      <p>{{ texto }}</p>
      <div class="row end">
        <button class="btn" @click="$emit('cancelar')">Cancelar</button>
        <button class="btn danger" :disabled="carregando" @click="$emit('confirmar')">
          {{ carregando ? 'Excluindo...' : 'Excluir chamado' }}
        </button>
      </div>
    </div>
  </div>
</template>
