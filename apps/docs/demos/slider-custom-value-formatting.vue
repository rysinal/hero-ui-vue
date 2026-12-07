<script setup lang="ts">
import { Label, Slider } from '@rysinal/heroui-vue'
</script>

<template>
  <Slider :default-value="60" :format-options="{ currency: 'USD', style: 'currency' }" class="w-full max-w-xs">
    <Label>Price</Label>
    <Slider.Output />
    <Slider.Track>
      <Slider.Fill />
      <Slider.Thumb />
    </Slider.Track>
  </Slider>
</template>
