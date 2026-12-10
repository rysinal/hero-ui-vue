<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted } from 'vue'
import { composeTwClasses } from '../../utils'
import { TAG_CONTEXT_KEY } from './context'
import { TAG_GROUP_CONTEXT_KEY } from '../tag-group/context'

interface TagRemoveButtonProps {
  /** Override the accessible label; defaults to `Remove <tag text>`. */
  ariaLabel?: string
  class?: string
}

const props = defineProps<TagRemoveButtonProps>()

const tagContext = inject(TAG_CONTEXT_KEY, null)
const tagGroupContext = inject(TAG_GROUP_CONTEXT_KEY, null)

const resolvedAriaLabel = computed(() => props.ariaLabel ?? `Remove ${tagContext?.textValue.value ?? ''}`.trim())
const removeButtonClass = computed(() =>
  composeTwClasses(props.class, tagContext?.slots.removeButton()),
)

onMounted(() => {
  const key = tagContext?.navigationKey.value
  if (key != null) tagGroupContext?.addRemovable(String(key))
})

onBeforeUnmount(() => {
  const key = tagContext?.navigationKey.value
  if (key != null) tagGroupContext?.removeRemovable(String(key))
})

const handleClick = () => {
  tagContext?.remove?.()
}
</script>

<template>
  <button
    :aria-label="resolvedAriaLabel"
    :class="removeButtonClass"
    :disabled="tagContext?.isDisabled.value"
    data-slot="tag-remove-button"
    type="button"
    @click.stop="handleClick"
  >
    <slot>
      <svg aria-hidden="true" fill="none" height="1em" viewBox="0 0 24 24" width="1em">
        <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
      </svg>
    </slot>
  </button>
</template>
