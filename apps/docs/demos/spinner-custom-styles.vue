<script setup lang="ts">
import { Spinner } from '@rysinal/heroui-vue'
</script>

<template>
  <div class="flex items-center gap-4 rounded-xl border border-[color:var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
    <Spinner class="text-[color:var(--color-accent)]!" size="sm" />
    <Spinner class="text-[color:var(--color-muted)]!" size="md" />
    <Spinner class="text-[color:var(--color-success)]!" size="lg" />
  </div>
</template>
