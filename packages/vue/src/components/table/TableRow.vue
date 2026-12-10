<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { TABLE_CONTEXT_KEY, type TableKey } from './context'

interface TableRowProps {
  class?: string
  /** Identifies the row for selection. */
  id?: TableKey
  isDisabled?: boolean
}

const props = withDefaults(defineProps<TableRowProps>(), {
  id: undefined,
  isDisabled: false,
})

const context = inject(TABLE_CONTEXT_KEY, null)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => props.isDisabled)

const rowClass = computed(() => composeTwClasses(props.class, context?.slots.value.row()))
const isSelected = computed(
  () => props.id !== undefined && (context?.isRowSelected(props.id) ?? false),
)
const isSelectable = computed(
  () => Boolean(context && context.selectionMode.value !== 'none' && props.id !== undefined),
)

const toggle = () => {
  if (props.isDisabled || !isSelectable.value || props.id === undefined) return
  context?.toggleRow(props.id)
}

const handleClick = (event: MouseEvent) => {
  if (event.target instanceof Element && event.target.closest('button, label, input, select, textarea, a[href], [contenteditable]')) return
  toggle()
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!isSelectable.value || props.isDisabled || event.defaultPrevented) return
  if (!(event.target instanceof HTMLTableCellElement) || !['Enter', ' '].includes(event.key)) return
  event.preventDefault()
  toggle()
}
</script>

<template>
  <tr
    :aria-disabled="dataAttr(props.isDisabled)"
    :aria-selected="isSelectable ? isSelected : undefined"
    :class="rowClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-selected="dataAttr(isSelected)"
    data-slot="table-row"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <slot :is-selected="isSelected" />
  </tr>
</template>
