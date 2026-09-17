<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
import { PopoverAnchor } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { COMBO_BOX_CONTEXT_KEY } from './context'

interface ComboBoxInputGroupProps {
  class?: string
}

const props = defineProps<ComboBoxInputGroupProps>()
const context = inject(COMBO_BOX_CONTEXT_KEY, null)
const groupRef = ref<HTMLElement | null>(null)

const groupClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.inputGroup()),
)

/**
 * The input lives in the caller's markup, so listen on the group and drive the
 * ComboBox from whichever input is inside it.
 */
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement | null
  if (target?.tagName === 'INPUT') context?.setInputValue(target.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  // Arrows/Enter/Escape/Tab are all part of the combobox key model.
  context?.onInputKeydown(event)
}

/**
 * APG combobox roles: the text input is role="combobox", controls the listbox
 * and names the highlighted option through aria-activedescendant. Applied to
 * whichever input the caller renders inside the group.
 */
const applyComboboxSemantics = (input: HTMLInputElement) => {
  const ctx = context
  input.setAttribute('role', 'combobox')
  input.setAttribute('aria-autocomplete', 'list')
  input.setAttribute('aria-expanded', String(Boolean(ctx?.isOpen.value)))
  input.setAttribute('aria-haspopup', 'listbox')
  if (ctx?.listboxId) input.setAttribute('aria-controls', ctx.listboxId)
}

const syncActiveDescendant = () => {
  const input = groupRef.value?.querySelector<HTMLInputElement>('input')
  if (!input || !context) return
  const id = context.activeDescendantId.value
  if (id) input.setAttribute('aria-activedescendant', id)
  else input.removeAttribute('aria-activedescendant')
  input.setAttribute('aria-expanded', String(Boolean(context.isOpen.value)))
}

onMounted(() => {
  const input = groupRef.value?.querySelector<HTMLInputElement>('input')
  if (input) applyComboboxSemantics(input)
  nextTick(syncActiveDescendant)
})

// The highlight and the expanded state both live on the input, so mirror them
// whenever the popup opens, the filtered highlight moves, or the query changes.
watch(
  () => [context?.isOpen.value, context?.activeDescendantId.value, context?.inputValue.value],
  () => nextTick(syncActiveDescendant),
)

/**
 * The input belongs to the caller, so push the ComboBox value into it whenever
 * the selection changes rather than requiring them to bind it themselves.
 */
watch(
  () => context?.inputValue.value,
  (value) => {
    const input = groupRef.value?.querySelector('input')
    if (input && value !== undefined && input.value !== value) input.value = value
  },
  { flush: 'post' },
)
</script>

<template>
  <PopoverAnchor as-child>
    <div
      ref="groupRef"
      :class="groupClass"
      :data-disabled="dataAttr(context?.isDisabled.value)"
      :data-invalid="dataAttr(context?.isInvalid.value)"
      data-slot="combo-box-input-group"
      @input="handleInput"
      @keydown="handleKeydown"
    >
      <slot />
    </div>
  </PopoverAnchor>
</template>
