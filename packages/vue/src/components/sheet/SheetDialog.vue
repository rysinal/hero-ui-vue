<script setup lang="ts">
import { provide, shallowRef } from 'vue'
import { useSheetContext } from './context'
import { SHEET_HEADING } from './overlayContext'

const context = useSheetContext()
const headingId = shallowRef<string>()
provide(SHEET_HEADING, headingId)

function handleClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target.closest('[slot="close"]') : null
  if (!event.defaultPrevented && target && !target.matches(':disabled,[aria-disabled="true"]')) context.close()
}
</script>

<template>
  <section
    :id="context.dialogId"
    :aria-labelledby="headingId"
    :class="context.slots.value.dialog()"
    :data-placement="context.placement.value"
    aria-modal="true"
    data-slot="sheet-dialog"
    role="dialog"
    tabindex="-1"
    @click="handleClick"
  >
    <slot :close="context.close" />
  </section>
</template>
