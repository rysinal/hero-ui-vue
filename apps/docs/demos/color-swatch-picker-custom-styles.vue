<template>
  <ColorSwatchPicker
    aria-label="Accent color"
    class="max-w-full flex-wrap rounded-2xl border border-border/80 bg-surface p-4 shadow-sm ring-1 ring-accent/5"
    default-value="#8B5CF6"
    variant="square"
  >
    <ColorSwatchPicker.Item v-for="color in colors" :key="color" :color="color">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  </ColorSwatchPicker>
</template>

<script setup lang="ts">
import { ColorSwatchPicker } from '@rysinal/heroui-vue'

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16']
</script>
