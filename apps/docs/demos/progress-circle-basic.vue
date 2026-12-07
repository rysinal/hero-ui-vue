<template>
  <ProgressCircle v-bind="$attrs" aria-label="Loading">
    <ProgressCircle.Track>
      <ProgressCircle.TrackCircle />
      <ProgressCircle.FillCircle />
    </ProgressCircle.Track>
  </ProgressCircle>
</template>

<script setup>
import { ProgressCircle } from '@rysinal/heroui-vue'
</script>
