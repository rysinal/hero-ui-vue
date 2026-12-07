import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import { Description } from '../description'
import { Label } from '../label'
import { SearchField, SearchFieldClearButton, SearchFieldGroup, SearchFieldInput } from './index'

enableAutoUnmount(afterEach)

it('associates the label and help text and preserves a read-only search', () => {
  const wrapper = mount({
    components: { Description, Label, SearchField, SearchFieldClearButton, SearchFieldGroup, SearchFieldInput },
    template: `
      <SearchField default-value="calendar" is-read-only>
        <Label>Search docs</Label>
        <Description>Find a component.</Description>
        <SearchFieldGroup><SearchFieldInput /><SearchFieldClearButton /></SearchFieldGroup>
      </SearchField>
    `,
  })
  const input = wrapper.get('input')

  expect(wrapper.get('label').attributes('for')).toBe(input.attributes('id'))
  expect(input.attributes('aria-describedby')).toBe(wrapper.get('[data-slot="description"]').attributes('id'))
  expect(input.element.readOnly).toBe(true)
  expect(input.element.value).toBe('calendar')
  expect(wrapper.get('button').element.disabled).toBe(true)
})
