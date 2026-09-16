<script setup lang="ts">
import { Label } from '../../label'
import { ColorSlider } from '../index'

const props = defineProps<{
  ariaLabel?: string
  ariaLabelledby?: string
  channel?: 'alpha' | 'blue' | 'brightness' | 'green' | 'hue' | 'lightness' | 'red' | 'saturation'
  defaultValue?: string
  isDisabled?: boolean
  orientation?: 'horizontal' | 'vertical'
}>()
</script>

<template>
  <ColorSlider
    :aria-label="props.ariaLabel"
    :aria-labelledby="props.ariaLabelledby"
    :channel="props.channel ?? 'hue'"
    :default-value="props.defaultValue ?? 'hsl(0, 100%, 50%)'"
    :is-disabled="props.isDisabled"
    :orientation="props.orientation"
  >
    <Label>Hue</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>
