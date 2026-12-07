<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { TABLE_COLUMN_RESIZE_KEY, TABLE_CONTEXT_KEY } from './context'

interface TableColumnResizerProps {
  class?: string
  minWidth?: number
  maxWidth?: number
  ariaLabel?: string
}

const props = withDefaults(defineProps<TableColumnResizerProps>(), {
  minWidth: 60,
  maxWidth: Number.MAX_SAFE_INTEGER,
  ariaLabel: 'Resize column',
})

const context = inject(TABLE_CONTEXT_KEY, null)
const setColumnWidth = inject(TABLE_COLUMN_RESIZE_KEY, null)
const resizerClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.columnResizer()),
)

const resizerRef = ref<HTMLElement | null>(null)
const column = computed(() => resizerRef.value?.closest<HTMLTableCellElement>('[data-slot="table-column"]'))
const pixels = (value?: string) => value?.endsWith('px') ? Number.parseFloat(value) : undefined
const minWidth = computed(() => Math.max(props.minWidth, pixels(column.value?.style.minWidth) ?? 0))
const width = ref(props.minWidth)
// table.css turns the resizer into an accent bar while it is being dragged.
const isResizing = ref(false)

let teardown: (() => void) | undefined
onBeforeUnmount(() => teardown?.())
onMounted(() => {
  width.value = Math.max(minWidth.value, pixels(column.value?.style.width) ?? column.value?.offsetWidth ?? 0)
})

function resize(requested: number) {
  const target = column.value
  const table = target?.closest('table')
  const row = target?.parentElement
  if (!target || !table || !row) return
  const next = Math.max(minWidth.value, Math.min(props.maxWidth, requested))
  const cells = Array.from(row.querySelectorAll<HTMLTableCellElement>('[data-slot="table-column"]'))
  const widths = cells.map((cell) => cell === target ? next : pixels(cell.style.width) ?? cell.offsetWidth)
  // Lock the other columns while a single one changes, rather than redistributing the delta.
  cells.forEach((cell, index) => { cell.style.width = `${widths[index]}px` })
  table.style.tableLayout = 'fixed'
  table.style.width = `${widths.reduce((sum, value) => sum + value, 0)}px`
  width.value = next
  setColumnWidth?.(next)
}

/** Drags the parent column's width, clamped to minWidth. */
const handlePointerDown = (event: PointerEvent) => {
  const target = column.value
  if (!target || event.button !== 0) return

  event.preventDefault()
  const startX = event.clientX
  const startWidth = width.value
  const direction = getComputedStyle(target).direction === 'rtl' ? -1 : 1
  isResizing.value = true

  const onMove = (moveEvent: PointerEvent) => {
    resize(startWidth + direction * (moveEvent.clientX - startX))
  }

  const onUp = () => {
    isResizing.value = false
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerup', onUp)
    document.removeEventListener('pointercancel', onUp)
    teardown = undefined
  }

  teardown = onUp
  document.addEventListener('pointermove', onMove)
  document.addEventListener('pointerup', onUp)
  document.addEventListener('pointercancel', onUp)
}
</script>

<template>
  <span
    ref="resizerRef"
    :class="resizerClass"
    :data-resizing="dataAttr(isResizing)"
    data-slot="table-column-resizer"
    @click.stop
    @pointerdown="handlePointerDown"
  >
    <input
      :aria-label="props.ariaLabel"
      :min="minWidth"
      :max="props.maxWidth"
      :value="width"
      class="sr-only"
      type="range"
      @input="resize(($event.currentTarget as HTMLInputElement).valueAsNumber)"
    />
  </span>
</template>
