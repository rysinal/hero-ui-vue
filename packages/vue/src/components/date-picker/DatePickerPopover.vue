<script setup lang="ts">
import { computed, inject, nextTick, ref, useAttrs } from 'vue'
import { PopoverContent, PopoverPortal } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import type { PopoverAlign, PopoverPlacement } from '../popover/context'
import { DATE_PICKER_CONTEXT_KEY } from './context'

defineOptions({
  inheritAttrs: false,
})

export interface DatePickerPopoverProps {
  align?: PopoverAlign
  alignOffset?: number
  avoidCollisions?: boolean
  class?: string
  collisionPadding?: number
  offset?: number
  placement?: PopoverPlacement
  portalContainer?: HTMLElement | string | null
  sideOffset?: number
}

const props = withDefaults(defineProps<DatePickerPopoverProps>(), {
  align: 'center',
  alignOffset: 0,
  avoidCollisions: true,
  collisionPadding: 0,
  offset: undefined,
  placement: 'bottom',
  portalContainer: null,
  sideOffset: undefined,
})

const picker = inject(DATE_PICKER_CONTEXT_KEY, null)
const attrs = useAttrs()

const popoverClass = computed(() => composeTwClasses(props.class, picker?.slots.value.popover()))
const portalTarget = computed(() => props.portalContainer ?? 'body')
const finalSideOffset = computed(() => props.sideOffset ?? props.offset ?? 8)

const contentRef = ref<{ $el: HTMLElement } | null>(null)

/**
 * React focuses the selected day (or today) when the calendar opens. Radix
 * would otherwise focus the first tabbable element, which is the previous-month
 * button. The day grid is a single roving tab stop, so the focused date is the
 * only cell with tabindex=0 — prefer it, falling back to the grid itself.
 */
const focusCalendar = () => {
  nextTick(() => {
    const root = contentRef.value?.$el
    if (!(root instanceof HTMLElement)) return
    const target =
      root.querySelector<HTMLElement>('[data-slot$="calendar-cell"][tabindex="0"]') ??
      root.querySelector<HTMLElement>('[role="grid"]')
    target?.focus({ preventScroll: true })
  })
}
</script>

<template>
  <PopoverPortal :to="portalTarget">
    <PopoverContent
      ref="contentRef"
      v-bind="attrs"
      :align="align"
      :align-offset="alignOffset"
      :avoid-collisions="avoidCollisions"
      :class="popoverClass"
      :collision-padding="collisionPadding"
      :data-entering="dataAttr(picker?.isOpen.value)"
      :data-placement="placement"
      :side="placement"
      :side-offset="finalSideOffset"
      data-slot="date-picker-popover"
      @open-auto-focus.prevent="focusCalendar"
    >
      <slot :close="() => picker?.setOpen(false)" />
    </PopoverContent>
  </PopoverPortal>
</template>
