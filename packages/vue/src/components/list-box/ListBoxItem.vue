<script setup lang="ts">
import { computed, inject, onBeforeUnmount, provide, ref, useId, watch } from 'vue'
import { listboxItemVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { SELECT_CONTEXT_KEY } from '../select/context'
import { LIST_BOX_CONTEXT_KEY, LIST_BOX_ITEM_CONTEXT_KEY } from './context'
import type { ListBoxKey } from './context'

interface ListBoxItemProps {
  class?: string
  disabled?: boolean
  id?: ListBoxKey
  isDisabled?: boolean
  textValue?: string
  value?: ListBoxKey
  variant?: 'default' | 'danger'
}

const props = withDefaults(defineProps<ListBoxItemProps>(), {
  disabled: undefined,
  isDisabled: undefined,
})

const listBoxContext = inject(LIST_BOX_CONTEXT_KEY, null)
const selectContext = inject(SELECT_CONTEXT_KEY, null)
const itemKey = computed(() => props.value ?? props.id)
const finalVariant = computed(() => props.variant ?? listBoxContext?.variant.value ?? 'default')
const finalIsDisabled = computed(() => {
  const ownDisabled = props.disabled ?? props.isDisabled
  const groupDisabled = listBoxContext?.isDisabled.value
  const keyDisabled = itemKey.value != null && listBoxContext?.disabledKeySet.value.has(itemKey.value)

  return ownDisabled || groupDisabled || keyDisabled
})
const finalIsSelected = computed(() => {
  if (itemKey.value == null || !listBoxContext || listBoxContext.selectionMode.value === 'none') {
    return undefined
  }

  return listBoxContext.selectedKeySet.value.has(itemKey.value)
})
const slots = computed(() => listboxItemVariants({ variant: finalVariant.value }))
const itemClass = computed(() => composeTwClasses(props.class, slots.value.item()))
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)

const handleAction = () => {
  if (finalIsDisabled.value || itemKey.value == null) return

  listBoxContext?.toggleKey(itemKey.value)
  listBoxContext?.actionKey(itemKey.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (finalIsDisabled.value) return
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleAction()
  }
}

function preserveInputFocus(event: MouseEvent) {
  if (listBoxContext?.activedescendant) event.preventDefault()
}

let registeredSelectKey: ListBoxKey | null = null

watch(
  () => [itemKey.value, props.textValue] as const,
  ([key, textValue]) => {
    if (registeredSelectKey != null && registeredSelectKey !== key) {
      selectContext?.unregisterItem(registeredSelectKey)
      registeredSelectKey = null
    }

    if (key == null) return

    registeredSelectKey = key
    selectContext?.registerItem({
      key,
      textValue: textValue ?? String(key),
    })
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (registeredSelectKey != null && selectContext?.isOpen.value) {
    selectContext?.unregisterItem(registeredSelectKey)
  }
})

provide(LIST_BOX_ITEM_CONTEXT_KEY, {
  isDisabled: finalIsDisabled,
  isSelected: finalIsSelected,
})

// Register for roving keyboard navigation while the option is rendered (it is
// v-if'd out by filtering, so unmount naturally drops it from the order).
const itemRef = ref<HTMLElement | null>(null)
const optionId = `heroui-listbox-option-${useId()}`
const textKey = computed(() => props.textValue ?? (itemKey.value != null ? String(itemKey.value) : ''))
const navigationKey = computed(() => itemKey.value ?? textKey.value)
const isActive = computed(
  () => navigationKey.value != null && listBoxContext?.navigation.isActive(navigationKey.value) === true,
)
// In combobox mode focus stays on the input; the option is reached only via
// aria-activedescendant, so no option is itself a tab stop.
const rovingTabindex = computed(() => {
  if (finalIsDisabled.value) return -1
  if (listBoxContext?.activedescendant) return -1
  return isActive.value ? 0 : -1
})

watch([itemRef, navigationKey], ([el, key], _, cleanup) => {
  if (key == null || !el || !listBoxContext) return
  listBoxContext.navigation.register(key, {
    el,
    isDisabled: () => finalIsDisabled.value === true,
    textValue: () => props.textValue ?? String(key),
  })
  cleanup(() => listBoxContext.navigation.unregister(key))
}, { flush: 'post' })

/**
 * A ComboBox filters the list as the user types; Select does not set a filter,
 * so every item stays visible there.
 */
const matchesFilter = computed(() => {
  if (!selectContext?.matchesFilter) return true
  const text = props.textValue ?? (itemKey.value != null ? String(itemKey.value) : '')
  return selectContext.matchesFilter(text)
})
</script>

<template>
  <div
    v-if="matchesFilter"
    :id="listBoxContext?.activedescendant ? optionId : undefined"
    ref="itemRef"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-label="props.textValue"
    :aria-selected="finalIsSelected"
    :class="itemClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-focus="dataAttr(isActive)"
    :data-selected="dataAttr(finalIsSelected)"
    data-slot="list-box-item"
    role="option"
    :tabindex="rovingTabindex"
    v-bind="interactionAttrs"
    @click="handleAction"
    @focus="listBoxContext?.navigation.setActive(navigationKey)"
    @keydown="handleKeydown"
    @mousedown="preserveInputFocus"
    v-on="interactionHandlers"
  >
    <slot :is-disabled="finalIsDisabled" :is-selected="finalIsSelected" />
  </div>
</template>
