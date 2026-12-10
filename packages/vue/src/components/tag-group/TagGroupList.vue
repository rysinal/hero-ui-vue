<script setup lang="ts">
import { computed, inject, onMounted, nextTick } from 'vue'
import { composeTwClasses } from '../../utils'
import { TAG_GROUP_CONTEXT_KEY } from './context'

interface TagGroupListProps {
  class?: string
}

const props = defineProps<TagGroupListProps>()
const context = inject(TAG_GROUP_CONTEXT_KEY, null)

const listClass = computed(() => composeTwClasses(props.class, context?.slots.value.list()))
const selectionMode = computed(() => context?.selectionMode.value ?? 'none')
const isNavigable = computed(() => context?.isNavigable.value === true)
const describedBy = computed(() => [context?.descriptionId.value, context?.errorId.value].filter(Boolean).join(' ') || undefined)
// A selectable list is a listbox (options); removable-but-not-selectable tags
// keep react-aria's role=list (each tag is role=tag).
const listRole = computed(() => {
  if (!isNavigable.value) return undefined
  return selectionMode.value === 'none' ? 'list' : 'listbox'
})

onMounted(() => {
  // Tags register as they mount; place the initial roving spotlight (the
  // selected tag or the first enabled one) after the children are registered.
  void nextTick(() => context?.navigation.reset())
})

const handleKeydown = (event: KeyboardEvent) => {
  if (!isNavigable.value) return
  // A tag that already claimed the key (Space/Delete/...) owns it; do not feed
  // it to type-ahead as well.
  if (event.defaultPrevented) return
  // The collection model owns arrows/Home/End/type-ahead; Enter/Space/Delete
  // stay on the individual tag.
  context?.navigation.onKeydown(event)
}
</script>

<template>
  <div
    :aria-describedby="describedBy"
    :aria-invalid="context?.isInvalid.value || undefined"
    :aria-labelledby="context?.labelId.value"
    :aria-multiselectable="selectionMode === 'multiple' ? 'true' : undefined"
    :class="listClass"
    :role="listRole"
    data-slot="tag-group-list"
    @keydown="handleKeydown"
  >
    <slot />
  </div>
</template>
