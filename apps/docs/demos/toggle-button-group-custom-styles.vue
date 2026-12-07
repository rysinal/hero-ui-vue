<template>
  <ToggleButtonGroup aria-label="Text formatting" class="gap-1! rounded-xl border border-border/80 bg-surface p-1 shadow-sm" selection-mode="multiple">
    <ToggleButton v-for="option in options" :id="option.id" :key="option.id" :aria-label="option.label" :class="toggleClass" is-icon-only>
      <component :is="option.icon" :size="16" />
    </ToggleButton>
  </ToggleButtonGroup>
</template>

<script setup lang="ts">
import { Bold, Italic, Underline } from '@lucide/vue'
import { ToggleButton, ToggleButtonGroup } from '@rysinal/heroui-vue'

const toggleClass = 'rounded-lg! text-muted! data-[selected=true]:bg-accent-soft! data-[selected=true]:text-accent-soft-foreground!'
const options = [
  { id: 'bold', label: 'Bold', icon: Bold },
  { id: 'italic', label: 'Italic', icon: Italic },
  { id: 'underline', label: 'Underline', icon: Underline },
]
</script>
