<script setup lang="ts">
import { Label, Slider } from '@rysinal/heroui-vue'
</script>

<template>
  <Slider :default-value="0.4" :max-value="1" :step="0.1" class="w-full max-w-xs">
    <Label>Volume</Label>
    <Slider.Output />
    <Slider.Track>
      <Slider.Fill />
      <Slider.Steps />
      <Slider.Thumb />
    </Slider.Track>
    <Slider.Marks>
      <Slider.Mark :value="0" />
      <Slider.Mark :value="0.5" />
      <Slider.Mark :value="1" />
    </Slider.Marks>
  </Slider>
</template>
