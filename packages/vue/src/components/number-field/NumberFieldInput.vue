<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { NUMBER_FIELD_CONTEXT_KEY, NUMBER_FIELD_LARGE_STEP_SCALE } from './context'

interface NumberFieldInputProps {
  class?: string
  id?: string
  placeholder?: string
}

const props = defineProps<NumberFieldInputProps>()
const emit = defineEmits<{
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
  input: [event: Event]
}>()

const numberFieldContext = inject(NUMBER_FIELD_CONTEXT_KEY, null)
const labels = inject(SELECT_FIELD_CONTEXT_KEY, null)
const describedBy = computed(() => [
  labels?.descriptionId.value, labels?.errorId.value,
].filter(Boolean).join(' ') || undefined)
const inputClass = computed(() =>
  composeTwClasses(props.class, numberFieldContext?.slots.value.input()),
)

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (numberFieldContext?.isReadOnly.value) {
    target.value = numberFieldContext.inputText.value
    return
  }
  numberFieldContext?.parseInput(target.value)
  emit('input', event)
}

const handleBeforeInput = (event: InputEvent) => {
  if (!event.data) return

  if (!/^[\d.,+-]+$/.test(event.data)) {
    event.preventDefault()
  }
}

const handleFocus = (event: FocusEvent) => {
  numberFieldContext?.setFocused(true)
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  numberFieldContext?.setFocused(false)
  emit('blur', event)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (numberFieldContext?.isReadOnly.value) return
  // APG Spinbutton pattern: arrows move one step; PageUp/PageDown and
  // Shift+Arrow move ten steps; Home/End jump to the minimum/maximum.
  const isLargeStep = event.key === 'PageUp' || event.key === 'PageDown' || event.shiftKey
  const stepScale = isLargeStep ? NUMBER_FIELD_LARGE_STEP_SCALE : 1

  if (event.key === 'ArrowUp' || event.key === 'PageUp') {
    event.preventDefault()
    numberFieldContext?.increment(stepScale)
  }

  if (event.key === 'ArrowDown' || event.key === 'PageDown') {
    event.preventDefault()
    numberFieldContext?.decrement(stepScale)
  }

  if (event.key === 'Home') {
    event.preventDefault()
    numberFieldContext?.decrementToMin()
  }

  if (event.key === 'End') {
    event.preventDefault()
    numberFieldContext?.incrementToMax()
  }
}
</script>

<template>
  <input
    :id="props.id ?? numberFieldContext?.id.value"
    :ref="(element) => { if (numberFieldContext) numberFieldContext.inputRef.value = element as HTMLInputElement | null }"
    :aria-describedby="describedBy"
    :aria-disabled="dataAttr(numberFieldContext?.isDisabled.value)"
    :aria-invalid="dataAttr(numberFieldContext?.isInvalid.value)"
    :aria-readonly="dataAttr(numberFieldContext?.isReadOnly.value)"
    :aria-valuemax="numberFieldContext?.maxValue.value"
    :aria-valuemin="numberFieldContext?.minValue.value"
    :aria-valuenow="numberFieldContext?.value.value"
    :aria-valuetext="numberFieldContext?.valueText.value"
    :class="inputClass"
    :data-disabled="dataAttr(numberFieldContext?.isDisabled.value)"
    :data-invalid="dataAttr(numberFieldContext?.isInvalid.value)"
    :data-readonly="dataAttr(numberFieldContext?.isReadOnly.value)"
    :data-required="dataAttr(numberFieldContext?.isRequired.value)"
    :disabled="numberFieldContext?.isDisabled.value"
    :max="numberFieldContext?.maxValue.value"
    :min="numberFieldContext?.minValue.value"
    :placeholder="props.placeholder"
    :readonly="numberFieldContext?.isReadOnly.value"
    :required="numberFieldContext?.isRequired.value"
    :step="numberFieldContext?.step.value"
    :value="numberFieldContext?.inputText.value"
    autocomplete="off"
    data-slot="number-field-input"
    inputmode="decimal"
    role="spinbutton"
    type="text"
    @blur="handleBlur"
    @beforeinput="handleBeforeInput"
    @focus="handleFocus"
    @input="handleInput"
    @keydown="handleKeydown"
  />
</template>
