import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ListBox, ListBoxItem } from './index'

enableAutoUnmount(afterEach)

const press = (keyName: string) =>
  new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true })

const option = (value: string, label = value, extra: Record<string, unknown> = {}) =>
  h(ListBoxItem, { value, ...extra }, () => label)

const mountList = (props: Record<string, unknown> = {}) =>
  mount(ListBox, {
    attachTo: document.body,
    props: { ariaLabel: 'Fruit', ...props },
    slots: {
      default: () => [
        option('apple', 'Apple'),
        option('banana', 'Banana', { isDisabled: true }),
        option('cherry', 'Cherry'),
      ],
    },
  })

const flush = async () => { await nextTick(); await nextTick() }

describe('ListBox keyboard navigation', () => {
  it('keeps a single roving tab stop and skips the disabled option', async () => {
    const wrapper = mountList()
    await flush()

    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(options).toHaveLength(3)

    let tabbables = options.filter((el) => el.tabIndex === 0)
    expect(tabbables).toHaveLength(1)
    expect(tabbables[0]).toBe(options[0])

    list.dispatchEvent(press('ArrowDown'))
    await flush()
    tabbables = options.filter((el) => el.tabIndex === 0)
    expect(tabbables).toHaveLength(1)
    // Banana is disabled, so the spotlight jumps Apple -> Cherry.
    expect(tabbables[0]).toBe(options[2])
  })

  it('moves Home/End', async () => {
    const wrapper = mountList()
    await flush()
    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]

    list.dispatchEvent(press('End'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])

    list.dispatchEvent(press('Home'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[0])
  })

  it('continues keyboard navigation from the option focused by the mouse', async () => {
    const wrapper = mountList({ selectionMode: 'single' })
    await flush()
    const [apple, , cherry] = wrapper.findAll<HTMLElement>('[role="option"]')

    cherry!.element.focus()
    await cherry!.trigger('click')
    cherry!.element.dispatchEvent(press('ArrowUp'))
    await flush()

    expect(document.activeElement).toBe(apple!.element)
    expect(cherry!.attributes('aria-selected')).toBe('true')
  })

  it('does type-ahead to an option by its text', async () => {
    const wrapper = mountList()
    await flush()
    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]

    list.dispatchEvent(press('c'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])
  })

  it('selects the active option on Enter', async () => {
    const wrapper = mountList()
    await flush()
    const list = wrapper.element as HTMLElement

    list.dispatchEvent(press('ArrowDown')) // cherry (banana disabled)
    await flush()
    const cherry = [...list.querySelectorAll('[role="option"]')][2] as HTMLElement
    cherry.dispatchEvent(press('Enter'))
    await flush()

    expect(wrapper.emitted('selection-change')?.[0]).toEqual([['cherry']])
  })
})
