<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef, watch } from 'vue'
import { defaultRangeExtractor, useVirtualizer } from '@tanstack/vue-virtual'
import { Label, ListBox, ListBoxItem } from '@rysinal/heroui-vue'

const props = defineProps<{ items: { id: number, name: string }[] }>()
defineEmits<{ action: [key: string | number] }>()

const list = useTemplateRef<InstanceType<typeof ListBox>>('list')
const getScrollElement = () => list.value?.$el as HTMLElement | null
const focusIndex = shallowRef(-1)
const rowHeight = 36
const virtualizer = useVirtualizer(computed(() => {
  const pinnedIndex = focusIndex.value
  return {
    count: props.items.length,
    estimateSize: () => rowHeight,
    getScrollElement,
    getItemKey: (index: number) => props.items[index]!.id,
    paddingStart: 12,
    paddingEnd: 12,
    overscan: 5,
    // 滚动可能把焦点移出可视区，保留该行以免浏览器丢失焦点。
    rangeExtractor: (range: Parameters<typeof defaultRangeExtractor>[0]) => {
      const indexes = defaultRangeExtractor(range)
      if (pinnedIndex >= 0 && pinnedIndex < props.items.length && !indexes.includes(pinnedIndex)) {
        indexes.push(pinnedIndex)
        indexes.sort((a, b) => a - b)
      }
      return indexes
    },
  }
}))

watch(() => props.items, () => {
  focusIndex.value = -1
  virtualizer.value.scrollToOffset(0)
})

async function focusOption(index: number) {
  const target = Math.max(0, Math.min(index, props.items.length - 1))
  focusIndex.value = target
  virtualizer.value.scrollToIndex(target, { align: 'auto' })
  await nextTick()
  getScrollElement()?.querySelector<HTMLElement>(`[aria-posinset="${target + 1}"]`)?.focus({ preventScroll: true })
}

let typed = ''
let lastKeyTime = 0

function typeAhead(event: KeyboardEvent) {
  if (event.key.length !== 1 || event.key === ' ' || event.ctrlKey || event.altKey || event.metaKey) return
  event.preventDefault()
  const now = performance.now()
  typed = (now - lastKeyTime < 500 ? typed : '') + event.key.toLowerCase()
  lastKeyTime = now
  const next = focusIndex.value + 1
  const matches = ({ name }: { name: string }) => name.toLowerCase().startsWith(typed)
  const following = props.items.slice(next).findIndex(matches)
  return following < 0 ? props.items.findIndex(matches) : next + following
}

function navigate(event: KeyboardEvent) {
  const index = focusIndex.value
  const page = Math.max(1, Math.floor((getScrollElement()?.clientHeight ?? 0) / rowHeight))
  const next: Record<string, number> = {
    ArrowDown: index + 1,
    ArrowUp: index - 1,
    Home: 0,
    End: props.items.length - 1,
    PageDown: index + page,
    PageUp: index - page,
  }
  const jump = next[event.key] ?? typeAhead(event)
  if (jump === undefined || (jump === -1 && !(event.key in next))) return
  event.preventDefault()
  void focusOption(jump)
}
</script>

<template>
  <ListBox
    ref="list"
    aria-label="Occupations"
    :auto-focus="false"
    :tabindex="focusIndex < 0 ? 0 : -1"
    class="min-h-0 flex-1 overflow-y-auto! p-0!"
    selection-mode="single"
    @action="$emit('action', $event)"
    @focus.self="focusOption(Math.max(0, focusIndex))"
    @keydown.capture="navigate"
  >
    <div class="relative w-full shrink-0" role="presentation" :style="{ height: `${virtualizer.getTotalSize()}px` }">
      <ListBoxItem
        v-for="row in virtualizer.getVirtualItems()"
        :id="items[row.index]!.id"
        :key="row.key"
        :aria-posinset="row.index + 1"
        :aria-setsize="items.length"
        :tabindex="focusIndex === row.index ? 0 : -1"
        :text-value="items[row.index]!.name"
        class="absolute! inset-x-3 h-9"
        :style="{ top: `${row.start}px` }"
        @focus="focusIndex = row.index"
      >
        <Label>{{ items[row.index]!.name }}</Label>
      </ListBoxItem>
    </div>
  </ListBox>
</template>
