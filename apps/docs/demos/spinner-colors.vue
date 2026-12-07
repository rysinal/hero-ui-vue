<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <div v-for="item in colors" :key="item.color" class="flex flex-col items-center gap-2">
      <Spinner :color="item.color" />
      <span class="text-xs text-muted">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Spinner } from '@rysinal/heroui-vue'

const colors = [
  { color: 'current', label: 'Current' },
  { color: 'accent', label: 'Accent' },
  { color: 'success', label: 'Success' },
  { color: 'warning', label: 'Warning' },
  { color: 'danger', label: 'Danger' },
] as const
</script>
