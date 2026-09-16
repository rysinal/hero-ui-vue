import { startOfWeek, type CalendarDate } from '@internationalized/date'
import type { DayOfWeek } from './context'

export interface CalendarKeyboardDeps {
  locale: string
  firstDayOfWeek?: DayOfWeek
  isSelectable: (date: CalendarDate) => boolean
  isOutOfRange: (date: CalendarDate) => boolean
  setFocusedDate: (date: CalendarDate) => void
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
    switch (key) {
      case 'ArrowRight':
        stepUntilSelectable(from, 1)
        break
      case 'ArrowLeft':
        stepUntilSelectable(from, -1)
        break
      case 'ArrowDown':
        stepUntilSelectable(from, 7)
        break
      case 'ArrowUp':
        stepUntilSelectable(from, -7)
        break
      case 'Home':
        setFocusedDate(startOfWeek(from, locale, firstDayOfWeek))
        break
      case 'End':
        setFocusedDate(startOfWeek(from, locale, firstDayOfWeek).add({ days: 6 }))
        break
      case 'PageDown':
        setFocusedDate(from.add({ months: shiftKey ? 12 : 1 }))
        break
      case 'PageUp':
        setFocusedDate(from.subtract({ months: shiftKey ? 12 : 1 }))
        break
      default:
    }
  }
}
