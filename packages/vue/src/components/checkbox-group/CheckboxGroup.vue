<script setup lang="ts">
import { computed, getCurrentInstance, provide, ref, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { checkboxGroupVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { CHECKBOX_GROUP_CONTEXT_KEY } from './context'

interface CheckboxGroupProps {
  as?: string
  class?: string
  defaultValue?: string[]
  disabled?: boolean
  id?: string
  isDisabled?: boolean
  isInvalid?: boolean
  isReadOnly?: boolean
  isRequired?: boolean
  modelValue?: string[]
  name?: string
  required?: boolean
  value?: string[]
  variant?: 'primary' | 'secondary'
}

const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  as: 'div',
  defaultValue: () => [],
  disabled: undefined,
  isDisabled: undefined,
  isInvalid: undefined,
  isRequired: undefined,
  modelValue: undefined,
  required: undefined,
  value: undefined,
  variant: 'primary',
})

const emit = defineEmits<{
  change: [value: string[]]
  invalid: [event: Event]
  'update:modelValue': [value: string[]]
  'update:value': [value: string[]]
}>()

const instance = getCurrentInstance()
const hasProp = (name: string) => {
  const rawProps = instance?.vnode.props ?? {}
  const kebabName = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

  return name in rawProps || kebabName in rawProps
}

const internalValue = ref<string[]>([...props.defaultValue])
const selectedValues = computed(() =>
  hasProp('modelValue')
    ? (props.modelValue ?? [])
    : hasProp('value')
      ? (props.value ?? [])
      : internalValue.value,
)
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const finalIsRequired = computed(() => props.required ?? props.isRequired)
const internalIsInvalid = ref(false)
const validationMessage = ref('')
const validationProxyRef = ref<HTMLInputElement | null>(null)
const finalIsInvalid = computed(() => props.isInvalid || internalIsInvalid.value)
const groupClass = computed(() =>
  composeTwClasses(props.class, checkboxGroupVariants({ variant: props.variant })),
)
const root = useTemplateRef<HTMLElement>('root')
const attrs = useAttrs()
const generatedId = useId()
const groupId = computed(() => props.id ?? `heroui-checkbox-group-${generatedId}`)
const labelId = ref<string>()
const descriptionId = ref<string>()
const errorId = ref<string>()
const describedBy = computed(() => [attrs['aria-describedby'], descriptionId.value, errorId.value].filter(Boolean).join(' ') || undefined)
provide(LABEL_TEXT_ONLY_KEY, 'group')
provide(SELECT_FIELD_CONTEXT_KEY, { labelId, descriptionId, errorId, triggerId: groupId, valueId: groupId })

const setSelectedValues = (nextValue: string[]) => {
  internalValue.value = nextValue
  if (nextValue.length > 0) {
    internalIsInvalid.value = false
    validationMessage.value = ''
  }
  emit('update:modelValue', nextValue)
  emit('update:value', nextValue)
  emit('change', nextValue)
}

const toggleValue = (value: string, isSelected: boolean) => {
  const nextSet = new Set(selectedValues.value)

  if (isSelected) {
    nextSet.add(value)
  } else {
    nextSet.delete(value)
  }

  setSelectedValues([...nextSet])
}

const handleInvalid = (event: Event) => {
  event.preventDefault()
  internalIsInvalid.value = true
  validationMessage.value =
    validationProxyRef.value?.validationMessage || 'Please select at least one option.'
  root.value?.querySelector<HTMLInputElement>('[data-slot="checkbox-input"]:not(:disabled)')?.focus()
  emit('invalid', event)
}

watch(
  () => props.defaultValue,
  (defaultValue) => {
    if (!hasProp('modelValue') && !hasProp('value')) {
      internalValue.value = [...defaultValue]
    }
  },
)

watch(selectedValues, (value) => {
  if (value.length > 0) {
    internalIsInvalid.value = false
    validationMessage.value = ''
  }
})

watch(() => root.value?.closest('form'), (form, _, cleanup) => {
  if (!form) return
  const reset = () => {
    if (!hasProp('modelValue') && !hasProp('value')) internalValue.value = [...props.defaultValue]
    internalIsInvalid.value = false
    validationMessage.value = ''
  }
  form.addEventListener('reset', reset)
  cleanup(() => form.removeEventListener('reset', reset))
})

provide(CHECKBOX_GROUP_CONTEXT_KEY, {
  isDisabled: finalIsDisabled,
  isInvalid: finalIsInvalid,
  isReadOnly: computed(() => props.isReadOnly),
  isRequired: finalIsRequired,
  name: computed(() => props.name),
  selectedValues,
  toggleValue,
  variant: computed(() => props.variant),
})
</script>

<template>
  <component
    :is="props.as"
    :id="groupId"
    ref="root"
    :class="groupClass"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :aria-labelledby="(attrs['aria-labelledby'] as string | undefined) ?? labelId"
    :aria-describedby="describedBy"
    :aria-readonly="dataAttr(props.isReadOnly)"
    :aria-required="dataAttr(finalIsRequired)"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :data-readonly="dataAttr(props.isReadOnly)"
    :data-required="dataAttr(finalIsRequired)"
    role="group"
    data-slot="checkbox-group"
  >
    <input
      v-if="finalIsRequired"
      ref="validationProxyRef"
      class="checkbox-group__validation-proxy"
      type="checkbox"
      :checked="selectedValues.length > 0"
      :disabled="finalIsDisabled || props.isReadOnly"
      required
      tabindex="-1"
      aria-hidden="true"
      @click.prevent
      @invalid="handleInvalid"
      @keydown.prevent
    >
    <slot :value="selectedValues" :is-invalid="finalIsInvalid" :validation-message="validationMessage" />
  </component>
</template>
