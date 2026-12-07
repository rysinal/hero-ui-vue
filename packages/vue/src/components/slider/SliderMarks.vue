<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SLIDER_CONTEXT_KEY } from './context'

interface SliderMarksProps {
  as?: string
  class?: string
}

const props = withDefaults(defineProps<SliderMarksProps>(), { as: 'div' })
const context = inject(SLIDER_CONTEXT_KEY, null)

const marksClass = computed(() => composeTwClasses(props.class, context?.slots.value.marks()))
</script>

<template>
  <component
    :is="props.as"
    :class="marksClass"
    :data-direction="context?.direction.value"
    :data-disabled="dataAttr(context?.state.value.isDisabled)"
    :data-orientation="context?.state.value.orientation"
    :dir="context?.direction.value"
    data-slot="slider-marks"
  >
    <slot />
  </component>
</template>
