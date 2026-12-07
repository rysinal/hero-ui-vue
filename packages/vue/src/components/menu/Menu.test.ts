import { mount } from '@vue/test-utils'
import { nextTick, shallowRef } from 'vue'
import { afterEach, assert, describe, expect, it, vi } from 'vitest'
import { Description, Header, Kbd, Label, Menu, MenuRoot, MenuItem, MenuItemIndicator, MenuSection, type MenuSelection } from '../../index'

const wrappers: { unmount(): void }[] = []
const components = { Description, Header, Kbd, Label, Menu, MenuRoot, MenuItem, MenuItemIndicator, MenuSection }

async function render(template: string, setup = () => ({})) {
  const wrapper = mount({ components, template, setup }, { attachTo: document.body })
  wrappers.push(wrapper)
  await nextTick()
  await nextTick()
  return wrapper
}

afterEach(() => wrappers.splice(0).forEach((wrapper) => wrapper.unmount()))

describe('Menu', () => {
  it('renders inline and dispatches item and menu actions, but not for disabled keys', async () => {
    expect(Menu.Root).toBe(MenuRoot)
    expect(Menu.Item).toBe(MenuItem)
    expect(Menu.Item.Indicator).toBe(MenuItemIndicator)
    expect(Menu.Section).toBe(MenuSection)
    const action = vi.fn()
    const ownAction = vi.fn()
    const close = vi.fn()
    const payload = { path: 'notes' }
    const wrapper = await render(`
      <MenuRoot :disabled-keys="['delete']" aria-label="Actions" @action="action" @close="close">
        <MenuItem id="open" :value="payload" @action="ownAction"><Label>Open</Label></MenuItem>
        <MenuItem id="delete" href="#delete"><Label>Delete</Label></MenuItem>
      </MenuRoot>
    `, () => ({ action, ownAction, close, payload }))
    expect(wrapper.get('[role="menu"]').attributes('data-slot')).toBe('menu')
    expect(document.querySelector('[data-slot="dropdown-popover"]')).toBeNull()
    const [open, disabled] = wrapper.findAll('[role="menuitem"]')
    assert(open && disabled)
    await disabled.trigger('click')
    expect(disabled.attributes('aria-disabled')).toBe('true')
    expect(disabled.attributes('href')).toBeUndefined()
    expect(action).not.toHaveBeenCalled()
    await open.trigger('keydown', { key: 'Enter' })
    expect(action).toHaveBeenCalledOnce()
    expect(action).toHaveBeenCalledWith('open', payload)
    expect(ownAction).toHaveBeenCalledWith('open', payload)
    expect(close).toHaveBeenCalledOnce()
  })

  it('moves focus with arrows, Home, End, and type-ahead without activating a row', async () => {
    const action = vi.fn()
    const wrapper = await render(`
      <Menu :disabled-keys="['disabled']" aria-label="Actions" auto-focus @action="action">
        <MenuItem id="new"><Label>New file</Label></MenuItem>
        <MenuItem id="disabled"><Label>Disabled</Label></MenuItem>
        <MenuItem id="copy"><Label>Copy link</Label></MenuItem>
        <MenuItem id="rename"><Label>Rename</Label></MenuItem>
      </Menu>
    `, () => ({ action }))
    const [first, , copy, last] = wrapper.findAll('[role="menuitem"]')
    assert(first && copy && last)
    expect(document.activeElement).toBe(first.element)
    await first.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(copy.element)
    await copy.trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(last.element)
    await last.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(first.element)
    await first.trigger('keydown', { key: 'c' })
    expect(document.activeElement).toBe(copy.element)
    await copy.trigger('keydown', { key: ' ' })
    expect(action).not.toHaveBeenCalled()
    await copy.trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(first.element)
    expect(wrapper.findAll('[tabindex="0"]')).toHaveLength(1)
    expect(action).not.toHaveBeenCalled()
  })

  it('labels sections and descriptions, and supports independent section selection', async () => {
    const wrapper = await render(`
      <Menu aria-label="Options">
        <MenuSection selection-mode="single" :default-selected-keys="['list']" disallow-empty-selection>
          <Header>View</Header>
          <MenuItem id="list"><MenuItemIndicator type="dot"/><Label>List</Label></MenuItem>
          <MenuItem id="grid"><Label>Grid</Label><Description>Tiles</Description><Kbd slot="keyboard">G</Kbd></MenuItem>
        </MenuSection>
        <MenuSection selection-mode="multiple" :default-selected-keys="['status']">
          <Header>Columns</Header>
          <MenuItem id="status"><MenuItemIndicator /><Label>Status</Label></MenuItem>
        </MenuSection>
      </Menu>
    `)
    const view = wrapper.findAll('[role="group"]')[0]
    assert(view)
    expect(view.attributes('aria-labelledby')).toBe(view.get('header').attributes('id'))
    const [list, grid] = view.findAll('[role="menuitemradio"]')
    assert(list && grid)
    expect(list.attributes('aria-checked')).toBe('true')
    expect(list.get('[data-slot="menu-item-indicator"]').attributes('data-visible')).toBe('true')
    expect(grid.attributes('aria-labelledby')).toBe(grid.get('[data-slot="label"]').attributes('id'))
    expect(grid.attributes('aria-describedby')?.split(' ')).toEqual([
      grid.get('[data-slot="description"]').attributes('id'), grid.get('kbd').attributes('id'),
    ])
    await grid.trigger('keydown', { key: ' ' })
    expect(grid.attributes('aria-checked')).toBe('true')
    expect(list.attributes('aria-checked')).toBe('false')
    expect(wrapper.get('[role="menuitemcheckbox"]').attributes('aria-checked')).toBe('true')
  })

  it('emits controlled single selection and preserves the last item when required', async () => {
    const change = vi.fn()
    const keys = shallowRef<MenuSelection>(new Set(['a']))
    const wrapper = await render(`
      <Menu :selected-keys="keys" disallow-empty-selection aria-label="View" selection-mode="single" @selection-change="change">
        <MenuItem id="a">A</MenuItem><MenuItem id="b">B</MenuItem>
      </Menu>
    `, () => ({ keys, change }))
    const [a, b] = wrapper.findAll('[role="menuitemradio"]')
    assert(a && b)
    await a.trigger('click')
    expect(change).not.toHaveBeenCalled()
    await b.trigger('click')
    expect(change).toHaveBeenCalledWith(new Set(['b']))
    expect(a.attributes('aria-checked')).toBe('true')
    keys.value = new Set(['b'])
    await nextTick()
    expect(b.attributes('aria-checked')).toBe('true')
  })

  it('selects all enabled items and keeps multi-selection open on Space', async () => {
    const change = vi.fn()
    const close = vi.fn()
    const wrapper = await render(`
      <Menu :disabled-keys="new Set(['b'])" aria-label="Columns" selection-mode="multiple" @selection-change="change" @close="close">
        <MenuItem id="a">A</MenuItem><MenuItem id="b">B</MenuItem><MenuItem id="c">C</MenuItem>
      </Menu>
    `, () => ({ change, close }))
    const [a, b, c] = wrapper.findAll('[role="menuitemcheckbox"]')
    assert(a && b && c)
    await a.trigger('keydown', { key: 'a', ctrlKey: true })
    expect(change).toHaveBeenLastCalledWith('all')
    expect(b.attributes('aria-checked')).toBe('false')
    expect(c.attributes('aria-checked')).toBe('true')
    await c.trigger('keydown', { key: ' ' })
    expect(change).toHaveBeenLastCalledWith(new Set(['a']))
    expect(close).not.toHaveBeenCalled()
    await a.trigger('keydown', { key: 'Enter' })
    expect(close).toHaveBeenCalledOnce()
  })

  it('extends a keyboard range across enabled items and shrinks it in reverse', async () => {
    const wrapper = await render(`
      <Menu :disabled-keys="['b']" aria-label="Columns" auto-focus selection-mode="multiple">
        <MenuItem id="a">A</MenuItem><MenuItem id="b">B</MenuItem><MenuItem id="c">C</MenuItem>
      </Menu>
    `)
    const [a, b, c] = wrapper.findAll('[role="menuitemcheckbox"]')
    assert(a && b && c)
    await a.trigger('keydown', { key: ' ' })
    await a.trigger('keydown', { key: 'ArrowDown', shiftKey: true })
    expect(document.activeElement).toBe(c.element)
    expect(a.attributes('aria-checked')).toBe('true')
    expect(b.attributes('aria-checked')).toBe('false')
    expect(c.attributes('aria-checked')).toBe('true')
    await c.trigger('keydown', { key: 'ArrowUp', shiftKey: true })
    expect(c.attributes('aria-checked')).toBe('false')
  })

  it('renders a reactive item collection and its empty state', async () => {
    const files = shallowRef([{ id: 'roadmap', label: 'Roadmap' }])
    const wrapper = await render(`
      <Menu :items="files" aria-label="Recent files">
        <template #item="{ item }"><MenuItem :id="item.id"><Label>{{ item.label }}</Label></MenuItem></template>
        <template #empty>No recent files</template>
      </Menu>
    `, () => ({ files }))
    expect(wrapper.get('[role="menuitem"]').text()).toBe('Roadmap')
    files.value = []
    await nextTick()
    await nextTick()
    expect(wrapper.get('[role="menu"]').attributes('data-empty')).toBe('true')
    expect(wrapper.get('[role="menuitem"]').text()).toBe('No recent files')
    files.value = [{ id: 'notes', label: 'Notes' }]
    await nextTick()
    await nextTick()
    expect(wrapper.get('[role="menuitem"]').text()).toBe('Notes')
  })
})
