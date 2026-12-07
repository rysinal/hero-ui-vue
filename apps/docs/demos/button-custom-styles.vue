<template>
  <Button class="gradient-border bg-linear-to-t from-neutral-100 to-white px-10! py-3! font-[450]! text-neutral-800! hover:from-white hover:to-neutral-50 hover:brightness-105 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-800/80 dark:text-neutral-100! dark:hover:from-neutral-800 dark:hover:to-neutral-900/90" variant="ghost">
    Upgrade
  </Button>
</template>

<script setup lang="ts">
import { Button } from '@rysinal/heroui-vue'
</script>

<style scoped>
.gradient-border {
  --gradient-border: linear-gradient(315deg, #e5e5e5, #fafafa 50%, #c4c4c4);
  box-shadow: 0 1px 6px rgb(0 0 0 / 0.02), 0 3px 12px rgb(0 0 0 / 0.02), 0 8px 24px rgb(0 0 0 / 0.01), 0 18px 40px rgb(0 0 0 / 0.02), 0 40px 80px rgb(0 0 0 / 0.02);
}
.gradient-border::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  background: var(--gradient-border);
  pointer-events: none;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
:global(.dark) .gradient-border {
  --gradient-border: linear-gradient(315deg, #404040, #262626 50%, #525252);
}
</style>
