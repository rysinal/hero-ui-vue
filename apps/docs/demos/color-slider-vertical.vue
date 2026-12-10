<template>
  <div class="flex h-48 gap-4">
    <ColorSlider v-for="channel in channels" :key="channel" :channel="channel" default-value="hsl(0, 100%, 50%)" orientation="vertical">
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  </div>
</template>

<script setup lang="ts">
import { ColorSlider } from '@rysinal/heroui-vue'

const channels = ['hue', 'saturation', 'lightness'] as const
</script>
