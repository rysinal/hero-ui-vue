<template>
  <div class="flex w-full min-w-0 flex-col gap-8 overflow-x-auto">
    <template v-for="palette in palettes" :key="palette.title">
      <Separator v-if="palette.vibrant" is-decorative />
      <div
        class="flex w-max flex-col gap-4"
        :data-vibrant-palette="palette.vibrant ? 'true' : undefined"
      >
        <h3 class="text-sm font-semibold text-muted">{{ palette.title }}</h3>
        <div class="flex items-center gap-3">
          <div class="w-24 shrink-0" />
          <span v-for="color in colors" :key="color" class="w-[130px] text-center text-xs text-muted capitalize">
            {{ color }}
          </span>
        </div>
        <div v-for="variant in variants" :key="variant" class="flex items-center gap-3">
          <span class="w-24 shrink-0 text-sm text-muted capitalize">{{ variant }}</span>
          <div v-for="color in colors" :key="color" class="flex w-[130px] shrink-0 justify-center">
            <Chip :color="color" size="md" :variant="variant">
              <Chip.Label class="capitalize">{{ color }}</Chip.Label>
            </Chip>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { Chip, Separator } from '@rysinal/heroui-vue'

const variants = ['primary', 'secondary', 'tertiary', 'soft'] as const
const colors = ['accent', 'default', 'success', 'warning', 'danger'] as const
const palettes = [
  { title: 'Default palette', vibrant: false },
  { title: 'Vibrant palette', vibrant: true },
]
</script>
