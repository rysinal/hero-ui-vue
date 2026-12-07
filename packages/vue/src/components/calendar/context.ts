import type { ComputedRef, InjectionKey } from 'vue'
import type { CalendarDate, DateValue } from '@internationalized/date'
import type { calendarVariants } from '@rysinal/heroui-vue-styles'
import type { CalendarSelectionAlignment, CalendarVisibleDuration } from './useCalendarView'

/**
 * Week start accepted by `startOfWeek`/`getWeeksInMonth`. Declared here because
 * `@internationalized/date` takes this union in its signatures but never
 * re-exports the name from its entry point.
 */
export type DayOfWeek = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'
export type CalendarSelectionMode = 'single' | 'multiple'
export type CalendarSelectionValue<M extends CalendarSelectionMode> = M extends 'multiple' ? readonly DateValue[] | null : DateValue | null

export interface CalendarProps<Mode extends CalendarSelectionMode = 'single'> {
  class?: string
  modelValue?: CalendarSelectionValue<Mode>
  value?: CalendarSelectionValue<Mode>
  defaultValue?: CalendarSelectionValue<Mode>
  selectionMode?: Mode
  selectionAlignment?: CalendarSelectionAlignment
  pageBehavior?: 'visible' | 'single'
  visibleDuration?: CalendarVisibleDuration
  weeksInMonth?: number
  focusedValue?: DateValue
  defaultFocusedValue?: DateValue
  minValue?: DateValue
  maxValue?: DateValue
  isDateUnavailable?: (date: DateValue) => boolean
  isDisabled?: boolean
  isReadOnly?: boolean
  visibleMonths?: number
  locale?: string
  firstDayOfWeek?: DayOfWeek
  isYearPickerOpen?: boolean
  defaultYearPickerOpen?: boolean
}

export interface CalendarView {
  kind: 'days' | 'weeks' | 'months'
  count: number
  start: CalendarDate
  end: CalendarDate
  weeksInMonth?: number
}

export interface CalendarContextValue {
  slots: ComputedRef<ReturnType<typeof calendarVariants>>
  /**
   * Prefix for every part's `data-slot`. RangeCalendar sets this to
   * "range-calendar" so the shared parts announce themselves the way React's
   * separate range components do, which is what the CSS selectors expect.
   */
  slotPrefix?: ComputedRef<'calendar' | 'range-calendar'>
  /** First day of each visible month. */
  visibleMonths: ComputedRef<CalendarDate[]>
  view: ComputedRef<CalendarView>
  isMultiSelectable: ComputedRef<boolean>
  focusedDate: ComputedRef<CalendarDate>
  setFocusedDate: (date: CalendarDate) => void
  isSelected: (date: DateValue) => boolean
  isDisabled: ComputedRef<boolean>
  isReadOnly: ComputedRef<boolean>
  isDateUnavailable: (date: DateValue) => boolean
  isDateOutOfRange: (date: DateValue) => boolean
  select: (date: CalendarDate) => void
  /**
   * APG date-grid keyboard movement from a cell: arrows step day/week and roll
   * across months, Home/End jump to week start/end, PageUp/Down change month
   * (Shift+Page changes year), skipping unavailable/out-of-range dates.
   */
  moveFocusedDate: (key: string, from: CalendarDate, shiftKey?: boolean) => void
  goToPreviousMonth: () => void
  goToNextMonth: () => void
  canGoPrevious: ComputedRef<boolean>
  canGoNext: ComputedRef<boolean>
  locale: ComputedRef<string>
  /** Overrides the locale's own week start, as React's firstDayOfWeek does. */
  firstDayOfWeek?: ComputedRef<DayOfWeek | undefined>
  /** Range highlighting, set by RangeCalendar. */
  isInRange?: (date: DateValue) => boolean
  isRangeStart?: (date: DateValue) => boolean
  isRangeEnd?: (date: DateValue) => boolean
  highlight?: (date: CalendarDate) => void
}

export interface CalendarGridContextValue {
  /** Which of the visible months this grid renders. */
  month: ComputedRef<CalendarDate>
  weekdays: ComputedRef<{ label: string; title: string }[]>
}

export const CALENDAR_CONTEXT_KEY: InjectionKey<CalendarContextValue> =
  Symbol('HeroUICalendarContext')

export const CALENDAR_GRID_CONTEXT_KEY: InjectionKey<CalendarGridContextValue> =
  Symbol('HeroUICalendarGridContext')

/**
 * Supplied by a component that owns the selected date and merely borrows a
 * Calendar to present it, which is how DatePicker composes one. When this is
 * present the Calendar defers to it instead of holding its own value, mirroring
 * React's DatePickerStateContext.
 */
export interface DateSelectionHostValue {
  value: ComputedRef<DateValue | null>
  select: (date: DateValue) => void
}

export const DATE_SELECTION_HOST_KEY: InjectionKey<DateSelectionHostValue> =
  Symbol('HeroUIDateSelectionHost')

/**
 * Resolves a part's `data-slot`, honouring the prefix its calendar set. Keeps
 * the shared parts in step with React, where the range variants carry their own
 * `range-calendar-*` names and the CSS selects on them.
 */
export function calendarSlotName(
  context: CalendarContextValue | null,
  part: string,
): string {
  const prefix = context?.slotPrefix?.value ?? 'calendar'
  return part ? `${prefix}-${part}` : prefix
}
