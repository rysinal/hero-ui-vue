<template>
  <ColorPicker v-model="color">
    <ColorPicker.Trigger class="rounded-xl! bg-default-soft px-3 py-2">
      <ColorSwatch :color="color" size="lg" />
      <Label class="font-medium text-foreground">Theme color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover class="bg-surface!">
      <ColorArea v-model="color" aria-label="Color area" class="max-w-full!" x-channel="saturation" y-channel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider v-model="color" channel="hue" class="gap-1! px-1">
        <Label>Hue</Label>
        <ColorSlider.Output class="text-muted!" />
        <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
      </ColorSlider>
    </ColorPicker.Popover>
  </ColorPicker>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, Label, parseColor } from '@rysinal/heroui-vue'

const color = shallowRef(parseColor('#0485F7').toFormat('hsb'))
</script>
