import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ScrollShadow from './ScrollShadow.vue'

type AnimationFrameCallback = Parameters<typeof window.requestAnimationFrame>[0]

afterEach(() => vi.unstubAllGlobals())

describe('ScrollShadow scroll positions', () => {
  it('keeps controlled edge masks independent of disabled detection', async () => {
    const wrapper = mount(ScrollShadow, { props: { isEnabled: false, orientation: 'horizontal', visibility: 'both' } })
    expect(wrapper.attributes('data-scroll-shadow-mode')).toBe('manual')
    expect(wrapper.attributes('data-left-right-scroll')).toBe('true')
    await wrapper.setProps({ visibility: 'auto' })
    expect(wrapper.attributes('data-left-right-scroll')).toBeUndefined()
    expect(wrapper.attributes('data-left-scroll')).toBeUndefined()
    wrapper.unmount()
  })

  it('recalculates direction and clears the fade when content shrinks without a scroll event', async () => {
    let pending: AnimationFrameCallback | undefined
    vi.stubGlobal('requestAnimationFrame', (callback: AnimationFrameCallback) => { pending = callback; return 1 })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    const flushFrame = async () => {
      const callback = pending
      pending = undefined
      expect(callback).toBeDefined()
      callback?.(0)
      await nextTick()
    }
    let total = 300
    const wrapper = mount(ScrollShadow, { props: { offset: 5 }, slots: { default: '<p>Content</p>' } })
    Object.defineProperties(wrapper.element, { scrollHeight: { get: () => total }, clientHeight: { value: 100 } })
    await nextTick()
    await nextTick()
    expect(wrapper.attributes('data-bottom-scroll')).toBe('true')

    wrapper.element.scrollTop = 50
    await wrapper.trigger('scroll')
    await flushFrame()
    expect(wrapper.attributes('data-top-bottom-scroll')).toBe('true')
    expect(wrapper.attributes('data-top-scroll')).toBeUndefined()

    total = 100
    wrapper.element.scrollTop = 0
    wrapper.get('p').element.textContent = 'Short'
    await nextTick()
    await flushFrame()
    expect(wrapper.attributes('data-top-scroll')).toBe('false')
    expect(wrapper.attributes('data-bottom-scroll')).toBe('false')
    expect(wrapper.attributes('data-top-bottom-scroll')).toBeUndefined()
    expect(wrapper.emitted('visibilityChange')).toEqual([['bottom'], ['both'], ['none']])
    wrapper.unmount()
  })
})
