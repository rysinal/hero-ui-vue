<script setup lang="ts" generic="T extends VirtualRow">
import { computed, inject, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { defaultRangeExtractor, useVirtualizer } from '@tanstack/vue-virtual'
import type { CollectionKey, RegisteredItem } from '../../composables/useCollectionNavigation'
import ListBoxItem from './ListBoxItem.vue'
import { LIST_BOX_CONTEXT_KEY } from './context'
import type { VirtualRow } from './virtualRow'

const props = withDefaults(defineProps<{ items: readonly T[], rowHeight?: number, overscan?: number }>(), {
  rowHeight: 36,
  overscan: 4,
})
const root = useTemplateRef<HTMLElement>('spacer')
const viewport = shallowRef<HTMLElement | null>(null)
const context = inject(LIST_BOX_CONTEXT_KEY, null)
const indexes = computed(() => new Map(props.items.map((item, index) => [item.id, index])))
const collection = computed(() => new Map<CollectionKey, Omit<RegisteredItem, 'el'>>(
  props.items.map((item) => [item.id, {
    isDisabled: () => Boolean(item.isDisabled || context?.isDisabled.value || context?.disabledKeySet.value.has(item.id)),
    textValue: () => item.textValue ?? String(item.id),
  }]),
))

const virtualizer = useVirtualizer(computed(() => {
  const active = context?.navigation.activeKey.value
  const pinned = active == null ? undefined : indexes.value.get(active)
  return {
    count: props.items.length,
    estimateSize: () => props.rowHeight,
    getScrollElement: () => viewport.value,
    getItemKey: (index: number) => props.items[index]!.id,
    overscan: props.overscan,
    rangeExtractor: (range: Parameters<typeof defaultRangeExtractor>[0]) => {
      const rows = defaultRangeExtractor(range)
      if (pinned !== undefined && !rows.includes(pinned)) rows.push(pinned)
      return rows.sort((a, b) => a - b)
    },
  }
}))

onMounted(() => {
  viewport.value = root.value?.closest<HTMLElement>('[data-slot="list-box"]') ?? null
  context?.navigation.setVirtualCollection({
    items: () => collection.value,
    reveal: (key) => {
      const index = indexes.value.get(key)
      if (index !== undefined) virtualizer.value.scrollToIndex(index, { align: 'auto' })
    },
  })
})

watch(() => props.items, () => virtualizer.value.scrollToOffset(0))
onBeforeUnmount(() => context?.navigation.setVirtualCollection())
</script>

<template>
  <div ref="spacer" role="presentation" :style="{ position: 'relative', flexShrink: 0, height: `${virtualizer.getTotalSize()}px` }">
    <ListBoxItem
      v-for="row in virtualizer.getVirtualItems()"
      :id="items[row.index]!.id"
      :key="items[row.index]!.id"
      :aria-posinset="row.index + 1"
      :aria-setsize="items.length"
      :is-disabled="items[row.index]!.isDisabled"
      :text-value="items[row.index]!.textValue"
      :style="{ position: 'absolute', insetInline: '0', top: `${row.start}px`, height: `${row.size}px` }"
    >
      <slot :item="items[row.index]!" />
    </ListBoxItem>
  </div>
</template>
