import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ControlledYearPickerCalendar from '../calendar/__fixtures__/ControlledYearPickerCalendar.vue'
import YearPickerCalendar from '../calendar/__fixtures__/YearPickerCalendar.vue'

enableAutoUnmount(afterEach)

describe('Calendar year picker', () => {
  it('names the focused month and year on the trigger', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    const trigger = wrapper.get('[data-slot="calendar-year-picker-trigger"]')
    expect(trigger.get('[data-slot="calendar-year-picker-trigger-heading"]').text()).toBe(
      'September 2026',
    )
    expect(trigger.attributes('aria-label')).toBe('September 2026, year selector')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('lists one cell per year inside min/max', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    const cells = wrapper.findAll('[data-slot="calendar-year-picker-year-cell"]')
    // 2024 through 2028 inclusive.
    expect(cells).toHaveLength(5)
    expect(cells.map((cell) => cell.attributes('data-year'))).toEqual([
      '2024',
      '2025',
      '2026',
      '2027',
      '2028',
    ])
  })

  it('marks the focused year as selected', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    const selected = wrapper.findAll('[data-slot="calendar-year-picker-year-cell"][data-selected="true"]')
    expect(selected).toHaveLength(1)
    expect(selected[0]!.attributes('data-year')).toBe('2026')
  })

  it('toggles open state on the trigger and the grid', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    const trigger = wrapper.get('[data-slot="calendar-year-picker-trigger"]')
    const grid = () => wrapper.get('[data-slot="calendar-year-picker-grid"]')

    expect(grid().attributes('data-open')).toBeUndefined()

    await trigger.trigger('click')
    // The CSS keys the crossfade off data-open, so both parts must carry it.
    expect(trigger.attributes('data-open')).toBe('true')
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(grid().attributes('data-open')).toBe('true')

    await trigger.trigger('click')
    expect(grid().attributes('data-open')).toBeUndefined()
  })

  it('removes the closed year grid from the a11y tree and tab order', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    const grid = () => wrapper.get('[data-slot="calendar-year-picker-grid"]')

    // The grid stays mounted for the crossfade, but when closed its ~200 year
    // buttons must not be reachable by the screen-reader virtual cursor.
    expect(grid().attributes('inert')).toBeDefined()
    expect(grid().attributes('aria-hidden')).toBe('true')

    await wrapper.get('[data-slot="calendar-year-picker-trigger"]').trigger('click')
    await nextTick()

    // Opening restores keyboard navigation: inert/aria-hidden must be gone.
    expect(grid().attributes('inert')).toBeUndefined()
    expect(grid().attributes('aria-hidden')).toBeUndefined()
  })

  it('jumps the calendar to the chosen year and closes', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    await wrapper.get('[data-slot="calendar-year-picker-trigger"]').trigger('click')

    const cell = wrapper.get('[data-slot="calendar-year-picker-year-cell"][data-year="2028"]')
    await cell.trigger('click')
    await nextTick()

    // The month is kept, only the year moves. This fixture mirrors the React
    // demo, which uses the year-picker trigger in place of Calendar.Heading.
    expect(
      wrapper.get('[data-slot="calendar-year-picker-trigger-heading"]').text(),
    ).toBe('September 2028')
    expect(
      wrapper.get('[data-slot="calendar-year-picker-grid"]').attributes('data-open'),
    ).toBeUndefined()
  })

  it('closes on Escape and returns focus to the trigger', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    const trigger = wrapper.get('[data-slot="calendar-year-picker-trigger"]')
    await trigger.trigger('click')
    expect(trigger.attributes('data-open')).toBe('true')

    const cell = wrapper.get<HTMLElement>('[data-slot="calendar-year-picker-year-cell"][data-year="2026"]')
    cell.element.focus()
    await cell.trigger('keydown', { key: 'Escape' })
    expect(trigger.attributes('data-open')).toBeUndefined()
    expect(document.activeElement).toBe(trigger.element)
  })

  it('moves the active year with the arrow keys', async () => {
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    await wrapper.get('[data-slot="calendar-year-picker-trigger"]').trigger('click')
    await nextTick()

    const grid = wrapper.get('[data-slot="calendar-year-picker-grid"]')
    const cell = (year: number) =>
      wrapper.get(`[data-slot="calendar-year-picker-year-cell"][data-year="${year}"]`)

    // Opening anchors the active year to the focused one, which is tabbable.
    expect(cell(2026).attributes('tabindex')).toBe('0')

    await grid.trigger('keydown', { key: 'ArrowRight' })
    expect(cell(2027).attributes('tabindex')).toBe('0')
    expect(cell(2026).attributes('tabindex')).toBe('-1')

    // Three columns, so ArrowDown steps by three and clamps at the end.
    await grid.trigger('keydown', { key: 'ArrowDown' })
    expect(cell(2028).attributes('tabindex')).toBe('0')

    await grid.trigger('keydown', { key: 'Home' })
    expect(cell(2024).attributes('tabindex')).toBe('0')

    await grid.trigger('keydown', { key: 'End' })
    expect(cell(2028).attributes('tabindex')).toBe('0')
  })

  // React exposes isYearPickerOpen / onYearPickerOpenChange, so an app can drive
  // the panel itself. Without the prop the panel could only ever open from its
  // own trigger.
  it('honours a controlled open state', async () => {
    const wrapper = mount(ControlledYearPickerCalendar, {
      attachTo: document.body,
      props: { isYearPickerOpen: true },
    })
    await nextTick()

    const grid = () => wrapper.get('[data-slot="calendar-year-picker-grid"]')
    expect(grid().attributes('data-open')).toBe('true')

    // The trigger must not override the prop while it is controlled.
    await wrapper.get('[data-slot="calendar-year-picker-trigger"]').trigger('click')
    expect(grid().attributes('data-open')).toBe('true')

    await wrapper.setProps({ isYearPickerOpen: false })
    expect(grid().attributes('data-open')).toBeUndefined()
  })

  it('still manages itself when the prop is absent', async () => {
    // YearPickerCalendar never binds isYearPickerOpen, so this covers the
    // uncontrolled path the controlled test above deliberately blocks.
    const wrapper = mount(YearPickerCalendar, { attachTo: document.body })
    await nextTick()

    await wrapper.get('[data-slot="calendar-year-picker-trigger"]').trigger('click')
    expect(wrapper.get('[data-slot="calendar-year-picker-grid"]').attributes('data-open')).toBe(
      'true',
    )
  })
})
