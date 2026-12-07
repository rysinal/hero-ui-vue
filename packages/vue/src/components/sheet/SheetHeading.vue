<script setup lang="ts">
import { computed, inject, useId, watchEffect } from 'vue'
import { useSheetContext } from './context'
import { SHEET_HEADING } from './overlayContext'

const props = withDefaults(defineProps<{
  id?: string
  as?: string
  level?: 1 | 2 | 3 | 4 | 5 | 6
  slot?: string
}>(), { level: 2, slot: 'title' })

const context = useSheetContext()
const heading = inject(SHEET_HEADING)
const generated = `heroui-sheet-title-${useId()}`
const id = computed(() => props.id ?? generated)

watchEffect((cleanup) => {
  if (!heading || props.slot !== 'title') return
  const current = id.value
  heading.value = current
  cleanup(() => {
    if (heading.value === current) heading.value = undefined
  })
})
</script>

<template>
  <component :is="props.as ?? `h${props.level}`" :id="id" :class="context.slots.value.heading()" data-slot="sheet-heading">
    <slot />
  </component>
</template>
