<script setup lang="ts">
import { Typography } from '@rysinal/heroui-vue'
</script>

<template>
  <div class="vp-raw flex max-w-md flex-col gap-2 rounded-xl border border-[color:var(--color-border)]/80 bg-[color:var(--color-surface-secondary)] p-4">
    <Typography class="text-xs font-medium tracking-wide text-[color:var(--color-accent)] uppercase" type="body-xs">Changelog</Typography>
    <Typography class="font-semibold tracking-tight text-foreground" type="h4">Faster search results</Typography>
    <Typography class="text-sm leading-relaxed text-[color:var(--color-muted)]" type="body-sm">
      Queries now return in under 200ms thanks to an improved index.
    </Typography>
  </div>
</template>
