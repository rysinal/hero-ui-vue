<script setup lang="ts">
import { Label, Slider } from '@rysinal/heroui-vue'
</script>

<template>
  <Slider :default-value="[0.2, 0.8]" :max-value="1" :step="0.1" class="w-full max-w-xs">
    <Label>Range</Label>
    <Slider.Output />
    <Slider.Track v-slot="{ values }">
      <Slider.Fill />
      <Slider.Steps />
      <Slider.Thumb v-for="(_, index) in values" :key="index" :index="index" />
    </Slider.Track>
    <Slider.Marks>
      <Slider.Mark :value="0" />
      <Slider.Mark :value="0.5" />
      <Slider.Mark :value="1" />
    </Slider.Marks>
  </Slider>
</template>
