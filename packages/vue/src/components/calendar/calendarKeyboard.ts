import { startOfWeek, type CalendarDate } from '@internationalized/date'
import type { ComputedRef } from 'vue'
import type { CalendarView, DayOfWeek } from './context'

export interface CalendarKeyboardDeps {
  locale: () => string
  firstDayOfWeek: () => DayOfWeek | undefined
  isSelectable: (date: CalendarDate) => boolean
  isOutOfRange: (date: CalendarDate) => boolean
  setFocusedDate: (date: CalendarDate) => void
  view: ComputedRef<CalendarView>
  nextPage: () => void
  previousPage: () => void
}

/**
 * APG date-grid keyboard movement shared by Calendar and RangeCalendar.
 * Arrow keys step a day or a week, Home/End jump to the week's ends and
 * PageUp/PageDown change month (Shift = year), rolling the visible month over
 * automatically because focusedDate drives it. Runs of unavailable days are
 * skipped one step at a time, bounded so a fully blocked range can't hang.
 */
export function createCalendarKeyboard({
  locale,
  firstDayOfWeek,
  isSelectable,
  isOutOfRange,
  setFocusedDate,
  view,
  nextPage,
  previousPage,
}: CalendarKeyboardDeps) {
  const stepUntilSelectable = (start: CalendarDate, deltaDays: number) => {
    let current = start
    for (let attempt = 0; attempt < 60; attempt += 1) {
      current = current.add({ days: deltaDays })
      if (isOutOfRange(current)) return
      if (isSelectable(current)) {
        setFocusedDate(current)
        return
      }
    }
  }

  return (key: string, from: CalendarDate, shiftKey = false) => {
    const current = view.value
    const dayView = current.kind === 'days'
    const weekView = current.kind === 'weeks'
    switch (key) {
      case 'ArrowRight':
        stepUntilSelectable(from, 1)
        break
      case 'ArrowLeft':
        stepUntilSelectable(from, -1)
        break
      case 'ArrowDown':
        if (dayView) nextPage()
        else stepUntilSelectable(from, 7)
        break
      case 'ArrowUp':
        if (dayView) previousPage()
        else stepUntilSelectable(from, -7)
        break
      case 'Home':
        setFocusedDate(dayView ? current.start : startOfWeek(from, locale(), firstDayOfWeek()))
        break
      case 'End':
        setFocusedDate(dayView ? current.end : startOfWeek(from, locale(), firstDayOfWeek()).add({ days: 6 }))
        break
      case 'PageDown':
        if (dayView) nextPage()
        else if (weekView && !shiftKey) setFocusedDate(from.add({ weeks: 1 }))
        else setFocusedDate(from.add({ months: shiftKey && !weekView ? 12 : 1 }))
        break
      case 'PageUp':
        if (dayView) previousPage()
        else if (weekView && !shiftKey) setFocusedDate(from.subtract({ weeks: 1 }))
        else setFocusedDate(from.subtract({ months: shiftKey && !weekView ? 12 : 1 }))
        break
      default:
    }
  }
}
