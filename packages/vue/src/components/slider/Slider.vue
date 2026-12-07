<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref, shallowRef } from 'vue'
import { SliderRoot as RadixSliderRoot } from 'radix-vue'
import { sliderVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { SLIDER_CONTEXT_KEY, type SliderOrientation } from './context'
import { decimalPlaces } from './indicators'

interface SliderProps {
  /** Element to render as the root. React exposes this as `render`. */
  as?: string
  asChild?: boolean
  ariaLabel?: string
  ariaLabelledby?: string
  class?: string
  dir?: 'ltr' | 'rtl'
  /** Controlled value. Pass an array for a range. Supports `v-model`. */
  modelValue?: number | number[]
  value?: number | number[]
  defaultValue?: number | number[]
  minValue?: number
  maxValue?: number
  step?: number
  orientation?: SliderOrientation
  isDisabled?: boolean
  /** Intl.NumberFormat options used for the output label. */
  formatOptions?: Intl.NumberFormatOptions
}

const props = withDefaults(defineProps<SliderProps>(), {
  as: undefined,
  dir: 'ltr',
  defaultValue: undefined,
  isDisabled: false,
  maxValue: 100,
  minValue: 0,
  modelValue: undefined,
  orientation: 'horizontal',
  step: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: number | number[]]
  change: [value: number | number[]]
  'change-end': [value: number | number[]]
}>()

const toArray = (value: number | number[] | undefined): number[] | undefined => {
  if (value === undefined) return undefined
  return Array.isArray(value) ? [...value] : [value]
}

// radix always works with an array; remember whether the caller used a scalar
// so we can hand the same shape back.
const isScalar = computed(() => {
  const source = controlledValue.value ?? props.defaultValue
  return source === undefined || !Array.isArray(source)
})

// Without modelValue the slider owns its value, so keep it here; otherwise
// the root would re-render the same defaultValue and freeze the thumb.
const internalValues = ref<number[]>(toArray(props.defaultValue) ?? [props.minValue])

const controlledValue = computed(() => props.modelValue ?? props.value)
const values = computed(() => toArray(controlledValue.value) ?? internalValues.value)

const slots = computed(() => sliderVariants())

const percents = computed(() => {
  const range = props.maxValue - props.minValue
  if (range <= 0) return values.value.map(() => 0)
  return values.value.map((value) =>
    Math.min(1, Math.max(0, (value - props.minValue) / range)),
  )
})

const formatter = computed(() => new Intl.NumberFormat(undefined, props.formatOptions))
const formatValue = (value: number) => formatter.value.format(value)
const labels = computed(() => values.value.map(formatValue))
const labelId = shallowRef<string>()

/**
 * radix-vue drives the drag itself and reports only `valueCommit` at the end, so
 * the start has to be observed here. A pointerdown anywhere on the root begins a
 * slide — clicking the track jumps the thumb and keeps dragging — which is why
 * this listens on the root rather than the thumb. Keyboard nudges are not drags.
 */
const isDragging = ref(false)

let teardown: (() => void) | undefined
onBeforeUnmount(() => teardown?.())

const handlePointerDown = () => {
  if (props.isDisabled || isDragging.value) return
  isDragging.value = true

  const onUp = () => {
    isDragging.value = false
    document.removeEventListener('pointerup', onUp)
    document.removeEventListener('pointercancel', onUp)
    teardown = undefined
  }
  teardown = onUp
  document.addEventListener('pointerup', onUp)
  document.addEventListener('pointercancel', onUp)
}

provide(SLIDER_CONTEXT_KEY, {
  ariaLabel: computed(() => props.ariaLabel),
  labelledBy: computed(() => props.ariaLabelledby),
  labelId,
  direction: computed(() => props.dir),
  bounds: computed(() => ({ min: props.minValue, max: props.maxValue, step: props.step })),
  formatValue,
  slots,
  state: computed(() => ({
    isDisabled: props.isDisabled,
    isDragging: isDragging.value,
    labels: labels.value,
    orientation: props.orientation,
    percents: percents.value,
    values: values.value,
  })),
  setKeyboardValue: (index, value) => {
    const next = [...values.value]
    const min = next[index - 1] ?? props.minValue
    const max = next[index + 1] ?? props.maxValue
    const precision = Math.min(100, Math.max(decimalPlaces(props.minValue), decimalPlaces(props.step)))
    const rounded = Number(value.toFixed(precision))
    next[index] = Math.max(min, Math.min(max, rounded))
    if (next[index] === values.value[index]) return
    handleChange(next)
    handleCommit(next)
  },
})

const sliderClass = computed(() => composeTwClasses(props.class, slots.value.base()))
const toPayload = (next: number[]) => isScalar.value ? (next[0] ?? props.minValue) : next

const handleChange = (next: number[] | undefined) => {
  if (!next) return

  if (controlledValue.value === undefined) internalValues.value = [...next]

  const payload = toPayload(next)
  emit('update:modelValue', payload)
  emit('change', payload)
}

const handleCommit = (next: number[]) => emit('change-end', toPayload(next))
</script>

<template>
  <RadixSliderRoot
    :as="props.as"
    :as-child="props.asChild"
    :aria-label="props.ariaLabel"
    :aria-labelledby="props.ariaLabelledby ?? (props.ariaLabel ? undefined : labelId)"
    :class="sliderClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :dir="props.dir"
    :disabled="props.isDisabled"
    :max="props.maxValue"
    :min="props.minValue"
    :model-value="values"
    :orientation="props.orientation"
    :step="props.step"
    data-slot="slider"
    @pointerdown="handlePointerDown"
    @update:model-value="handleChange"
    @value-commit="handleCommit"
  >
    <slot :labels="labels" :percents="percents" :values="values" />
  </RadixSliderRoot>
</template>
