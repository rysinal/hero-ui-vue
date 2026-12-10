import { CalendarDate, CalendarDateTime, parseZonedDateTime } from '@internationalized/date'
import { expect, it } from 'vitest'
import { adjustDateSegment, editDateInLocale, replaceCalendarDate, setDateSegment } from './date-edits'

it('steps the clock without dropping its calendar date or minutes', () => {
  const date = new CalendarDateTime(2026, 2, 3, 8, 45)
  expect(adjustDateSegment(date, 'hour', 1).toString()).toBe('2026-02-03T09:45:00')
  expect(adjustDateSegment(date, 'day', 1).toString()).toBe('2026-02-04T08:45:00')
})

it('preserves the half of the day when typing on a 12-hour clock', () => {
  const date = new CalendarDateTime(2026, 2, 3, 20, 45)
  expect(setDateSegment(date, 'hour', 7, 12).toString()).toBe('2026-02-03T19:45:00')
  expect(setDateSegment(date, 'dayPeriod', 0, 12).toString()).toBe('2026-02-03T08:45:00')
})

it('keeps local clock time and the time zone when picking another date', () => {
  const date = parseZonedDateTime('2026-02-03T08:45+08:00[Asia/Singapore]')
  const next = replaceCalendarDate(date, new CalendarDate(2026, 2, 5))
  expect(next.toString()).toBe('2026-02-05T08:45:00+08:00[Asia/Singapore]')
})

it('edits the displayed Indian month while keeping the original value calendar', () => {
  const date = new CalendarDate(2026, 12, 7)
  const next = editDateInLocale(date, 'hi-IN-u-ca-indian', (display) => adjustDateSegment(display, 'month', 1))
  expect(next.calendar.identifier).toBe('gregory')
  expect(next.toString()).toBe('2027-01-06')
})
