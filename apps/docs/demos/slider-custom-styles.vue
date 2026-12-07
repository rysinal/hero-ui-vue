<script setup lang="ts">
import { Label, Slider } from '@rysinal/heroui-vue'
</script>

<template>
  <Slider :default-value="40" class="w-full max-w-xs">
    <Label class="font-medium text-foreground">Brightness</Label>
    <Slider.Output class="text-xs text-muted tabular-nums" />
    <Slider.Track class="bg-default">
      <Slider.Fill class="bg-accent" />
      <Slider.Thumb class="bg-accent after:bg-accent-foreground" />
    </Slider.Track>
  </Slider>
</template>
