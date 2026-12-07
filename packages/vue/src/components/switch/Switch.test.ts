import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { Description } from '../description'
import ComposedSwitch from './__fixtures__/ComposedSwitch.vue'
import Switch from './Switch.vue'

const control = (wrapper: ReturnType<typeof mount>) => wrapper.get<HTMLInputElement>('input[role="switch"]')

describe('Switch controlled state', () => {
  it('stays off when controlled via :checked and the parent does not commit the change', async () => {
    const wrapper = mount(Switch, { props: { checked: false }, attachTo: document.body })

    await control(wrapper).trigger('click')
    await nextTick()

    // Controlled: without the parent updating `checked`, the switch must not flip itself.
    expect(control(wrapper).element.checked).toBe(false)
    wrapper.unmount()
  })

  it('reflects a controlled :checked prop update from the parent', async () => {
    const wrapper = mount(Switch, { props: { checked: false } })

    await wrapper.setProps({ checked: true })
    await nextTick()

    expect(control(wrapper).element.checked).toBe(true)
    wrapper.unmount()
  })

  it('stays off when controlled via :is-selected and the parent does not commit', async () => {
    const wrapper = mount(Switch, { props: { isSelected: false }, attachTo: document.body })

    await control(wrapper).trigger('click')
    await nextTick()

    expect(control(wrapper).element.checked).toBe(false)
    wrapper.unmount()
  })

  it('stays controlled when :checked is explicitly passed as undefined', async () => {
    const wrapper = mount({
      components: { Switch },
      template: `<Switch :checked="undefined" />`,
    }, { attachTo: document.body })
    const el = control(wrapper)

    await el.trigger('click')
    await nextTick()

    expect(el.element.checked).toBe(false)
    wrapper.unmount()
  })

  it('still toggles freely when uncontrolled', async () => {
    const wrapper = mount(Switch, { attachTo: document.body })

    await control(wrapper).trigger('click')
    await nextTick()

    expect(control(wrapper).element.checked).toBe(true)
    expect(wrapper.emitted('change')).toEqual([[true]])
    wrapper.unmount()
  })

  it('honours defaultSelected when uncontrolled', async () => {
    const wrapper = mount(Switch, { props: { defaultSelected: true } })
    await nextTick()

    expect(control(wrapper).element.checked).toBe(true)
    wrapper.unmount()
  })
})

describe('Switch composition', () => {
  it('renders default control, thumb and content', () => {
    const wrapper = mount(Switch, { slots: { default: 'Wi-Fi' } })

    expect(wrapper.find('[data-slot="switch-control"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="switch-thumb"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="switch-content"]').text()).toBe('Wi-Fi')
  })

  it('preserves separate composed control and content parts', () => {
    const wrapper = mount(ComposedSwitch)
    expect(wrapper.findAll('[data-slot="switch-control"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-slot="switch-thumb"]')).toHaveLength(1)
    expect(wrapper.get('[data-slot="switch-content"]').text()).toBe('Wi-Fi')
  })

  it('submits only selected values and does not toggle from help text or read-only labels', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(Switch, { name: 'wifi', value: 'on' }, () => ['Wi-Fi', h(Description, () => 'Wireless networks')]),
        h(Switch, { name: 'readonly', isReadOnly: true, defaultSelected: true }, () => 'Locked'),
      ]),
    }, { attachTo: document.body })
    try {
      await nextTick()
      const form = wrapper.element as HTMLFormElement
      const values = () => Object.fromEntries(new FormData(form))
      wrapper.get<HTMLElement>('[data-slot="description"]').element.click()
      expect(values()).toEqual({ readonly: 'on' })
      const [wifiLabel, readonlyLabel] = wrapper.findAll<HTMLLabelElement>('label')
      wifiLabel!.element.click()
      readonlyLabel!.element.click()
      await nextTick()
      expect(values()).toEqual({ wifi: 'on', readonly: 'on' })
      form.reset()
      await nextTick()
      expect(values()).toEqual({ readonly: 'on' })
    } finally {
      wrapper.unmount()
    }
  })
})
