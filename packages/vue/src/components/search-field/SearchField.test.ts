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

it('restores the displayed value when the caller does not accept an edit', async () => {
  const wrapper = mount({
    components: { SearchField, SearchFieldClearButton, SearchFieldInput },
    template: `<SearchField value="ab"><SearchFieldInput /><SearchFieldClearButton /></SearchField>`,
  })
  await wrapper.get('input').setValue('boots')
  expect(wrapper.getComponent(SearchField).emitted('change')).toEqual([['boots']])
  expect(wrapper.get('input').element.value).toBe('ab')

  await wrapper.get('button').trigger('click')
  expect(wrapper.getComponent(SearchField).emitted('change')?.at(-1)).toEqual([''])
  expect(wrapper.get('input').element.value).toBe('ab')
})

it('keeps edits that update the v-model', async () => {
  const wrapper = mount({
    components: { SearchField, SearchFieldClearButton, SearchFieldInput },
    data: () => ({ query: 'ab' }),
    template: `<SearchField v-model="query"><SearchFieldInput /><SearchFieldClearButton /></SearchField>`,
  })
  await wrapper.get('input').setValue('boots')
  expect(wrapper.get('input').element.value).toBe('boots')

  await wrapper.get('button').trigger('click')
  expect(wrapper.get('input').element.value).toBe('')
})
