import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import BasicDropdown from './__fixtures__/BasicDropdown.vue'
import MultipleSelectableDropdown from './__fixtures__/MultipleSelectableDropdown.vue'
import SelectableDropdown from './__fixtures__/SelectableDropdown.vue'
import { Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownSubmenuTrigger, DropdownTrigger } from './index'

const flush = () => new Promise((resolve) => setTimeout(resolve, 120))

beforeEach(() => {
  document.body.innerHTML = ''
})

describe('Dropdown', () => {
  it('renders the menu and its items when open', async () => {
    mount(BasicDropdown, { attachTo: document.body })
    await flush()

    expect(document.querySelector('[data-slot="dropdown-popover"]')).not.toBeNull()
    expect(document.querySelectorAll('[data-slot="menu-item"]')).toHaveLength(3)
    expect(document.body.innerHTML).not.toMatch(/<dropdown\.[a-z]+/i)
  })

  it('marks a disabled item so menu-item.css can style it', async () => {
    mount(BasicDropdown, { attachTo: document.body })
    await flush()

    const disabled = [...document.querySelectorAll('[data-slot="menu-item"]')].find(
      (item) => item.textContent?.trim() === 'Edit',
    )
    expect(disabled?.getAttribute('data-disabled')).toBe('true')
  })

  it('reflects the selection on the item and its indicator', async () => {
    mount(SelectableDropdown, { attachTo: document.body })
    await flush()

    const items = [...document.querySelectorAll('[data-slot="menu-item"]')]
    const listItem = items.find((item) => item.textContent?.includes('List'))
    const gridItem = items.find((item) => item.textContent?.includes('Grid'))

    expect(listItem?.getAttribute('data-selected')).toBe('true')
    expect(gridItem?.getAttribute('data-selected')).toBeNull()
    // menu-item.css keys the checkmark off data-visible on the indicator.
    expect(listItem?.querySelector('[data-slot="menu-item-indicator"]')?.getAttribute('data-visible')).toBe('true')
  })

  it('tells the menu which selection mode is in play', async () => {
    mount(SelectableDropdown, { attachTo: document.body })
    await flush()

    expect(
      document.querySelector('[data-slot="dropdown-menu"]')?.getAttribute('data-selection-mode'),
    ).toBe('single')
  })

  it('exposes single-select items as menuitemradio with aria-checked', async () => {
    mount(SelectableDropdown, { attachTo: document.body })
    await flush()

    const items = [...document.querySelectorAll('[data-slot="menu-item"]')]
    const listItem = items.find((item) => item.textContent?.includes('List'))
    const gridItem = items.find((item) => item.textContent?.includes('Grid'))

    expect(listItem?.getAttribute('role')).toBe('menuitemradio')
    expect(gridItem?.getAttribute('role')).toBe('menuitemradio')
    expect(listItem?.getAttribute('aria-checked')).toBe('true')
    expect(gridItem?.getAttribute('aria-checked')).toBe('false')
  })

  it('exposes multiple-select items as menuitemcheckbox', async () => {
    mount(MultipleSelectableDropdown, { attachTo: document.body })
    await flush()

    const items = [...document.querySelectorAll('[data-slot="menu-item"]')]
    const listItem = items.find((item) => item.textContent?.includes('List'))
    const gridItem = items.find((item) => item.textContent?.includes('Grid'))

    expect(listItem?.getAttribute('role')).toBe('menuitemcheckbox')
    expect(gridItem?.getAttribute('role')).toBe('menuitemcheckbox')
    expect(listItem?.getAttribute('aria-checked')).toBe('true')
    expect(gridItem?.getAttribute('aria-checked')).toBe('false')
  })

  it('keeps plain items as menuitem without aria-checked', async () => {
    mount(BasicDropdown, { attachTo: document.body })
    await flush()

    for (const item of document.querySelectorAll('[data-slot="menu-item"]')) {
      expect(item.getAttribute('role')).toBe('menuitem')
      expect(item.getAttribute('aria-checked')).toBeNull()
    }
  })

  it('limits submenu trigger semantics to the parent item', async () => {
    const wrapper = mount({
      components: { Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownSubmenuTrigger, DropdownTrigger },
      template: `
        <Dropdown default-open>
          <DropdownTrigger><button>Actions</button></DropdownTrigger>
          <DropdownPopover>
            <DropdownMenu>
              <DropdownSubmenuTrigger>
                <template #trigger><DropdownItem value="more">More</DropdownItem></template>
                <DropdownMenu><DropdownItem value="rename">Rename</DropdownItem></DropdownMenu>
              </DropdownSubmenuTrigger>
            </DropdownMenu>
          </DropdownPopover>
        </Dropdown>
      `,
    }, { attachTo: document.body })
    await flush()
    const trigger = document.querySelector<HTMLElement>('[data-slot="menu-item"]')
    expect(trigger?.getAttribute('aria-haspopup')).toBe('menu')
    trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await flush()

    const child = [...document.querySelectorAll<HTMLElement>('[data-slot="menu-item"]')]
      .find((item) => item.textContent?.trim() === 'Rename')
    expect(child?.getAttribute('role')).toBe('menuitem')
    expect(child?.hasAttribute('aria-haspopup')).toBe(false)
    wrapper.unmount()
  })
})
