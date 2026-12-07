<script setup lang="ts">
import CloseButton from '../close-button/CloseButton.vue'
import { useSheetContext } from './context'

const context = useSheetContext()
</script>

<template>
  <CloseButton
    :class="context.slots.value.closeTrigger()"
    data-slot="sheet-close-trigger"
    @click="(event: MouseEvent) => !event.defaultPrevented && context.close()"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </CloseButton>
</template>
