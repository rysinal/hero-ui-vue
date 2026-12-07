<script setup lang="ts">
import { Primitive } from 'radix-vue'
import { useSheetContext } from './context'

const context = useSheetContext()
</script>

<template>
  <Primitive as-child @click="(event: MouseEvent) => !event.defaultPrevented && context.close()">
    <slot />
  </Primitive>
</template>
