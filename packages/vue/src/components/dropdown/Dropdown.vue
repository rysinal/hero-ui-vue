<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { DropdownMenuRoot } from 'radix-vue'
import { dropdownVariants } from '@rysinal/heroui-vue-styles'
import {
  DROPDOWN_CONTEXT_KEY,
  toggleDropdownKey,
  type DropdownKey,
  type DropdownMenuSelection,
  type DropdownSelectionMode,
} from './context'

interface DropdownProps {
  /** Controlled open state. Supports `v-model:is-open`. */
  isOpen?: boolean
  defaultOpen?: boolean
  trigger?: 'press' | 'longPress'
  selectionMode?: DropdownSelectionMode
  /** Controlled selection. Supports `v-model:selected-keys`. */
  selectedKeys?: DropdownKey[]
  defaultSelectedKeys?: DropdownKey[]
  disallowEmptySelection?: boolean
}

const props = withDefaults(defineProps<DropdownProps>(), {
  defaultOpen: false,
  defaultSelectedKeys: () => [],
  disallowEmptySelection: false,
  isOpen: undefined,
  selectedKeys: undefined,
  selectionMode: 'none',
  trigger: 'press',
})

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
  'update:selectedKeys': [keys: DropdownKey[]]
  openChange: [value: boolean]
  selectionChange: [keys: DropdownKey[]]
  action: [key: DropdownKey | undefined]
}>()

// Dropdown.Menu may declare the selection instead of the root, which is where
// React puts it; whichever is present wins, with the root taking precedence.
const menuSelection = ref<DropdownMenuSelection>({})

const adoptMenuSelection = (selection: DropdownMenuSelection) => {
  menuSelection.value = selection
}

const effectiveSelectionMode = computed<DropdownSelectionMode>(
  () => menuSelection.value.selectionMode ?? props.selectionMode,
)

const internalSelectedKeys = ref<DropdownKey[]>([...props.defaultSelectedKeys])
const controlledKeys = computed(() => props.selectedKeys ?? menuSelection.value.selectedKeys)
const isSelectionControlled = computed(() => controlledKeys.value !== undefined)
const selectedKeys = computed(() => controlledKeys.value ?? internalSelectedKeys.value)

watch(
  () => menuSelection.value.defaultSelectedKeys,
  (keys) => {
    if (keys && props.defaultSelectedKeys.length === 0) internalSelectedKeys.value = [...keys]
  },
  { immediate: true },
)

const slots = computed(() => dropdownVariants())
const isLongPress = computed(() => props.trigger === 'longPress')
const internalOpen = ref(props.defaultOpen)
const open = computed(() => props.isOpen ?? internalOpen.value)
const longPressFocus = ref<'first' | 'last' | null>(null)

const handleOpenChange = (value: boolean) => {
  if (props.isOpen === undefined) internalOpen.value = value
  if (!value) longPressFocus.value = null
  emit('update:isOpen', value)
  emit('openChange', value)
}

const toggleKey = (key: DropdownKey) => {
  const current = selectedKeys.value
  const next = toggleDropdownKey(current, key, effectiveSelectionMode.value, props.disallowEmptySelection)
  if (next === current) return

  if (!isSelectionControlled.value) internalSelectedKeys.value = next
  emit('update:selectedKeys', next)
  emit('selectionChange', next)
  menuSelection.value.onSelectionChange?.(next)
}

provide(DROPDOWN_CONTEXT_KEY, {
  adoptMenuSelection,
  isLongPress,
  longPressFocus,
  openLongPress: (focus) => {
    if (open.value) return
    longPressFocus.value = focus
    handleOpenChange(true)
  },
  reportAction: (key) => emit('action', key),
  selectedKeys,
  selectionMode: effectiveSelectionMode,
  slots,
  toggleKey,
})
</script>

<template>
  <DropdownMenuRoot
    :open="open"
    data-slot="dropdown"
    @update:open="handleOpenChange"
  >
    <slot :selected-keys="selectedKeys" />
  </DropdownMenuRoot>
</template>
