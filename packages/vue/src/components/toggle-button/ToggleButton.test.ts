import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ToggleButton from './ToggleButton.vue'

describe('ToggleButton', () => {
  it('applies fullWidth independently of size and variant', async () => {
    const wrapper = mount(ToggleButton, { props: { size: 'lg', variant: 'ghost' } })
    const button = wrapper.get('button')
    expect(button.classes()).not.toContain('toggle-button--full-width')

    await wrapper.setProps({ fullWidth: true })
    expect(button.classes()).toEqual(expect.arrayContaining([
      'toggle-button--full-width', 'toggle-button--lg', 'toggle-button--ghost',
    ]))
  })

  it('reports selection and interaction state through the slot', async () => {
    const wrapper = mount(ToggleButton, {
      slots: { default: '<span>{{ params.isSelected }}:{{ params.isHovered }}</span>' },
    })
    const button = wrapper.get('button')
    expect(button.text()).toBe('false:false')

    await button.trigger('pointerenter')
    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(button.text()).toBe('true:true')
    expect(wrapper.emitted('change')).toEqual([[true]])
  })

  it('does not toggle a disabled button', async () => {
    const wrapper = mount(ToggleButton, { props: { defaultSelected: true, isDisabled: true } })
    const button = wrapper.get('button')
    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(wrapper.emitted('change')).toBeUndefined()
  })
})
