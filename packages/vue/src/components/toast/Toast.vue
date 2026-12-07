<script setup lang="ts">
import { computed, inject, nextTick, provide, useTemplateRef } from 'vue'
import { toastVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { TOAST_ITEM_KEY, TOAST_PROVIDER_KEY } from './context'
import type { QueuedToast } from './queue'

interface ToastProps {
  class?: string
  toast: QueuedToast
  expanded?: boolean
  frontmost?: boolean
  /**
   * Toasts stacked past the provider's limit stay in the DOM for the exit
   * transition. They are inert so they leave the tab order and the a11y tree.
   */
  hidden?: boolean
}

const props = withDefaults(defineProps<ToastProps>(), { frontmost: true })
const provider = inject(TOAST_PROVIDER_KEY, null)
const rootRef = useTemplateRef<HTMLElement>('rootRef')

const slots = computed(
  () => toastVariants({ placement: provider?.placement.value, variant: props.toast.variant }),
)
const toastClass = computed(() => composeTwClasses(props.class, slots.value.toast()))
const interactive = computed(() => !props.hidden && (props.frontmost || props.expanded))

// Regular notifications announce politely; a danger outcome is allowed to
// interrupt the user. alertdialog (rather than alert) keeps the actionable
// buttons inside it valid while still implying an assertive live region.
const toastRole = computed(() => (props.toast.variant === 'danger' ? 'alertdialog' : 'status'))

function close() {
  const active = document.activeElement
  const containsFocus = active instanceof HTMLElement && rootRef.value?.contains(active)
  const restore = containsFocus && active.matches(':focus-visible')
  if (containsFocus) active.blur()
  provider?.queue.value.close(props.toast.key)
  if (restore) void nextTick(() => {
    const first = provider?.region.value?.querySelector<HTMLElement>('[data-frontmost="true"]:not([data-exiting])')
    first?.focus({ preventScroll: true })
  })
}

provide(TOAST_ITEM_KEY, {
  close,
  interactive,
  slots,
  toast: computed(() => props.toast),
})
</script>

<template>
  <div
    ref="rootRef"
    :aria-hidden="props.hidden ? 'true' : undefined"
    :class="toastClass"
    :data-expanded="dataAttr(props.expanded)"
    :data-frontmost="dataAttr(props.frontmost)"
    :data-hidden="dataAttr(props.hidden)"
    :data-toast-key="props.toast.key"
    :data-variant="props.toast.variant"
    :inert="props.hidden || undefined"
    :role="toastRole"
    :tabindex="interactive ? 0 : -1"
    data-slot="toast"
  >
    <slot :close="close" :toast="props.toast" />
  </div>
</template>
