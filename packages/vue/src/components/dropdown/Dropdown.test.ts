import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import BasicDropdown from './__fixtures__/BasicDropdown.vue'
import MultipleSelectableDropdown from './__fixtures__/MultipleSelectableDropdown.vue'
import SelectableDropdown from './__fixtures__/SelectableDropdown.vue'
import { Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownSection, DropdownSubmenuTrigger, DropdownTrigger } from './index'

const flush = () => new Promise((resolve) => setTimeout(resolve, 120))

enableAutoUnmount(afterEach)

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

  it('keeps single and multiple selections independent of each other and plain actions', async () => {
    const action = vi.fn()
    const wrapper = mount({
      components: { Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownSection, DropdownTrigger },
      data: () => ({ format: ['bold'], alignment: ['left'], action }),
      template: `
        <Dropdown default-open>
          <DropdownTrigger><button>Actions</button></DropdownTrigger>
          <DropdownPopover>
            <DropdownMenu @action="action">
              <DropdownSection title="Command">
                <DropdownItem value="paste">Paste</DropdownItem>
              </DropdownSection>
              <DropdownSection v-model:selected-keys="format" selection-mode="multiple" title="Format">
                <DropdownItem value="bold">Bold</DropdownItem>
                <DropdownItem value="italic">Italic</DropdownItem>
              </DropdownSection>
              <DropdownSection v-model:selected-keys="alignment" selection-mode="single" title="Alignment">
                <DropdownItem value="left">Left</DropdownItem>
                <DropdownItem value="center">Center</DropdownItem>
              </DropdownSection>
            </DropdownMenu>
          </DropdownPopover>
        </Dropdown>
      `,
    }, { attachTo: document.body })
    try {
      await flush()
      const item = (text: string) => [...document.querySelectorAll<HTMLElement>('[data-slot="menu-item"]')]
        .find((element) => element.textContent?.trim() === text)!
      expect(item('Paste').getAttribute('role')).toBe('menuitem')
      expect(item('Bold').getAttribute('role')).toBe('menuitemcheckbox')
      expect(item('Left').getAttribute('role')).toBe('menuitemradio')
      item('Italic').click()
      item('Center').click()
      await wrapper.vm.$nextTick()
      expect(wrapper.vm.format).toEqual(['bold', 'italic'])
      expect(wrapper.vm.alignment).toEqual(['center'])
      expect(item('Left').getAttribute('aria-checked')).toBe('false')
      item('Paste').click()
      expect(action).toHaveBeenLastCalledWith('paste')
    } finally {
      wrapper.unmount()
    }
  })

  it('only opens a long-press trigger after a hold or the Alt keyboard shortcut', async () => {
    const onOpenChange = vi.fn()
    const wrapper = mount({
      components: { Dropdown, DropdownTrigger },
      data: () => ({ onOpenChange }),
      template: `
        <Dropdown trigger="longPress" :is-open="false" @open-change="onOpenChange">
          <DropdownTrigger><button>Actions</button></DropdownTrigger>
        </Dropdown>
      `,
    }, { attachTo: document.body })
    vi.useFakeTimers()
    try {
      const trigger = wrapper.get('button')
      trigger.element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }))
      await vi.advanceTimersByTimeAsync(150)
      trigger.element.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, button: 0 }))
      trigger.element.click()
      await vi.advanceTimersByTimeAsync(500)
      expect(onOpenChange).not.toHaveBeenCalled()
      trigger.element.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter' }))
      await wrapper.vm.$nextTick()
      expect(onOpenChange).not.toHaveBeenCalled()
      trigger.element.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowDown', altKey: true }))
      await wrapper.vm.$nextTick()
      expect(onOpenChange.mock.calls).toEqual([[true]])

      onOpenChange.mockClear()
      trigger.element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }))
      await vi.advanceTimersByTimeAsync(500)
      expect(onOpenChange.mock.calls).toEqual([[true]])
    } finally {
      wrapper.unmount()
      vi.useRealTimers()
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
