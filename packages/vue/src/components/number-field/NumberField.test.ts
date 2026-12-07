import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import BasicNumberField from './__fixtures__/BasicNumberField.vue'

enableAutoUnmount(afterEach)

const valueOf = (wrapper: ReturnType<typeof mount>) =>
  wrapper.get('[data-slot="number-field-input"]').attributes('aria-valuenow')

const pressKey = async (wrapper: ReturnType<typeof mount>, key: string, shiftKey = false) => {
  await wrapper.get('[data-slot="number-field-input"]').trigger('keydown', { key, shiftKey })
}

describe('NumberField spinbutton keyboard', () => {
  it('steps by one with the arrow keys', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 5 } })

    await pressKey(wrapper, 'ArrowUp')
    expect(valueOf(wrapper)).toBe('6')

    await pressKey(wrapper, 'ArrowDown')
    expect(valueOf(wrapper)).toBe('5')
  })

  it('takes a large step with Shift+Arrow', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 5 } })

    await pressKey(wrapper, 'ArrowUp', true)
    expect(valueOf(wrapper)).toBe('15')

    await pressKey(wrapper, 'ArrowDown', true)
    expect(valueOf(wrapper)).toBe('5')
  })

  it('scales the large step to the configured step', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 0, step: 0.5 } })

    await pressKey(wrapper, 'PageUp')
    expect(valueOf(wrapper)).toBe('5')

    await pressKey(wrapper, 'PageDown')
    expect(valueOf(wrapper)).toBe('0')
  })

  it('pages up and down by ten steps', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 5 } })

    await pressKey(wrapper, 'PageUp')
    expect(valueOf(wrapper)).toBe('15')

    await pressKey(wrapper, 'PageDown')
    expect(valueOf(wrapper)).toBe('5')
  })

  it('jumps to the minimum with Home and the maximum with End', async () => {
    const wrapper = mount(BasicNumberField, {
      props: { defaultValue: 5, min: 0, max: 100 },
    })

    await pressKey(wrapper, 'End')
    expect(valueOf(wrapper)).toBe('100')

    await pressKey(wrapper, 'Home')
    expect(valueOf(wrapper)).toBe('0')
  })

  it('clamps page steps to the bounds', async () => {
    const wrapper = mount(BasicNumberField, {
      props: { defaultValue: 95, min: 0, max: 100 },
    })

    await pressKey(wrapper, 'PageUp')
    expect(valueOf(wrapper)).toBe('100')

    await pressKey(wrapper, 'PageDown')
    expect(valueOf(wrapper)).toBe('90')
  })

  it('ignores paging and Home/End while disabled', async () => {
    const wrapper = mount(BasicNumberField, {
      props: { defaultValue: 5, min: 0, max: 100, isDisabled: true },
    })

    await pressKey(wrapper, 'PageUp')
    await pressKey(wrapper, 'Home')
    await pressKey(wrapper, 'End')
    expect(valueOf(wrapper)).toBe('5')
  })
})

describe('NumberField spinbutton ARIA', () => {
  it('exposes value, min and max on the input', () => {
    const wrapper = mount(BasicNumberField, {
      props: { defaultValue: 5, min: 0, max: 10 },
    })
    const input = wrapper.get('[data-slot="number-field-input"]')

    expect(input.attributes('role')).toBe('spinbutton')
    expect(input.attributes('aria-valuenow')).toBe('5')
    expect(input.attributes('aria-valuemin')).toBe('0')
    expect(input.attributes('aria-valuemax')).toBe('10')
  })

  it('exposes the formatted text as aria-valuetext', () => {
    const wrapper = mount(BasicNumberField, {
      props: { defaultValue: 0.5, formatOptions: { style: 'percent' } },
    })
    const input = wrapper.get('[data-slot="number-field-input"]')

    expect(input.attributes('aria-valuenow')).toBe('0.5')
    expect(input.attributes('aria-valuetext')).toBe('50%')
  })

  it('omits aria-valuetext without format options', () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 5 } })

    expect(
      wrapper.get('[data-slot="number-field-input"]').attributes('aria-valuetext'),
    ).toBeUndefined()
  })

  it('wires the stepper buttons to the input with aria-controls', () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 0 } })
    const input = wrapper.get('[data-slot="number-field-input"]')
    const inputId = input.attributes('id')

    expect(inputId).toBeTruthy()
    expect(wrapper.get('label').attributes('for')).toBe(inputId)
    expect(
      wrapper.get('[data-slot="number-field-increment-button"]').attributes('aria-controls'),
    ).toBe(inputId)
    expect(
      wrapper.get('[data-slot="number-field-decrement-button"]').attributes('aria-controls'),
    ).toBe(inputId)
  })
})
