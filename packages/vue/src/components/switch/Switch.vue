<script setup lang="ts">
import { computed, getCurrentInstance, provide, ref, useAttrs, useId, useSlots, useTemplateRef, watch } from 'vue'
import { switchVariants } from '@rysinal/heroui-vue-styles'
import { useNativeToggleInput } from '../../composables/useNativeToggleInput'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { FieldSlotNodes, splitFieldSlot } from '../../utils/children'
import { Description } from '../description'
import { FieldError } from '../field-error'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import SwitchContent from './SwitchContent.vue'
import SwitchControl from './SwitchControl.vue'
import SwitchIcon from './SwitchIcon.vue'
import SwitchThumb from './SwitchThumb.vue'
import { SWITCH_CONTEXT_KEY } from './context'

interface SwitchProps {
  as?: string
  class?: string
  size?: 'sm' | 'md' | 'lg'
  modelValue?: boolean
  checked?: boolean
  isSelected?: boolean
  defaultChecked?: boolean
  defaultSelected?: boolean
  disabled?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
  readonly?: boolean
  isReadOnly?: boolean
  required?: boolean
  isRequired?: boolean
  name?: string
  value?: string
  id?: string
}

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SwitchProps>(), {
  as: 'div', size: 'md', checked: undefined, defaultChecked: undefined, defaultSelected: undefined,
  disabled: undefined, isDisabled: undefined, isInvalid: undefined, isSelected: undefined,
  isReadOnly: undefined, isRequired: undefined, modelValue: undefined, readonly: undefined, required: undefined,
})
const emit = defineEmits<{
  'update:checked': [checked: boolean]
  'update:modelValue': [checked: boolean]
  change: [checked: boolean]
}>()

const instance = getCurrentInstance()
const attrs = useAttrs()
const slotContent = useSlots()
const input = useTemplateRef<HTMLInputElement>('input')
const generatedId = useId()
const inputId = computed(() => props.id ?? `heroui-switch-${generatedId}`)
const labelRoot = computed(() => props.as === 'label')

function hasProp(name: string) {
  const source = instance?.vnode.props ?? {}
  const kebab = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
  return name in source || kebab in source
}

const defaultState = () => hasProp('defaultChecked') ? (props.defaultChecked ?? false) : (props.defaultSelected ?? false)
const internal = ref(defaultState())
const isControlled = () => hasProp('checked') || hasProp('isSelected') || hasProp('modelValue')
const selected = computed(() => {
  if (hasProp('checked')) return props.checked ?? false
  if (hasProp('isSelected')) return props.isSelected ?? false
  return hasProp('modelValue') ? (props.modelValue ?? false) : internal.value
})
const state = computed(() => ({
  checked: selected.value,
  isSelected: selected.value,
  isDisabled: props.disabled ?? props.isDisabled ?? false,
  isInvalid: props.isInvalid ?? false,
  isReadOnly: props.readonly ?? props.isReadOnly ?? false,
}))
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => state.value.isDisabled || state.value.isReadOnly)
const styles = computed(() => switchVariants({ size: props.size }))
const parts = computed(() => splitFieldSlot(slotContent.default?.(state.value) ?? [], {
  content: SwitchContent, control: SwitchControl, help: [Description, FieldError],
}))

const labelId = ref<string>()
const descriptionId = ref<string>()
const errorId = ref<string>()
const describedBy = computed(() => [attrs['aria-describedby'], descriptionId.value, errorId.value].filter(Boolean).join(' ') || undefined)
provide(SELECT_FIELD_CONTEXT_KEY, { labelId, descriptionId, errorId, triggerId: inputId, valueId: inputId })
provide(SWITCH_CONTEXT_KEY, { inputId, labelRoot, interactionAttrs, slots: styles, state })

const forInput = (key: string) => key.startsWith('aria-') || ['onFocus', 'onBlur', 'onInvalid', 'autofocus', 'autoFocus', 'form', 'tabindex', 'tabIndex'].includes(key)
const passAttrs = (input: boolean) => Object.fromEntries(Object.entries(attrs).filter(([key]) => forInput(key) === input))

const { onClick, onChange } = useNativeToggleInput({
  input,
  state: () => state.value,
  commit(checked) {
    internal.value = checked
    emit('update:checked', checked)
    emit('update:modelValue', checked)
    emit('change', checked)
  },
  reset() { if (!isControlled()) internal.value = defaultState() },
})
watch(() => [props.defaultChecked, props.defaultSelected], () => { if (!isControlled()) internal.value = defaultState() })
</script>

<template>
  <component
    :is="props.as"
    v-bind="{ ...passAttrs(false), ...interactionAttrs }"
    :class="composeTwClasses(props.class, styles.base())"
    :for="labelRoot ? inputId : undefined"
    :data-disabled="dataAttr(state.isDisabled)"
    :data-invalid="dataAttr(state.isInvalid)"
    :data-readonly="dataAttr(state.isReadOnly)"
    :data-required="dataAttr(props.required ?? props.isRequired)"
    :data-selected="dataAttr(state.isSelected)"
    :data-legacy-composed="dataAttr(parts.explicitContent && parts.control)"
    data-slot="switch"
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
      :name="props.name"
      :required="props.required ?? props.isRequired"
      :value="props.value ?? 'on'"
      data-slot="switch-input"
      role="switch"
      type="checkbox"
      @blur="interactionHandlers.blur"
      @change="onChange"
      @click="onClick"
      @focus="interactionHandlers.focus"
    />
    <FieldSlotNodes v-if="parts.explicitContent" :nodes="parts.content" />
    <SwitchContent v-else>
      <SwitchControl v-if="!parts.control">
        <SwitchThumb>
          <SwitchIcon v-if="$slots.icon"><slot name="icon" v-bind="state" /></SwitchIcon>
        </SwitchThumb>
      </SwitchControl>
      <FieldSlotNodes :nodes="parts.content" />
    </SwitchContent>
    <FieldSlotNodes :nodes="parts.help" />
  </component>
</template>
