import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { Description } from '../description'
import { FieldError } from '../field-error'
import { Input } from '../input'
import TextField from './TextField.vue'
import ValidatedField from './__fixtures__/ValidatedField.vue'

enableAutoUnmount(afterEach)

describe('TextField validate', () => {
  it('surfaces the message from validate through FieldError', async () => {
    const wrapper = mount(ValidatedField, { attachTo: document.body })

    await wrapper.get('input').setValue('nope')
    await nextTick()

    expect(wrapper.get('[data-slot="field-error"]').text()).toBe('Must contain an @')
    expect(wrapper.get('[data-slot="textfield"]').attributes('data-invalid')).toBe('true')
  })

  it('clears the error once the value validates', async () => {
    const wrapper = mount(ValidatedField, { attachTo: document.body })

    await wrapper.get('input').setValue('nope')
    await nextTick()
    await wrapper.get('input').setValue('a@b.com')
    await nextTick()

    expect(wrapper.find('[data-slot="field-error"]').exists()).toBe(false)
    expect(wrapper.get('[data-slot="textfield"]').attributes('data-invalid')).toBeUndefined()
  })

  it('blocks native submission when invalid is supplied and unblocks when it clears', async () => {
    const wrapper = mount(TextField, { props: { defaultValue: 'ready', isInvalid: true } })
    const input = wrapper.get<HTMLInputElement>('input')
    await nextTick()
    expect(input.element.validity.customError).toBe(true)
    expect(input.element.checkValidity()).toBe(false)
    await wrapper.setProps({ isInvalid: false })
    expect(input.element.checkValidity()).toBe(true)
  })
})

describe('TextField validation timing', () => {
  it('stays quiet until the field has been interacted with', () => {
    const wrapper = mount(ValidatedField, { attachTo: document.body })

    // An untouched empty field fails validate(), but showing the error before
    // the user has typed anything is wrong; React Aria waits for interaction.
    expect(wrapper.find('[data-slot="field-error"]').exists()).toBe(false)
    expect(wrapper.get('[data-slot="textfield"]').attributes('data-invalid')).toBeUndefined()
  })

  it('validates uncontrolled fields on submit, links help and clears the error on reset', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(TextField, { name: 'handle', validate: (value: string) => value.length < 3 ? 'Too short' : null }, () => [
          h(Input),
          h(Description, { id: 'handle-hint' }, () => 'At least 3 characters'),
          h(FieldError, { id: 'handle-error' }),
        ]),
      ]),
    }, { attachTo: document.body })
    const form = wrapper.element as HTMLFormElement
    const input = wrapper.get<HTMLInputElement>('input')
    await nextTick()
    expect(wrapper.find('#handle-error').exists()).toBe(false)
    expect(form.checkValidity()).toBe(false)
    await nextTick()
    await nextTick()
    expect(wrapper.get('#handle-error').text()).toBe('Too short')
    expect(input.attributes('aria-describedby')).toBe('handle-hint handle-error')

    await input.setValue('ready')
    expect(form.checkValidity()).toBe(true)
    expect(new FormData(form).get('handle')).toBe('ready')
    form.reset()
    await nextTick()
    expect(input.element.value).toBe('')
    expect(wrapper.find('#handle-error').exists()).toBe(false)
  })
})
