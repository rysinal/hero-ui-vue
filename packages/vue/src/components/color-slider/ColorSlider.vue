<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref, shallowRef } from 'vue'
import { colorSliderVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, toColor, type Color, type ColorChannel } from '../../utils'
import { COLOR_SLIDER_CONTEXT_KEY } from './context'

interface ColorSliderProps {
  class?: string
  /** Current colour. Supports `v-model`. */
  modelValue?: string | Color
  defaultValue?: string | Color
  channel?: ColorChannel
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
const value = computed(() =>
  props.modelValue === undefined ? internalValue.value : toColor(props.modelValue),
)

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

/** Samples the channel across its range so the track shows what it controls. */
const trackBackground = computed(() => {
  const direction = props.orientation === 'vertical' ? 'to top' : 'to right'
  if (props.channel === 'hue') {
    return `linear-gradient(${direction}, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)`
  }

  const range = value.value.getChannelRange(props.channel)
  const steps = 8
  const stops: string[] = []

  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / steps
    const channelValue = range.minValue + ratio * (range.maxValue - range.minValue)
    stops.push(value.value.withChannelValue(props.channel, channelValue).toString('rgb'))
  }

  return `linear-gradient(${direction}, ${stops.join(', ')})`
})

const trackRef = ref<HTMLElement | null>(null)

// color-slider.css switches the thumb to a grabbing cursor while dragging.
const isDragging = ref(false)

// A pointer drag listens on the document, so a component torn down mid-drag
// would otherwise leave both listeners attached.
let teardown: (() => void) | undefined
onBeforeUnmount(() => teardown?.())

const commit = (next: Color) => {
  if (props.modelValue === undefined) internalValue.value = next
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

  const range = value.value.getChannelRange(props.channel)
  commit(
    value.value.withChannelValue(props.channel, range.minValue + ratio * (range.maxValue - range.minValue)),
  )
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
  isDisabled: computed(() => props.isDisabled),
  isDragging: computed(() => isDragging.value),
  onKeydown: handleKeydown,
  onTrackPointerDown: handlePointerDown,
  orientation: computed(() => props.orientation),
  percent,
  registerTrack,
  slots,
  trackBackground,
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
