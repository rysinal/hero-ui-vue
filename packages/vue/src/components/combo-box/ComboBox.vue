<script setup lang="ts">
import { computed, nextTick, provide, ref, useId, watch } from 'vue'
import { PopoverRoot } from 'radix-vue'
import { comboBoxVariants } from '@rysinal/heroui-vue-styles'
import { useCollectionNavigation } from '../../composables'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY, type SelectItemRecord, type SelectKey } from '../select/context'
import { COMBO_BOX_CONTEXT_KEY, type ComboBoxKey } from './context'

interface ComboBoxProps {
  class?: string
  /** Selected key. Supports `v-model`. */
  modelValue?: ComboBoxKey | null
  defaultValue?: ComboBoxKey | null
  /** Text in the input. Supports `v-model:input-value`. */
  inputValue?: string
  defaultInputValue?: string
  isOpen?: boolean
  defaultOpen?: boolean
  placeholder?: string
  isDisabled?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  fullWidth?: boolean
  disabledKeys?: ComboBoxKey[]
  /** Lets the caller keep a value that matches no item. */
  allowsCustomValue?: boolean
  /** Overrides the default case-insensitive "contains" filter. */
  filter?: (textValue: string, inputValue: string) => boolean
  name?: string
}

const props = withDefaults(defineProps<ComboBoxProps>(), {
  allowsCustomValue: false,
  defaultInputValue: '',
  defaultOpen: false,
  defaultValue: null,
  disabledKeys: () => [],
  filter: undefined,
  fullWidth: false,
  inputValue: undefined,
  isDisabled: undefined,
  isInvalid: undefined,
  isOpen: undefined,
  isRequired: undefined,
  modelValue: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: ComboBoxKey | null]
  'update:inputValue': [value: string]
  'update:isOpen': [value: boolean]
  openChange: [value: boolean]
  selectionChange: [value: ComboBoxKey | null]
}>()

const itemMap = ref(new Map<SelectKey, SelectItemRecord>())

const internalOpen = ref(props.defaultOpen)
const internalValue = ref<ComboBoxKey | null>(props.defaultValue)
const internalInput = ref(props.defaultInputValue)

const isOpen = computed(() => props.isOpen ?? internalOpen.value)
const selectedKey = computed(() => props.modelValue ?? internalValue.value)
const inputValue = computed(() => props.inputValue ?? internalInput.value)

const slots = computed(() => comboBoxVariants({ fullWidth: props.fullWidth }))
const comboBoxClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const setOpen = (open: boolean) => {
  if (props.isDisabled) return
  internalOpen.value = open
  emit('update:isOpen', open)
  emit('openChange', open)
}

const setInputValue = (value: string) => {
  internalInput.value = value
  emit('update:inputValue', value)
  if (!isOpen.value) setOpen(true)
}

const selectKey = (key: ComboBoxKey | null) => {
  internalValue.value = key
  emit('update:modelValue', key)
  emit('selectionChange', key)

  // Show the chosen item's label in the input, the way React does.
  const label = key === null ? '' : (itemMap.value.get(key)?.textValue ?? String(key))
  internalInput.value = label
  emit('update:inputValue', label)

  setOpen(false)
}

// Keep the input in step when the selection is driven from outside.
watch(
  () => props.modelValue,
  (key) => {
    if (key === undefined || props.inputValue !== undefined) return
    const label = key === null ? '' : (itemMap.value.get(key)?.textValue ?? String(key))
    internalInput.value = label
  },
)

const defaultFilter = (textValue: string, query: string) =>
  textValue.toLowerCase().includes(query.toLowerCase())

/** Items whose label matches the current query. */
const matches = (textValue: string) => {
  if (inputValue.value === '') return true
  return (props.filter ?? defaultFilter)(textValue, inputValue.value)
}

const triggerElement = ref<HTMLElement | null>(null)

/**
 * APG combobox: focus stays on the input and a highlighted option is announced
 * through aria-activedescendant. The listbox registers its options into this
 * same model; typing filters, arrows move the highlight (no DOM focus moves),
 * Enter commits the highlighted option and Esc closes/clears.
 */
