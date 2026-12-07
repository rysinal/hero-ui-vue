import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import BasicDateField from './__fixtures__/BasicDateField.vue'
import DateTimeField from './__fixtures__/DateTimeField.vue'

enableAutoUnmount(afterEach)

const segmentFor = (wrapper: ReturnType<typeof mount>, type: string) =>
  wrapper.get(`[data-slot="date-input-group-segment"][data-type="${type}"]`)

describe('DateField', () => {
  it('renders one segment per part plus the separators', async () => {
    const wrapper = mount(BasicDateField, { attachTo: document.body })
    await nextTick()

    expect(wrapper.html()).not.toMatch(/<datefield\.[a-z]+/i)
    expect(segmentFor(wrapper, 'month').text()).toBe('09')
    expect(segmentFor(wrapper, 'day').text()).toBe('05')
    expect(segmentFor(wrapper, 'year').text()).toBe('2026')
    expect(wrapper.findAll('[data-type="literal"]').length).toBeGreaterThan(0)
  })

  it('steps a segment with the arrow keys', async () => {
    const wrapper = mount(BasicDateField, { attachTo: document.body })
    await nextTick()

    await segmentFor(wrapper, 'day').trigger('keydown', { key: 'ArrowUp' })
    expect(segmentFor(wrapper, 'day').text()).toBe('06')

    await segmentFor(wrapper, 'day').trigger('keydown', { key: 'ArrowDown' })
    await segmentFor(wrapper, 'day').trigger('keydown', { key: 'ArrowDown' })
    expect(segmentFor(wrapper, 'day').text()).toBe('04')
  })

  it('accepts typed digits, building the number up', async () => {
    const wrapper = mount(BasicDateField, { attachTo: document.body })
    await nextTick()

    // "1" then "2" reads as December rather than replacing with 2.
    await segmentFor(wrapper, 'month').trigger('keydown', { key: '1' })
    expect(segmentFor(wrapper, 'month').text()).toBe('01')

    await segmentFor(wrapper, 'month').trigger('keydown', { key: '2' })
    expect(segmentFor(wrapper, 'month').text()).toBe('12')
  })

  it('clamps a typed value to the segment range', async () => {
    const wrapper = mount(BasicDateField, { attachTo: document.body })
    await nextTick()

    await segmentFor(wrapper, 'month').trigger('keydown', { key: '9' })
    // 9 cannot take another digit without exceeding 12, so entry restarts.
    await segmentFor(wrapper, 'month').trigger('keydown', { key: '9' })
    expect(segmentFor(wrapper, 'month').text()).toBe('09')
  })

  it('exposes each segment to assistive tech', async () => {
    const wrapper = mount(BasicDateField, { attachTo: document.body })
    await nextTick()

    const day = segmentFor(wrapper, 'day')
    expect(day.attributes('role')).toBe('spinbutton')
    expect(day.attributes('aria-valuemin')).toBe('1')
    expect(day.attributes('aria-valuemax')).toBe('31')
    // A separator is not a control.
    expect(wrapper.get('[data-type="literal"]').attributes('role')).toBeUndefined()
  })

  it('names the segmented group with its visible label', () => {
    const wrapper = mount(BasicDateField)
    const label = wrapper.get('[data-slot="label"]')
    const group = wrapper.get('[data-slot="date-input-group"]')

    expect(label.element.tagName).toBe('SPAN')
    expect(label.attributes('id')).toBeTruthy()
    expect(group.attributes('role')).toBe('group')
    expect(group.attributes('aria-labelledby')).toBe(label.attributes('id'))
  })

  // The reference instant is built with Date.UTC, so the formatter has to read
  // it back in UTC. Reading it in the local zone shifted the hour and, past a
  // large enough offset, reported the wrong half of the day.
  it('shows the morning hour and day period at time granularity', async () => {
    const wrapper = mount(DateTimeField, { attachTo: document.body })
    await nextTick()

    expect(segmentFor(wrapper, 'hour').text()).toBe('08')
    expect(segmentFor(wrapper, 'minute').text()).toBe('45')
    expect(segmentFor(wrapper, 'dayPeriod').text()).toBe('AM')
  })

  it('retains the time while stepping the date and the hour', async () => {
    const wrapper = mount(DateTimeField, { attachTo: document.body })
    await segmentFor(wrapper, 'hour').trigger('keydown', { key: 'ArrowUp' })
    expect(segmentFor(wrapper, 'hour').text()).toBe('09')
    expect(segmentFor(wrapper, 'minute').text()).toBe('45')

    await segmentFor(wrapper, 'day').trigger('keydown', { key: 'ArrowUp' })
    expect(segmentFor(wrapper, 'day').text()).toBe('06')
    expect(segmentFor(wrapper, 'hour').text()).toBe('09')
    expect(segmentFor(wrapper, 'minute').text()).toBe('45')
    await segmentFor(wrapper, 'dayPeriod').trigger('keydown', { key: 'p' })
    expect(segmentFor(wrapper, 'dayPeriod').text()).toBe('PM')
  })

  it('shows a 24-hour clock without a day period', async () => {
    const wrapper = mount(DateTimeField, {
      attachTo: document.body,
      props: { hourCycle: 24 },
    })
    await nextTick()

    expect(segmentFor(wrapper, 'hour').text()).toBe('08')
    expect(wrapper.find('[data-type="dayPeriod"]').exists()).toBe(false)
  })

  // The value keeps a 0-23 hour, so an afternoon time used to read "20 PM".
  it('folds an afternoon hour onto the 12-hour clock', async () => {
    const wrapper = mount(DateTimeField, { attachTo: document.body, props: { hour: 20 } })
    await nextTick()

    expect(segmentFor(wrapper, 'hour').text()).toBe('08')
    expect(segmentFor(wrapper, 'dayPeriod').text()).toBe('PM')
    // 24-hour mode still shows the stored hour.
    const full = mount(DateTimeField, {
      attachTo: document.body,
      props: { hour: 20, hourCycle: 24 },
    })
    await nextTick()
    expect(segmentFor(full, 'hour').text()).toBe('20')
  })

  it('shows midnight as 12 on the 12-hour clock', async () => {
    const wrapper = mount(DateTimeField, { attachTo: document.body, props: { hour: 0 } })
    await nextTick()

    expect(segmentFor(wrapper, 'hour').text()).toBe('12')
    expect(segmentFor(wrapper, 'dayPeriod').text()).toBe('AM')
  })
})
