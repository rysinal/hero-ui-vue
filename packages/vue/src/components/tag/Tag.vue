<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { tagVariants } from '@rysinal/heroui-vue-styles'
import type { CollectionKey } from '../../composables/useCollectionNavigation'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { TAG_CONTEXT_KEY } from './context'
import { TAG_GROUP_CONTEXT_KEY } from '../tag-group/context'
import type { TagGroupKey } from '../tag-group/context'

interface TagProps {
  class?: string
  disabled?: boolean
  id?: TagGroupKey
  isDisabled?: boolean
  selected?: boolean
  size?: 'sm' | 'md' | 'lg'
  /** Accessible text for type-ahead and the remove-button label. */
  textValue?: string
  value?: TagGroupKey
  variant?: 'default' | 'surface'
}

const props = withDefaults(defineProps<TagProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  textValue: undefined,
})

const tagGroupContext = inject(TAG_GROUP_CONTEXT_KEY, null)
const tagKey = computed(() => props.value ?? props.id)
const itemRef = ref<HTMLElement | null>(null)
const finalSize = computed(() => props.size ?? tagGroupContext?.size.value)
const finalVariant = computed(() => props.variant ?? tagGroupContext?.variant.value)
const isGroupInteractive = computed(
  () => Boolean(tagGroupContext && tagGroupContext.selectionMode.value !== 'none' && tagKey.value != null),
)
const isNavigable = computed(() => tagGroupContext?.isNavigable.value === true)
// option inside a selectable listbox; plain tag in a removable role=list.
const tagRole = computed(() => {
  if (!isNavigable.value) return undefined
  return isGroupInteractive.value ? 'option' : 'tag'
})
const finalIsDisabled = computed(() => {
  const ownDisabled = props.disabled ?? props.isDisabled
  const groupDisabled = tagGroupContext?.isDisabled.value
  const keyDisabled = tagKey.value != null && tagGroupContext?.disabledKeySet.value.has(tagKey.value)

  return ownDisabled || groupDisabled || keyDisabled
})
const finalIsSelected = computed(() => {
  if (tagKey.value == null || !tagGroupContext || tagGroupContext.selectionMode.value === 'none') {
    return props.selected
  }

  return tagGroupContext.selectedKeySet.value.has(tagKey.value)
})

const domText = () => (itemRef.value?.textContent ?? '').trim()
const textValue = computed(() => {
  if (props.textValue) return props.textValue
  const fromDom = domText()
  if (fromDom) return fromDom
  return tagKey.value != null ? String(tagKey.value) : ''
})
const navigationKey = computed<CollectionKey | undefined>(
  () => tagKey.value ?? (textValue.value || undefined),
)

const slots = computed(() => tagVariants({ size: finalSize.value, variant: finalVariant.value }))
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)

provide(TAG_CONTEXT_KEY, {
  isDisabled: finalIsDisabled,
  navigationKey,
  remove: () => {
    if (!finalIsDisabled.value && tagKey.value != null && navigationKey.value != null) {
      tagGroupContext?.removeAndRefocus(navigationKey.value, tagKey.value)
    }
  },
  slots: slots.value,
  textValue,
})

const tagClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const isActive = computed(
  () =>
    navigationKey.value != null &&
    tagGroupContext?.navigation.isActive(navigationKey.value) === true,
)

onMounted(() => {
  const key = navigationKey.value
  const el = itemRef.value
  // Register regardless of the current mode: a later-mounted remove button can
  // turn a presentation-only list into a navigable one within the same flush.
  if (key == null || !el || !tagGroupContext) return
  tagGroupContext.trackNavigationKey(key)
  tagGroupContext.navigation.register(key, {
    el,
    isDisabled: () => finalIsDisabled.value === true,
    textValue: () => textValue.value,
  })
})

onBeforeUnmount(() => {
  const key = navigationKey.value
  if (key == null || !tagGroupContext) return
  tagGroupContext.untrackNavigationKey(key)
  tagGroupContext.navigation.unregister(key)
})

const handlePress = () => {
  if (!isGroupInteractive.value || finalIsDisabled.value || tagKey.value == null) return
  tagGroupContext?.toggleKey(tagKey.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!isNavigable.value || finalIsDisabled.value) return
  // Let nested controls (the remove button) handle their own activation.
  if (event.target !== itemRef.value) return

  if (event.key === 'Enter' || event.key === ' ') {
    if (isGroupInteractive.value) {
      event.preventDefault()
      handlePress()
    }
    return
  }

  // Delete/Backspace remove only when the tag itself holds focus, so typing in
  // an input rendered elsewhere is never hijacked.
  if (
    (event.key === 'Delete' || event.key === 'Backspace') &&
    tagKey.value != null &&
    navigationKey.value != null &&
    tagGroupContext?.isRemovable(String(navigationKey.value))
  ) {
    event.preventDefault()
    tagGroupContext.removeAndRefocus(navigationKey.value, tagKey.value)
  }
}
</script>

<template>
  <span
    ref="itemRef"
    :aria-disabled="dataAttr(finalIsDisabled)"
    :aria-selected="isGroupInteractive ? dataAttr(finalIsSelected) : undefined"
    :class="tagClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-focus="dataAttr(isActive)"
    :data-invalid="dataAttr(tagGroupContext?.isInvalid.value)"
    :data-selected="dataAttr(finalIsSelected)"
    :role="tagRole"
    :tabindex="isNavigable && !finalIsDisabled ? (isActive ? 0 : -1) : undefined"
    data-slot="tag"
    v-bind="interactionAttrs"
    @click="handlePress"
    @keydown="handleKeydown"
    v-on="interactionHandlers"
  >
    <slot />
  </span>
</template>
