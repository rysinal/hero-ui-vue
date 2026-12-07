<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import {
  getWeeksInMonth,
  getLocalTimeZone,
  startOfMonth,
  startOfWeek,
  today,
  type CalendarDate,
} from '@internationalized/date'
import { composeTwClasses } from '../../utils'
import { CALENDAR_CONTEXT_KEY, CALENDAR_GRID_CONTEXT_KEY, calendarSlotName } from './context'

interface CalendarGridProps {
  class?: string
  /** Which visible month to render, when several are shown. */
  offset?: number
  weekdayStyle?: 'narrow' | 'short' | 'long'
}

const props = withDefaults(defineProps<CalendarGridProps>(), {
  offset: 0,
  weekdayStyle: 'short',
})

const context = inject(CALENDAR_CONTEXT_KEY, null)

const month = computed<CalendarDate>(() => {
  const months = context?.visibleMonths.value ?? []
  return months[props.offset] ?? months[0] ?? startOfMonth(today(getLocalTimeZone()))
})

const gridClass = computed(() => composeTwClasses(props.class, context?.slots.value.grid()))
const slotName = computed(() => calendarSlotName(context, 'grid'))
const view = computed(() => context?.view.value)
const locale = computed(() => context?.locale.value ?? 'en-US')
const firstDayOfWeek = computed(() => context?.firstDayOfWeek?.value)
const firstDay = computed(() => view.value?.kind === 'days' && view.value.count < 7
  ? view.value.start
  : startOfWeek(view.value?.kind === 'months' ? month.value : view.value?.start ?? month.value, locale.value, firstDayOfWeek.value),
)
const columnCount = computed(() => view.value?.kind === 'days' ? Math.min(7, view.value.count) : 7)

/** Whole weeks covering the month, so the grid is always rectangular. */
const weeks = computed(() => {
  const first = firstDay.value
  const current = view.value
  if (current?.kind === 'days') {
    const count = Math.ceil((current.end.compare(first) + 1) / 7)
    return Array.from({ length: count }, (_, row) =>
      Array.from({ length: columnCount.value }, (_, column) => first.add({ days: row * 7 + column }))
        .filter((date) => date.compare(current.end) <= 0),
    )
  }
  const count = current?.kind === 'weeks' ? current.count
    : current?.weeksInMonth ?? getWeeksInMonth(month.value, locale.value, firstDayOfWeek.value)
  return Array.from({ length: count }, (_, row) => Array.from({ length: 7 }, (_, column) => first.add({ days: row * 7 + column })))
})

const weekdays = computed(() => {
  const short = new Intl.DateTimeFormat(locale.value, { weekday: props.weekdayStyle, timeZone: 'UTC' })
  const long = new Intl.DateTimeFormat(locale.value, { weekday: 'long', timeZone: 'UTC' })
  return Array.from({ length: columnCount.value }, (_, index) => {
    const date = firstDay.value.add({ days: index }).toDate('UTC')
    return { label: short.format(date), title: long.format(date) }
  })
})

provide(CALENDAR_GRID_CONTEXT_KEY, { month, weekdays })
</script>

<template>
  <table
    :aria-multiselectable="context?.isMultiSelectable.value || undefined"
    :aria-readonly="context?.isReadOnly.value || undefined"
    :class="gridClass"
    :data-slot="slotName"
    role="grid"
  >
    <slot :month="month" :weekdays="weekdays.map((day) => day.label)" :weeks="weeks" />
  </table>
</template>
