<template>
  <div class="flex flex-col items-start gap-4">
    <ColorArea v-model="color" color-space="rgb" x-channel="red" y-channel="green">
      <ColorArea.Thumb />
    </ColorArea>
    <div class="flex w-[300px] max-w-full items-center gap-3">
      <ColorSwatch :color="color" size="sm" />
      <p class="text-sm text-muted">Selected: <span class="font-medium">{{ color.toString('hex').toUpperCase() }}</span></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { ColorArea, ColorSwatch, parseColor, type Color } from '@rysinal/heroui-vue'

const color = shallowRef<Color>(parseColor('#9B80FF'))
</script>
