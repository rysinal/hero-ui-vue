<template>
  <ColorSlider channel="alpha" class="w-full max-w-xs" default-value="hsla(0, 100%, 50%, 0.5)">
    <Label>Alpha</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>

<script setup lang="ts">
import { ColorSlider, Label } from '@rysinal/heroui-vue'
</script>
