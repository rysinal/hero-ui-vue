import { toCalendar, toCalendarDateTime, type DateValue } from '@internationalized/date'
import { getDisplayCalendar } from '../../utils/calendar'
import type { DateSegmentType } from './context'

const withClock = (value: DateValue) => 'hour' in value ? value : toCalendarDateTime(value)

export function editDateInLocale(date: DateValue, locale: string, edit: (displayDate: DateValue) => DateValue) {
  return toCalendar(edit(toCalendar(date, getDisplayCalendar(locale))), date.calendar)
}

export function setDateSegment(value: DateValue, type: DateSegmentType, part: number, hourCycle: 12 | 24) {
  if (type === 'year' || type === 'month' || type === 'day') return value.set({ [type]: part })
  if (type === 'literal') return value

  const clock = withClock(value)
  if (type === 'dayPeriod') return clock.set({ hour: clock.hour % 12 + part * 12 })
  if (type === 'hour' && hourCycle === 12) {
    return clock.set({ hour: part % 12 + (clock.hour >= 12 ? 12 : 0) })
  }
  return clock.set({ [type]: part })
}

export function adjustDateSegment(value: DateValue, type: DateSegmentType, delta: number) {
  if (type === 'year') return value.add({ years: delta })
  if (type === 'month') return value.add({ months: delta })
  if (type === 'day') return value.add({ days: delta })
  if (type === 'literal') return value

  const clock = withClock(value)
  if (type === 'hour') return clock.add({ hours: delta })
  if (type === 'minute') return clock.add({ minutes: delta })
  if (type === 'second') return clock.add({ seconds: delta })
  return delta === 0 ? clock : clock.set({ hour: (clock.hour + 12) % 24 })
}

// 日历只选择日期；已有时间或时区不能在回填时丢掉。
export function replaceCalendarDate(value: DateValue | null, selected: DateValue): DateValue {
  if (!value || !('hour' in value)) return selected
  const { era, year, month, day } = toCalendar(selected, value.calendar)
  return value.set({ era, year, month, day })
}
