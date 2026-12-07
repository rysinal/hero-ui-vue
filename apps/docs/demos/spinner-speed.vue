<script setup lang="ts">
import { Spinner } from '@rysinal/heroui-vue'
</script>

<template>
  <div class="flex items-center gap-8">
    <div class="flex flex-col items-center gap-2">
      <Spinner style="animation-duration: 1.5s" />
      <span class="text-xs text-muted">Slow</span>
    </div>
    <div class="flex flex-col items-center gap-2">
      <Spinner />
      <span class="text-xs text-muted">Default</span>
    </div>
    <div class="flex flex-col items-center gap-2">
      <Spinner style="animation-duration: 0.4s" />
      <span class="text-xs text-muted">Fast</span>
    </div>
  </div>
</template>
