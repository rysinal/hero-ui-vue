<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { PopoverAnchor } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { COMBO_BOX_CONTEXT_KEY } from './context'

interface ComboBoxInputGroupProps {
  class?: string
}

const props = defineProps<ComboBoxInputGroupProps>()
const context = inject(COMBO_BOX_CONTEXT_KEY, null)
const field = inject(SELECT_FIELD_CONTEXT_KEY, null)
const groupRef = ref<HTMLElement | null>(null)
let initialDescription: string | null = null

const groupClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.inputGroup()),
)

const handleInput = (event: Event) => {
  if (event.target instanceof HTMLInputElement) context?.setInputValue(event.target.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.target instanceof HTMLInputElement) context?.onInputKeydown(event)
}

function handleFocus(event: FocusEvent) {
  if (event.target instanceof HTMLInputElement) context?.onInputFocusChange(true)
}

function handleBlur(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && groupRef.value?.contains(event.relatedTarget)) return
  if (event.target instanceof HTMLInputElement) context?.onInputFocusChange(false)
}

function handleInvalid(event: Event) {
  if (!context || !(event.target instanceof HTMLInputElement)) return
  const input = event.target
  if (!context.nativeMode.value || (!context.nativeValidation.value && !input.validity.valueMissing)) return
  event.preventDefault()
  context.nativeInputError.value = input.validationMessage
  context.validationAttempted.value = true
  const controls = input.form ? Array.from(input.form.elements) : [input]
  const first = controls.find((control) => 'willValidate' in control && control.willValidate &&
    'validity' in control && !(control.validity as ValidityState).valid)
  if (first === input) input.focus()
}

function reflect(input: HTMLInputElement, name: string, value?: string | boolean) {
  if (value) input.setAttribute(name, String(value))
  else input.removeAttribute(name)
}

// 原生 input 也可放入输入组，挂载后给它和 HeroUI Input 同样的语义与约束。
function sync() {
  const input = context?.inputElement.value
  if (!context || !input) return
  reflect(input, 'aria-expanded', String(context.isOpen.value))
  reflect(input, 'aria-activedescendant', context.activeDescendantId.value)
  reflect(input, 'aria-required', context.nativeMode.value ? undefined : dataAttr(context.isRequired.value))
  reflect(input, 'aria-invalid', dataAttr(context.isInvalid.value))
  const described = [initialDescription, context.describedBy.value].filter(Boolean).join(' ')
  reflect(input, 'aria-describedby', described)
  if (input.dataset.slot !== 'input') {
    if (context.isDisabled.value !== undefined) input.disabled = context.isDisabled.value
    input.readOnly = context.isReadOnly.value
  }
  if (input.value !== context.inputValue.value) input.value = context.inputValue.value
  if (!input.placeholder && context.placeholder.value) input.placeholder = context.placeholder.value
  input.required = context.nativeRequired.value
  input.setCustomValidity(context.nativeValidation.value)
}

onMounted(() => {
  const input = groupRef.value?.querySelector('input')
  if (!input || !context) return
  context.inputElement.value = input
  if (field) {
    if (input.id) field.triggerId.value = input.id
    else input.id = field.triggerId.value
  }
  initialDescription = input.getAttribute('aria-describedby')
  reflect(input, 'role', 'combobox')
  reflect(input, 'aria-autocomplete', 'list')
  reflect(input, 'aria-haspopup', 'listbox')
  reflect(input, 'aria-controls', context.listboxId)
  if (!input.hasAttribute('autocomplete')) input.autocomplete = 'off'
  if (!input.hasAttribute('autocorrect')) input.setAttribute('autocorrect', 'off')
  if (!input.hasAttribute('spellcheck')) input.spellcheck = false
  sync()
})

onBeforeUnmount(() => { if (context) context.inputElement.value = null })

watch(() => [
  context?.isOpen.value, context?.activeDescendantId.value, context?.inputValue.value,
  context?.isDisabled.value, context?.isReadOnly.value, context?.isInvalid.value,
  context?.isRequired.value, context?.describedBy.value, context?.nativeValidation.value,
  context?.nativeMode.value, context?.nativeRequired.value,
], sync, { flush: 'post' })
</script>

<template>
  <PopoverAnchor as-child>
    <div
      ref="groupRef"
      :class="groupClass"
      :data-disabled="dataAttr(context?.isDisabled.value)"
      :data-invalid="dataAttr(context?.isInvalid.value)"
      data-slot="combo-box-input-group"
      @focusin="handleFocus"
      @focusout="handleBlur"
      @input="handleInput"
      @invalid.capture="handleInvalid"
      @keydown="handleKeydown"
    >
      <slot />
    </div>
  </PopoverAnchor>
</template>
