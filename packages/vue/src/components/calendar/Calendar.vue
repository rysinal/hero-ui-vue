<script setup lang="ts" generic="Mode extends CalendarSelectionMode = 'single'">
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
import { calendarVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, getGregorianYearOffset } from '../../utils'
import { getDisplayCalendar } from '../../utils/calendar'
import { YEAR_PICKER_CONTEXT_KEY } from '../calendar-year-picker/context'
import { createCalendarKeyboard } from './calendarKeyboard'
import { CALENDAR_CONTEXT_KEY, DATE_SELECTION_HOST_KEY, type CalendarProps, type CalendarSelectionMode, type CalendarSelectionValue } from './context'
import { clampCalendarDate, useCalendarView } from './useCalendarView'

const props = withDefaults(defineProps<CalendarProps<Mode>>(), {
  defaultFocusedValue: undefined,
  defaultYearPickerOpen: false,
  firstDayOfWeek: undefined,
  focusedValue: undefined,
  isDateUnavailable: undefined,
  isDisabled: false,
  isReadOnly: false,
  isYearPickerOpen: undefined,
  locale: 'en-US',
  maxValue: undefined,
  minValue: undefined,
  modelValue: undefined,
  visibleMonths: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: NonNullable<CalendarSelectionValue<Mode>>]
  'update:focusedValue': [value: DateValue]
  'update:isYearPickerOpen': [value: boolean]
  change: [value: NonNullable<CalendarSelectionValue<Mode>>]
  focusChange: [value: DateValue]
  yearPickerOpenChange: [value: boolean]
}>()

const displayCalendar = computed(() => getDisplayCalendar(props.locale))
const clampDate = (date: DateValue) =>
  clampCalendarDate(toCalendar(toCalendarDate(date), displayCalendar.value), props.minValue, props.maxValue)

const internalValue = shallowRef<CalendarSelectionValue<Mode> | null>(props.defaultValue ?? null)
// A host such as DatePicker owns the value and merely borrows this calendar to
// present it; without one the calendar keeps its own.
const host = inject(DATE_SELECTION_HOST_KEY, null)
const value = computed<DateValue | readonly DateValue[] | null>(() => {
  if (host) return host.value.value
  if (props.modelValue !== undefined) return props.modelValue
  return props.value === undefined ? internalValue.value : props.value
})
const selectedDates = computed<readonly DateValue[]>(() => {
  const selected = value.value
  return selected == null ? [] : 'calendar' in selected ? [selected] : selected
})
const isMultiSelectable = computed(() => props.selectionMode === 'multiple')
const defaultCalendar = new GregorianCalendar()

const initialFocus =
  props.defaultFocusedValue ?? selectedDates.value[0] ?? today(getLocalTimeZone())
const internalFocused = shallowRef<CalendarDate>(clampDate(initialFocus))
const focusedDate = computed(() =>
  clampDate(props.focusedValue ?? internalFocused.value),
)

const slots = computed(() => calendarVariants())

const isDateOutOfRange = (date: DateValue) => {
  if (props.minValue && date.compare(props.minValue) < 0) return true
  if (props.maxValue && date.compare(props.maxValue) > 0) return true
  return false
}

const isDateUnavailable = (date: DateValue) => props.isDateUnavailable?.(date) ?? false

const setFocusedDate = (date: CalendarDate) => {
  if (props.focusedValue === undefined) internalFocused.value = date
  emit('update:focusedValue', date)
  emit('focusChange', date)
}

const select = (date: CalendarDate) => {
  if (props.isDisabled || props.isReadOnly) return
  if (isDateOutOfRange(date) || isDateUnavailable(date)) return

  const existing = selectedDates.value
  const selected = toCalendar(date, existing[0]?.calendar ?? defaultCalendar)
  if (host) {
    host.select(selected)
    setFocusedDate(date)
    return
  }

  const index = existing.findIndex((value) => isSameDay(value, date))
  const next = (isMultiSelectable.value
    ? index === -1 ? [...existing, selected] : existing.filter((_, item) => item !== index)
    : selected) as NonNullable<CalendarSelectionValue<Mode>>
  if (props.modelValue === undefined && props.value === undefined) internalValue.value = next
  emit('update:modelValue', next)
  emit('change', next)
  setFocusedDate(date)
}

const isSelectableDay = (date: CalendarDate) =>
  !props.isDisabled && !isDateOutOfRange(date) && !isDateUnavailable(date)

const viewContext = useCalendarView(props, focusedDate, setFocusedDate)
const { view, visibleMonths } = viewContext
const calendarClass = computed(() => composeTwClasses(props.class, slots.value.base()))

// APG date-grid keys; visible months roll over automatically with focus.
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

provide(CALENDAR_CONTEXT_KEY, {
  ...viewContext,
  firstDayOfWeek: computed(() => props.firstDayOfWeek),
  focusedDate,
  isDateOutOfRange,
  isDateUnavailable,
  isDisabled: computed(() => props.isDisabled),
  isMultiSelectable,
  isReadOnly: computed(() => props.isReadOnly),
  isSelected: (date: DateValue) => selectedDates.value.some((selected) => isSameDay(date, selected)),
  locale: computed(() => props.locale),
  moveFocusedDate,
  select,
  setFocusedDate,
  slots,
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
  calendarGridSlot: 'calendar-grid',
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
    :class="[calendarClass, { 'calendar--day-view': view.kind === 'days', 'calendar--week-view': view.kind === 'weeks' }]"
    :data-disabled="dataAttr(props.isDisabled)"
    data-slot="calendar"
    role="group"
  >
    <slot :focused-date="focusedDate" :value="value as CalendarSelectionValue<Mode>" :visible-months="visibleMonths" :visible-range="view" />
  </div>
</template>
