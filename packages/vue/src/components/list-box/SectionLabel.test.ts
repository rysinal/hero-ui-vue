import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ListBoxSection from './ListBoxSection.vue'
import DropdownSection from '../dropdown/DropdownSection.vue'
import Header from '../header/Header.vue'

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

  it('names each section from its own visible Header without requiring a label prop', async () => {
    const wrapper = mount({
      components: { Header, ListBoxSection },
      template: `
        <ListBoxSection><Header>Actions</Header></ListBoxSection>
        <ListBoxSection><Header>Danger zone</Header></ListBoxSection>
      `,
    })
    await wrapper.vm.$nextTick()
    const headers = wrapper.findAll('[data-slot="header"]')
    expect(wrapper.findAll('[role="group"]').map((section) => section.attributes('aria-labelledby')))
      .toEqual(headers.map((heading) => heading.attributes('id')))
    expect(headers[0]?.attributes('id')).not.toBe(headers[1]?.attributes('id'))
    wrapper.unmount()
  })
})
