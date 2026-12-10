<template>
  <ColorArea color-space="hsl" default-value="hsl(200, 100%, 50%)" is-disabled x-channel="hue" y-channel="saturation">
    <ColorArea.Thumb />
  </ColorArea>
</template>

<script setup lang="ts">
import { ColorArea } from '@rysinal/heroui-vue'
</script>
