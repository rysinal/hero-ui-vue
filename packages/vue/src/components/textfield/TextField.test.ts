import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { Input } from '../input'
import { Label } from '../label'
import { Textarea } from '../textarea'
import TextField from './TextField.vue'
import ComposedField from './__fixtures__/ComposedField.vue'
import ContextField from './__fixtures__/ContextField.vue'
import EditableField from './__fixtures__/EditableField.vue'
import ShorthandField from './__fixtures__/ShorthandField.vue'

describe('TextField composition', () => {
  it('renders composed children instead of its own input', () => {
    const wrapper = mount(ComposedField)

    // React's TextField is a pure container. Composing an InputGroup inside it
    // must not also emit the shorthand input.
    expect(wrapper.find('[data-slot="input-group"]').exists()).toBe(true)
    expect(wrapper.findAll('input')).toHaveLength(1)
    expect(wrapper.find('[data-slot="input-group-prefix"]').text()).toBe('https://')
  })

  it('keeps the shorthand props working when nothing is composed', () => {
    const wrapper = mount(ShorthandField)

    expect(wrapper.find('[data-slot="label"]').text()).toBe('Email')
    expect(wrapper.find('input').attributes('placeholder')).toBe('name@email.com')
    expect(wrapper.find('[data-slot="description"]').text()).toBe('Helper text')
  })
})

describe('TextField context', () => {
  it.each([Input, Textarea])('passes reactive read-only state to the native field', async (Control) => {
    const wrapper = mount(TextField, {
      props: { isReadOnly: true, modelValue: 'Read me' },
      slots: { default: () => h(Control) },
    })
    const input = wrapper.get<HTMLInputElement | HTMLTextAreaElement>('[readonly]')
    expect(input.element.value).toBe('Read me')
    expect(input.element.readOnly).toBe(true)
    await wrapper.setProps({ isReadOnly: false })
    expect(input.element.readOnly).toBe(false)
  })

  it('labels a composed input without overriding an explicit target', () => {
    const wrapper = mount(TextField, { slots: { default: () => [
      h(Label, {}, () => 'Email'),
      h(Input),
      h(Label, { for: 'another-input' }, () => 'Other'),
    ] } })

    const labels = wrapper.findAll('label')
    const id = wrapper.get('input').attributes('id')
    expect(id).toBeTruthy()
    expect(labels.map((label) => label.attributes('for'))).toEqual([id, 'another-input'])
  })

  it('passes type, value and state down to a composed Input', async () => {
    const wrapper = mount(ContextField)
    const input = wrapper.get('input')

    expect(input.attributes('type')).toBe('email')
    expect((input.element as HTMLInputElement).value).toBe('a@b.com')
    expect(input.attributes('disabled')).toBeDefined()
    expect(input.attributes('aria-invalid')).toBe('true')
  })

  it('emits update:modelValue when a composed Input changes', async () => {
    const wrapper = mount(EditableField)

    await wrapper.get('input').setValue('typed')

    expect(wrapper.get('[data-slot="description"]').text()).toBe('5')
  })
})
