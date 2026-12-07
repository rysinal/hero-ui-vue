<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref, shallowRef } from 'vue'
import { colorAreaVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, toColor, type Color, type ColorChannel } from '../../utils'
import { COLOR_AREA_CONTEXT_KEY } from './context'

interface ColorAreaProps {
  class?: string
  /** Current colour. Supports `v-model`. */
  modelValue?: string | Color
  defaultValue?: string | Color
  xChannel?: ColorChannel
  yChannel?: ColorChannel
  /** Accessible name for the two-channel slider; lands on the thumb. */
  ariaLabel?: string
  /** id of the element labelling the slider; forwarded to the thumb. */
  ariaLabelledby?: string
  isDisabled?: boolean
  showDots?: boolean
}

const props = withDefaults(defineProps<ColorAreaProps>(), {
  ariaLabel: undefined,
  ariaLabelledby: undefined,
  defaultValue: 'rgb(255, 0, 0)',
  isDisabled: false,
  modelValue: undefined,
  showDots: false,
  xChannel: 'saturation',
  yChannel: 'brightness',
})

// Human names for the accessible name/value; React Aria localises the same set.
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
const rawValue = computed(() =>
  props.modelValue === undefined ? internalValue.value : toColor(props.modelValue),
)
const value = computed(() => {
  const current = rawValue.value
  const channels = [props.xChannel, props.yChannel]
  const format = channels.includes('brightness') ? 'hsb' : channels.includes('lightness') ? 'hsl' : current.format
  return current.format === format ? current : current.toFormat(format)
})

const slots = computed(() => colorAreaVariants({ showDots: props.showDots }))
const areaClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const fraction = (channel: ColorChannel) => {
  const range = value.value.getChannelRange(channel)
  const current = value.value.getChannelValue(channel)
  return (current - range.minValue) / (range.maxValue - range.minValue)
}

// The y axis runs bottom-up, so invert it for CSS positioning.
const position = computed(() => ({
  x: fraction(props.xChannel),
  y: 1 - fraction(props.yChannel),
}))

// One focusable thumb drives two channels. The x axis is exposed numerically
// (aria-valuemin/max/now, matching the default horizontal slider orientation)
// while aria-valuetext announces both channels with their names and units.
const channelRange = (channel: ColorChannel) => value.value.getChannelRange(channel)

const channelValueText = (channel: ColorChannel) => {
  const current = value.value.getChannelValue(channel)
  if (channel === 'hue') return `${Math.round(current)}°`
  if (channel === 'alpha' || channel === 'red' || channel === 'green' || channel === 'blue') {
    return String(current)
  }
  return `${Math.round(current)}%`
}

const channelMeta = (channel: ColorChannel) => {
  const range = channelRange(channel)
  return {
    label: CHANNEL_LABELS[channel],
    maxValue: range.maxValue,
    minValue: range.minValue,
    step: range.step,
    value: value.value.getChannelValue(channel),
    valueText: channelValueText(channel),
  }
}

const xChannelMeta = computed(() => channelMeta(props.xChannel))
const yChannelMeta = computed(() => channelMeta(props.yChannel))

const valueText = computed(
  () =>
    `${xChannelMeta.value.label} ${xChannelMeta.value.valueText}, ` +
    `${yChannelMeta.value.label} ${yChannelMeta.value.valueText}`,
)

/** Default accessible name ("Saturation and Brightness") unless overridden. */
const ariaName = computed(
  () => props.ariaLabel ?? `${xChannelMeta.value.label} and ${yChannelMeta.value.label}`,
)

/**
 * React Aria hands the gradient down as a style; build the equivalent here —
 * the x channel across, the y channel up, over the current hue.
 */
const background = computed(() => {
  const hue = value.value.getChannelValue('hue')
  return [
    'linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))',
    `linear-gradient(to right, rgba(255,255,255,1), hsl(${hue}, 100%, 50%))`,
  ].join(', ')
})

const areaStyle = computed(() => ({ '--color-area-background': background.value }))

const areaRef = ref<HTMLElement | null>(null)

// color-area.css grows the thumb while it is being dragged.
const isDragging = ref(false)

// A pointer drag listens on the document, so a component torn down mid-drag
// would otherwise leave both listeners attached.
let teardown: (() => void) | undefined
onBeforeUnmount(() => teardown?.())

