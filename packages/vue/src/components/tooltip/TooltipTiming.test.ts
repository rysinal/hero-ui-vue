import { mount } from '@vue/test-utils'
import { TooltipRoot } from 'radix-vue'
import { expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { Tooltip } from './index'

it('holds a hovered tooltip open and cancels its pending close on re-entry', async () => {
  vi.useFakeTimers()
  const wrapper = mount({
    components: { Tooltip },
    template: '<Tooltip default-open :close-delay="300"><button>Hover</button></Tooltip>',
  })
  try {
    const trigger = wrapper.get('button')
    const radix = wrapper.getComponent(TooltipRoot)
    await trigger.trigger('pointerenter', { pointerType: 'mouse' })
    radix.vm.$emit('update:open', false)
    vi.advanceTimersByTime(299)
    await nextTick()
    expect(radix.props('open')).toBe(true)

    await trigger.trigger('pointerenter', { pointerType: 'mouse' })
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(radix.props('open')).toBe(true)

    radix.vm.$emit('update:open', false)
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(radix.props('open')).toBe(false)
  } finally {
    wrapper.unmount()
    vi.useRealTimers()
  }
})
