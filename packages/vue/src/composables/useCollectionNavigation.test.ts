import { describe, expect, it, vi } from 'vitest'
import { useCollectionNavigation } from './useCollectionNavigation'

const makeKeydown = (key: string) =>
  new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })

const makeItems = (keys: (string | number)[], disabled: (string | number)[] = []) => {
  const nav = useCollectionNavigation({ loop: true })
  const elements = new Map<string | number, HTMLElement>()

  keys.forEach((key) => {
    const el = document.createElement('div')
    el.tabIndex = 0
    const focus = vi.fn(() => {
      el.dispatchEvent(new Event('focus'))
    })
    el.focus = focus
    document.body.appendChild(el)
    elements.set(key, el)
    nav.register(key, {
      el,
      isDisabled: () => disabled.includes(key),
      textValue: () => String(key),
    })
  })

  return { nav, elements, cleanup: () => elements.forEach((el) => el.remove()) }
}

describe('useCollectionNavigation', () => {
  it('moves with ArrowDown/Up and wraps, skipping disabled items', () => {
    const { nav, cleanup } = makeItems(['a', 'b', 'c'], ['b'])
    nav.reset()
    expect(nav.activeKey.value).toBe('a')

    nav.onKeydown(makeKeydown('ArrowDown')) // skips b
    expect(nav.activeKey.value).toBe('c')

    nav.onKeydown(makeKeydown('ArrowDown')) // wraps to a
    expect(nav.activeKey.value).toBe('a')

    nav.onKeydown(makeKeydown('ArrowUp'))
    expect(nav.activeKey.value).toBe('c')
    cleanup()
  })

  it('jumps Home/End', () => {
    const { nav, cleanup } = makeItems(['a', 'b', 'c'])
    nav.reset()
    nav.onKeydown(makeKeydown('End'))
    expect(nav.activeKey.value).toBe('c')
    nav.onKeydown(makeKeydown('Home'))
    expect(nav.activeKey.value).toBe('a')
    cleanup()
  })

  it('navigates to a virtual option before its element is mounted', () => {
    const nav = useCollectionNavigation({ activedescendant: true })
    const reveal = vi.fn()
    const items = new Map([1, 2, 3].map((key) => [key, {
      isDisabled: () => key === 2,
      textValue: () => String(key),
    }] as const))
    nav.setVirtualCollection({ items: () => items, reveal })
    nav.onKeydown(makeKeydown('ArrowDown'))
    nav.onKeydown(makeKeydown('ArrowDown'))
    expect(nav.activeKey.value).toBe(3)
    expect(nav.activeElement()).toBeNull()
    expect(reveal.mock.calls).toEqual([[1], [3]])

    const el = document.createElement('div')
    el.focus = vi.fn()
    nav.register(3, { el, ...items.get(3)! })
    expect(nav.activeElement()).toBe(el)
    expect(el.focus).not.toHaveBeenCalled()
  })

  it('moves by a row in grid mode', () => {
    const nav = useCollectionNavigation({ columnCount: 3, loop: true })
    const els = [...'abcdefg'].map((k) => {
      const el = document.createElement('div')
      el.focus = vi.fn()
      document.body.appendChild(el)
      nav.register(k, { el, isDisabled: () => false, textValue: () => k })
      return el
    })
    nav.reset()
    expect(nav.activeKey.value).toBe('a')
    nav.onKeydown(makeKeydown('ArrowDown')) // +3
    expect(nav.activeKey.value).toBe('d')
    nav.onKeydown(makeKeydown('ArrowRight')) // +1
    expect(nav.activeKey.value).toBe('e')
    els.forEach((el) => el.remove())
  })

  it('does type-ahead by leading text', () => {
    vi.useFakeTimers()
    const { nav, cleanup } = makeItems(['apple', 'banana', 'cherry'])
    nav.reset()
    nav.onKeydown(makeKeydown('b'))
    expect(nav.activeKey.value).toBe('banana')
    nav.onKeydown(makeKeydown('e')) // resets buffer after timeout
    vi.advanceTimersByTime(600)
    nav.onKeydown(makeKeydown('c'))
    expect(nav.activeKey.value).toBe('cherry')
    vi.useRealTimers()
    cleanup()
  })

  it('exposes roving state and forgets a removed active item', () => {
    const { nav, cleanup } = makeItems(['a', 'b'])
    nav.reset()
    expect(nav.isActive('a')).toBe(true)
    expect(nav.isActive('b')).toBe(false)
    nav.unregister('a')
    expect(nav.activeKey.value).toBeUndefined()
    cleanup()
  })
})
