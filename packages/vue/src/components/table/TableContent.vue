<script setup lang="ts">
import { computed, inject, ref, watchEffect } from 'vue'
import { composeTwClasses } from '../../utils'
import { TABLE_CONTEXT_KEY, type TableKey, type TableSelectionMode, type TableSortDescriptor } from './context'

interface TableContentProps {
  class?: string
  /** React declares selection on Content rather than the root. */
  selectionMode?: TableSelectionMode
  selectedKeys?: TableKey[]
  sortDescriptor?: TableSortDescriptor
}

const props = withDefaults(defineProps<TableContentProps>(), {
  selectedKeys: undefined,
  selectionMode: undefined,
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: TableKey[]]
  selectionChange: [keys: TableKey[]]
  'update:sortDescriptor': [descriptor: TableSortDescriptor]
  sortChange: [descriptor: TableSortDescriptor]
}>()

const context = inject(TABLE_CONTEXT_KEY, null)

watchEffect(() => {
  context?.adoptContentSelection({
    onSelectionChange: (keys) => {
      emit('update:selectedKeys', keys)
      emit('selectionChange', keys)
    },
    onSortChange: (descriptor) => {
      emit('update:sortDescriptor', descriptor)
      emit('sortChange', descriptor)
    },
    selectedKeys: props.selectedKeys,
    selectionMode: props.selectionMode,
    sortDescriptor: props.sortDescriptor,
  })
})
const contentClass = computed(() => composeTwClasses(props.class, context?.slots.value.content()))
const hasFocus = ref(false)
const interactive = 'button, input, select, textarea, a[href], [contenteditable], [data-slot="table-column-resizer"]'
const navigableRows = (table: HTMLTableElement) =>
  Array.from(table.rows).filter((row) => !row.matches('[aria-hidden="true"], [data-disabled="true"], [data-slot="table-load-more"]'))

const onFocusIn = (event: FocusEvent) => {
  const table = event.currentTarget as HTMLTableElement
  hasFocus.value = true
  if (event.target !== table) return
  const rows = navigableRows(table)
  const first = rows.find((row) => row.parentElement?.tagName === 'TBODY') ?? rows[0]
  first?.cells[0]?.focus()
}

const onFocusOut = (event: FocusEvent) => {
  const table = event.currentTarget as HTMLTableElement
  if (!(event.relatedTarget instanceof Node) || !table.contains(event.relatedTarget)) hasFocus.value = false
}

const onClick = (event: MouseEvent) => {
  if (!(event.target instanceof Element) || event.target.closest(interactive)) return
  const cell = event.target.closest<HTMLTableCellElement>('td, th')
  if (cell && cell.closest('table') === event.currentTarget && !cell.parentElement?.hasAttribute('data-disabled')) {
    cell.focus({ preventScroll: true })
  }
}

const onKeydown = (event: KeyboardEvent) => {
  if (!(event.target instanceof HTMLTableCellElement) || event.defaultPrevented) return
  const cell = event.target
  const table = event.currentTarget as HTMLTableElement
  if (cell.closest('table') !== table) return
  const rows = navigableRows(table)
  const row = cell.parentElement as HTMLTableRowElement
  const index = rows.indexOf(row)
  const column = cell.cellIndex
  let next: HTMLTableCellElement | undefined

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    const adjacent = rows[index + (event.key === 'ArrowDown' ? 1 : -1)]
    if (adjacent) next = adjacent.cells[Math.min(column, adjacent.cells.length - 1)]
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    const step = (event.key === 'ArrowRight' ? 1 : -1) * (getComputedStyle(table).direction === 'rtl' ? -1 : 1)
    next = row.cells[column + step]
  } else if (event.key === 'Home') {
    next = (event.ctrlKey ? rows[0] : row)?.cells[0]
  } else if (event.key === 'End') {
    const last = event.ctrlKey ? rows.at(-1) : row
    if (last) next = last.cells[last.cells.length - 1]
  } else return

  event.preventDefault()
  next?.focus()
}
</script>

<template>
  <table
    :aria-multiselectable="context?.selectionMode.value === 'multiple' || undefined"
    :class="contentClass"
    :tabindex="hasFocus ? -1 : 0"
    data-slot="table-content"
    role="grid"
    @click="onClick"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown="onKeydown"
  >
    <slot />
  </table>
</template>
