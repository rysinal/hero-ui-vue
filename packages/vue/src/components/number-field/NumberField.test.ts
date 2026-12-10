import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import BasicNumberField from './__fixtures__/BasicNumberField.vue'

enableAutoUnmount(afterEach)
afterEach(() => vi.useRealTimers())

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

  it('keeps readonly input focusable and blocks typed and stepped changes', async () => {
    const wrapper = mount(BasicNumberField, {
      attachTo: document.body,
      props: { defaultValue: 5, min: 0, max: 100, isReadOnly: true, name: 'quantity' },
    })
    const input = wrapper.get<HTMLInputElement>('[data-slot="number-field-input"]')
    expect(input.element.readOnly).toBe(true)
    expect(input.attributes('aria-readonly')).toBe('true')
    input.element.focus()
    expect(document.activeElement).toBe(input.element)
    await input.setValue('32')
    await pressKey(wrapper, 'ArrowUp')
    await pressKey(wrapper, 'End')
    expect(input.element.value).toBe('5')
    expect(wrapper.findAll<HTMLButtonElement>('button').every((b) => b.element.disabled)).toBe(true)
    expect(wrapper.get<HTMLInputElement>('[name="quantity"]').element.value).toBe('5')
    await wrapper.setProps({ isReadOnly: false })
    await pressKey(wrapper, 'ArrowUp')
    expect(valueOf(wrapper)).toBe('6')
  })

  it('takes a large step with Shift+Arrow', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 5 } })

    await pressKey(wrapper, 'ArrowUp', true)
    expect(valueOf(wrapper)).toBe('15')

    await pressKey(wrapper, 'ArrowDown', true)
    expect(valueOf(wrapper)).toBe('5')
  })

  it('updates the formatted display without blurring the input', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 1024, locale: 'en-US' } })
    const input = wrapper.get('input')
    await input.trigger('focus')
    expect(input.element.value).toBe('1,024')

    await pressKey(wrapper, 'ArrowUp')
    expect(input.element.value).toBe('1,025')
    expect(valueOf(wrapper)).toBe('1025')
  })

  it('moves an off-step value to the adjacent step', async () => {
    const wrapper = mount(BasicNumberField, { props: { defaultValue: 99.99, min: 0 } })
    await pressKey(wrapper, 'ArrowUp')
    expect(valueOf(wrapper)).toBe('100')
    await pressKey(wrapper, 'ArrowDown')
    expect(valueOf(wrapper)).toBe('99')
  })

  it('starts an empty quantity field at its minimum, including zero', async () => {
    const wrapper = mount(BasicNumberField, { props: { min: 0 } })
    const input = wrapper.get('input')
    await input.trigger('focus')
    expect(input.element.value).toBe('')
    await pressKey(wrapper, 'ArrowUp')
    expect(input.element.value).toBe('0')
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

it('submits the numeric value instead of the formatted text', () => {
  const wrapper = mount({
    components: { BasicNumberField },
    template: `
      <form>
        <BasicNumberField :default-value="0.5" :format-options="{ style: 'percent' }" name="share" />
      </form>
    `,
  })
  expect(wrapper.get('input[type="text"]').element.getAttribute('name')).toBeNull()
  expect(new FormData(wrapper.get('form').element).get('share')).toBe('0.5')
})

it('shows a value within the bounds after manual input loses focus', async () => {
  const wrapper = mount(BasicNumberField, { props: { max: 1, min: 0, formatOptions: { style: 'percent' } } })
  const input = wrapper.get('input')
  await input.trigger('focus')
  await input.setValue('110')
  await input.trigger('blur')
  expect(input.element.value).toBe('100%')
  expect(valueOf(wrapper)).toBe('1')
})

it.each([
  ['increment', '6', '8', '9'],
  ['decrement', '4', '2', '1'],
])('repeats the %s stepper on pointer hold and stops on leave', async (action, first, repeat, keyboard) => {
  vi.useFakeTimers()
  const wrapper = mount(BasicNumberField, { props: { defaultValue: 5 } })
  const button = wrapper.get(`[data-slot="number-field-${action}-button"]`)

  button.element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }))
  await wrapper.vm.$nextTick()
  expect(valueOf(wrapper)).toBe(first)
  await vi.advanceTimersByTimeAsync(460)
  expect(valueOf(wrapper)).toBe(repeat)
  await button.trigger('pointerleave')
  await vi.advanceTimersByTimeAsync(200)
  expect(valueOf(wrapper)).toBe(repeat)

  button.element.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))
  await wrapper.vm.$nextTick()
  expect(valueOf(wrapper)).toBe(repeat)
  button.element.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
  await wrapper.vm.$nextTick()
  expect(valueOf(wrapper)).toBe(keyboard)
})
