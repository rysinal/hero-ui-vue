<template>
  <ColorPicker default-value="hsl(219, 58%, 93%)">
    <ColorPicker.Trigger>
      <ColorSwatch size="lg" />
      <Label>Pick a color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover class="max-w-62 gap-2 px-2 py-3">
      <ColorSpaceSelect v-model="space" />
      <div class="flex flex-col gap-2">
        <ColorSlider v-for="channel in channels" :key="channel" :aria-label="channel" :channel="channel" :color-space="space" class="gap-1 px-1">
          <Label class="capitalize">{{ channel }}</Label>
          <ColorSlider.Output class="text-muted" />
          <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
        </ColorSlider>
      </div>
    </ColorPicker.Popover>
  </ColorPicker>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ColorPicker, ColorSlider, ColorSwatch, Label, type ColorChannel } from '@rysinal/heroui-vue'
import ColorSpaceSelect from './ColorSpaceSelect.vue'
import { channelsBySpace, type ColorSpace } from './color-data'

const space = ref<ColorSpace>('hsl')
const channels = computed<ColorChannel[]>(() => [...channelsBySpace[space.value], 'alpha'])
</script>
