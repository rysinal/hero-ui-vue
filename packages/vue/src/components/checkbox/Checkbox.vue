<script setup lang="ts">
import {
  computed, getCurrentInstance, inject, provide, ref, shallowRef,
  useAttrs, useId, useSlots, useTemplateRef, watch,
} from 'vue'
import { checkboxVariants } from '@rysinal/heroui-vue-styles'
import { useNativeToggleInput } from '../../composables/useNativeToggleInput'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { FieldSlotNodes, splitFieldSlot } from '../../utils/children'
import { CHECKBOX_GROUP_CONTEXT_KEY } from '../checkbox-group/context'
import { Description } from '../description'
import { FieldError } from '../field-error'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import CheckboxContent from './CheckboxContent.vue'
import CheckboxControl from './CheckboxControl.vue'
import CheckboxIndicator from './CheckboxIndicator.vue'
import { CHECKBOX_CONTEXT_KEY } from './context'

type CheckedState = boolean | 'indeterminate'

interface CheckboxProps {
  as?: string
  class?: string
  controlClass?: string
  contentClass?: string
  indicatorClass?: string
  variant?: 'primary' | 'secondary'
  modelValue?: boolean
  checked?: CheckedState
  defaultChecked?: CheckedState
  isSelected?: boolean
  defaultSelected?: boolean
  isIndeterminate?: boolean
  disabled?: boolean
  isDisabled?: boolean
  readonly?: boolean
  isReadOnly?: boolean
  isInvalid?: boolean
  required?: boolean
  isRequired?: boolean
  name?: string
  value?: string
  id?: string
}

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<CheckboxProps>(), {
  as: 'div', checked: undefined, defaultSelected: undefined, defaultChecked: false,
  disabled: undefined, isIndeterminate: undefined, isDisabled: undefined, isInvalid: undefined,
  isReadOnly: undefined, isSelected: undefined, isRequired: undefined, modelValue: undefined,
  readonly: undefined, required: undefined, variant: 'primary',
})
const emit = defineEmits<{
  'update:checked': [checked: CheckedState]
  'update:modelValue': [checked: boolean]
  change: [checked: boolean]
}>()

const group = inject(CHECKBOX_GROUP_CONTEXT_KEY, null)
const instance = getCurrentInstance()
const attrs = useAttrs()
const slotContent = useSlots()
const input = useTemplateRef<HTMLInputElement>('input')
const generatedId = useId()
const inputId = computed(() => props.id ?? `heroui-checkbox-${generatedId}`)
const labelRoot = computed(() => props.as === 'label')

function hasProp(name: string) {
  const source = instance?.vnode.props ?? {}
  const kebab = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
  return name in source || kebab in source
}

const defaultState = () => hasProp('defaultChecked') ? (props.defaultChecked ?? false) : (props.defaultSelected ?? false)
const internal = ref<CheckedState>(defaultState())
const isControlled = () => hasProp('checked') || hasProp('isSelected') || hasProp('modelValue')
const groupControlled = computed(() => Boolean(group && props.value !== undefined && !isControlled()))
const selection = computed<CheckedState>(() => {
  if (groupControlled.value) return group?.selectedValues.value.includes(props.value!) ?? false
  if (hasProp('checked')) return props.checked ?? false
  if (hasProp('isSelected')) return props.isSelected ?? false
  return hasProp('modelValue') ? (props.modelValue ?? false) : internal.value
})
const state = computed(() => ({
  isSelected: selection.value === true,
  isIndeterminate: props.isIndeterminate === true || selection.value === 'indeterminate',
  isDisabled: Boolean(group?.isDisabled?.value || (props.disabled ?? props.isDisabled)),
  isReadOnly: Boolean(group?.isReadOnly?.value || (props.readonly ?? props.isReadOnly)),
  isInvalid: props.isInvalid ?? group?.isInvalid?.value ?? false,
}))
const slotState = computed(() => ({ ...state.value, checked: state.value.isSelected }))
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => state.value.isDisabled || state.value.isReadOnly)
const variants = computed(() => checkboxVariants({ variant: hasProp('variant') ? props.variant : group?.variant?.value ?? props.variant }))

