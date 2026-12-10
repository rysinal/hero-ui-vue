<script setup lang="ts">
import { computed, provide, ref, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { RadioGroupRoot } from 'radix-vue'
import { radioGroupVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { RADIO_GROUP_CONTEXT_KEY } from './context'

interface RadioGroupProps {
  /** Element to render as the root. React exposes this as `render`. */
  as?: string
  class?: string
  id?: string
  variant?: 'primary' | 'secondary'
  modelValue?: string
  value?: string
  defaultValue?: string
  disabled?: boolean
  isDisabled?: boolean
  readonly?: boolean
  isReadOnly?: boolean
  isInvalid?: boolean
  required?: boolean
  isRequired?: boolean
  name?: string
  /** Layout direction only; all four arrows remain available. */
  orientation?: 'horizontal' | 'vertical'
  loop?: boolean
}

const props = withDefaults(defineProps<RadioGroupProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  isInvalid: undefined,
  isReadOnly: undefined,
  isRequired: undefined,
  orientation: 'vertical',
  readonly: undefined,
  loop: true,
  required: undefined,
  variant: 'primary',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:value': [value: string]
  change: [value: string]
  invalid: [event: Event]
}>()

const internalValue = ref(props.defaultValue)
const selectedValue = computed(() => props.modelValue ?? props.value ?? internalValue.value)
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const finalIsReadOnly = computed(() => props.readonly ?? props.isReadOnly)
const internalIsInvalid = ref(false)
const finalIsInvalid = computed(() => props.isInvalid || internalIsInvalid.value)
const root = useTemplateRef<InstanceType<typeof RadioGroupRoot>>('root')
const attrs = useAttrs()
const generatedId = useId()
const groupId = computed(() => props.id ?? `heroui-radio-group-${generatedId}`)
const labelId = ref<string>()
const descriptionId = ref<string>()
const errorId = ref<string>()
const describedBy = computed(() => [attrs['aria-describedby'], descriptionId.value, errorId.value].filter(Boolean).join(' ') || undefined)
provide(LABEL_TEXT_ONLY_KEY, 'group')
provide(SELECT_FIELD_CONTEXT_KEY, { labelId, descriptionId, errorId, triggerId: groupId, valueId: groupId })

watch(
  () => props.defaultValue,
  (value) => {
    if (props.modelValue === undefined && props.value === undefined) internalValue.value = value
  },
)

provide(RADIO_GROUP_CONTEXT_KEY, {
  describedBy,
  isDisabled: finalIsDisabled,
  isInvalid: finalIsInvalid,
  isReadOnly: finalIsReadOnly,
  name: computed(() => props.name ?? groupId.value),
  selectedValue,
})

const radioGroupClass = computed(() => {
  const styles = radioGroupVariants({ variant: props.variant })
  return composeTwClasses(props.class, styles)
})

const handleValueChange = (value: string) => {
  if (finalIsReadOnly.value) return

  internalValue.value = value
  emit('update:modelValue', value)
  emit('update:value', value)
  emit('change', value)
}

watch(selectedValue, (value) => { if (value) internalIsInvalid.value = false })
watch(() => (root.value?.$el as HTMLElement | undefined)?.closest('form'), (form, _, cleanup) => {
  if (!form) return
  const reset = () => {
    if (props.modelValue === undefined && props.value === undefined) internalValue.value = props.defaultValue
    internalIsInvalid.value = false
  }
  form.addEventListener('reset', reset)
  cleanup(() => form.removeEventListener('reset', reset))
})

function handleInvalid(event: Event) {
  if (!(event.target instanceof HTMLInputElement) || event.target.type !== 'radio') return
  event.preventDefault()
  if (internalIsInvalid.value) return
  internalIsInvalid.value = true
  const group = root.value?.$el as HTMLElement | undefined
  group?.querySelector<HTMLElement>('[data-slot="radio-input"]:not(:disabled)')?.focus()
  emit('invalid', event)
}
</script>

<template>
  <RadioGroupRoot
    :id="groupId"
    ref="root"
    as-child
    :class="radioGroupClass"
    :model-value="selectedValue"
    :default-value="defaultValue"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-invalid="dataAttr(finalIsInvalid)"
    :aria-labelledby="(attrs['aria-labelledby'] as string | undefined) ?? labelId"
    :aria-describedby="describedBy"
    :aria-readonly="dataAttr(finalIsReadOnly)"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-invalid="dataAttr(finalIsInvalid)"
    :data-readonly="dataAttr(finalIsReadOnly)"
    :data-required="dataAttr(required ?? isRequired)"
    :disabled="finalIsDisabled"
    :required="required ?? isRequired"
    :name="name"
    :loop="loop"
    data-slot="radio-group"
    @invalid.capture="handleInvalid"
    @update:model-value="handleValueChange"
  >
    <component :is="props.as ?? 'div'" :aria-orientation="orientation" :data-orientation="orientation">
      <slot :value="selectedValue" :is-invalid="finalIsInvalid" />
    </component>
  </RadioGroupRoot>
</template>
