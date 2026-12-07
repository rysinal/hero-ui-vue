import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { Description } from '../description'
import { Label } from '../label'
import { RadioGroup } from '../radio-group'
import ComposedRadio from './__fixtures__/ComposedRadio.vue'
import { Radio } from './index'

describe('Radio composition', () => {
  it('supports explicit composition via the dot API', () => {
    const wrapper = mount(ComposedRadio)

    expect(wrapper.findAll('[data-slot="radio-control"]')).toHaveLength(1)
    expect(wrapper.find('[data-slot="radio-indicator"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="radio-content"]').text()).toBe('Option A')
  })

  it('focuses the first radio on failed validation and submits the selected label', async () => {
    const wrapper = mount({
      render: () => h('form', [h(RadioGroup, { isRequired: true, name: 'plan' }, () => [
        h(Label, () => 'Choose a plan'),
        h(Radio, { value: 'basic' }, () => ['Basic', h(Description, () => 'Monthly')]),
        h(Radio, { value: 'pro' }, () => 'Pro'),
      ])]),
    }, { attachTo: document.body })
    try {
      await nextTick()
      const form = wrapper.element as HTMLFormElement
      expect(form.checkValidity()).toBe(false)
      await nextTick()
      const group = wrapper.get('[role="radiogroup"]')
      expect(group.attributes('aria-invalid')).toBe('true')
      const first = wrapper.get('button[role="radio"]').element
      expect(document.activeElement).toBe(first)
      wrapper.get<HTMLElement>('[data-slot="description"]').element.click()
      expect(first.getAttribute('aria-checked')).toBe('false')
      wrapper.get<HTMLLabelElement>('[data-slot="radio-content"]').element.click()
      await nextTick()
      expect(first.getAttribute('aria-checked')).toBe('true')
      expect(new FormData(form).get('plan')).toBe('basic')
      expect(form.checkValidity()).toBe(true)
      expect(group.attributes('aria-invalid')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })
})
