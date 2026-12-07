import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { FieldError } from '../field-error'
import { Input } from '../input'
import { Label } from '../label'
import { ListBox, ListBoxItem } from '../list-box'
import { ComboBox, ComboBoxInputGroup, ComboBoxPopover, ComboBoxTrigger, ComboBoxValue } from './index'

enableAutoUnmount(afterEach)

function field(attrs = '', expose = {}) {
  return mount({
    components: { ComboBox, ComboBoxInputGroup, ComboBoxPopover, ComboBoxTrigger, ComboBoxValue, FieldError, Input, Label, ListBox, ListBoxItem },
    setup: () => expose,
    template: `
      <form>
        <ComboBox ${attrs}>
          <Label>Animal</Label>
          <ComboBoxInputGroup>
            <Input id="animal-input" />
            <ComboBoxTrigger />
          </ComboBoxInputGroup>
          <ComboBoxValue placeholder="No selection" />
          <ComboBoxPopover>
            <ListBox>
              <ListBoxItem id="cat" text-value="Cat">Cat</ListBoxItem>
              <ListBoxItem id="dog" text-value="Dog">Dog</ListBoxItem>
            </ListBox>
          </ComboBoxPopover>
          <FieldError />
        </ComboBox>
      </form>
    `,
  }, { attachTo: document.body })
}

describe('ComboBox options and forms', () => {
  it('keeps focus and refreshes keyboard navigation across filters in multiple mode', async () => {
    const wrapper = field('selection-mode="multiple" name="animal" menu-trigger="input"')
    const input = wrapper.get<HTMLInputElement>('input[role="combobox"]')
    input.element.focus()
    await input.setValue('cat')
    await flushPromises()
    expect(document.getElementById(input.attributes('aria-activedescendant')!)?.textContent).toBe('Cat')
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(wrapper.get('[data-slot="combo-box-value"]').text()).toBe('Cat')
    expect(input.attributes('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(input.element)

    await input.setValue('dog')
    await flushPromises()
    expect(document.getElementById(input.attributes('aria-activedescendant')!)?.textContent).toBe('Dog')
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(wrapper.get('[data-slot="combo-box-value"]').text()).toBe('Cat and Dog')
    expect(new FormData(wrapper.get('form').element).getAll('animal')).toEqual(['cat', 'dog'])
  })

  it('submits a selected label and keeps read-only text available to focus', async () => {
    const wrapper = field('name="animal" form-value="text" default-selected-key="cat" is-read-only')
    const input = wrapper.get<HTMLInputElement>('input[role="combobox"]')
    input.element.focus()
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(input.element.readOnly).toBe(true)
    expect(input.element.value).toBe('Cat')
    expect(document.activeElement).toBe(input.element)
    expect(input.attributes('aria-expanded')).toBe('false')
    expect(wrapper.get('label').attributes('for')).toBe('animal-input')
    expect(new FormData(wrapper.get('form').element).get('animal')).toBe('Cat')
  })

  it('blocks native invalid submissions, but only reports errors in ARIA mode', async () => {
    const native = field('is-required :validate="validate"', { validate: () => 'Choose an animal' })
    const input = native.get('input[role="combobox"]')
    expect(native.get('form').element.checkValidity()).toBe(false)
    await flushPromises()
    const error = native.get('[data-slot="field-error"]')
    expect(error.text()).toBe('Choose an animal')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toBe(error.attributes('id'))

    const aria = field('is-required validation-behavior="aria"')
    expect(aria.get('form').element.checkValidity()).toBe(true)
    expect(aria.get('input[role="combobox"]').attributes('aria-required')).toBe('true')
    expect(aria.get('input[role="combobox"]').attributes('aria-invalid')).toBeUndefined()

    const ariaCustom = field('validation-behavior="aria" :validate="validate"', { validate: () => 'Choose one' })
    expect(ariaCustom.get('form').element.checkValidity()).toBe(true)
    expect(ariaCustom.get('input[role="combobox"]').attributes('aria-invalid')).toBe('true')
  })
})
