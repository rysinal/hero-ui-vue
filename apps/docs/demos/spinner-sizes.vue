<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <div v-for="item in sizes" :key="item.size" class="flex flex-col items-center gap-2">
      <Spinner :size="item.size" />
      <span class="text-xs text-muted">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Spinner } from '@rysinal/heroui-vue'

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
  { size: 'xl', label: 'Extra Large' },
] as const
</script>
