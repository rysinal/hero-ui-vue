<script setup lang="ts">
import { computed, inject, useTemplateRef, watchEffect } from 'vue'
import { useUncontrolledInput } from '../../composables/useUncontrolledInput'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { TEXT_FIELD_CONTEXT_KEY } from '../textfield/context'
import { INPUT_GROUP_CONTEXT_KEY } from './context'

interface InputGroupTextAreaProps {
  class?: string
  disabled?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
  modelValue?: string
  name?: string
  placeholder?: string
  required?: boolean
  rows?: number
}

const props = withDefaults(defineProps<InputGroupTextAreaProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  isInvalid: undefined,
  required: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [event: Event]
}>()

const context = inject(INPUT_GROUP_CONTEXT_KEY, null)
const field = inject(TEXT_FIELD_CONTEXT_KEY, null)
const textarea = useTemplateRef<HTMLTextAreaElement>('textarea')
if (field) watchEffect(() => textarea.value?.setCustomValidity(field.customValidity.value))
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled ?? field?.isDisabled.value)
const finalIsInvalid = computed(() => props.isInvalid ?? field?.isInvalid.value)
const finalIsRequired = computed(() => props.required ?? field?.isRequired.value)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)

const textareaClass = computed(() => composeTwClasses(props.class, context?.slots.value.input()))
const { value: inputValue, remember } = useUncontrolledInput(() => props.modelValue ?? field?.value.value)

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  remember(target.value)
  field?.setValue(target.value)
  emit('update:modelValue', target.value)
  emit('input', event)
}
</script>

<template>
  <textarea
    ref="textarea"
    :id="field?.inputId.value"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-describedby="field?.describedBy.value"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :class="textareaClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :disabled="finalIsDisabled"
    :name="props.name ?? field?.name.value"
    :placeholder="props.placeholder"
    :readonly="field?.isReadOnly.value"
    :required="finalIsRequired"
    :rows="props.rows"
    :value="inputValue"
    data-slot="input-group-textarea"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
    @input="handleInput"
    @invalid="field?.reportInvalid($event)"
  />
</template>
