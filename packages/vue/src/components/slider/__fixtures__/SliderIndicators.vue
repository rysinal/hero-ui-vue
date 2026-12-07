<script setup lang="ts">
import { Label } from '../../label'
import { Slider } from '../index'
</script>

<template>
  <Slider :default-value="[0.2, 0.8]" :max-value="1" :step="0.1">
    <Label>Range</Label>
    <Slider.Output />
    <Slider.Track>
      <Slider.Fill />
      <Slider.Steps />
      <Slider.Thumb />
      <Slider.Thumb />
    </Slider.Track>
    <Slider.Marks>
      <Slider.Mark :value="0" />
      <Slider.Mark :value="0.5">Midpoint</Slider.Mark>
      <Slider.Mark :value="1" />
      <Slider.Mark :value="2" />
    </Slider.Marks>
  </Slider>
</template>
