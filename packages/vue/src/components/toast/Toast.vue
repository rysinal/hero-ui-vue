<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { composeTwClasses } from '../../utils'
import { TOAST_ITEM_KEY, TOAST_PROVIDER_KEY } from './context'
import type { QueuedToast } from './queue'

interface ToastProps {
  class?: string
  toast: QueuedToast
  /**
   * Toasts stacked past the provider's limit stay in the DOM for the exit
   * transition. They are inert so they leave the tab order and the a11y tree.
   */
  hidden?: boolean
}

const props = defineProps<ToastProps>()
const provider = inject(TOAST_PROVIDER_KEY, null)

const slots = computed(
  () => provider?.slots.value ?? ({} as NonNullable<typeof provider>['slots']['value']),
)
const toastClass = computed(() => composeTwClasses(props.class, slots.value.toast?.()))

// Regular notifications announce politely; a danger outcome is allowed to
// interrupt the user. alertdialog (rather than alert) keeps the actionable
// buttons inside it valid while still implying an assertive live region.
const toastRole = computed(() => (props.toast.variant === 'danger' ? 'alertdialog' : 'status'))

const close = () => provider?.queue.close(props.toast.key)

provide(TOAST_ITEM_KEY, {
  close,
  slots,
  toast: computed(() => props.toast),
})
</script>

<template>
  <div
    :aria-hidden="props.hidden ? 'true' : undefined"
    :class="toastClass"
    :data-variant="props.toast.variant"
    :inert="props.hidden || undefined"
    :role="toastRole"
    data-slot="toast"
  >
    <slot :close="close" :toast="props.toast" />
  </div>
</template>
