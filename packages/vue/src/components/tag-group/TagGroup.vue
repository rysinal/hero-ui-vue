<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  nextTick,
  provide,
  ref,
  useId,
  useSlots,
  watch,
} from 'vue'
import { tagGroupVariants } from '@rysinal/heroui-vue-styles'
import { useCollectionNavigation } from '../../composables'
import type { CollectionKey } from '../../composables/useCollectionNavigation'
import { composeTwClasses } from '../../utils'
import TagGroupList from './TagGroupList.vue'
import { TAG_GROUP_CONTEXT_KEY } from './context'
import type { TagGroupKey, TagGroupSelectionMode } from './context'

interface TagGroupProps {
  class?: string
  defaultSelectedKeys?: TagGroupKey[]
  disabled?: boolean
  disabledKeys?: TagGroupKey[]
  isDisabled?: boolean
  isInvalid?: boolean
  label?: string
  modelValue?: TagGroupKey[]
  selectedKeys?: TagGroupKey[]
  selectionMode?: TagGroupSelectionMode
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'surface'
}

const props = withDefaults(defineProps<TagGroupProps>(), {
  defaultSelectedKeys: () => [],
  disabled: undefined,
  disabledKeys: () => [],
  isDisabled: undefined,
  isInvalid: undefined,
  modelValue: undefined,
  selectedKeys: undefined,
  selectionMode: 'none',
  size: 'md',
  variant: 'default',
})

const emit = defineEmits<{
  remove: [key: TagGroupKey]
  'selection-change': [keys: TagGroupKey[]]
  'update:modelValue': [keys: TagGroupKey[]]
  'update:selectedKeys': [keys: TagGroupKey[]]
}>()

const instance = getCurrentInstance()
const hasProp = (name: string) => {
  const rawProps = instance?.vnode.props ?? {}
  const kebabName = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

  return name in rawProps || kebabName in rawProps
}

const slots = computed(() => tagGroupVariants())
const internalSelectedKeys = ref<TagGroupKey[]>([...props.defaultSelectedKeys])
const selectedKeys = computed(() =>
  hasProp('selectedKeys')
    ? (props.selectedKeys ?? [])
    : hasProp('modelValue')
      ? (props.modelValue ?? [])
      : internalSelectedKeys.value,
)
const selectedKeySet = computed(() => new Set(selectedKeys.value))
const disabledKeySet = computed(() => new Set(props.disabledKeys))
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const finalIsInvalid = computed(() => props.isInvalid)
const selectionMode = computed(() => props.selectionMode)
const size = computed(() => props.size)
const variant = computed(() => props.variant)
const slotContent = useSlots()

const rawLabelId = useId()
const hasLabel = computed(() => Boolean(props.label) || Boolean(slotContent.label))
const labelId = computed(() => (hasLabel.value ? rawLabelId : undefined))
const descriptionId = ref<string>()
const errorId = ref<string>()

/**
 * One tab stop for the whole selectable/removable tag list: arrow/Home/End and
 * type-ahead move a roving spotlight that skips disabled tags (APG listbox).
 * The initial spotlight prefers the current selection, then the first tag.
 */
const navigation = useCollectionNavigation({
  loop: true,
  defaultActiveKey: () => [...selectedKeySet.value][0],
})

/** Navigation keys of the tags that currently render a remove button. */
const removableKeys = ref(new Set<string>())
const hasRemovable = computed(() => removableKeys.value.size > 0)
/** A tag list participates in listbox navigation when selectable or removable. */
const isNavigable = computed(() => selectionMode.value !== 'none' || hasRemovable.value)

const addRemovable = (navigationKey: string) => {
  if (removableKeys.value.has(navigationKey)) return
  removableKeys.value = new Set(removableKeys.value).add(navigationKey)
}

const removeRemovable = (navigationKey: string) => {
  if (!removableKeys.value.has(navigationKey)) return
  const next = new Set(removableKeys.value)
  next.delete(navigationKey)
  removableKeys.value = next
}

const isRemovable = (navigationKey: string) => removableKeys.value.has(navigationKey)

/** Mount order of every tracked tag, mirroring the navigation registry. */
const orderedNavigationKeys = ref<CollectionKey[]>([])
const trackNavigationKey = (key: CollectionKey) => {
  if (orderedNavigationKeys.value.includes(key)) return
  orderedNavigationKeys.value = [...orderedNavigationKeys.value, key]
}
const untrackNavigationKey = (key: CollectionKey) => {
  if (!orderedNavigationKeys.value.includes(key)) return
  orderedNavigationKeys.value = orderedNavigationKeys.value.filter((entry) => entry !== key)
}

