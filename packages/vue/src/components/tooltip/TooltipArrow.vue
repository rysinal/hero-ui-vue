<script setup lang="ts">
import { inject, onBeforeUnmount, watchEffect } from 'vue'
import { TooltipArrow as RadixTooltipArrow } from 'radix-vue'
import { TOOLTIP_ARROW_SIZE_KEY } from './context'

interface TooltipArrowProps {
  class?: string
  height?: number
  width?: number
}

const props = withDefaults(defineProps<TooltipArrowProps>(), { height: 12, width: 12 })
const setSize = inject(TOOLTIP_ARROW_SIZE_KEY, null)
watchEffect(() => setSize?.({ height: props.height, width: props.width }))
onBeforeUnmount(() => setSize?.())
</script>

<template>
  <RadixTooltipArrow :class="props.class" :height="props.height" :width="props.width" as-child>
    <span data-slot="tooltip-arrow">
      <slot>
        <svg
          data-slot="overlay-arrow"
          fill="none"
          :height="props.height"
          viewBox="0 0 12 12"
          :width="props.width"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0C5.48483 8 6.5 8 12 0Z" />
        </svg>
      </slot>
    </span>
  </RadixTooltipArrow>
</template>
