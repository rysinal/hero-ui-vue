<template>
  <div class="w-[250px] max-w-full space-y-5 rounded-xl border border-border/80 bg-surface p-4 shadow-sm ring-1 ring-black/5 dark:ring-white/10">
    <Skeleton animation-type="none" :class="['h-32', bone]" />
    <div class="space-y-3">
      <Skeleton animation-type="none" :class="['h-3 w-3/5', bone]" />
      <Skeleton animation-type="none" :class="['h-3 w-4/5', bone]" />
      <Skeleton animation-type="none" :class="['h-3 w-2/5', bone]" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Skeleton } from '@rysinal/heroui-vue'

const bone = 'demo-skeleton-shine rounded-lg! bg-neutral-200/90! dark:bg-neutral-800/90!'
</script>

<style scoped>
.demo-skeleton-shine {
  --shine-direction: 1;
  --shine-highlight: rgb(255 255 255 / 30%);
  --shine-tail: rgb(255 255 255 / 10%);
}

.demo-skeleton-shine:dir(rtl) {
  --shine-direction: -1;
}

.dark .demo-skeleton-shine {
  --shine-highlight: rgb(255 255 255 / 10%);
  --shine-tail: rgb(255 255 255 / 4%);
}

.demo-skeleton-shine::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(120deg, transparent 10%, var(--shine-highlight) 45%, var(--shine-tail) 55%, transparent 90%);
  animation: demo-skeleton-shine 3s ease-in-out infinite;
}

@keyframes demo-skeleton-shine {
  from { translate: calc(var(--shine-direction) * -100%) 0; }
  to { translate: calc(var(--shine-direction) * 100%) 0; }
}

@media (prefers-reduced-motion: reduce) {
  .demo-skeleton-shine::after { animation: none; }
}
</style>
