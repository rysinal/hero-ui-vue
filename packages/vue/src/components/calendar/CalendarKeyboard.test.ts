import { CalendarDate } from '@internationalized/date'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import BasicCalendar from './__fixtures__/BasicCalendar.vue'

enableAutoUnmount(afterEach)

const flush = async () => {
  await nextTick()
  await nextTick()
}

const key = (keyName: string, shiftKey = false) =>
  new KeyboardEvent('keydown', { key: keyName, shiftKey, bubbles: true, cancelable: true })

/** The in-month cell for a given September day. */
const cellFor = (wrapper: ReturnType<typeof mount>, day: number) => {
  const cells = wrapper.findAll('[data-slot="calendar-cell"]').filter(
    (c) => c.attributes('data-outside-month') !== 'true' && c.text().trim() === String(day),
  )
  return cells[0]
}

const tabbabledDay = (wrapper: ReturnType<typeof mount>) => {
  const active = wrapper
    .findAll('[data-slot="calendar-cell"]')
    .filter((c) => (c.element as HTMLElement).tabIndex === 0)
  return active.map((c) => c.text().trim())
}

describe('Calendar grid keyboard navigation', () => {
  it('exposes the grid/gridcell roles and a full date label', async () => {
    const wrapper = mount(BasicCalendar, { attachTo: document.body })
    await flush()
    expect(wrapper.find('[role="grid"]').exists()).toBe(true)
    expect(wrapper.findAll('[role="gridcell"]').length % 7).toBe(0)
    expect(cellFor(wrapper, 15)?.attributes('aria-label')).toBe('September 15, 2026')
  })

  it('moves the roving spotlight with ArrowRight one day at a time', async () => {
    const wrapper = mount(BasicCalendar, { attachTo: document.body })
    await flush()

    cellFor(wrapper, 10)!.element.dispatchEvent(key('ArrowRight'))
    await flush()
    expect(tabbabledDay(wrapper)).toEqual(['11'])

    cellFor(wrapper, 11)!.element.dispatchEvent(key('ArrowRight'))
    await flush()
    expect(tabbabledDay(wrapper)).toEqual(['12'])
  })

  it('moves a week with ArrowDown', async () => {
    const wrapper = mount(BasicCalendar, { attachTo: document.body })
    await flush()

    cellFor(wrapper, 10)!.element.dispatchEvent(key('ArrowDown'))
    await flush()
    expect(tabbabledDay(wrapper)).toEqual(['17'])
  })

  it('changes month with PageDown and year with Shift+PageDown', async () => {
    const wrapper = mount(BasicCalendar, { attachTo: document.body })
    await flush()

    cellFor(wrapper, 15)!.element.dispatchEvent(key('PageDown'))
    await flush()
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('October 2026')

    cellFor(wrapper, 15)!.element.dispatchEvent(key('PageDown', true))
    await flush()
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('October 2027')
  })

  it('keeps a single roving tab stop', async () => {
    const wrapper = mount(BasicCalendar, {
      attachTo: document.body,
      props: { 'default-focused-value': new CalendarDate(2026, 9, 15), minValue: undefined },
    })
    await flush()
    expect(tabbabledDay(wrapper)).toEqual(['15'])
  })

  it('selects the focused date on Enter', async () => {
    const wrapper = mount(BasicCalendar, { attachTo: document.body })
    await flush()

    expect(cellFor(wrapper, 12)?.attributes('data-selected')).not.toBe('true')
    cellFor(wrapper, 12)!.element.dispatchEvent(key('Enter'))
    await flush()
    expect(cellFor(wrapper, 12)?.attributes('data-selected')).toBe('true')
  })
})
