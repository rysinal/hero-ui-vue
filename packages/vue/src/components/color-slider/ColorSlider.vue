<script setup lang="ts">
import { computed, inject, onBeforeUnmount, provide, ref, shallowRef } from 'vue'
import { colorSliderVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, toColor, type Color, type ColorChannel, type ColorFormat } from '../../utils'
import { COLOR_PICKER_CONTEXT_KEY } from '../color-picker/context'
import { COLOR_SLIDER_CONTEXT_KEY } from './context'

interface ColorSliderProps {
  class?: string
  /** Current colour. Supports `v-model`. */
  modelValue?: string | Color
  defaultValue?: string | Color
  channel?: ColorChannel
  colorSpace?: Exclude<ColorFormat, 'hex'>
  orientation?: 'horizontal' | 'vertical'
  /** Accessible name for the channel slider; lands on the thumb. */
  ariaLabel?: string
  /** id of the element labelling the slider; forwarded to the thumb. */
  ariaLabelledby?: string
  isDisabled?: boolean
}

const props = withDefaults(defineProps<ColorSliderProps>(), {
  ariaLabel: undefined,
  ariaLabelledby: undefined,
  channel: 'hue',
  defaultValue: 'hsl(0, 100%, 50%)',
  isDisabled: false,
  modelValue: undefined,
  orientation: 'horizontal',
})

// Default accessible name is the channel itself (Hue/Saturation/Alpha, ...).
const CHANNEL_LABELS: Record<ColorChannel, string> = {
  alpha: 'Alpha',
  blue: 'Blue',
  brightness: 'Brightness',
  green: 'Green',
  hue: 'Hue',
  lightness: 'Lightness',
  red: 'Red',
  saturation: 'Saturation',
}

const emit = defineEmits<{
  'update:modelValue': [value: Color]
  change: [value: Color]
}>()

// Color is immutable; a deep ref would proxy it and lose the identity the
// colour model uses to remember exact channels.
const internalValue = shallowRef<Color>(toColor(props.defaultValue))
const picker = inject(COLOR_PICKER_CONTEXT_KEY, null)
const rawValue = computed(() =>
  props.modelValue === undefined ? picker?.value.value ?? internalValue.value : toColor(props.modelValue),
)
const value = computed(() => props.colorSpace ? rawValue.value.toFormat(props.colorSpace) : rawValue.value)
const displayColor = computed(() => props.channel === 'hue'
  ? toColor(`hsl(${value.value.getChannelValue('hue')}, 100%, 50%)`)
  : value.value)

const slots = computed(() => colorSliderVariants({ orientation: props.orientation }))
const sliderClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const percent = computed(() => {
  const range = value.value.getChannelRange(props.channel)
  const current = value.value.getChannelValue(props.channel)
  return (current - range.minValue) / (range.maxValue - range.minValue)
})

/** Channel value formatted for AT, matching the Output: "210°", "80%", 0.5. */
const channelValueText = computed(() => {
  const current = value.value.getChannelValue(props.channel)
  if (props.channel === 'red' || props.channel === 'green' || props.channel === 'blue') {
    return String(current)
  }
  if (props.channel === 'alpha') return String(current)
  if (props.channel === 'hue') return `${Math.round(current)}°`
  return `${Math.round(current)}%`
})

const ariaName = computed(() => props.ariaLabel ?? CHANNEL_LABELS[props.channel])

const trackStyle = computed(() => {
  const direction = props.orientation === 'vertical' ? 'to top' : 'to right'
  const color = displayColor.value
  const { minValue, maxValue } = color.getChannelRange(props.channel)
  const steps = props.channel === 'hue' ? 6 : props.channel === 'lightness' ? 2 : 1
  const stops = Array.from({ length: steps + 1 }, (_, index) => color.withChannelValue(
    props.channel,
    minValue + (index / steps) * (maxValue - minValue),
  ).toString('rgb'))

  return {
    background: `linear-gradient(${direction}, ${stops.join(', ')}), repeating-conic-gradient(#efefef 0% 25%, #f7f7f7 0% 50%) 50% / 16px 16px`,
    '--track-start-color': stops[0],
    '--track-end-color': stops[steps],
  }
})

const trackRef = ref<HTMLElement | null>(null)

