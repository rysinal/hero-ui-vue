<script setup lang="ts">
import { computed, inject, onMounted, ref, useAttrs, useTemplateRef } from 'vue'
import { SliderThumb as RadixSliderThumb } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SLIDER_CONTEXT_KEY } from './context'

interface SliderThumbProps {
  as?: string
  class?: string
  index?: number
}

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SliderThumbProps>(), { as: 'span' })
const context = inject(SLIDER_CONTEXT_KEY, null)
const attrs = useAttrs()
const radixThumb = useTemplateRef<{ $el: HTMLElement }>('radixThumb')
const occurrence = ref(0)
const state = computed(() => context?.state.value)
const index = computed(() => props.index ?? occurrence.value)
const value = computed(() => state.value?.values[index.value])
const min = computed(() => state.value?.values[index.value - 1] ?? context?.bounds.value.min)
const max = computed(() => state.value?.values[index.value + 1] ?? context?.bounds.value.max)

const thumbClass = computed(() => composeTwClasses(props.class, context?.slots.value.thumb()))
const ariaLabel = computed(() => context?.ariaLabel.value)
const labelledBy = computed(() => context?.labelledBy.value ?? (ariaLabel.value ? undefined : context?.labelId.value))
const thumbStyle = computed(() => {
  const percent = state.value?.percents[index.value]
  if (percent === undefined) return undefined
  const offset = `${percent * 100}%`
  if (state.value?.orientation === 'vertical') return { bottom: offset, transform: 'translate(-50%, 50%)' }
  const rtl = context?.direction.value === 'rtl'
  return { [rtl ? 'right' : 'left']: offset, transform: `translate(${rtl ? '50%' : '-50%'}, -50%)` }
})

onMounted(() => {
  const el = radixThumb.value?.$el
  const track = el?.closest('[data-slot="slider-track"]')
  if (track && el) occurrence.value = Array.from(track.querySelectorAll('[data-slot="slider-thumb"]')).indexOf(el)
})

function onKeydown(event: KeyboardEvent) {
  if (!context || !state.value || state.value.isDisabled || state.value.values.length < 2 || value.value === undefined) return
  const { min: lower, max: upper, step } = context.bounds.value
  const increment = event.key === 'PageUp' || event.key === 'PageDown'
    ? Math.max(step, Math.round((upper - lower) / 10 / step) * step)
    : step
  const rtl = context.direction.value === 'rtl'
  const direction = { ArrowDown: -1, ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: 1, PageDown: -1, PageUp: 1 }
  const sign = direction[event.key as keyof typeof direction]
  const target = event.key === 'Home' ? min.value : event.key === 'End' ? max.value
    : sign ? value.value + sign * increment : undefined
  if (target === undefined) return
  event.preventDefault()
  event.stopPropagation()
  context.setKeyboardValue(index.value, target)
}
</script>

<template>
  <RadixSliderThumb ref="radixThumb" as-child>
    <component
      :is="props.as"
      :aria-label="ariaLabel"
      :aria-labelledby="labelledBy"
      :aria-valuemax="max"
      :aria-valuemin="min"
      :aria-valuetext="value === undefined ? undefined : context?.formatValue(value)"
      :class="thumbClass"
      :data-disabled="dataAttr(state?.isDisabled)"
      :data-dragging="dataAttr(state?.isDragging)"
      :style="thumbStyle"
      data-slot="slider-thumb"
      v-bind="attrs"
      @keydown="onKeydown"
    >
      <slot />
    </component>
  </RadixSliderThumb>
</template>
