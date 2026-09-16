<script setup lang="ts">
import { ColorArea } from '../index'

const props = defineProps<{
  ariaLabel?: string
  ariaLabelledby?: string
  defaultValue?: string
  isDisabled?: boolean
}>()
</script>

<template>
  <ColorArea
    :aria-label="props.ariaLabel"
    :aria-labelledby="props.ariaLabelledby"
    :default-value="props.defaultValue ?? 'hsl(220, 100%, 50%)'"
    :is-disabled="props.isDisabled"
  >
    <ColorArea.Thumb />
  </ColorArea>
</template>
