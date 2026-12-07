<script setup lang="ts">
import { Primitive } from 'radix-vue'
import { useSheetContext } from './context'

const context = useSheetContext()

function activate(event: MouseEvent) {
  if (!event.defaultPrevented && event.currentTarget instanceof HTMLElement) context.open(event.currentTarget)
}
</script>

<template>
  <Primitive
    as-child
    aria-haspopup="dialog"
    :aria-controls="context.isOpen.value ? context.dialogId : undefined"
    :aria-expanded="context.isOpen.value"
    @click="activate"
  >
    <slot />
  </Primitive>
</template>
