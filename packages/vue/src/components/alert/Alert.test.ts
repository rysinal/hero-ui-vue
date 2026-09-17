import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Alert } from './index'

describe('Alert', () => {
  it('does not hard-code an assertive role for a persistent alert', () => {
    const wrapper = mount(Alert, {
      slots: { default: 'Saved your changes' },
    })

    const root = wrapper.get('[data-slot="alert-root"]')
    // role="alert" on load assertively interrupts screen readers; HeroUI
    // React renders no role here, and neither do we by default.
    expect(root.attributes('role')).toBeUndefined()
  })

  it('applies a role only when the caller asks for one', () => {
    const wrapper = mount(Alert, {
      props: { role: 'alert' },
      slots: { default: 'Disk almost full' },
    })

    expect(wrapper.get('[data-slot="alert-root"]').attributes('role')).toBe('alert')
  })
})
