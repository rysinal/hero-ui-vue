import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Input } from './index'

const inputElement = (wrapper: ReturnType<typeof mount>) =>
  wrapper.get('input').element as HTMLInputElement

describe('Input', () => {
  it('distinguishes clearing a number input from entering zero', async () => {
    const wrapper = mount(Input, { props: { type: 'number', required: true } })
    const input = wrapper.get('input')
    await input.setValue('0')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([0])
    await input.setValue('')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
    expect(inputElement(wrapper).value).toBe('')
    expect(inputElement(wrapper).validity.valueMissing).toBe(true)
  })

  it('preserves an uncontrolled value across unrelated rerenders', async () => {
    const wrapper = mount(Input, {
      props: {
        placeholder: 'Name',
      },
    })

    await wrapper.get('input').setValue('Ada Lovelace')
    await wrapper.setProps({ placeholder: 'Full name' })

    expect(inputElement(wrapper).value).toBe('Ada Lovelace')
  })

  it('keeps controlled value updates authoritative', async () => {
    const wrapper = mount(Input, {
      props: {
        modelValue: 'Ada',
      },
    })

    await wrapper.get('input').setValue('Grace')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Grace'])

    await wrapper.setProps({ modelValue: 'Katherine' })

    expect(inputElement(wrapper).value).toBe('Katherine')
  })
})