const descriptionId = shallowRef<string>()
const errorId = shallowRef<string>()
const describedBy = computed(() => [attrs['aria-describedby'], descriptionId.value, errorId.value].filter(Boolean).join(' ') || undefined)

provide(CHECKBOX_CONTEXT_KEY, { inputId, labelRoot, slots: variants, state })
provide(SELECT_FIELD_CONTEXT_KEY, { descriptionId, errorId, labelId: shallowRef<string>(), triggerId: inputId, valueId: inputId })

const attrForInput = (key: string) => key.startsWith('aria-') || /^on(?:Focus|Blur|Invalid)$/.test(key) || ['autofocus', 'autoFocus', 'form', 'tabindex', 'tabIndex'].includes(key)
const passAttrs = (forInput: boolean) => Object.fromEntries(Object.entries(attrs).filter(([key]) => attrForInput(key) === forInput))

const parts = computed(() => splitFieldSlot(slotContent.default?.(slotState.value) ?? [], {
  content: CheckboxContent, control: CheckboxControl, help: [Description, FieldError],
}))

watch(() => [props.defaultChecked, props.defaultSelected], () => { if (!isControlled()) internal.value = defaultState() })
const { onClick, onChange } = useNativeToggleInput({
  input,
  state: () => state.value,
  commit(selected) {
    internal.value = selected
    if (groupControlled.value) group?.toggleValue(props.value!, selected)
    emit('update:checked', selected)
    emit('update:modelValue', selected)
    emit('change', selected)
  },
  reset() {
    if (!isControlled() && !groupControlled.value) internal.value = defaultState()
  },
})
</script>

<template>
  <component
    :is="props.as"
    v-bind="{ ...passAttrs(false), ...interactionAttrs }"
    :class="composeTwClasses(props.class, variants.base())"
    :for="labelRoot ? inputId : undefined"
    :data-disabled="dataAttr(state.isDisabled)"
    :data-indeterminate="dataAttr(state.isIndeterminate)"
    :data-invalid="dataAttr(state.isInvalid)"
    :data-readonly="dataAttr(state.isReadOnly)"
    :data-selected="dataAttr(state.isSelected)"
    :data-legacy-composed="dataAttr(parts.explicitContent && parts.control)"
    data-slot="checkbox"
    v-on="interactionHandlers"
  >
    <input
      :id="inputId"
      ref="input"
      v-bind="passAttrs(true)"
      :aria-describedby="describedBy"
      :aria-invalid="dataAttr(state.isInvalid) ?? attrs['aria-invalid'] as boolean | undefined"
      :aria-readonly="dataAttr(state.isReadOnly) ?? attrs['aria-readonly'] as boolean | undefined"
      :checked="state.isSelected"
      :disabled="state.isDisabled"
      :indeterminate.prop="state.isIndeterminate"
      :name="props.name ?? group?.name?.value"
      :required="props.required ?? props.isRequired"
      :value="props.value ?? 'on'"
      data-slot="checkbox-input"
      type="checkbox"
      @blur="interactionHandlers.blur"
      @change="onChange"
      @click="onClick"
      @focus="interactionHandlers.focus"
    />
    <FieldSlotNodes v-if="parts.explicitContent" :nodes="parts.content" />
    <CheckboxContent v-else :class="props.contentClass">
      <CheckboxControl v-if="!parts.control" :class="props.controlClass">
        <CheckboxIndicator :class="props.indicatorClass">
          <template v-if="$slots.indicator" #default><slot name="indicator" v-bind="slotState" /></template>
        </CheckboxIndicator>
      </CheckboxControl>
      <FieldSlotNodes :nodes="parts.content" />
    </CheckboxContent>
    <FieldSlotNodes :nodes="parts.help" />
  </component>
</template>
