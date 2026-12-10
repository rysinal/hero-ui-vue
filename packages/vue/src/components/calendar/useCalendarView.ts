import { computed, shallowRef, watch, type ComputedRef } from 'vue'
import { startOfMonth, startOfWeek, toCalendar, toCalendarDate, type CalendarDate, type DateValue } from '@internationalized/date'
import type { CalendarView, DayOfWeek } from './context'

export type CalendarVisibleDuration = { days?: number; weeks?: number; months?: number }
export type CalendarSelectionAlignment = 'start' | 'center' | 'end'

export interface CalendarViewProps {
  visibleDuration?: CalendarVisibleDuration
  visibleMonths: number
  weeksInMonth?: number
  selectionAlignment?: CalendarSelectionAlignment
  pageBehavior?: 'visible' | 'single'
  locale: string
  firstDayOfWeek?: DayOfWeek
  minValue?: DateValue
  maxValue?: DateValue
}

export function clampCalendarDate(date: CalendarDate, min?: DateValue, max?: DateValue) {
  if (min && date.compare(min) < 0) return toCalendar(toCalendarDate(min), date.calendar)
  if (max && date.compare(max) > 0) return toCalendar(toCalendarDate(max), date.calendar)
  return date
}

// Match the visible range independently of the roving focus. Moving inside the
// current page must not shift its dates or change the page header.
export function useCalendarView(
  props: CalendarViewProps,
  focusedDate: ComputedRef<CalendarDate>,
  setFocusedDate: (date: CalendarDate) => void,
) {
  const kind = computed<CalendarView['kind']>(() => props.visibleDuration?.days != null ? 'days' : props.visibleDuration?.weeks != null ? 'weeks' : 'months')
  const count = computed(() => Math.max(1, Math.trunc(props.visibleDuration?.[kind.value] ?? props.visibleMonths)))
  const usesPageStart = computed(() => Boolean(props.visibleDuration) || count.value > 1)
  const align = (date: CalendarDate, amount = count.value) => {
    if (kind.value === 'months') return startOfMonth(date)
    if (kind.value === 'weeks' || amount > 7) return startOfWeek(date, props.locale, props.firstDayOfWeek)
    return date
  }
  const add = (date: CalendarDate, amount: number) => date.add({ [kind.value]: amount })
  const constrainStart = (date: CalendarDate) => {
    const min = props.minValue && align(toCalendar(toCalendarDate(props.minValue), date.calendar))
    const max = props.maxValue && add(align(toCalendar(toCalendarDate(props.maxValue), date.calendar)), 1 - count.value)
    if (min && date.compare(min) < 0) return min
    if (max && date.compare(max) > 0 && (!min || max.compare(min) >= 0)) return max
    return date
  }
  const initialStart = () => {
    if (!props.visibleDuration) return startOfMonth(focusedDate.value)
    const offset = props.selectionAlignment === 'start' ? 0
      : props.selectionAlignment === 'end' ? count.value - 1 : Math.floor((count.value - 1) / 2)
    return constrainStart(add(align(focusedDate.value), -offset))
  }
  const pageStart = shallowRef(initialStart())
  const start = computed(() => usesPageStart.value ? pageStart.value : startOfMonth(focusedDate.value))
  const end = computed(() => add(start.value, count.value).subtract({ days: 1 }))

  watch([kind, count, () => props.locale, () => props.firstDayOfWeek], () => { pageStart.value = initialStart() }, { flush: 'sync' })
  watch(focusedDate, (date) => {
    if (!usesPageStart.value) return
    if (date.compare(start.value) < 0) pageStart.value = constrainStart(add(align(date), 1 - count.value))
    else if (date.compare(end.value) > 0) pageStart.value = constrainStart(align(date))
  }, { flush: 'sync' })

  const canGoPrevious = computed(() => !props.minValue || start.value.compare(props.minValue) > 0)
  const canGoNext = computed(() => !props.maxValue || end.value.compare(props.maxValue) < 0)
  const goToPage = (direction: 1 | -1) => {
    if (!(direction === 1 ? canGoNext.value : canGoPrevious.value)) return
    if (!usesPageStart.value) {
      setFocusedDate(clampCalendarDate(add(start.value, direction), props.minValue, props.maxValue))
      return
    }
    const amount = !props.visibleDuration || props.pageBehavior === 'single' ? 1 : count.value
    pageStart.value = constrainStart(align(add(start.value, amount * direction), amount))
    setFocusedDate(clampCalendarDate(add(focusedDate.value, amount * direction), props.minValue, props.maxValue))
  }

  const visibleMonths = computed(() => Array.from({ length: kind.value === 'months' ? count.value : 1 }, (_, index) =>
    startOfMonth(start.value.add({ months: index })),
  ))
  return {
    canGoNext,
    canGoPrevious,
    goToNextMonth: () => goToPage(1),
    goToPreviousMonth: () => goToPage(-1),
    view: computed(() => ({ kind: kind.value, count: count.value, start: start.value, end: end.value, weeksInMonth: props.weeksInMonth })),
    visibleMonths,
  }
}
