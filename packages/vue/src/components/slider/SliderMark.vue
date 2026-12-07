<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { SLIDER_CONTEXT_KEY } from './context'
import { indicatorAttrs } from './indicators'

const props = withDefaults(defineProps<{ as?: string; class?: string; value: number }>(), { as: 'div' })
const context = inject(SLIDER_CONTEXT_KEY, null)
const indicator = computed(() => {
  if (!context) return null
  const { min, max } = context.bounds.value
  if (!Number.isFinite(props.value) || props.value < min || props.value > max) return null
  return indicatorAttrs(context, props.value)
})
</script>

<template>
  <component
    :is="props.as"
    v-if="indicator"
    v-bind="indicator"
    :class="composeTwClasses(props.class, context?.slots.value.mark())"
    data-slot="slider-mark"
  >
    <slot>{{ context?.formatValue(props.value) }}</slot>
  </component>
</template>
