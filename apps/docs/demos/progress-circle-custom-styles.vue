<template>
  <ProgressCircle aria-label="Sync progress" class="size-14 text-neutral-700 dark:text-neutral-300" :value="68">
    <ProgressCircle.Track>
      <ProgressCircle.TrackCircle class="stroke-neutral-200! dark:stroke-neutral-800!" />
      <ProgressCircle.FillCircle class="stroke-neutral-700! dark:stroke-neutral-300!" stroke-linecap="round" />
    </ProgressCircle.Track>
  </ProgressCircle>
</template>

<script setup lang="ts">
import { ProgressCircle } from '@rysinal/heroui-vue'
</script>
