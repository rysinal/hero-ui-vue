<script setup lang="ts">
import type { ColorChannel, ColorFormat } from '../../../utils'
import { ColorArea } from '../index'

const props = defineProps<{
  ariaLabel?: string
  ariaLabelledby?: string
  colorSpace?: Exclude<ColorFormat, 'hex'>
  defaultValue?: string
  isDisabled?: boolean
  xChannel?: ColorChannel
}>()
</script>

<template>
  <ColorArea
    :aria-label="props.ariaLabel"
    :aria-labelledby="props.ariaLabelledby"
    :color-space="props.colorSpace"
    :default-value="props.defaultValue ?? 'hsl(220, 100%, 50%)'"
    :is-disabled="props.isDisabled"
    :x-channel="props.xChannel"
  >
    <ColorArea.Thumb />
  </ColorArea>
</template>
