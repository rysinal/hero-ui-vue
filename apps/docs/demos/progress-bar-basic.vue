<template>
  <ProgressBar v-bind="$attrs" aria-label="Loading" class="w-64 max-w-full">
    <Label>Loading</Label>
    <ProgressBar.Output />
    <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
  </ProgressBar>
</template>

<script setup>
import { Label, ProgressBar } from '@rysinal/heroui-vue'
</script>
