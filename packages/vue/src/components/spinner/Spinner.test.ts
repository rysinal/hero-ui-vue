import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Spinner from './Spinner.vue'

describe('Spinner', () => {
  it('has a default status label and a decorative SVG', () => {
    const wrapper = mount(Spinner)
    expect(wrapper.get('[role="status"]').attributes('aria-label')).toBe('Loading')
    expect(wrapper.get('svg').attributes('aria-hidden')).toBe('true')
  })

  it('supports a custom loading label and animation duration', () => {
    const wrapper = mount(Spinner, {
      props: { label: 'Uploading', size: 'sm' },
      attrs: { style: { animationDuration: '1.5s' } },
    })
    const root = wrapper.get('[role="status"]')
    expect(root.attributes('aria-label')).toBe('Uploading')
    expect(root.classes()).toContain('spinner--sm')
    expect((root.element as HTMLElement).style.animationDuration).toBe('1.5s')
  })
})
