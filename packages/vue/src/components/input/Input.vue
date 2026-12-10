<script setup lang="ts">
import { computed, inject, ref, useAttrs, useTemplateRef, watch, watchEffect } from 'vue'
import { inputVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { COMBO_BOX_CONTEXT_KEY } from '../combo-box/context'
import { TEXT_FIELD_CONTEXT_KEY } from '../textfield/context'

interface InputProps {
  class?: string
  variant?: 'primary' | 'secondary'
  fullWidth?: boolean
  type?: string
  placeholder?: string
  modelValue?: string | number
  disabled?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
  readonly?: boolean
  isReadOnly?: boolean
  required?: boolean
  isRequired?: boolean
  name?: string
  id?: string
}

const props = withDefaults(defineProps<InputProps>(), {
  disabled: undefined,
  fullWidth: false,
  isDisabled: undefined,
  isInvalid: undefined,
  isReadOnly: undefined,
  isRequired: undefined,
  required: undefined,
  readonly: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
  input: [event: Event]
}>()

// A TextField ancestor owns type/value/state when this Input is composed
// inside one; explicit props still win.
const field = inject(TEXT_FIELD_CONTEXT_KEY, null)
const combo = inject(COMBO_BOX_CONTEXT_KEY, null)
const attrs = useAttrs()
const input = useTemplateRef<HTMLInputElement>('input')
const describedBy = () => [attrs['aria-describedby'], field?.describedBy.value].filter(Boolean).join(' ') || undefined
if (field) watchEffect(() => input.value?.setCustomValidity(field.customValidity.value))

const finalType = computed(() => props.type ?? field?.type.value ?? 'text')
const finalName = computed(() => props.name ?? field?.name.value)
const finalId = computed(() => props.id ?? field?.inputId.value)
const finalIsDisabled = computed(
  () => props.disabled ?? props.isDisabled ?? field?.isDisabled.value ?? combo?.isDisabled.value,
)
const finalIsInvalid = computed(() => props.isInvalid ?? field?.isInvalid.value ?? combo?.isInvalid.value)
const finalIsReadOnly = computed(() => props.readonly ?? props.isReadOnly ?? field?.isReadOnly.value ?? combo?.isReadOnly.value)
const finalIsRequired = computed(
  () => props.required ?? props.isRequired ?? field?.isRequired.value,
)
const finalVariant = computed(() => props.variant ?? field?.variant.value ?? combo?.variant.value ?? 'primary')

const controlledValue = computed(() => props.modelValue ?? field?.value.value ?? combo?.inputValue.value)
const isControlled = computed(() => controlledValue.value !== undefined)
const internalValue = ref<string | number>(controlledValue.value ?? '')
const inputValue = computed(() => controlledValue.value ?? internalValue.value)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)

watch(controlledValue, (value) => {
  if (isControlled.value) internalValue.value = value ?? ''
})

const inputClass = computed(() => {
  const styles = inputVariants({
    variant: finalVariant.value,
    fullWidth: props.fullWidth,
  })
  return composeTwClasses(props.class, styles)
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = finalType.value === 'number' && target.value !== '' ? target.valueAsNumber : target.value

  if (!isControlled.value) internalValue.value = value
  emit('update:modelValue', value)
  field?.setValue(value)
  emit('input', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}
</script>

<template>
  <input
    ref="input"
    :id="finalId"
    :class="inputClass"
    :type="finalType"
    :placeholder="props.placeholder ?? combo?.placeholder.value"
    :readonly="finalIsReadOnly"
    :value="finalType === 'file' ? undefined : inputValue"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-describedby="describedBy()"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :data-readonly="dataAttr(finalIsReadOnly)"
    :data-required="dataAttr(finalIsRequired)"
    :disabled="finalIsDisabled"
    :required="finalIsRequired"
    :name="finalName"
    data-slot="input"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
    @input="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
    @invalid="field?.reportInvalid($event)"
  />
</template>