const commit = (next: Color) => {
  const output = next.format === rawValue.value.format ? next : next.toFormat(rawValue.value.format)
  if (props.modelValue === undefined) internalValue.value = output
  emit('update:modelValue', output)
  emit('change', output)
}

const setFromPoint = (clientX: number, clientY: number) => {
  const element = areaRef.value
  if (!element || props.isDisabled) return

  const rect = element.getBoundingClientRect()
  const xFraction = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  const yFraction = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height))

  const xRange = value.value.getChannelRange(props.xChannel)
  const yRange = value.value.getChannelRange(props.yChannel)

  const next = value.value
    .withChannelValue(props.xChannel, xRange.minValue + xFraction * (xRange.maxValue - xRange.minValue))
    // Screen y grows downward while the channel grows upward.
    .withChannelValue(props.yChannel, yRange.minValue + (1 - yFraction) * (yRange.maxValue - yRange.minValue))

  commit(next)
}

const handlePointerDown = (event: PointerEvent) => {
  if (props.isDisabled || event.button > 0) return
  event.preventDefault()
  teardown?.()
  areaRef.value?.querySelector<HTMLElement>('[data-slot="color-area-thumb"]')?.focus({ preventScroll: true })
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

  const rangeOf = (channel: ColorChannel) => value.value.getChannelRange(channel)
  // Shift+arrow and PageUp/PageDown move a tenth of the range at a time.
  const largeStep = (channel: ColorChannel) => {
    const range = rangeOf(channel)
    return Math.max(range.step, (range.maxValue - range.minValue) / 10)
  }

  const nudge = (channel: ColorChannel, direction: number) => {
    event.preventDefault()
    const amount = event.shiftKey ? largeStep(channel) : rangeOf(channel).step
    commit(value.value.withChannelValue(channel, value.value.getChannelValue(channel) + direction * amount))
  }

  // One focusable thumb drives both axes, so the page keys move both, matching
  // Home/End which send both channels to their shared edge.
  const nudgeBoth = (direction: number) => {
    event.preventDefault()
    const next = value.value.withChannelValue(
      props.xChannel,
      value.value.getChannelValue(props.xChannel) + direction * largeStep(props.xChannel),
    )
    commit(
      next.withChannelValue(
        props.yChannel,
        next.getChannelValue(props.yChannel) + direction * largeStep(props.yChannel),
      ),
    )
  }

  const setEdges = (toMin: boolean) => {
    event.preventDefault()
    const xRange = rangeOf(props.xChannel)
    const yRange = rangeOf(props.yChannel)
    commit(
      value.value
        .withChannelValue(props.xChannel, toMin ? xRange.minValue : xRange.maxValue)
        .withChannelValue(props.yChannel, toMin ? yRange.minValue : yRange.maxValue),
    )
  }

  switch (event.key) {
    case 'ArrowRight':
      nudge(props.xChannel, 1)
      break
    case 'ArrowLeft':
      nudge(props.xChannel, -1)
      break
    case 'ArrowUp':
      nudge(props.yChannel, 1)
      break
    case 'ArrowDown':
      nudge(props.yChannel, -1)
      break
    case 'PageUp':
      nudgeBoth(1)
      break
    case 'PageDown':
      nudgeBoth(-1)
      break
    case 'Home':
      setEdges(true)
      break
    case 'End':
      setEdges(false)
      break
    default:
      break
  }
}

provide(COLOR_AREA_CONTEXT_KEY, {
  ariaLabel: ariaName,
  ariaLabelledby: computed(() => props.ariaLabelledby),
  isDisabled: computed(() => props.isDisabled),
  isDragging: computed(() => isDragging.value),
  position,
  slots,
  value,
  valueText,
  xChannel: computed(() => props.xChannel),
  xChannelMeta,
  yChannel: computed(() => props.yChannel),
  yChannelMeta,
})
</script>

<template>
  <div
    ref="areaRef"
    :aria-disabled="dataAttr(props.isDisabled)"
    :class="areaClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :style="areaStyle"
    data-slot="color-area"
    role="group"
    @keydown="handleKeydown"
    @pointerdown="handlePointerDown"
  >
    <slot :value="value" />
  </div>
</template>
