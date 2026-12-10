import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { Fragment, defineComponent, h } from 'vue'
import ButtonGroup from '../button-group/ButtonGroup.vue'
import Button from './Button.vue'

describe('Button states', () => {
  it('continues to receive focus while pending but blocks click handlers and form submission', async () => {
    const click = vi.fn()
    const submit = vi.fn((event: Event) => event.preventDefault())
    const Fixture = defineComponent({
      props: { pending: Boolean },
      setup(props) {
        return () => h('form', { onSubmit: submit }, [h(Button, { isPending: props.pending, type: 'submit', onClick: click }, () => 'Save')])
      },
    })
    const wrapper = mount(Fixture, { props: { pending: true }, attachTo: document.body })
    try {
      const button = wrapper.get<HTMLButtonElement>('button').element
      expect(button.disabled).toBe(false)
      expect(button.getAttribute('aria-disabled')).toBe('true')
      button.focus()
      expect(document.activeElement).toBe(button)
      button.click()
      expect(click).not.toHaveBeenCalled()
      expect(submit).not.toHaveBeenCalled()

      await wrapper.setProps({ pending: false })
      button.click()
      expect(click).toHaveBeenCalledTimes(1)
      expect(submit).toHaveBeenCalledTimes(1)
    } finally {
      wrapper.unmount()
    }
  })

  it('inherits reactive group defaults only on direct buttons, including fragments', async () => {
    const wrapper = mount(ButtonGroup, {
      props: { size: 'sm', variant: 'secondary' },
      slots: { default: () => [h(Fragment, [h(Button, () => 'Direct')]), h('div', [h(Button, () => 'Nested')])] },
    })
    const [direct, nested] = wrapper.findAll('button')
    expect(direct!.classes()).toContain('button--sm')
    expect(nested!.classes()).toContain('button--md')
    expect(nested!.classes()).toContain('button--primary')
    await wrapper.setProps({ size: 'lg', isDisabled: true })
    expect(direct!.classes()).toContain('button--lg')
    expect(direct!.attributes('disabled')).toBeDefined()
    expect(nested!.attributes('disabled')).toBeUndefined()
    wrapper.unmount()
  })

  it('keeps an explicitly enabled child available inside a disabled group', async () => {
    const onClick = vi.fn()
    const wrapper = mount(ButtonGroup, {
      props: { isDisabled: true },
      slots: {
        default: () => [
          h(Button, { onClick }, () => 'Disabled'),
          h(Button, { isDisabled: false, onClick }, () => 'Enabled'),
        ],
      },
    })
    expect(wrapper.attributes('data-disabled')).toBe('true')
    expect(wrapper.attributes('aria-disabled')).toBeUndefined()
    const [disabled, enabled] = wrapper.findAll<HTMLButtonElement>('button')
    expect(disabled!.element.disabled).toBe(true)
    expect(enabled!.element.disabled).toBe(false)
    disabled!.element.click()
    await enabled!.trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
    wrapper.unmount()
  })
})
