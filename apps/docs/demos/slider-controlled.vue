<script setup lang="ts">
import { ref } from 'vue'
import { Label, Slider } from '@rysinal/heroui-vue'

const value = ref<number | number[]>(25)
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-4">
    <Slider v-model="value">
      <Label>Volume</Label>
      <Slider.Output />
      <Slider.Track>
        <Slider.Fill />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
    <p class="m-0! text-sm text-[color:var(--color-muted)]">Current value: {{ value }}</p>
  </div>
</template>
