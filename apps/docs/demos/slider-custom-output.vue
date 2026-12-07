<script setup lang="ts">
import { Label, Slider } from '@rysinal/heroui-vue'
</script>

<template>
  <Slider :default-value="[25, 75]" class="w-full max-w-xs">
    <Label>Range</Label>
    <Slider.Output v-slot="{ labels }">{{ labels.join(' – ') }}</Slider.Output>
    <Slider.Track v-slot="{ values }">
      <Slider.Fill />
      <Slider.Thumb v-for="(_, index) in values" :key="index" :index="index" />
    </Slider.Track>
  </Slider>
</template>
