import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { Description } from '../description'
import { Label } from '../label'
import { Checkbox } from './index'
import DefaultCheckbox from './__fixtures__/DefaultCheckbox.vue'
import ComposedCheckbox from './__fixtures__/ComposedCheckbox.vue'

describe('Checkbox composition', () => {
  it('renders control, indicator and content by default', () => {
    const wrapper = mount(DefaultCheckbox)

    expect(wrapper.find('[data-slot="checkbox-control"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="checkbox-indicator"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="checkbox-content"]').text()).toBe('Accept terms')
  })

  it('supports explicit composition via the dot API', () => {
    const wrapper = mount(ComposedCheckbox)

    // Composed parts must render exactly once, not alongside the defaults.
    expect(wrapper.findAll('[data-slot="checkbox-control"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-slot="checkbox-indicator"]')).toHaveLength(1)
    expect(wrapper.find('[data-slot="checkbox-indicator"]').text()).toBe('X')
  })

  it('associates external and composed labels with one native form control', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(Checkbox, { id: 'marketing', name: 'marketing', value: 'email' }, () => [
          h(Checkbox.Content, () => [h(Checkbox.Control, () => h(Checkbox.Indicator))]),
          h(Description, { id: 'marketing-help' }, () => 'Weekly updates'),
        ]),
        h(Label, { for: 'marketing' }, () => 'Email updates'),
      ]),
    }, { attachTo: document.body })
    try {
      await nextTick()
      const input = wrapper.get<HTMLInputElement>('#marketing').element
      expect(wrapper.findAll('[data-slot="checkbox-control"]')).toHaveLength(1)
      expect(input.getAttribute('aria-describedby')).toBe('marketing-help')
      wrapper.get<HTMLElement>('#marketing-help').element.click()
      expect(input.checked).toBe(false)
      wrapper.get<HTMLLabelElement>('form > label').element.click()
      await nextTick()
      expect(input.checked).toBe(true)
      expect(new FormData(wrapper.element as HTMLFormElement).get('marketing')).toBe('email')
      wrapper.get<HTMLLabelElement>('[data-slot="checkbox-content"]').element.click()
      expect(input.checked).toBe(false)
    } finally {
      wrapper.unmount()
    }
  })

  it('does not change a read-only checkbox when its label is clicked', () => {
    const wrapper = mount(Checkbox, { props: { isReadOnly: true, defaultSelected: true }, slots: { default: 'Read only' }, attachTo: document.body })
    try {
      const input = wrapper.get<HTMLInputElement>('input').element
      wrapper.get<HTMLLabelElement>('label').element.click()
      expect(input.checked).toBe(true)
      expect(wrapper.emitted('change')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })
})