const listboxId = `heroui-combobox-listbox-${useId()}`
const disabledKeySet = computed(() => new Set(props.disabledKeys))
const navigation = useCollectionNavigation({
  loop: true,
  activedescendant: true,
  enableTypeahead: false,
  defaultActiveKey: () => selectedKey.value ?? undefined,
})
const activeDescendantId = computed(() => {
  const el = navigation.activeElement()
  return isOpen.value && el ? el.id : undefined
})

const resetHighlightWhenOpen = () => {
  nextTick(() => {
    navigation.reset()
  })
}

// Keep the highlight valid as filtering shows/hides options.
watch(
  () => inputValue.value,
  () => {
    if (isOpen.value) nextTick(() => navigation.reset())
  },
)
watch(
  () => isOpen.value,
  (open) => {
    if (open) resetHighlightWhenOpen()
    else navigation.clear()
  },
)

const commitActive = () => {
  const key = navigation.activeKey.value
  if (key != null && !disabledKeySet.value.has(key)) selectKey(key as ComboBoxKey)
}

const onInputKeydown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
    case 'Home':
    case 'End':
    case 'PageDown':
    case 'PageUp':
      if (!isOpen.value) {
        setOpen(true)
        nextTick(() => navigation.reset())
      } else {
        navigation.onKeydown(event)
      }
      break
    case 'Enter':
      if (isOpen.value) {
        event.preventDefault()
        commitActive()
      }
      break
    case 'Escape':
      if (isOpen.value) setOpen(false)
      break
    case 'Tab':
      if (isOpen.value) commitActive()
      break
    default:
  }
}

provide(COMBO_BOX_CONTEXT_KEY, {
  activeDescendantId,
  inputValue,
  isDisabled: computed(() => props.isDisabled),
  isInvalid: computed(() => props.isInvalid),
  isOpen,
  isRequired: computed(() => props.isRequired),
  listboxId,
  onInputKeydown,
  placeholder: computed(() => props.placeholder),
  setInputValue,
  setOpen,
  slots,
})

// Reuse the Select contract so ListBox items register and select as-is.
provide(SELECT_CONTEXT_KEY, {
  close: () => setOpen(false),
  collectionNavigation: navigation,
  disabledKeySet,
  hasSelection: computed(() => selectedKey.value !== null),
  isDisabled: computed(() => props.isDisabled),
  isInvalid: computed(() => props.isInvalid),
  isOpen,
  isRequired: computed(() => props.isRequired),
  listboxId,
  matchesFilter: (textValue: string) => matches(textValue),
  placeholder: computed(() => props.placeholder ?? ''),
  registerItem: (item: SelectItemRecord) => {
    const next = new Map(itemMap.value)
    next.set(item.key, item)
    itemMap.value = next
  },
  selectedItems: computed(() =>
    selectedKey.value === null
      ? []
      : [
          itemMap.value.get(selectedKey.value) ?? {
            key: selectedKey.value,
            textValue: String(selectedKey.value),
          },
        ],
  ),
  selectedKeySet: computed(() => new Set(selectedKey.value === null ? [] : [selectedKey.value])),
  selectedKeys: computed(() => (selectedKey.value === null ? [] : [selectedKey.value])),
  selectionMode: computed(() => 'single' as const),
  setOpen,
  setSelectedKeys: (keys: SelectKey[]) => selectKey(keys[0] ?? null),
  setTriggerElement: (element: HTMLElement | null) => {
    triggerElement.value = element
  },
  slots: computed(() => slots.value as never),
  triggerElement,
  unregisterItem: (key: SelectKey) => {
    const next = new Map(itemMap.value)
    next.delete(key)
    itemMap.value = next
  },
})
</script>

<template>
  <PopoverRoot :open="isOpen" @update:open="setOpen">
    <div
      :class="comboBoxClass"
      :data-disabled="dataAttr(props.isDisabled)"
      :data-invalid="dataAttr(props.isInvalid)"
      :data-open="dataAttr(isOpen)"
      data-slot="combo-box"
    >
      <slot :input-value="inputValue" :is-open="isOpen" :selected-key="selectedKey" />
    </div>
  </PopoverRoot>
</template>
