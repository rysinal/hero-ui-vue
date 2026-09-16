import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import BasicInputOTP from './__fixtures__/BasicInputOTP.vue'

enableAutoUnmount(afterEach)

const rootOf = (wrapper: ReturnType<typeof mount>) =>
  wrapper.get('[data-slot="input-otp"]')

const nativeInput = (wrapper: ReturnType<typeof mount>) =>
  wrapper.get('input[data-slot="input-otp-input"]')

const nativeElement = (wrapper: ReturnType<typeof mount>) =>
  nativeInput(wrapper).element as HTMLInputElement

const pressKey = (wrapper: ReturnType<typeof mount>, key: string) =>
  nativeInput(wrapper).trigger('keydown', { key })

// The visible caret is the fake caret rendered on the active slot; the native
// input is visually hidden and jsdom clamps its selection to the value length,
// so assert which slot is active instead.
const activeSlotIndex = (wrapper: ReturnType<typeof mount>) => {
  const slots = wrapper.findAll('[data-slot="input-otp-slot"]')

  return slots.findIndex((slot) => slot.attributes('data-active') === 'true')
}

describe('InputOTP group semantics', () => {
  it('marks the container as a labelled group', () => {
    const wrapper = mount(BasicInputOTP)

    expect(rootOf(wrapper).attributes('role')).toBe('group')
  })

  it('uses the consumer-provided accessible name', () => {
    const wrapper = mount(BasicInputOTP, { props: { ariaLabel: 'Verification code' } })

    expect(rootOf(wrapper).attributes('aria-label')).toBe('Verification code')
  })

  it('falls back to a default accessible name', () => {
    const wrapper = mount(BasicInputOTP)

    expect(rootOf(wrapper).attributes('aria-label')).toBe('One-time password')
  })
})

describe('InputOTP keyboard navigation', () => {
  it('moves the caret to the first slot with Home', async () => {
    const wrapper = mount(BasicInputOTP, { attachTo: document.body })
    await nativeInput(wrapper).setValue('12')
    nativeElement(wrapper).focus()

    await pressKey(wrapper, 'ArrowRight')
    expect(activeSlotIndex(wrapper)).toBe(3)

    await pressKey(wrapper, 'Home')
    expect(activeSlotIndex(wrapper)).toBe(0)
  })

  it('moves the caret to the last slot with End', async () => {
    const wrapper = mount(BasicInputOTP, { attachTo: document.body })
    nativeElement(wrapper).focus()

    await pressKey(wrapper, 'End')

    expect(activeSlotIndex(wrapper)).toBe(5)
  })

  it('keeps Home and End inside the bounds', async () => {
    const wrapper = mount(BasicInputOTP, {
      attachTo: document.body,
      props: { maxLength: 4 },
    })
    nativeElement(wrapper).focus()

    await pressKey(wrapper, 'End')
    expect(activeSlotIndex(wrapper)).toBe(3)

    await pressKey(wrapper, 'Home')
    expect(activeSlotIndex(wrapper)).toBe(0)
  })
})
