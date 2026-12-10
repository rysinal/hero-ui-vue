<script setup lang="ts">
import { computed, provide, ref, useId, useSlots, useTemplateRef, watch } from 'vue'
import { textFieldVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { TEXT_FIELD_CONTEXT_KEY, type TextFieldInputType } from './context'
import Label from '../label/Label.vue'
import Description from '../description/Description.vue'
import FieldError from '../field-error/FieldError.vue'
import Input from '../input/Input.vue'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'

interface TextFieldProps {
  /** Element or component to render as the root. React exposes this as `render`. */
  as?: string
  class?: string
  fullWidth?: boolean
  label?: string
  description?: string
  error?: string
  required?: boolean
  isRequired?: boolean
  disabled?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
  readonly?: boolean
  isReadOnly?: boolean
  variant?: 'primary' | 'secondary'
  /** Returns an error message for the current value, or null when it is valid. */
  validate?: (value: string) => string | null | undefined
  // Input props
  type?: TextFieldInputType
  placeholder?: string
  modelValue?: string | number
  defaultValue?: string | number
  name?: string
  id?: string
}

const props = withDefaults(defineProps<TextFieldProps>(), {
  as: 'div',
  disabled: undefined,
  fullWidth: false,
  isDisabled: undefined,
  isInvalid: undefined,
  isReadOnly: undefined,
  isRequired: undefined,
  required: undefined,
  readonly: undefined,
  type: 'text',
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const slots = useSlots()

const textFieldClass = computed(() => {
  const styles = textFieldVariants({ fullWidth: props.fullWidth })
  return composeTwClasses(props.class, styles)
})

const finalIsRequired = computed(() => props.required ?? props.isRequired)
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const finalIsReadOnly = computed(() => props.readonly ?? props.isReadOnly)
const finalIsInvalid = computed(
  () => props.isInvalid ?? Boolean(props.error || slots.error || validationMessage.value),
)
const root = useTemplateRef<HTMLElement>('root')
// SSR-safe stable id; Math.random() produced a different value on server and
// client, drifting the label `for` wiring.
const generatedInputId = `heroui-textfield-${useId()}`
const inputId = computed(() => props.id || generatedInputId)
const labelId = ref<string>()
const descriptionId = ref<string>()
const errorId = ref<string>()
const describedBy = computed(() => [descriptionId.value, errorId.value].filter(Boolean).join(' ') || undefined)
provide(SELECT_FIELD_CONTEXT_KEY, { labelId, descriptionId, errorId, triggerId: inputId, valueId: inputId })

/**
 * React's TextField is a pure container that renders whatever it is given.
 * When children are composed, step aside entirely; otherwise keep emitting the
 * label/input/description shorthand this component has always supported.
 */
const isComposed = computed(() => Boolean(slots.default))

// React Aria only reports validation once the field has been interacted with,
// so an untouched empty field does not start out red.
const isDirty = ref(false)
const internalValue = ref(props.defaultValue ?? '')
const nativeValidationMessage = ref('')
const currentValue = computed(() => props.modelValue ?? internalValue.value)

watch(
  () => props.modelValue,
  () => {
    isDirty.value = true
    nativeValidationMessage.value = ''
  },
)

const validatorError = computed(() => props.validate?.(String(currentValue.value ?? '')) ?? '')
// 只把显式错误写进原生校验，不能把浏览器旧的错误消息回写成永久错误。
const customValidity = computed(() => validatorError.value ||
  ((props.isInvalid ?? Boolean(props.error || slots.error)) ? props.error || 'Please enter a valid value.' : ''),
)
const validationMessage = computed(() => isDirty.value ? validatorError.value || nativeValidationMessage.value || undefined : undefined)
watch(customValidity, () => { nativeValidationMessage.value = '' })

watch(() => root.value?.closest('form'), (form, _, cleanup) => {
  if (!form) return
  const reset = () => {
    isDirty.value = false
    internalValue.value = props.defaultValue ?? ''
    nativeValidationMessage.value = ''
  }
  form.addEventListener('reset', reset)
  cleanup(() => form.removeEventListener('reset', reset))
})

function setValue(value: string | number) {
  internalValue.value = value
  isDirty.value = true
  nativeValidationMessage.value = ''
  emit('update:modelValue', value)
}

// Composed children read their state from here, the way React's TextField
// primitive shares it through context.
provide(TEXT_FIELD_CONTEXT_KEY, {
  describedBy,
  customValidity,
  inputId: computed(() => inputId.value),
  isDisabled: computed(() => finalIsDisabled.value),
  isInvalid: computed(() => finalIsInvalid.value),
  isReadOnly: finalIsReadOnly,
  isRequired: computed(() => finalIsRequired.value),
  name: computed(() => props.name),
  setValue,
  reportInvalid(event) {
    isDirty.value = true
    nativeValidationMessage.value = (event.target as HTMLInputElement | HTMLTextAreaElement).validationMessage
  },
  type: computed(() => props.type),
  validationMessage: computed(() => validationMessage.value),
  value: currentValue,
  variant: computed(() => props.variant),
})

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}
</script>

<template>
  <component
    :is="props.as"
    ref="root"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :class="textFieldClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :data-required="dataAttr(finalIsRequired)"
    :data-readonly="dataAttr(finalIsReadOnly)"
    data-slot="textfield"
  >
    <template v-if="isComposed">
      <slot />
    </template>

    <template v-else>
    <Label
      v-if="props.label || slots.label"
      :for="inputId"
      :is-disabled="finalIsDisabled"
      :is-invalid="finalIsInvalid"
      :is-required="finalIsRequired"
    >
      <slot name="label">{{ props.label }}</slot>
    </Label>

    <Input
      :id="inputId"
      :type="props.type"
      :placeholder="props.placeholder"
      :name="props.name"
      :is-disabled="finalIsDisabled"
      :is-invalid="finalIsInvalid"
      :required="finalIsRequired"
      :full-width="props.fullWidth"
      :variant="props.variant"
      @blur="handleBlur"
      @focus="handleFocus"
    />

    <Description v-if="props.description || slots.description">
      <slot name="description">{{ props.description }}</slot>
    </Description>

    <FieldError v-if="props.error || slots.error">
      <slot name="error">{{ props.error }}</slot>
    </FieldError>
    </template>
  </component>
</template>
