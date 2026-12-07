<template>
  <Meter v-bind="$attrs" aria-label="Storage" class="w-64 max-w-full">
    <Label>Storage</Label>
    <Meter.Output />
    <Meter.Track><Meter.Fill /></Meter.Track>
  </Meter>
</template>

<script setup>
import { Label, Meter } from '@rysinal/heroui-vue'
</script>
