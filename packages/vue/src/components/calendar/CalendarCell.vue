<script setup lang="ts">
import { computed, inject, nextTick } from 'vue'
import { getLocalTimeZone, isSameDay, isSameMonth, today, type CalendarDate } from '@internationalized/date'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { CALENDAR_CONTEXT_KEY, CALENDAR_GRID_CONTEXT_KEY, calendarSlotName } from './context'

interface CalendarCellProps {
  class?: string
  date: CalendarDate
}

const props = defineProps<CalendarCellProps>()
const context = inject(CALENDAR_CONTEXT_KEY, null)
const grid = inject(CALENDAR_GRID_CONTEXT_KEY, null)

const isOutsideMonth = computed(() =>
  context?.view.value.kind === 'months' && grid?.month.value ? !isSameMonth(props.date, grid.month.value) : false,
)
const isOutsideView = computed(() => {
  const view = context?.view.value
  return Boolean(view && (props.date.compare(view.start) < 0 || props.date.compare(view.end) > 0))
})
const isUnavailable = computed(() => context?.isDateUnavailable(props.date) ?? false)
const isOutOfRange = computed(() => context?.isDateOutOfRange(props.date) ?? false)
const isDisabled = computed(
  () => (context?.isDisabled.value ?? false) || isOutOfRange.value || isUnavailable.value || isOutsideView.value,
)
const isSelected = computed(() => !isDisabled.value && (context?.isSelected(props.date) ?? false))
const isToday = computed(() => isSameDay(props.date, today(getLocalTimeZone())))

// Range highlighting only exists when a RangeCalendar supplies it.
const isInRange = computed(() => context?.isInRange?.(props.date) ?? false)
const isRangeStart = computed(() => context?.isRangeStart?.(props.date) ?? false)
const isRangeEnd = computed(() => context?.isRangeEnd?.(props.date) ?? false)

const { interactionAttrs, interactionHandlers } = useInteractionStates(() => isDisabled.value)

const cellClass = computed(() => composeTwClasses(props.class, context?.slots.value.cell()))
const slotName = computed(() => calendarSlotName(context, 'cell'))

/**
 * RangeCalendar nests an inner span in every cell and range-calendar.css hangs
 * the circle, focus ring, today marker and hover states off it. A plain
 * Calendar has no such layer, so this only appears when the calendar offers the
 * slot, exactly as React splits the two cells.
 */
const cellButtonClass = computed(() => {
  const slots = context?.slots.value as { cellButton?: () => string } | undefined
  return slots?.cellButton?.()
})
const cellButtonSlotName = computed(() => calendarSlotName(context, 'cell-button'))

/** Shared so both branches of the template hand out the same scope. */
const slotProps = computed(() => ({
  date: props.date,
  formattedDate: props.date.day,
  isDisabled: isDisabled.value,
  isSelected: isSelected.value,
  isToday: isToday.value,
  isUnavailable: isUnavailable.value,
}))

const choose = () => {
  if (isDisabled.value) return
  context?.select(props.date)
}

/** Roving tabindex: only the focused date is a tab stop within the grid. */
const isFocused = computed(() =>
  !isOutsideMonth.value && context?.focusedDate.value ? isSameDay(props.date, context.focusedDate.value) : false,
)

const fullDateLabel = computed(() =>
  new Intl.DateTimeFormat(context?.locale.value ?? 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(props.date.toDate('UTC')),
)

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    choose()
    return
  }

  const navigationKeys = [
    'ArrowRight',
    'ArrowLeft',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
    'PageUp',
    'PageDown',
  ]
  if (navigationKeys.includes(event.key)) {
    event.preventDefault()
    const calendar = (event.currentTarget as HTMLElement).closest('[data-slot="calendar"], [data-slot="range-calendar"]')
    context?.moveFocusedDate(event.key, props.date, event.shiftKey)
    nextTick(() => calendar?.querySelector<HTMLElement>('[role="gridcell"][tabindex="0"]')?.focus())
  }
}
</script>

<template>
  <td
    :aria-disabled="dataAttr(isDisabled)"
    :aria-label="fullDateLabel"
    :aria-selected="isSelected"
    :class="cellClass"
    :data-date="props.date.toString()"
    :data-disabled="dataAttr(isDisabled)"
    :data-outside-month="dataAttr(isOutsideMonth)"
    :data-outside-visible-range="dataAttr(isOutsideView)"
    :data-selection-end="dataAttr(isRangeEnd)"
    :data-selection-start="dataAttr(isRangeStart)"
    :data-selected="dataAttr(isSelected || (isInRange && !isDisabled))"
    :data-today="dataAttr(isToday)"
    :data-unavailable="dataAttr(isUnavailable)"
    :tabindex="isDisabled || !isFocused ? -1 : 0"
    :data-slot="slotName"
    role="gridcell"
    v-bind="interactionAttrs"
    @click="choose"
    @keydown="handleKeydown"
    @pointerenter="!isDisabled && context?.highlight?.(props.date)"
    v-on="interactionHandlers"
  >
    <!-- Range cells carry an inner span the CSS styles; plain cells do not. -->
    <span
      v-if="cellButtonClass"
      :class="cellButtonClass"
      :data-disabled="dataAttr(isDisabled)"
      :data-selected="dataAttr(isRangeStart || isRangeEnd)"
      :data-slot="cellButtonSlotName"
    >
      <slot v-bind="slotProps">{{ props.date.day }}</slot>
    </span>
    <slot v-else v-bind="slotProps">{{ props.date.day }}</slot>
  </td>
</template>
