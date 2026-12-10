<script setup lang="ts">
import { computed, inject, onBeforeUnmount } from 'vue'
import { DropdownMenuTrigger } from 'radix-vue'
import { composeTwClasses } from '../../utils'
import { DROPDOWN_CONTEXT_KEY } from './context'

interface DropdownTriggerProps {
  class?: string
  /** Renders the trigger as its child rather than wrapping it in a button. */
  asChild?: boolean
}

const props = withDefaults(defineProps<DropdownTriggerProps>(), {
  asChild: true,
})

const context = inject(DROPDOWN_CONTEXT_KEY, null)
const isLongPress = computed(() => context?.isLongPress.value ?? false)
const triggerClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.trigger()),
)
let holdTimer: ReturnType<typeof setTimeout> | undefined

function cancelPress() {
  clearTimeout(holdTimer)
  holdTimer = undefined
}

function startPress(event: PointerEvent) {
  if (!isLongPress.value || event.defaultPrevented || event.button !== 0 || event.ctrlKey) return
  const trigger = event.currentTarget as HTMLElement
  if (trigger.matches(':disabled, [aria-disabled="true"]')) return
  cancelPress()
  holdTimer = setTimeout(() => {
    if (!isLongPress.value) return
    trigger.focus({ preventScroll: true })
    context?.openLongPress('first')
  }, 500)
}

function onLongPressClick(event: MouseEvent) {
  if (!isLongPress.value) return
  event.preventDefault()
  event.stopImmediatePropagation()
}

function onLongPressKeydown(event: KeyboardEvent) {
  if (!isLongPress.value || !['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) return
  const trigger = event.currentTarget as HTMLElement
  // Radix opens on bare Enter, Space, or ArrowDown. Long-press mode uses Alt instead.
  event.preventDefault()
  event.stopImmediatePropagation()
  if (event.altKey && !event.repeat && !trigger.matches(':disabled, [aria-disabled="true"]')) {
    context?.openLongPress(event.key === 'ArrowUp' ? 'last' : 'first')
  }
}

onBeforeUnmount(cancelPress)
</script>

<template>
  <DropdownMenuTrigger
    :as-child="props.asChild"
    :aria-description="isLongPress ? 'Long press or press Alt and Arrow Down to open the menu' : undefined"
    :class="triggerClass"
    data-slot="dropdown-trigger"
    @click.capture="onLongPressClick"
    @keydown.capture="onLongPressKeydown"
    @pointercancel="cancelPress"
    @pointerdown="startPress"
    @pointerleave="cancelPress"
    @pointerup="cancelPress"
  >
    <slot />
  </DropdownMenuTrigger>
</template>
