<script setup lang="ts">
import { computed, inject, provide, ref, shallowRef, useId, watch } from 'vue'
import { colorFieldVariants } from '@rysinal/heroui-vue-styles'
import {
  composeTwClasses,
  dataAttr,
  toColor,
  type Color,
  type ColorChannel,
  type ColorFormat,
} from '../../utils'
import { COLOR_PICKER_CONTEXT_KEY } from '../color-picker/context'
import { provideFieldLabels } from '../select/useSelectFieldId'
import { COLOR_FIELD_CONTEXT_KEY } from './context'

interface ColorFieldProps {
  class?: string
  /** Current colour, or null when the text does not parse. Supports `v-model`. */
  modelValue?: string | Color | null
  defaultValue?: string | Color | null
  /** Edits a single channel rather than the whole colour. */
  channel?: ColorChannel
  colorSpace?: Exclude<ColorFormat, 'hex'>
  ariaLabel?: string
  placeholder?: string
  name?: string
  isDisabled?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  isReadOnly?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<ColorFieldProps>(), {
  channel: undefined,
  defaultValue: null,
  fullWidth: false,
  isDisabled: undefined,
  isInvalid: undefined,
  isRequired: undefined,
  modelValue: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: Color | null]
  change: [value: Color | null]
}>()

const normalize = (value: string | Color | null | undefined): Color | null => {
  if (value === null || value === undefined) return null
  try {
    return toColor(value)
  } catch {
    return null
  }
}

const internalValue = shallowRef<Color | null>(normalize(props.defaultValue))
const picker = inject(COLOR_PICKER_CONTEXT_KEY, null)
const rawValue = computed(() =>
  props.modelValue === undefined ? picker?.value.value ?? internalValue.value : normalize(props.modelValue),
)
const value = computed(() => props.colorSpace ? rawValue.value?.toFormat(props.colorSpace) ?? null : rawValue.value)

const formatValue = (color: Color | null) => {
  if (!color) return ''
  if (!props.channel) return color.toString('hex').toUpperCase()
  const amount = Number(color.getChannelValue(props.channel).toFixed(2))
  if (props.channel === 'hue') return `${amount}\u00b0`
  if (['saturation', 'lightness', 'brightness'].includes(props.channel)) return `${amount}%`
  return String(amount)
}

const text = ref(formatValue(value.value))

watch([value, () => props.channel, () => props.isReadOnly], () => { text.value = formatValue(value.value) })

const slots = computed(() => colorFieldVariants({ fullWidth: props.fullWidth }))
const fieldClass = computed(() => composeTwClasses(props.class, slots.value))

const commit = (next: Color | null) => {
  if (props.modelValue === undefined) {
    if (!picker) internalValue.value = next
    else if (next) picker.setValue(next)
  }
  emit('update:modelValue', next)
  emit('change', next)
}

const setText = (nextText: string) => {
  if (props.isDisabled || props.isReadOnly) return false
  const draft = nextText.trim()
  const isColorDraft = /^#?[0-9a-f]{0,8}$/i.test(draft) || /^(rgb|hsl|hsb)a?\(/i.test(draft)
  const isChannelDraft = /^[+-]?\d*\.?\d*(?:%|\u00b0)?$/.test(draft)
  if (!(props.channel ? isChannelDraft : isColorDraft)) return false
  text.value = nextText
  return true
}

// 保留输入中的简写；确认后才展开颜色，避免打断后面的字符输入。
const commitText = () => {
  if (props.isDisabled || props.isReadOnly) return
  if (text.value === formatValue(value.value)) return
  const input = text.value.trim()
  let parsed: Color | null
  if (props.channel) {
    const numeric = Number.parseFloat(input)
    parsed = Number.isFinite(numeric) ? value.value?.withChannelValue(props.channel, numeric) ?? null : null
  } else {
    parsed = normalize(input)
  }
  if (!input || parsed) commit(parsed)
  text.value = formatValue(parsed ?? (input ? value.value : null))
}

const nudge = (delta: number) => {
  if (props.isDisabled || props.isReadOnly || !props.channel || !value.value) return
  const channel = props.channel
  const step = value.value.getChannelRange(channel).step
  const amount = Number.parseFloat(text.value)
  const current = Number.isFinite(amount) ? amount : value.value.getChannelValue(channel)
  const next = value.value.withChannelValue(channel, current + delta * step)
  commit(next)
  text.value = formatValue(next)
}

provideFieldLabels(ref(`heroui-color-field-${useId()}`))
provide(COLOR_FIELD_CONTEXT_KEY, {
  ariaLabel: computed(() => props.ariaLabel),
  channel: computed(() => props.channel),
  commitText,
  isDisabled: computed(() => props.isDisabled),
  isInvalid: computed(() => Boolean(props.isInvalid)),
  isReadOnly: computed(() => props.isReadOnly),
  isRequired: computed(() => props.isRequired),
  nudge,
  placeholder: computed(() => props.placeholder),
  setText,
  text: computed(() => text.value),
  value,
})
</script>

<template>
  <div
    :class="fieldClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-invalid="dataAttr(props.isInvalid)"
    :data-readonly="dataAttr(props.isReadOnly)"
    :data-required="dataAttr(props.isRequired)"
    data-slot="color-field"
  >
    <slot :value="value" />
    <input v-if="props.name" :disabled="props.isDisabled" :name="props.name" :value="formatValue(value)" type="hidden" />
  </div>
</template>
