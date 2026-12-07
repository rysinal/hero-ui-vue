<template>
  <ColorSlider channel="hue" class="w-full max-w-sm" default-value="hsl(220, 70%, 50%)">
    <Label class="font-medium text-foreground">Hue</Label>
    <ColorSlider.Output class="text-muted! tabular-nums" />
    <ColorSlider.Track class="h-4! rounded-none! ring-1 ring-border [&::after]:rounded-r-sm! [&::before]:rounded-l-sm!">
      <ColorSlider.Thumb class="size-4! rounded-sm! border-2! border-background! shadow-md! ring-1 ring-black/10 dark:ring-white/20" />
    </ColorSlider.Track>
  </ColorSlider>
</template>

<script setup lang="ts">
import { ColorSlider, Label } from '@rysinal/heroui-vue'
</script>
