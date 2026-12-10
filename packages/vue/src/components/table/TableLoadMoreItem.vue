<script setup lang="ts">
import { computed, inject, useTemplateRef, watchEffect } from 'vue'
import { composeTwClasses } from '../../utils'
import { TABLE_CONTEXT_KEY, TABLE_SCROLL_CONTEXT_KEY } from './context'

interface TableLoadMoreItemProps {
  class?: string
  colspan?: number
  isLoading?: boolean
  onLoadMore?: () => void
  scrollOffset?: number
}

const props = withDefaults(defineProps<TableLoadMoreItemProps>(), {
  colspan: undefined,
  isLoading: false,
  scrollOffset: 0,
})

const context = inject(TABLE_CONTEXT_KEY, null)
const scroll = inject(TABLE_SCROLL_CONTEXT_KEY, null)
const sentinel = useTemplateRef<HTMLTableRowElement>('sentinel')
const loadMoreClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.loadMore()),
)

watchEffect((cleanup) => {
  const row = sentinel.value
  const loadMore = props.onLoadMore
  if (!row || !loadMore || props.isLoading || typeof IntersectionObserver === 'undefined') return

  const observer = new IntersectionObserver((entries) => {
    if (props.isLoading || !entries.some((entry) => entry.isIntersecting)) return
    observer.disconnect()
    loadMore()
  }, { root: scroll?.value, rootMargin: `0px 0px ${props.scrollOffset}px 0px` })
  observer.observe(row)
  cleanup(() => observer.disconnect())
})
</script>

<template>
  <tr
    v-if="props.isLoading || props.onLoadMore"
    ref="sentinel"
    :aria-hidden="props.isLoading ? undefined : true"
    :class="loadMoreClass"
    :style="props.isLoading ? undefined : { height: '1px' }"
    data-slot="table-load-more"
  >
    <td :colspan="props.colspan" :style="props.isLoading ? undefined : { padding: 0 }">
      <slot v-if="props.isLoading" />
    </td>
  </tr>
</template>
