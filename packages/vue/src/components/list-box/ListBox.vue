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
  autoFocus?: boolean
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
  autoFocus: true,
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
 * A standalone/Select listbox owns a roving model. Inside a ComboBox the root
 * owns navigation instead (focus stays on its input and moves an
 * aria-activedescendant), so the listbox defers to the injected instance.
 */
const ownNavigation = useCollectionNavigation({
  loop: true,
  defaultActiveKey: () => {
    const selected = selectedKeySet.value
    return [...selected][0]
  },
})
const isActivedescendant = Boolean(selectContext?.collectionNavigation)
const navigation = selectContext?.collectionNavigation ?? ownNavigation

// Spotlight placement runs in both modes. Only DOM focus differs: a combobox
// keeps focus on its input, so there the highlight is set without focusing.
onMounted(() => {
  nextTick(() => {
    if (selectContext?.initialHighlight !== false) navigation.reset(selectContext?.openingFocus?.value)
    if (!isActivedescendant && props.autoFocus) navigation.focusActive()
  })
})

if (selectContext) {
  watch(
    () => selectContext.isOpen.value,
    (open) => {
      if (!open) {
        if (isActivedescendant) navigation.clear()
        return
      }
      nextTick(() => {
        if (selectContext.initialHighlight !== false) navigation.reset(selectContext.openingFocus?.value)
        if (!isActivedescendant && props.autoFocus) navigation.focusActive()
      })
    },
  )
}

const handleContainerKeydown = (event: KeyboardEvent) => {
  // In combobox mode the owning input handles keys, so the listbox ignores them
  // to avoid double-handling when an option's keydown bubbles through here.
  if (event.defaultPrevented || isActivedescendant) return
  // The collection model owns navigation keys; Enter/Space stay on the option.
  navigation.onKeydown(event)
}

provide(LIST_BOX_CONTEXT_KEY, {
  actionKey,
  activedescendant: isActivedescendant,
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
    :id="selectContext?.listboxId"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-label="props.ariaLabel"
    :aria-labelledby="props.ariaLabel ? undefined : selectContext?.labelId?.value"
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
