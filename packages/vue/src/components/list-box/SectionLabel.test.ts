import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ListBoxSection from './ListBoxSection.vue'
import DropdownSection from '../dropdown/DropdownSection.vue'

describe('Section group naming', () => {
  it('names the listbox group from its label prop', () => {
    const wrapper = mount(ListBoxSection, {
      props: { label: 'Actions' },
      slots: { default: '<div data-slot="list-box-item">x</div>' },
    })
    const group = wrapper.get('[role="group"]')
    const id = group.attributes('aria-labelledby')
    expect(id).toBeTruthy()
    expect(wrapper.get(`#${id}`).text()).toBe('Actions')
    wrapper.unmount()
  })

  it('names the dropdown menu group from its title', () => {
    const wrapper = mount(DropdownSection, { props: { title: 'Danger' } })
    const label = wrapper.get('[data-slot="menu-section-heading"]')
    expect(wrapper.find('[role="group"]').attributes('aria-labelledby')).toBe(label.attributes('id'))
    expect(label.text()).toBe('Danger')
    wrapper.unmount()
  })
})
