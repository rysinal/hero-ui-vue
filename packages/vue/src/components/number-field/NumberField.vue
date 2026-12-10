<script setup lang="ts">
import { computed, getCurrentInstance, nextTick, provide, ref, useId, watch } from 'vue'
import { numberFieldVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { provideFieldLabels } from '../select/useSelectFieldId'
import { NUMBER_FIELD_CONTEXT_KEY } from './context'

interface NumberFieldProps {
  class?: string
  defaultValue?: number
  disabled?: boolean
  formatOptions?: Intl.NumberFormatOptions
  fullWidth?: boolean
  id?: string
  isDisabled?: boolean
  isInvalid?: boolean
  isReadOnly?: boolean
  isRequired?: boolean
  locale?: string
  maxValue?: number
  minValue?: number
  modelValue?: number
  name?: string
  required?: boolean
  step?: number
  value?: number
  variant?: 'primary' | 'secondary'
}

const props = withDefaults(defineProps<NumberFieldProps>(), {
  defaultValue: undefined,
  disabled: undefined,
  fullWidth: false,
  isDisabled: undefined,
  isInvalid: undefined,
  isRequired: undefined,
  locale: undefined,
  maxValue: undefined,
  minValue: undefined,
  modelValue: undefined,
  required: undefined,
  step: 1,
  value: undefined,
  variant: 'primary',
})

const emit = defineEmits<{
  change: [value: number | undefined]
  'update:modelValue': [value: number | undefined]
  'update:value': [value: number | undefined]
}>()

const instance = getCurrentInstance()
const hasProp = (name: string) => {
  const rawProps = instance?.vnode.props ?? {}
  const kebabName = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

  return name in rawProps || kebabName in rawProps
}

const internalValue = ref<number | undefined>(props.defaultValue)
const inputRef = ref<HTMLInputElement | null>(null)
const isFocused = ref(false)
const inputDraft = ref('')

const value = computed(() => {
  const current = hasProp('modelValue')
    ? props.modelValue
    : hasProp('value')
      ? props.value
      : internalValue.value
  return normalizeValue(current)
})
// SSR-safe stable id; Math.random() produced a different value on server and
// client, drifting the label/aria wiring.
const generatedId = `heroui-number-field-${useId()}`
const id = computed(() => props.id || generatedId)
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const isReadOnly = computed(() => props.isReadOnly)
const finalIsInvalid = computed(() => props.isInvalid)
const finalIsRequired = computed(() => props.required ?? props.isRequired)
const minValue = computed(() => props.minValue)
const maxValue = computed(() => props.maxValue)
const step = computed(() => props.step)
const slots = computed(() =>
  numberFieldVariants({
    fullWidth: props.fullWidth,
    variant: props.variant,
  }),
)
const numberFieldClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const numberFormatter = computed(() => new Intl.NumberFormat(props.locale, props.formatOptions))
const isPercentFormat = computed(() => props.formatOptions?.style === 'percent')

function normalizeValue(nextValue: number | undefined) {
  if (nextValue === undefined || Number.isNaN(nextValue)) return undefined

  return Math.min(Math.max(nextValue, props.minValue ?? -Infinity), props.maxValue ?? Infinity)
}

const setValue = (nextValue: number | undefined) => {
  const normalizedValue = normalizeValue(nextValue)

  internalValue.value = normalizedValue
  emit('update:modelValue', normalizedValue)
  emit('update:value', normalizedValue)
  emit('change', normalizedValue)
}

const parseInput = (nextText: string) => {
  const numericText = nextText
    .replace(/,/g, '')
    .replace(/[^\d.-]/g, '')
    .replace(/(?!^)-/g, '')
    .replace(/(\..*)\./g, '$1')

  inputDraft.value = props.formatOptions ? nextText : numericText

  if (numericText.trim() === '' || numericText === '-' || numericText === '.') {
    setValue(undefined)
    return
  }

  const parsedValue = Number(numericText)

  if (!Number.isNaN(parsedValue)) {
    const nextValue = isPercentFormat.value ? parsedValue / 100 : parsedValue

    setValue(nextValue)
  }
}

const formatValue = (nextValue: number | undefined) => {
  if (nextValue === undefined) return ''

  return numberFormatter.value.format(nextValue)
}

const inputText = computed(() => {
  if (isFocused.value) return inputDraft.value

  return formatValue(value.value)
})

const valueText = computed(() =>
  props.formatOptions ? formatValue(value.value) || undefined : undefined,
)

const isIncrementDisabled = computed(() =>
  Boolean(finalIsDisabled.value || isReadOnly.value || (maxValue.value !== undefined && value.value !== undefined && value.value >= maxValue.value)),
)
const isDecrementDisabled = computed(() =>
  Boolean(finalIsDisabled.value || isReadOnly.value || (minValue.value !== undefined && value.value !== undefined && value.value <= minValue.value)),
)

const setSteppedValue = async (nextValue: number) => {
  setValue(nextValue)
  await nextTick()
  if (isFocused.value) inputDraft.value = formatValue(value.value)
}

const precisionOf = (number: number) => {
  const [digits = '', exponent = '0'] = String(number).split('e')
  return Math.max(0, (digits.split('.')[1]?.length ?? 0) - Number(exponent))
}

const stepBy = (direction: 1 | -1, stepScale: number) => {
  if (direction === 1 ? isIncrementDisabled.value : isDecrementDisabled.value) return
  if (value.value === undefined) {
    void setSteppedValue((direction === 1 ? minValue.value : maxValue.value) ?? 0)
    return
  }
  if (step.value <= 0) return

  const base = minValue.value ?? 0
  const position = (value.value - base) / step.value
  // 未落在步长刻度上的值应前往相邻刻度，而不是先加一步再四舍五入。
  const epsilon = Number.EPSILON * Math.max(1, Math.abs(position)) * 4
  const index = direction === 1 ? Math.floor(position + epsilon) : Math.ceil(position - epsilon)
  const nextValue = base + (index + direction * stepScale) * step.value
  const precision = Math.min(12, Math.max(precisionOf(step.value), precisionOf(base)))
  void setSteppedValue(Number(nextValue.toFixed(precision)))
}

const increment = (stepScale = 1) => stepBy(1, stepScale)
const decrement = (stepScale = 1) => stepBy(-1, stepScale)

const incrementToMax = () => {
  if (isIncrementDisabled.value || maxValue.value === undefined) return
  void setSteppedValue(maxValue.value)
}

const decrementToMin = () => {
  if (isDecrementDisabled.value || minValue.value === undefined) return
  void setSteppedValue(minValue.value)
}

const setFocused = (focused: boolean) => {
  isFocused.value = focused
  inputDraft.value = focused ? formatValue(value.value) : ''
}

watch(
  () => props.defaultValue,
  (defaultValue) => {
    if (!hasProp('modelValue') && !hasProp('value')) {
      internalValue.value = defaultValue
    }
  },
)

provideFieldLabels(id)
provide(NUMBER_FIELD_CONTEXT_KEY, {
  decrement,
  decrementToMin,
  formatValue,
  id,
  increment,
  incrementToMax,
  inputRef,
  inputText,
  isDecrementDisabled,
  isDisabled: finalIsDisabled,
  isFocused,
  isIncrementDisabled,
  isInvalid: finalIsInvalid,
  isReadOnly,
  isRequired: finalIsRequired,
  maxValue,
  minValue,
  parseInput,
  setFocused,
  slots,
  step,
  value,
  valueText,
})
</script>

<template>
  <div
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :class="numberFieldClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :data-readonly="dataAttr(isReadOnly)"
    :data-required="dataAttr(finalIsRequired)"
    data-slot="number-field"
  >
    <slot
      :value="value"
      :increment="increment"
      :decrement="decrement"
      :is-invalid="finalIsInvalid"
      :is-disabled="finalIsDisabled"
    />
    <input v-if="name" :disabled="finalIsDisabled" :name="name" :value="value ?? ''" type="hidden" />
  </div>
</template>
