<script setup lang="ts">
import { Typography } from '@rysinal/heroui-vue'

const scale = [
  ['h1', '36px / 600 / 1.11 / tight', 'Build better interfaces'],
  ['h2', '30px / 600 / 1.20 / tight', 'Built for the intelligence age'],
  ['h3', '24px / 600 / 1.33 / tight', 'Pricing on your terms'],
  ['h4', '20px / 600 / 1.40 / tight', 'Apply to the startup program'],
  ['h5', '18px / 600 / 1.56 / tight', 'Card titles'],
  ['h6', '16px / 600 / 1.50 / tight', 'Smaller feature headers'],
  ['body', '16px / 400 / 1.75', 'Primary body text used across documentation, marketing copy, and descriptions.'],
  ['body-sm', '14px / 400 / 1.71', 'Secondary body, table cells, navigation, and sidebar items.'],
  ['body-xs', '12px / 400 / 1.67', 'Captions, badges, helper text, and fine print.'],
  ['code', '14px / mono', 'pnpm add @rysinal/heroui-vue'],
] as const
</script>

<template>
  <div class="vp-raw flex w-full flex-col divide-y divide-border">
    <div v-for="[type, meta, sample] in scale" :key="type" class="grid grid-cols-1 items-center gap-2 py-5 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8">
      <div class="flex flex-col gap-0.5">
        <span class="text-sm font-semibold text-foreground">{{ type }}</span>
        <span class="text-xs text-muted">{{ meta }}</span>
      </div>
      <Typography :type="type" class="wrap-break-word">{{ sample }}</Typography>
    </div>
  </div>
</template>