// color-slider.css switches the thumb to a grabbing cursor while dragging.
const isDragging = ref(false)

// A pointer drag listens on the document, so a component torn down mid-drag
// would otherwise leave both listeners attached.
let teardown: (() => void) | undefined
onBeforeUnmount(() => teardown?.())

const commit = (next: Color) => {
  if (props.modelValue === undefined) {
    if (picker) picker.setValue(next)
    else internalValue.value = next
  }
  emit('update:modelValue', next)
  emit('change', next)
}

const setFromPoint = (clientX: number, clientY: number) => {
  const element = trackRef.value
  if (!element || props.isDisabled) return

  const rect = element.getBoundingClientRect()
  const ratio =
    props.orientation === 'vertical'
      ? 1 - Math.min(1, Math.max(0, (clientY - rect.top) / rect.height))
      : Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))

  const { minValue, maxValue, step } = value.value.getChannelRange(props.channel)
  const span = maxValue - minValue
  const steps = span / step
  const snapped = minValue + (Math.round(ratio * steps) * span) / steps
  commit(value.value.withChannelValue(props.channel, snapped))
}

const registerTrack = (element: HTMLElement | null) => {
  trackRef.value = element
}

const handlePointerDown = (event: PointerEvent) => {
  if (props.isDisabled || event.button > 0) return
  event.preventDefault()
  teardown?.()
  trackRef.value?.querySelector<HTMLElement>('[data-slot="color-slider-thumb"]')?.focus({ preventScroll: true })
  setFromPoint(event.clientX, event.clientY)
  isDragging.value = true

  const onMove = (moveEvent: PointerEvent) => setFromPoint(moveEvent.clientX, moveEvent.clientY)
  const onUp = () => {
    isDragging.value = false
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerup', onUp)
    document.removeEventListener('pointercancel', onUp)
    teardown = undefined
  }
  teardown = onUp
  document.addEventListener('pointermove', onMove)
  document.addEventListener('pointerup', onUp)
  document.addEventListener('pointercancel', onUp)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (props.isDisabled) return

  const range = value.value.getChannelRange(props.channel)
  // Shift+arrow and PageUp/PageDown move a tenth of the channel at a time.
  const largeStep = Math.max(range.step, (range.maxValue - range.minValue) / 10)

  const nudge = (direction: number, amount = event.shiftKey ? largeStep : range.step) => {
    event.preventDefault()
    commit(
      value.value.withChannelValue(
        props.channel,
        value.value.getChannelValue(props.channel) + direction * amount,
      ),
    )
  }

  const setEdge = (toMin: boolean) => {
    event.preventDefault()
    commit(
      value.value.withChannelValue(
        props.channel,
        toMin ? range.minValue : range.maxValue,
      ),
    )
  }

  // APG Slider: the primary keys follow the orientation (horizontal:
  // Left/Right, vertical: Up/Down), and the cross-axis arrows are accepted on
  // both so every arrow key works regardless of orientation.
  const isForwardKey = event.key === 'ArrowRight' || event.key === 'ArrowUp'
  const isBackwardKey = event.key === 'ArrowLeft' || event.key === 'ArrowDown'

  if (isForwardKey) nudge(1)
  else if (isBackwardKey) nudge(-1)
  else if (event.key === 'PageUp') nudge(1, largeStep)
  else if (event.key === 'PageDown') nudge(-1, largeStep)
  else if (event.key === 'Home') setEdge(true)
  else if (event.key === 'End') setEdge(false)
}

provide(COLOR_SLIDER_CONTEXT_KEY, {
  ariaLabel: ariaName,
  ariaLabelledby: computed(() => props.ariaLabelledby),
  channel: computed(() => props.channel),
  channelValueText,
  displayColor,
  isDisabled: computed(() => props.isDisabled),
  isDragging: computed(() => isDragging.value),
  onKeydown: handleKeydown,
  onTrackPointerDown: handlePointerDown,
  orientation: computed(() => props.orientation),
  percent,
  registerTrack,
  slots,
  trackStyle,
  value,
})
</script>

<template>
  <div
    :class="sliderClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-orientation="props.orientation"
    data-slot="color-slider"
  >
    <slot :value="value" />
  </div>
</template>
