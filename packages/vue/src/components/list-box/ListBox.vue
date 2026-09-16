<script setup lang="ts">
import { computed, getCurrentInstance, inject, nextTick, onMounted, provide, ref, watch } from 'vue'
import { listboxVariants } from '@rysinal/heroui-vue-styles'
import { useCollectionNavigation } from '../../composables'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY, type SelectKey } from '../select/context'
import { LIST_BOX_CONTEXT_KEY } from './context'
import type { ListBoxKey, ListBoxSelectionMode } from './context'

interface ListBoxProps {
  ariaLabel?: string
  class?: string
  defaultSelectedKeys?: ListBoxKey[]
  disabled?: boolean
  disabledKeys?: ListBoxKey[]
  isDisabled?: boolean
  modelValue?: ListBoxKey[]
  selectedKeys?: ListBoxKey[]
  selectionMode?: ListBoxSelectionMode
  variant?: 'default' | 'danger'
}

const props = withDefaults(defineProps<ListBoxProps>(), {
  defaultSelectedKeys: () => [],
  disabled: undefined,
  disabledKeys: () => [],
  isDisabled: undefined,
  modelValue: undefined,
  selectedKeys: undefined,
  selectionMode: undefined,
  variant: 'default',
})

const emit = defineEmits<{
  action: [key: ListBoxKey]
  'selection-change': [keys: ListBoxKey[]]
  'update:modelValue': [keys: ListBoxKey[]]
  'update:selectedKeys': [keys: ListBoxKey[]]
}>()

const instance = getCurrentInstance()
const hasProp = (name: string) => {
  const rawProps = instance?.vnode.props ?? {}
  const kebabName = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

  return name in rawProps || kebabName in rawProps
}

const internalSelectedKeys = ref<ListBoxKey[]>([...props.defaultSelectedKeys])
const selectContext = inject(SELECT_CONTEXT_KEY, null)
const selectedKeys = computed(() =>
  hasProp('selectedKeys')
    ? (props.selectedKeys ?? [])
    : hasProp('modelValue')
      ? (props.modelValue ?? [])
      : selectContext
        ? selectContext.selectedKeys.value
      : internalSelectedKeys.value,
)
const selectedKeySet = computed(() => new Set(selectedKeys.value))
const disabledKeySet = computed(() => {
  const keys = new Set<ListBoxKey>(props.disabledKeys)
  selectContext?.disabledKeySet.value.forEach((key) => keys.add(key))

  return keys
})
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled ?? selectContext?.isDisabled.value)
const selectionMode = computed(() => props.selectionMode ?? selectContext?.selectionMode.value ?? 'single')
const variant = computed(() => props.variant)
const listBoxClass = computed(() =>
  composeTwClasses(props.class, listboxVariants({ variant: props.variant })),
)

const setSelectedKeys = (nextKeys: ListBoxKey[]) => {
  if (!hasProp('selectedKeys') && !hasProp('modelValue') && selectContext) {
    selectContext.setSelectedKeys(nextKeys as SelectKey[])
  } else {
    internalSelectedKeys.value = nextKeys
  }

  emit('update:modelValue', nextKeys)
  emit('update:selectedKeys', nextKeys)
  emit('selection-change', nextKeys)
}

const toggleKey = (key: ListBoxKey) => {
  if (finalIsDisabled.value || disabledKeySet.value.has(key) || selectionMode.value === 'none') return

  if (selectionMode.value === 'single') {
    setSelectedKeys(selectedKeySet.value.has(key) ? [] : [key])
    return
  }

  const nextSet = new Set(selectedKeys.value)
  if (nextSet.has(key)) {
    nextSet.delete(key)
  } else {
    nextSet.add(key)
  }

  setSelectedKeys([...nextSet])
}

const actionKey = (key: ListBoxKey) => {
  if (finalIsDisabled.value || disabledKeySet.value.has(key)) return
  emit('action', key)
}

watch(
  () => props.defaultSelectedKeys,
  (defaultSelectedKeys) => {
    if (!hasProp('selectedKeys') && !hasProp('modelValue')) {
      internalSelectedKeys.value = [...defaultSelectedKeys]
    }
  },
)

/**
 * One tab stop for the whole listbox, with arrow/Home/End/type-ahead moving a
 * roving spotlight that skips disabled options. Initial spotlight prefers the
 * current selection, otherwise the first enabled item (APG listbox).
 */
const navigation = useCollectionNavigation({
  loop: true,
  defaultActiveKey: () => {
    const selected = selectedKeySet.value
    return [...selected][0]
  },
})

// Inside a Select the listbox only mounts when the popover opens, so place the
// spotlight after items register; a standalone listbox does the same on mount.
onMounted(() => {
  nextTick(() => navigation.reset())
})

if (selectContext) {
  watch(
    () => selectContext.isOpen.value,
    (open) => {
      if (!open) return
      // Items mount with the popover; wait a tick for registration, then
      // spotlight the selected option (or the first enabled) and focus it.
      nextTick(() => {
        navigation.reset()
        navigation.focusActive()
      })
    },
  )
}

const handleContainerKeydown = (event: KeyboardEvent) => {
  // The collection model owns navigation keys; Enter/Space stay on the option.
  navigation.onKeydown(event)
}

provide(LIST_BOX_CONTEXT_KEY, {
  actionKey,
  disabledKeySet,
  isDisabled: finalIsDisabled,
  navigation,
  selectedKeySet,
  selectionMode,
  toggleKey,
  variant,
})
</script>

<template>
  <div
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-label="props.ariaLabel"
    :aria-multiselectable="selectionMode === 'multiple' ? 'true' : undefined"
    :class="listBoxClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    data-slot="list-box"
    role="listbox"
    @keydown="handleContainerKeydown"
  >
    <slot :selected-keys="selectedKeys" />
  </div>
</template>
