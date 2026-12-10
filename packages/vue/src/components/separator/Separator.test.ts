import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { Separator } from './index'

enableAutoUnmount(afterEach)

describe('Separator', () => {
  it('renders the separator role and data slot', async () => {
    const wrapper = mount(Separator, { attachTo: document.body })
    await nextTick()

    const el = wrapper.get('[data-slot="separator"]')
    expect(el.attributes('role')).toBe('separator')
    expect(el.attributes('data-slot')).toBe('separator')
  })

  it('hides a decorative separator from assistive technology without changing its styling', async () => {
    const wrapper = mount(Separator, {
      props: { as: 'hr', orientation: 'horizontal', variant: 'secondary' },
    })
    const el = wrapper.get('hr[data-slot="separator"]')
    const classes = el.classes()

    await wrapper.setProps({ isDecorative: true })
    expect(el.attributes('role')).toBe('presentation')
    expect(el.attributes('aria-hidden')).toBe('true')
    expect(el.attributes('aria-orientation')).toBeUndefined()
    expect(el.attributes('data-orientation')).toBe('horizontal')
    expect(el.classes()).toEqual(classes)
  })

  // A void element cannot carry children. The earlier single-component template
  // always rendered a slot (a v-if="false" slot still emits an empty comment
  // node), so <hr> gained a child on the client that SSR never produced.
  it('renders no children at all for a void element such as hr', async () => {
    const wrapper = mount(Separator, {
      attachTo: document.body,
      props: { as: 'hr' },
      slots: { default: 'should not render' },
    })
    await nextTick()

    const hr = wrapper.get('hr[data-slot="separator"]')
    expect(hr.element.tagName).toBe('HR')
    expect(hr.element.childNodes).toHaveLength(0)
    expect(hr.element.textContent).toBe('')
  })

  it('still renders slot content for an element that accepts children', async () => {
    const wrapper = mount(Separator, {
      attachTo: document.body,
      props: { as: 'span' },
      slots: { default: '<span data-test>or</span>' },
    })
    await nextTick()

    expect(wrapper.find('[data-slot="separator"] [data-test]').exists()).toBe(true)
  })
})
