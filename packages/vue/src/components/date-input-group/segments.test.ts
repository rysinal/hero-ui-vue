import { CalendarDate, parseZonedDateTime } from '@internationalized/date'
import { describe, expect, it } from 'vitest'
import { buildSegments, buildTimeSegments } from './segments'

describe('buildSegments', () => {
  it('shows placeholders when there is no value', () => {
    const segments = buildSegments(null, 'en-US')
    const editable = segments.filter((segment) => segment.isEditable)

    expect(editable.map((segment) => segment.text)).toEqual(['mm', 'dd', 'yyyy'])
    expect(editable.every((segment) => segment.isPlaceholder)).toBe(true)
  })

  it('pads the parts of a real date', () => {
    const segments = buildSegments(new CalendarDate(2026, 9, 5), 'en-US')
    const editable = segments.filter((segment) => segment.isEditable)

    expect(editable.map((segment) => segment.text)).toEqual(['09', '05', '2026'])
    expect(editable.every((segment) => segment.isPlaceholder)).toBe(false)
  })

  it('follows the locale field order', () => {
    // en-US is month/day/year; en-GB is day/month/year.
    const us = buildSegments(new CalendarDate(2026, 9, 5), 'en-US')
      .filter((segment) => segment.isEditable)
      .map((segment) => segment.type)
    const gb = buildSegments(new CalendarDate(2026, 9, 5), 'en-GB')
      .filter((segment) => segment.isEditable)
      .map((segment) => segment.type)

    expect(us).toEqual(['month', 'day', 'year'])
    expect(gb).toEqual(['day', 'month', 'year'])
  })

  it('displays the same instant in the calendar selected by the locale', () => {
    const segments = buildSegments(new CalendarDate(2026, 12, 7), 'hi-IN-u-ca-indian')
    expect(segments.filter((segment) => segment.isEditable).map(({ type, value }) => [type, value])).toEqual([
      ['day', 16], ['month', 9], ['year', 1948],
    ])
  })

  it('keeps the separators between the parts', () => {
    const literals = buildSegments(new CalendarDate(2026, 9, 5), 'en-US').filter(
      (segment) => segment.type === 'literal',
    )

    expect(literals.length).toBeGreaterThan(0)
    expect(literals.every((segment) => !segment.isEditable)).toBe(true)
  })

  it('reports the range each part accepts', () => {
    const segments = buildSegments(new CalendarDate(2026, 9, 5), 'en-US')
    const month = segments.find((segment) => segment.type === 'month')!
    const day = segments.find((segment) => segment.type === 'day')!

    expect([month.minValue, month.maxValue]).toEqual([1, 12])
    expect([day.minValue, day.maxValue]).toEqual([1, 31])
  })

  it('adds time parts at finer granularity', () => {
    const types = buildSegments(new CalendarDate(2026, 9, 5), 'en-US', 'minute')
      .filter((segment) => segment.isEditable)
      .map((segment) => segment.type)

    expect(types).toContain('hour')
    expect(types).toContain('minute')
    expect(types).toContain('dayPeriod')
  })

  it('drops the day period in a 24 hour cycle', () => {
    const types = buildSegments(new CalendarDate(2026, 9, 5), 'en-US', 'minute', 24)
      .filter((segment) => segment.isEditable)
      .map((segment) => segment.type)

    expect(types).not.toContain('dayPeriod')
  })

  it('shows the zone only when requested and keeps it non-editable', () => {
    const value = parseZonedDateTime('2026-02-03T08:45[UTC]')
    const shown = buildSegments(value, 'en-US', 'minute')
    const hidden = buildSegments(value, 'en-US', 'minute', 12, { hideTimeZone: true })

    expect(shown.find((segment) => segment.text === 'UTC')?.isEditable).toBe(false)
    expect(hidden.some((segment) => segment.text === 'UTC')).toBe(false)
    expect(buildTimeSegments(value, 'en-US').some((segment) => segment.text === 'UTC')).toBe(true)
  })

  it('can omit leading zeros and shows only the requested clock precision', () => {
    const value = parseZonedDateTime('2026-02-03T08:45[UTC]')
    const segments = buildSegments(value, 'en-US', 'hour', 12, { shouldForceLeadingZeros: false })
    expect(segments.find((segment) => segment.type === 'hour')?.text).toBe('8')
    expect(segments.some((segment) => segment.type === 'minute')).toBe(false)
    expect(buildTimeSegments(value, 'en-US', 'hour').some((segment) => segment.type === 'minute')).toBe(false)
  })
})
