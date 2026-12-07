<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SLIDER_CONTEXT_KEY } from './context'
import { indicatorAttrs, stepValues } from './indicators'

const props = withDefaults(defineProps<{ as?: string; class?: string }>(), { as: 'div' })
const context = inject(SLIDER_CONTEXT_KEY, null)
const dots = computed(() => {
  if (!context) return []
  const { min, max, step } = context.bounds.value
  return stepValues(min, max, step).map((value) => indicatorAttrs(context, value))
})
const slots = computed(() => context?.slots.value)
</script>

<template>
  <component
    :is="props.as"
    v-if="context && dots.length"
    :class="composeTwClasses(props.class, slots?.steps())"
    :data-direction="context.direction.value"
    :data-disabled="dataAttr(context.state.value.isDisabled)"
    :data-orientation="context.state.value.orientation"
    aria-hidden="true"
    data-slot="slider-steps"
  >
    <span v-for="dot in dots" :key="dot['data-value']" v-bind="dot" :class="slots?.step()" data-slot="slider-step" />
  </component>
</template>