const isKeyEnabled = (key: CollectionKey) =>
  navigation.registeredItems.value.get(key)?.isDisabled() === false

/**
 * Remove a tag and move the roving spotlight to a neighbour before it unmounts
 * (next sibling preferred, previous otherwise), matching react-aria's Tag.
 * Snapshotting the order up front is what makes focus land correctly once the
 * removed tag has unregistered itself.
 */
const removeAndRefocus = (navigationKey: CollectionKey, key: TagGroupKey) => {
  const order = orderedNavigationKeys.value
  const index = order.indexOf(navigationKey)
  let neighbor: CollectionKey | undefined
  for (let next = index + 1; next < order.length; next += 1) {
    const candidate = order[next]
    if (candidate != null && isKeyEnabled(candidate)) {
      neighbor = candidate
      break
    }
  }
  if (neighbor == null) {
    for (let prev = index - 1; prev >= 0; prev -= 1) {
      const candidate = order[prev]
      if (candidate != null && isKeyEnabled(candidate)) {
        neighbor = candidate
        break
      }
    }
  }

  removeKey(key)

  if (neighbor != null) {
    void nextTick(() => {
      navigation.setActive(neighbor)
      navigation.focusActive()
    })
  }
}

/** True when the caller composed <TagGroup.List> themselves. */
const hasComposedList = computed(() => {
  const containsList = (list: unknown): boolean => {
    if (Array.isArray(list)) return list.some(containsList)
    const vnode = list as { type?: unknown; children?: unknown } | null
    if (!vnode || typeof vnode !== 'object') return false
    if (vnode.type === TagGroupList) return true
    return containsList(vnode.children)
  }
  try {
    return containsList(slotContent.default?.({}) ?? [])
  } catch {
    return false
  }
})

const groupClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const setSelectedKeys = (nextKeys: TagGroupKey[]) => {
  internalSelectedKeys.value = nextKeys
  emit('update:modelValue', nextKeys)
  emit('update:selectedKeys', nextKeys)
  emit('selection-change', nextKeys)
}

const toggleKey = (key: TagGroupKey) => {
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

const removeKey = (key: TagGroupKey) => {
  const nextKeys = selectedKeys.value.filter((selectedKey) => selectedKey !== key)
  setSelectedKeys(nextKeys)
  emit('remove', key)
}

watch(
  () => props.defaultSelectedKeys,
  (defaultSelectedKeys) => {
    if (!hasProp('selectedKeys') && !hasProp('modelValue')) {
      internalSelectedKeys.value = [...defaultSelectedKeys]
    }
  },
)

provide(TAG_GROUP_CONTEXT_KEY, {
  slots,
  addRemovable,
  descriptionId,
  disabledKeySet,
  errorId,
  hasRemovable,
  isDisabled: finalIsDisabled,
  isInvalid: finalIsInvalid,
  isNavigable,
  isRemovable,
  labelId,
  navigation,
  removeAndRefocus,
  removeKey,
  removeRemovable,
  selectedKeySet,
  selectionMode,
  size,
  toggleKey,
  trackNavigationKey,
  untrackNavigationKey,
  variant,
})
</script>

<template>
  <div
    :aria-disabled="finalIsDisabled ? 'true' : undefined"
    :aria-invalid="finalIsInvalid ? 'true' : undefined"
    :class="groupClass"
    :data-disabled="finalIsDisabled ? 'true' : undefined"
    :data-invalid="finalIsInvalid ? 'true' : undefined"
    data-slot="tag-group"
    role="group"
  >
    <span v-if="hasLabel" :id="labelId" data-slot="label">
      <slot name="label">{{ props.label }}</slot>
    </span>
    <!-- Composed: the caller supplies TagGroup.List. Otherwise wrap the slot
         in a default list so `<TagGroup><Tag/></TagGroup>` keeps working. -->
    <slot
      v-if="hasComposedList"
      :remove-key="removeKey"
      :selected-keys="selectedKeys"
      :toggle-key="toggleKey"
    />
    <TagGroupList v-else>
      <slot :remove-key="removeKey" :selected-keys="selectedKeys" :toggle-key="toggleKey" />
    </TagGroupList>
  </div>
</template>
