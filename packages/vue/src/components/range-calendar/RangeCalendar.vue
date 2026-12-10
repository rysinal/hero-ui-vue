<script setup lang="ts">
import { computed, inject, provide, ref, shallowRef } from 'vue'
import {
  CalendarDate,
  getLocalTimeZone,
  GregorianCalendar,
  isSameDay,
  today,
  toCalendar,
  toCalendarDate,
  type DateValue,
} from '@internationalized/date'
import { rangeCalendarVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, getGregorianYearOffset } from '../../utils'
import { getDisplayCalendar } from '../../utils/calendar'
import { YEAR_PICKER_CONTEXT_KEY } from '../calendar-year-picker/context'
import { createCalendarKeyboard } from '../calendar/calendarKeyboard'
import { CALENDAR_CONTEXT_KEY, type DayOfWeek } from '../calendar/context'
import { clampCalendarDate, useCalendarView, type CalendarSelectionAlignment, type CalendarVisibleDuration } from '../calendar/useCalendarView'
import { RANGE_SELECTION_HOST_KEY } from './context'

export interface DateRange {
  start: DateValue
  end: DateValue
}

interface RangeCalendarProps {
  class?: string
  /** Selected range. Supports `v-model`. */
  modelValue?: DateRange | null
  value?: DateRange | null
  defaultValue?: DateRange | null
  focusedValue?: DateValue
  defaultFocusedValue?: DateValue
  minValue?: DateValue
  maxValue?: DateValue
  isDateUnavailable?: (date: DateValue, anchorDate: CalendarDate | null) => boolean
  isDisabled?: boolean
  isReadOnly?: boolean
  isInvalid?: boolean
  /** Lets a range span days that are themselves unavailable. */
  allowsNonContiguousRanges?: boolean
  visibleMonths?: number
  visibleDuration?: CalendarVisibleDuration
  weeksInMonth?: number
  selectionAlignment?: CalendarSelectionAlignment
  pageBehavior?: 'visible' | 'single'
  locale?: string
  /** Starts each week on this day instead of the one the locale implies. */
  firstDayOfWeek?: DayOfWeek
  /** Year-picker visibility. Supports `v-model:is-year-picker-open`. */
  isYearPickerOpen?: boolean
  defaultYearPickerOpen?: boolean
}

const props = withDefaults(defineProps<RangeCalendarProps>(), {
  allowsNonContiguousRanges: false,
  defaultFocusedValue: undefined,
  defaultValue: null,
  defaultYearPickerOpen: false,
  firstDayOfWeek: undefined,
  focusedValue: undefined,
  isDateUnavailable: undefined,
  isDisabled: false,
  isInvalid: false,
  isReadOnly: false,
  isYearPickerOpen: undefined,
  locale: 'en-US',
  maxValue: undefined,
  minValue: undefined,
  modelValue: undefined,
  visibleMonths: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: DateRange]
  'update:focusedValue': [value: DateValue]
  'update:isYearPickerOpen': [value: boolean]
  change: [value: DateRange]
  yearPickerOpenChange: [value: boolean]
}>()

const displayCalendar = computed(() => getDisplayCalendar(props.locale))
const clampDate = (date: DateValue) =>
  clampCalendarDate(toCalendar(toCalendarDate(date), displayCalendar.value), props.minValue, props.maxValue)

const internalValue = shallowRef<DateRange | null>(props.defaultValue)
// A host such as DateRangePicker owns the range and merely borrows this
// calendar to present it; without one the calendar keeps its own.
const host = inject(RANGE_SELECTION_HOST_KEY, null)
const value = computed(() => {
  if (host) return host.value.value
  if (props.modelValue !== undefined) return props.modelValue
  return props.value === undefined ? internalValue.value : props.value
})
const defaultCalendar = new GregorianCalendar()

/** The first click of a new range, before the second click completes it. */
const anchor = shallowRef<CalendarDate | null>(null)
const hoveredEnd = shallowRef<CalendarDate | null>(null)

const initialFocus =
  props.defaultFocusedValue ?? value.value?.start ?? today(getLocalTimeZone())
const internalFocused = shallowRef<CalendarDate>(clampDate(initialFocus))
const focusedDate = computed(() =>
  clampDate(props.focusedValue ?? internalFocused.value),
)

const slots = computed(() => rangeCalendarVariants())

const isDateOutOfRange = (date: DateValue) => {
  if (props.minValue && date.compare(props.minValue) < 0) return true
  if (props.maxValue && date.compare(props.maxValue) > 0) return true
  return false
}

const isDateUnavailable = (date: DateValue) => props.isDateUnavailable?.(date, anchor.value) ?? false

const setFocusedDate = (date: CalendarDate) => {
  hoveredEnd.value = null
  if (props.focusedValue === undefined) internalFocused.value = date
  emit('update:focusedValue', date)
}

const isSelectableDay = (date: CalendarDate) =>
  !props.isDisabled && !isDateOutOfRange(date) && !isDateUnavailable(date)

const viewContext = useCalendarView(props, focusedDate, setFocusedDate)
const { view, visibleMonths } = viewContext
const calendarClass = computed(() => composeTwClasses(props.class, slots.value.base()))

