<script setup lang="ts">
import { computed, inject, provide, ref, useAttrs, useId, useSlots } from 'vue'
import { RadioGroupItem } from 'radix-vue'
import { radioVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { FieldSlotNodes, splitFieldSlot } from '../../utils/children'
import { Description } from '../description'
import { FieldError } from '../field-error'
import { RADIO_GROUP_CONTEXT_KEY } from '../radio-group/context'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import RadioContent from './RadioContent.vue'
import RadioControl from './RadioControl.vue'
import RadioIndicator from './RadioIndicator.vue'
import { RADIO_CONTEXT_KEY } from './context'

interface RadioProps {
  class?: string
  controlClass?: string
  contentClass?: string
  indicatorClass?: string
  value: string
  disabled?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
  required?: boolean
  isRequired?: boolean
  id?: string
  name?: string
}

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<RadioProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  isInvalid: undefined,
  required: undefined,
  isRequired: undefined,
})
const group = inject(RADIO_GROUP_CONTEXT_KEY, null)
const attrs = useAttrs()
const slotContent = useSlots()
const generatedId = useId()
const inputId = computed(() => props.id ?? `heroui-radio-${generatedId}`)
const state = computed(() => ({
  isDisabled: Boolean(group?.isDisabled.value || (props.disabled ?? props.isDisabled)),
  isInvalid: props.isInvalid ?? group?.isInvalid.value ?? false,
  isReadOnly: group?.isReadOnly.value ?? false,
  isSelected: group?.selectedValue.value === props.value,
}))
const slotState = computed(() => ({ checked: state.value.isSelected, ...state.value }))
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => state.value.isDisabled || state.value.isReadOnly)
const styles = computed(() => radioVariants())
const parts = computed(() => splitFieldSlot(slotContent.default?.(slotState.value) ?? [], {
  content: RadioContent, control: RadioControl, help: [Description, FieldError],
}))

const labelId = ref<string>()
const descriptionId = ref<string>()
const errorId = ref<string>()
const describedBy = computed(() => [attrs['aria-describedby'], descriptionId.value, errorId.value, group?.describedBy.value].filter(Boolean).join(' ') || undefined)
provide(SELECT_FIELD_CONTEXT_KEY, { labelId, descriptionId, errorId, triggerId: inputId, valueId: inputId })
provide(RADIO_CONTEXT_KEY, { inputId, interactionAttrs, interactionHandlers, slots: styles, state })

const forInput = (key: string) => key.startsWith('aria-') || ['onFocus', 'onBlur', 'tabindex', 'tabIndex', 'autofocus', 'autoFocus'].includes(key)
const passAttrs = (input: boolean) => Object.fromEntries(Object.entries(attrs).filter(([key]) => forInput(key) === input))
</script>

<template>
  <div
    v-bind="{ ...passAttrs(false), ...interactionAttrs }"
    :class="composeTwClasses(props.class, styles.base())"
    :data-disabled="dataAttr(state.isDisabled)"
    :data-invalid="dataAttr(state.isInvalid)"
    :data-readonly="dataAttr(state.isReadOnly)"
    :data-selected="dataAttr(state.isSelected)"
    :data-legacy-composed="dataAttr(parts.explicitContent && parts.control)"
    data-slot="radio"
  >
    <RadioGroupItem
      :id="inputId"
      v-bind="passAttrs(true)"
      :aria-describedby="describedBy"
      :aria-invalid="dataAttr(state.isInvalid)"
      :aria-readonly="dataAttr(state.isReadOnly)"
      :disabled="state.isDisabled"
      :name="props.name ?? group?.name.value"
      :required="props.required ?? props.isRequired"
      :value="props.value"
      data-slot="radio-input"
      @focus="interactionHandlers.focus"
      @blur="interactionHandlers.blur"
      @keydown="interactionHandlers.keydown"
      @keyup="interactionHandlers.keyup"
    />
    <FieldSlotNodes v-if="parts.explicitContent" :nodes="parts.content" />
    <RadioContent v-else :class="props.contentClass">
      <RadioControl v-if="!parts.control" :class="props.controlClass">
        <RadioIndicator :class="props.indicatorClass">
          <template v-if="$slots.indicator" #default><slot name="indicator" v-bind="slotState" /></template>
        </RadioIndicator>
      </RadioControl>
      <FieldSlotNodes :nodes="parts.content" />
    </RadioContent>
    <FieldSlotNodes :nodes="parts.help" />
  </div>
</template>
