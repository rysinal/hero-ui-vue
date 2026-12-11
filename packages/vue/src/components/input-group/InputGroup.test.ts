import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { Description } from '../description'
import { FieldError } from '../field-error'
import { Label } from '../label'
import { TextField } from '../textfield'
import { InputGroup, InputGroupInput, InputGroupTextArea } from './index'
import ComposedGroup from './__fixtures__/ComposedGroup.vue'

enableAutoUnmount(afterEach)

it.each([InputGroupInput, InputGroupTextArea])('preserves standalone input text across renders', async (part) => {
  const wrapper = mount(part)
  const input = wrapper.get<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
  await input.setValue('Design notes')
  await wrapper.setProps({ placeholder: 'Updated placeholder' })
  expect(input.element.value).toBe('Design notes')
})

it('keeps a cleared number input empty so required validation still runs', async () => {
  const wrapper = mount({
    components: { InputGroup, InputGroupInput, TextField },
    template: '<TextField name="price" is-required><InputGroup><InputGroupInput type="number" /></InputGroup></TextField>',
  })
  const input = wrapper.get<HTMLInputElement>('input')
  await input.setValue('42')
  await input.setValue('')
  expect(input.element.value).toBe('')
  expect(input.element.validity.valueMissing).toBe(true)
})

describe('InputGroup interaction state', () => {
  it('emits data-focus-within while a child holds focus', async () => {
    const wrapper = mount(ComposedGroup, { attachTo: document.body })
    const group = wrapper.get('[data-slot="input-group"]')

    expect(group.attributes('data-focus-within')).toBeUndefined()

    await group.trigger('focusin')
    expect(group.attributes('data-focus-within')).toBe('true')

    // input-group.css combines data-hovered with data-focus-within, so both
    // have to be emitted for the hover rules to behave.
    await group.element.dispatchEvent(new FocusEvent('focusout', { relatedTarget: null }))
    await nextTick()
    expect(group.attributes('data-focus-within')).toBeUndefined()
  })

  it('emits data-hovered on pointer enter', async () => {
    const wrapper = mount(ComposedGroup, { attachTo: document.body })
    const group = wrapper.get('[data-slot="input-group"]')

    await group.trigger('pointerenter')
    expect(group.attributes('data-hovered')).toBe('true')
  })

  it('renders prefix, input and suffix through the dot API', () => {
    const wrapper = mount(ComposedGroup, { attachTo: document.body })

    expect(wrapper.find('[data-slot="input-group-prefix"]').text()).toBe('https://')
    expect(wrapper.find('[data-slot="input-group-suffix"]').text()).toBe('.com')
    expect(wrapper.find('input').exists()).toBe(true)
  })
})

it.each(['InputGroupInput', 'InputGroupTextArea'])('inherits TextField associations and validation in %s', async (part) => {
  const wrapper = mount({
    components: { Description, FieldError, InputGroup, InputGroupInput, InputGroupTextArea, Label, TextField },
    setup: () => ({ validate: (value: string) => value.length < 3 ? 'Enter at least three characters.' : null }),
    template: `
      <form>
        <TextField name="topic" :validate="validate" is-required>
          <Label>Topic</Label>
          <Description>Pick a topic.</Description>
          <InputGroup><${part} data-test="input" /></InputGroup>
          <FieldError />
        </TextField>
      </form>
    `,
  }, { attachTo: document.body })
  const control = wrapper.get<HTMLInputElement | HTMLTextAreaElement>('[data-test="input"]')

  expect(wrapper.get('label').attributes('for')).toBe(control.attributes('id'))
  expect(control.element.name).toBe('topic')
  expect(control.element.required).toBe(true)
  expect(control.element.checkValidity()).toBe(false)
  await nextTick()
  const ids = control.attributes('aria-describedby')?.split(' ') ?? []
  expect(ids).toContain(wrapper.get('[data-slot="description"]').attributes('id'))
  expect(ids).toContain(wrapper.get('[data-slot="field-error"]').attributes('id'))
  await control.setValue('design')
  expect(control.element.checkValidity()).toBe(true)
  expect(new FormData(wrapper.get('form').element).get('topic')).toBe('design')
})
