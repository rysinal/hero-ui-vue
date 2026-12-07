import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import WindowCalendar from './__fixtures__/WindowCalendar.vue'

enableAutoUnmount(afterEach)

const dates = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('[role="gridcell"]').map((cell) => cell.attributes('data-date'))

describe('Calendar view and selection', () => {
  it('keeps a fixed six-row month on both pages', async () => {
    const wrapper = mount(WindowCalendar, { props: { weeksInMonth: 6 } })
    expect(dates(wrapper)).toHaveLength(42)
    await wrapper.get('button[slot="next"]').trigger('click')
    expect(dates(wrapper)).toHaveLength(42)
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('January 2027')
  })

  it('shows consecutive days without changing the view when focus moves inside it', async () => {
    const wrapper = mount(WindowCalendar, { attachTo: document.body, props: { duration: { days: 5 } } })
    const initial = ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04']
    expect(dates(wrapper)).toEqual(initial)
    expect(wrapper.findAll('thead th')).toHaveLength(5)
    await wrapper.get('[data-date="2026-12-02"]').trigger('keydown', { key: 'ArrowRight' })
    expect(dates(wrapper)).toEqual(initial)
    expect(document.activeElement?.getAttribute('data-date')).toBe('2026-12-03')
    await wrapper.get('button[slot="next"]').trigger('click')
    expect(dates(wrapper)[0]).toBe('2026-12-05')
  })

  it('aligns and pages by the requested number of weeks', async () => {
    const wrapper = mount(WindowCalendar, { props: { duration: { weeks: 3 } } })
    expect(dates(wrapper)[0]).toBe('2026-11-23')
    expect(dates(wrapper)).toHaveLength(21)
    await wrapper.get('button[slot="next"]').trigger('click')
    expect(dates(wrapper)[0]).toBe('2026-12-14')
    await wrapper.setProps({ pageBehavior: 'single' })
    await wrapper.get('button[slot="next"]').trigger('click')
    expect(dates(wrapper)[0]).toBe('2026-12-21')
  })

  it('individually toggles dates by mouse and keyboard', async () => {
    const wrapper = mount(WindowCalendar)
    expect(wrapper.get('[role="grid"]').attributes('aria-multiselectable')).toBe('true')
    const two = wrapper.get('[data-date="2026-12-02"]')
    const four = wrapper.get('[data-date="2026-12-04"]')
    await two.trigger('click')
    await four.trigger('keydown', { key: ' ' })
    expect(wrapper.findAll('[aria-selected="true"]')).toHaveLength(2)
    await two.trigger('click')
    expect(two.attributes('aria-selected')).toBe('false')
    expect(four.attributes('aria-selected')).toBe('true')
  })
})
