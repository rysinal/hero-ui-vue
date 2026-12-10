<template>
  <div class="flex flex-col gap-4">
    <ColorPicker v-model="color">
      <ColorPicker.Trigger>
        <ColorSwatch size="lg" />
        <Label>Pick a color</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Popover class="gap-2">
        <ColorSwatchPicker class="justify-center pt-2" size="xs">
          <ColorSwatchPicker.Item v-for="preset in pickerPresets" :key="preset" :color="preset">
            <ColorSwatchPicker.Swatch />
            <ColorSwatchPicker.Indicator />
          </ColorSwatchPicker.Item>
        </ColorSwatchPicker>
        <ColorArea aria-label="Color area" class="max-w-full" color-space="hsb" x-channel="saturation" y-channel="brightness">
          <ColorArea.Thumb />
        </ColorArea>
        <div class="flex items-center gap-2 px-1">
          <ColorSlider aria-label="Hue slider" channel="hue" class="flex-1" color-space="hsb">
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>
          <Button aria-label="Shuffle color" is-icon-only size="sm" variant="tertiary" @click="shuffleColor">
            <Shuffle class="size-4" />
          </Button>
        </div>
        <ColorField aria-label="Color field">
          <ColorField.Group variant="secondary">
            <ColorField.Prefix><ColorSwatch size="xs" /></ColorField.Prefix>
            <ColorField.Input />
          </ColorField.Group>
        </ColorField>
      </ColorPicker.Popover>
    </ColorPicker>
    <p class="w-60 text-sm text-muted">
      Selected: <span class="font-medium">{{ color.toString('hex').toUpperCase() }}</span>
    </p>
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { Shuffle } from '@lucide/vue'
import {
  Button,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  Label,
  parseColor,
  type Color,
} from '@rysinal/heroui-vue'
import { pickerPresets } from './color-data'

const color = shallowRef<Color>(parseColor('#325578'))
const shuffleColor = () => {
  const hue = Math.floor(Math.random() * 360)
  const saturation = 50 + Math.floor(Math.random() * 50)
  const lightness = 40 + Math.floor(Math.random() * 30)
  color.value = parseColor(`hsl(${hue}, ${saturation}%, ${lightness}%)`)
}
</script>
