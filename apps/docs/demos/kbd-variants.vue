<template>
  <div class="flex flex-col gap-4">
    <div v-for="key in shortcuts" :key="key.label" class="flex items-center gap-2">
      <span>{{ key.label }}:</span>
      <Kbd v-for="variant in ['default', 'light'] as const" :key="variant" :variant="variant">
        <Kbd.Abbr key-value="command" />
        <Kbd.Abbr v-if="key.shift" key-value="shift" />
        <Kbd.Content>{{ key.key }}</Kbd.Content>
      </Kbd>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Kbd } from '@rysinal/heroui-vue'

const shortcuts = [
  { label: 'Copy', key: 'C' },
  { label: 'Paste', key: 'V' },
  { label: 'Cut', key: 'X' },
  { label: 'Undo', key: 'Z' },
  { label: 'Redo', key: 'Z', shift: true },
]
</script>
