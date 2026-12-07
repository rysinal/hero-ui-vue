<script setup lang="ts">
import { computed, inject, provide, shallowRef } from 'vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { TABLE_COLUMN_RESIZE_KEY, TABLE_CONTEXT_KEY, type TableKey } from './context'

interface TableColumnProps {
  class?: string
  /** Identifies the column for sorting. */
  id?: TableKey
  /** Marks this column as the row's header cell. */
  isRowHeader?: boolean
  allowsSorting?: boolean
  width?: string | number
  minWidth?: string | number
}

const props = withDefaults(defineProps<TableColumnProps>(), {
  allowsSorting: false,
  id: undefined,
  isRowHeader: false,
  width: undefined,
})

const context = inject(TABLE_CONTEXT_KEY, null)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => false)

const columnClass = computed(() => composeTwClasses(props.class, context?.slots.value.column()))
const sort = computed(() => context?.sortDescriptor.value)
const isSorted = computed(() => props.id !== undefined && sort.value?.column === props.id)
const sortDirection = computed(() => isSorted.value ? sort.value?.direction : undefined)
const size = (value?: string | number) => typeof value === 'number' ? `${value}px` : value
const resizedWidth = shallowRef<number>()
provide(TABLE_COLUMN_RESIZE_KEY, (width) => { resizedWidth.value = width })
const columnStyle = computed(() => ({ width: size(resizedWidth.value ?? props.width), minWidth: size(props.minWidth) }))

// table.css keys its sort affordances off data-allows-sorting.
const ariaSort = computed(() => {
  if (!props.allowsSorting) return undefined
  if (!isSorted.value) return 'none'
  return sort.value?.direction
})

const handleClick = () => {
  if (!props.allowsSorting || props.id === undefined) return
  context?.sortByColumn(props.id)
}

function handleKeydown(event: KeyboardEvent) {
  if (!props.allowsSorting || event.target !== event.currentTarget || !['Enter', ' '].includes(event.key)) return
  event.preventDefault()
  handleClick()
}
</script>

<template>
  <th
    :aria-sort="ariaSort"
    :class="columnClass"
    :data-allows-sorting="dataAttr(props.allowsSorting)"
    :data-row-header="dataAttr(props.isRowHeader)"
    :data-sorted="dataAttr(isSorted)"
    :style="columnStyle"
    :tabindex="props.allowsSorting ? 0 : undefined"
    scope="col"
    data-slot="table-column"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <slot :direction="sortDirection" :sort-direction="sortDirection" :is-sorted="isSorted" />
  </th>
</template>