// APG date-grid keys, shared with Calendar.
const moveFocusedDate = createCalendarKeyboard({
  locale: () => props.locale,
  firstDayOfWeek: () => props.firstDayOfWeek,
  isSelectable: isSelectableDay,
  isOutOfRange: isDateOutOfRange,
  setFocusedDate,
  view,
  nextPage: viewContext.goToNextMonth,
  previousPage: viewContext.goToPreviousMonth,
})

const commit = (range: DateRange) => {
  const next = {
    start: toCalendar(range.start, value.value?.start.calendar ?? defaultCalendar),
    end: toCalendar(range.end, value.value?.end.calendar ?? defaultCalendar),
  }
  if (host) {
    host.select(next)
    return
  }
  if (props.modelValue === undefined && props.value === undefined) internalValue.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

/** Refuses a range that steps over an unavailable day, unless allowed. */
const spanIsSelectable = (start: DateValue, end: DateValue) => {
  if (props.allowsNonContiguousRanges || !props.isDateUnavailable) return true

  let cursor = toCalendarDate(start)
  const last = toCalendarDate(end)
  while (cursor.compare(last) <= 0) {
    if (isDateUnavailable(cursor)) return false
    cursor = cursor.add({ days: 1 })
  }
  return true
}

const select = (date: CalendarDate) => {
  if (props.isDisabled || props.isReadOnly) return
  if (isDateOutOfRange(date) || isDateUnavailable(date)) return

  // First click anchors the range; the second completes it.
  if (!anchor.value) {
    anchor.value = date
    setFocusedDate(date)
    return
  }

  const [start, end] = anchor.value.compare(date) <= 0 ? [anchor.value, date] : [date, anchor.value]
  const canSelect = spanIsSelectable(start, end)
  anchor.value = null
  hoveredEnd.value = null

  if (!canSelect) return

  commit({ end, start })
  setFocusedDate(date)
}

const highlightedRange = computed(() => {
  const start = anchor.value
  if (!start) return value.value
  const end = hoveredEnd.value ?? focusedDate.value
  const [from, to] = start.compare(end) <= 0 ? [start, end] : [end, start]
  return spanIsSelectable(from, to) ? { start: from, end: to } : { start, end: start }
})

const inRange = (date: DateValue) => {
  const range = highlightedRange.value
  if (!range) return false
  return !isDateUnavailable(date) && date.compare(range.start) >= 0 && date.compare(range.end) <= 0
}

// Reuse Calendar's context so every Calendar part works unchanged.
provide(CALENDAR_CONTEXT_KEY, {
  ...viewContext,
  firstDayOfWeek: computed(() => props.firstDayOfWeek),
  focusedDate,
  highlight: (date) => { if (anchor.value && isSelectableDay(date)) hoveredEnd.value = date },
  isDateOutOfRange,
  isDateUnavailable,
  isDisabled: computed(() => props.isDisabled),
  isMultiSelectable: computed(() => false),
  isInRange: inRange,
  isRangeEnd: (date) => (highlightedRange.value ? isSameDay(date, highlightedRange.value.end) : false),
  isRangeStart: (date) => (highlightedRange.value ? isSameDay(date, highlightedRange.value.start) : false),
  isReadOnly: computed(() => props.isReadOnly),
  isSelected: inRange,
  locale: computed(() => props.locale),
  moveFocusedDate,
  select,
  setFocusedDate,
  slotPrefix: computed(() => 'range-calendar' as const),
  slots: computed(() => slots.value as never),
})

// Year picker. The parts are optional, so this is provided unconditionally and
// simply goes unused when the caller does not render them.
const calendarRef = ref<HTMLElement | null>(null)
const internalYearPickerOpen = ref(props.defaultYearPickerOpen)
const isYearPickerOpen = computed(() =>
  props.isYearPickerOpen === undefined ? internalYearPickerOpen.value : props.isYearPickerOpen,
)

const setYearPickerOpen = (open: boolean) => {
  if (props.isYearPickerOpen === undefined) internalYearPickerOpen.value = open
  emit('update:isYearPickerOpen', open)
  emit('yearPickerOpenChange', open)
}

/** React defaults the selectable years to 1900-2099, offset per calendar system. */
const yearOffset = computed(() => getGregorianYearOffset(focusedDate.value.calendar.identifier))
const yearPickerMin = computed<DateValue>(
  () => (props.minValue ? clampDate(props.minValue) : new CalendarDate(displayCalendar.value, 1900 + yearOffset.value, 1, 1)),
)
const yearPickerMax = computed<DateValue>(
  () => (props.maxValue ? clampDate(props.maxValue) : new CalendarDate(displayCalendar.value, 2099 + yearOffset.value, 12, 31)),
)

provide(YEAR_PICKER_CONTEXT_KEY, {
  calendarGridSlot: 'range-calendar-grid',
  calendarRef,
  isOpen: isYearPickerOpen,
  maxValue: yearPickerMax,
  minValue: yearPickerMin,
  setIsOpen: setYearPickerOpen,
})
</script>

<template>
  <div
    ref="calendarRef"
    :class="[calendarClass, { 'range-calendar--day-view': view.kind === 'days', 'range-calendar--week-view': view.kind === 'weeks' }]"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-invalid="dataAttr(props.isInvalid)"
    data-slot="range-calendar"
    role="group"
  >
    <slot :focused-date="focusedDate" :value="value" :visible-months="visibleMonths" :visible-range="view" />
  </div>
</template>
