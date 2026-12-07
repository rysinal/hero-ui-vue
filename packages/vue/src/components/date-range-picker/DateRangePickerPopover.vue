<script setup lang="ts">
import { computed, inject, nextTick, ref, useAttrs } from 'vue'
import { PopoverContent, PopoverPortal } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import type { PopoverAlign, PopoverPlacement } from '../popover/context'
import { DATE_RANGE_PICKER_CONTEXT_KEY } from './context'

defineOptions({
  inheritAttrs: false,
})

export interface DateRangePickerPopoverProps {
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

const props = withDefaults(defineProps<DateRangePickerPopoverProps>(), {
  align: 'center',
  alignOffset: 0,
  avoidCollisions: true,
  collisionPadding: 0,
  offset: undefined,
  placement: 'bottom',
  portalContainer: null,
  sideOffset: undefined,
})

const picker = inject(DATE_RANGE_PICKER_CONTEXT_KEY, null)
const attrs = useAttrs()

const popoverClass = computed(() => composeTwClasses(props.class, picker?.slots.value.popover()))
const portalTarget = computed(() => props.portalContainer ?? 'body')
const finalSideOffset = computed(() => props.sideOffset ?? props.offset ?? 8)

const contentRef = ref<{ $el: HTMLElement } | null>(null)

/**
 * Focus the calendar's roving day cell (selected/today) instead of radix's
 * default first tabbable, which is the previous-month button. Same rule as the
 * single DatePicker popover.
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
      data-slot="date-range-picker-popover"
      @open-auto-focus.prevent="focusCalendar"
    >
      <slot :close="() => picker?.setOpen(false)" />
    </PopoverContent>
  </PopoverPortal>
</template>
