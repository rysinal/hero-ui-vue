<script setup lang="ts">
import { computed, inject, provide, useTemplateRef } from 'vue'
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from '@lucide/vue'
import { composeTwClasses } from '../../utils'
import { TABS_CONTEXT_KEY } from './context'
import { TAB_LIST_CONTAINER_KEY } from './tab-context'
import { ScrollShadow } from '../scroll-shadow'

interface TabListContainerProps {
  class?: string
}

const props = defineProps<TabListContainerProps>()
const tabsContext = inject(TABS_CONTEXT_KEY, null)

provide(TAB_LIST_CONTAINER_KEY, true)

const containerClass = computed(() =>
  composeTwClasses(props.class, tabsContext?.slots.tabListContainer()),
)

const orientation = computed(() => tabsContext?.orientation.value ?? 'horizontal')
const vertical = computed(() => orientation.value === 'vertical')
const scroller = useTemplateRef<{ $el: HTMLElement }>('scroller')

function scrollTabs(direction: 1 | -1) {
  const el = scroller.value?.$el
  if (!el) return
  const rtl = !vertical.value && getComputedStyle(el).direction === 'rtl'
  const size = vertical.value ? el.clientHeight : el.clientWidth
  const scrollSize = vertical.value ? el.scrollHeight : el.scrollWidth
  const max = Math.max(0, scrollSize - size)
  const current = vertical.value ? el.scrollTop : Math.abs(el.scrollLeft)
  const next = Math.max(0, Math.min(max, current + direction * size * 0.8))
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  el.scrollTo({ [vertical.value ? 'top' : 'left']: rtl ? -next : next, behavior })
}
</script>

<template>
  <div :class="containerClass" data-slot="tabs-list-container">
    <ScrollShadow ref="scroller" :class="tabsContext?.slots.scroller()" :orientation="orientation" :size="64" hide-scroll-bar>
      <slot />
    </ScrollShadow>
    <button :aria-label="vertical ? 'Scroll tabs up' : 'Scroll tabs left'" :class="tabsContext?.slots.scrollPrev()" tabindex="-1" type="button" @click="scrollTabs(-1)">
      <ChevronUp v-if="vertical" :size="16" aria-hidden="true" />
      <ChevronLeft v-else :size="16" aria-hidden="true" />
    </button>
    <button :aria-label="vertical ? 'Scroll tabs down' : 'Scroll tabs right'" :class="tabsContext?.slots.scrollNext()" tabindex="-1" type="button" @click="scrollTabs(1)">
      <ChevronDown v-if="vertical" :size="16" aria-hidden="true" />
      <ChevronRight v-else :size="16" aria-hidden="true" />
    </button>
  </div>
</template>
