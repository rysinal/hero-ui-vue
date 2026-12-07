<script setup lang="ts">
import { computed, inject, provide, useTemplateRef } from 'vue'
import { composeTwClasses } from '../../utils'
import { TABLE_CONTEXT_KEY, TABLE_SCROLL_CONTEXT_KEY } from './context'

interface TableScrollContainerProps {
  class?: string
}

const props = defineProps<TableScrollContainerProps>()
const context = inject(TABLE_CONTEXT_KEY, null)
const scrollElement = useTemplateRef<HTMLDivElement>('scrollElement')
provide(TABLE_SCROLL_CONTEXT_KEY, scrollElement)
const elementClass = computed(() => composeTwClasses(props.class, context?.slots.value.scrollContainer()))
</script>

<template>
  <div ref="scrollElement" :class="elementClass" data-slot="table-scroll-container">
    <slot />
  </div>
</template>
