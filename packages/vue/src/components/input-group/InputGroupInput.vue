<script setup lang="ts">
import { computed, inject, useTemplateRef, watchEffect } from 'vue'
import { useUncontrolledInput } from '../../composables/useUncontrolledInput'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { TEXT_FIELD_CONTEXT_KEY } from '../textfield/context'
import { INPUT_GROUP_CONTEXT_KEY } from './context'

interface InputGroupInputProps {
  class?: string
  disabled?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
  modelValue?: string | number
  name?: string
  placeholder?: string
  required?: boolean
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'
}

const props = withDefaults(defineProps<InputGroupInputProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  isInvalid: undefined,
  required: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  input: [event: Event]
}>()

const context = inject(INPUT_GROUP_CONTEXT_KEY, null)
const field = inject(TEXT_FIELD_CONTEXT_KEY, null)
const input = useTemplateRef<HTMLInputElement>('input')
if (field) watchEffect(() => input.value?.setCustomValidity(field.customValidity.value))
const finalType = computed(() => props.type ?? field?.type.value ?? 'text')
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled ?? field?.isDisabled.value)
const finalIsInvalid = computed(() => props.isInvalid ?? field?.isInvalid.value)
const finalIsRequired = computed(() => props.required ?? field?.isRequired.value)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)

const inputClass = computed(() => composeTwClasses(props.class, context?.slots.value.input()))
const { value: inputValue, remember } = useUncontrolledInput(() => props.modelValue ?? field?.value.value)

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = finalType.value === 'number' && target.value !== '' ? target.valueAsNumber : target.value
  remember(value)
  field?.setValue(value)
  emit('update:modelValue', value)
  emit('input', event)
}
</script>

<template>
  <input
    ref="input"
    :id="field?.inputId.value"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-describedby="field?.describedBy.value"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :class="inputClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :disabled="finalIsDisabled"
    :name="props.name ?? field?.name.value"
    :placeholder="props.placeholder"
    :readonly="field?.isReadOnly.value"
    :required="finalIsRequired"
    :type="finalType"
    :value="finalType === 'file' ? undefined : inputValue"
    data-slot="input-group-input"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
    @input="handleInput"
    @invalid="field?.reportInvalid($event)"
  />
</template>
