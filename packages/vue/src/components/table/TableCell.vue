<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { TABLE_CONTEXT_KEY } from './context'

interface TableCellProps {
  class?: string
  colspan?: number
  isRowHeader?: boolean
}

const props = defineProps<TableCellProps>()
const context = inject(TABLE_CONTEXT_KEY, null)
const cellClass = computed(() => composeTwClasses(props.class, context?.slots.value.cell()))
</script>

<template>
  <component :is="props.isRowHeader ? 'th' : 'td'" :class="cellClass" :colspan="props.colspan" :scope="props.isRowHeader ? 'row' : undefined" data-slot="table-cell" tabindex="-1">
    <slot />
  </component>
</template>
