<template>
  <div class="flex w-full max-w-xs flex-col gap-4">
    <ColorSlider v-for="channel in channels" :key="channel" v-model="color" :channel="channel">
      <Label class="capitalize">{{ channel }}</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <div class="flex items-center gap-2">
      <ColorSwatch :color="color" size="sm" />
      <p class="text-sm text-muted">Current color: <code class="font-mono">{{ color.toString('rgb') }}</code></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { ColorSlider, ColorSwatch, Label, parseColor, type Color, type ColorChannel } from '@rysinal/heroui-vue'

const color = shallowRef<Color>(parseColor('rgb(255, 100, 50)'))
const channels: ColorChannel[] = ['red', 'green', 'blue']
</script>
