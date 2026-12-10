<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { ALERT_DIALOG_CONTEXT_KEY } from './context'

interface AlertDialogDialogProps {
  class?: string
}

const props = defineProps<AlertDialogDialogProps>()
const context = inject(ALERT_DIALOG_CONTEXT_KEY, null)
const dialogClass = computed(() => composeTwClasses(props.class, context?.slots.value.dialog()))

function closeFromSlot(event: MouseEvent) {
  const control = event.target instanceof Element ? event.target.closest('[slot="close"]') : null
  if (!control || event.defaultPrevented || control.closest('[role="alertdialog"]') !== event.currentTarget) return
  if (!control.matches(':disabled, [aria-disabled="true"]')) context?.close()
}
</script>

<template>
  <section
    :class="dialogClass"
    :data-placement="context?.placement.value"
    :aria-labelledby="context?.headingId.value"
    aria-modal="true"
    data-slot="alert-dialog-dialog"
    role="alertdialog"
    tabindex="-1"
    @click="closeFromSlot"
  >
    <slot :close="context?.close" />
  </section>
</template>
