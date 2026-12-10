<template>
  <ColorPicker default-value="hsla(220, 90%, 50%, 0.8)">
    <ColorPicker.Trigger>
      <ColorSwatch size="lg" />
      <Label>Pick a color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover class="max-w-62 gap-2">
      <ColorArea aria-label="Color area" class="max-w-full" color-space="hsb" x-channel="saturation" y-channel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider channel="hue" class="gap-1 px-1" color-space="hsb">
        <Label>Hue</Label>
        <ColorSlider.Output class="text-muted" />
        <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
      </ColorSlider>
      <ColorSpaceSelect v-model="space" />
      <div class="grid w-full grid-cols-3 items-center gap-2">
        <ColorField v-for="channel in channelsBySpace[space]" :key="channel" :aria-label="channel" :channel="channel" :color-space="space">
          <ColorField.Group variant="secondary"><ColorField.Input /></ColorField.Group>
        </ColorField>
      </div>
    </ColorPicker.Popover>
  </ColorPicker>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch, Label } from '@rysinal/heroui-vue'
import ColorSpaceSelect from './ColorSpaceSelect.vue'
import { channelsBySpace, type ColorSpace } from './color-data'

const space = ref<ColorSpace>('hsl')
</script>
