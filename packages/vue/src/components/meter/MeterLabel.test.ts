import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Meter from './Meter.vue'
import ProgressBar from '../progress-bar/ProgressBar.vue'

describe('Meter/ProgressBar label wiring', () => {
  it('points aria-labelledby at the label for Meter', () => {
    const wrapper = mount(Meter, { props: { value: 40, label: 'Storage' } })
    const labelledBy = wrapper.attributes('aria-labelledby')
    expect(labelledBy).toBeTruthy()
    expect(wrapper.find(`#${labelledBy}`).text()).toBe('Storage')
    wrapper.unmount()
  })

  it('points aria-labelledby at the label for ProgressBar', () => {
    const wrapper = mount(ProgressBar, { props: { value: 60, label: 'Uploading' } })
    const labelledBy = wrapper.attributes('aria-labelledby')
    expect(labelledBy).toBeTruthy()
    expect(wrapper.find(`#${labelledBy}`).text()).toBe('Uploading')
    wrapper.unmount()
  })

  it('omits the association when there is no label', () => {
    const wrapper = mount(ProgressBar, { props: { value: 60 } })
    expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
    wrapper.unmount()
  })

  it.each([Meter, ProgressBar])('formats a bounded percentage from the fill ratio', (component) => {
    const wrapper = mount(component, {
      props: { value: 750, minValue: 500, maxValue: 1000, formatOptions: { style: 'percent' } },
    })
    const percent = new Intl.NumberFormat(undefined, { style: 'percent' }).format(0.5)
    expect(wrapper.attributes('aria-valuetext')).toBe(percent)
    expect(wrapper.text()).toBe(percent)
    wrapper.unmount()
  })
})
