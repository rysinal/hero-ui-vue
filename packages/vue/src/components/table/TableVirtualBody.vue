<script setup lang="ts" generic="T extends { id: TableKey }">
import { computed, inject } from 'vue'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { composeTwClasses } from '../../utils'
import { TABLE_CONTEXT_KEY, TABLE_SCROLL_CONTEXT_KEY, type TableKey } from './context'
import TableRow from './TableRow.vue'

const props = withDefaults(defineProps<{
  class?: string
  columnCount: number
  headerHeight?: number
  items: readonly T[]
  overscan?: number
  rowHeight?: number
}>(), { headerHeight: 42, overscan: 3, rowHeight: 42 })
const context = inject(TABLE_CONTEXT_KEY, null)
const scroll = inject(TABLE_SCROLL_CONTEXT_KEY, null)
const virtualizer = useVirtualizer(computed(() => ({
  count: props.items.length,
  estimateSize: () => props.rowHeight,
  getItemKey: (index: number) => props.items[index]?.id ?? index,
  getScrollElement: () => scroll?.value ?? null,
  overscan: props.overscan,
  paddingStart: props.headerHeight,
  enabled: Boolean(scroll?.value),
})))

const visible = computed(() => virtualizer.value.getVirtualItems())
const before = computed(() => Math.max(0, (visible.value[0]?.start ?? props.headerHeight) - props.headerHeight))
const after = computed(() => Math.max(0, props.items.length * props.rowHeight + props.headerHeight - (visible.value.at(-1)?.end ?? props.headerHeight)))
</script>

<template>
  <tbody :class="composeTwClasses(props.class, context?.slots.value.body())" data-slot="table-body" data-virtualized="true">
    <tr v-if="before > 0" :style="{ height: `${before}px` }" aria-hidden="true">
      <td :colspan="props.columnCount" />
    </tr>
    <template v-for="row in visible" :key="row.key">
      <TableRow
        v-if="props.items[row.index]"
        :aria-rowindex="row.index + 2"
        :id="props.items[row.index]!.id"
        :style="{ height: `${props.rowHeight}px` }"
      >
        <slot :item="props.items[row.index]!" :index="row.index" />
      </TableRow>
    </template>
    <tr v-if="after > 0" :style="{ height: `${after}px` }" aria-hidden="true">
      <td :colspan="props.columnCount" />
    </tr>
  </tbody>
</template>
