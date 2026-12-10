import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ToastHarness from './__fixtures__/ToastHarness.vue'
import CustomIndicatorToast from './__fixtures__/CustomIndicatorToast.vue'
import StackedToasts from './__fixtures__/StackedToasts.vue'
import { ToastNamespace as Toast } from './namespace'
import { ToastQueue, createToast } from './queue'
import { DEFAULT_TOAST_WIDTH } from './constants'

const flush = async () => {
  await nextTick()
  await nextTick()
}

describe('ToastQueue', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('adds and auto-dismisses after the timeout', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)

    toast('Saved')
    expect(queue.toasts).toHaveLength(1)

    vi.advanceTimersByTime(4000)
    expect(queue.toasts).toHaveLength(0)
  })

  it('keeps a toast with timeout 0 until it is closed', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)

    const key = toast('Uploading', { timeout: 0 })
    vi.advanceTimersByTime(60_000)
    expect(queue.toasts).toHaveLength(1)

    toast.close(key)
    expect(queue.toasts).toHaveLength(0)
  })

  it('pauses and resumes the countdown', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)

    toast('Saved')
    vi.advanceTimersByTime(2000)
    queue.pauseAll()
    // While paused the remaining time must not tick down.
    vi.advanceTimersByTime(10_000)
    expect(queue.toasts).toHaveLength(1)

    queue.resumeAll()
    vi.advanceTimersByTime(2000)
    expect(queue.toasts).toHaveLength(0)
  })

  it('suspends newly queued notifications until every pause reason is cleared', () => {
    const queue = new ToastQueue()
    const visibility = Symbol('visibility')
    queue.pauseAll(visibility)
    queue.pauseAll()
    queue.add({ title: 'Saved' }, { timeout: 100 })
    queue.resumeAll(visibility)
    vi.advanceTimersByTime(200)
    expect(queue.toasts).toHaveLength(1)
    queue.resumeAll()
    vi.advanceTimersByTime(100)
    expect(queue.toasts).toHaveLength(0)
  })

  it('applies a variant per helper', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)

    toast.success('yes')
    toast.danger('no')
    toast.warning('careful')
    toast.info('fyi')

    expect(queue.toasts.map((t) => t.variant)).toEqual([
      'success',
      'danger',
      'warning',
      'accent',
    ])
  })

  it('settles a promise without moving its toast to a new node', async () => {
    vi.useRealTimers()
    const queue = new ToastQueue()
    const toast = createToast(queue)

    const key = toast.promise(Promise.resolve('done'), {
      error: 'Failed',
      loading: 'Working',
      success: (data) => `Got ${data}`,
    })

    expect(queue.toasts[0]?.isLoading).toBe(true)
    await flush()

    expect(queue.toasts).toHaveLength(1)
    expect(queue.toasts[0]?.key).toBe(key)
    expect(queue.toasts[0]?.isLoading).not.toBe(true)
    expect(queue.toasts[0]?.title).toBe('Got done')
    expect(queue.toasts[0]?.variant).toBe('success')
  })

  it('updates in place and preserves the running countdown unless timeout is supplied', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)
    const onClose = vi.fn()
    const key = toast('first', { onClose, timeout: 500 })
    toast('second', { timeout: 0 })
    vi.advanceTimersByTime(400)

    expect(toast.update(key, 'first updated')).toBe(key)
    expect(queue.toasts.map((item) => item.title)).toEqual(['first updated', 'second'])
    vi.advanceTimersByTime(100)
    expect(queue.toasts.map((item) => item.title)).toEqual(['second'])
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('starts a countdown on update and fires an existing onClose only once', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)
    const onClose = vi.fn()
    const key = toast('loading', { isLoading: true, onClose, timeout: 0 })

    toast.update(key, 'saved', { timeout: 100, variant: 'success' })
    vi.advanceTimersByTime(100)
    toast.clear()
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('reports a rejected promise as a danger toast', async () => {
    vi.useRealTimers()
    const queue = new ToastQueue()
    const toast = createToast(queue)

    toast.promise(Promise.reject(new Error('nope')), {
      error: (error) => `Failed: ${error.message}`,
      loading: 'Working',
      success: 'Done',
    })
    await flush()

    expect(queue.toasts[0]?.title).toBe('Failed: nope')
    expect(queue.toasts[0]?.variant).toBe('danger')
  })

  it('clears every toast', () => {
    const queue = new ToastQueue()
    const toast = createToast(queue)

    toast('one')
    toast('two')
    toast.clear()

    expect(queue.toasts).toHaveLength(0)
  })
})

describe('ToastProvider', () => {
  it('shows the built-in layout and keeps forced expansion separate from timers', async () => {
    vi.useFakeTimers()
    const queue = new ToastQueue({ maxVisibleToasts: 2 })
    queue.add({ title: 'First' }, { timeout: 100 })
    queue.add({ title: 'Second' }, { timeout: 200 })
    queue.add({ title: 'Third' }, { timeout: 300 })
    const wrapper = mount(Toast.Provider, { attachTo: document.body, props: { isExpanded: true, queue } })
    try {
      const visible = wrapper.findAll('[data-slot="toast"]:not([data-hidden])')
      expect(visible.map((item) => item.text())).toEqual(['Third', 'Second'])
      expect(visible.map((item) => item.attributes('tabindex'))).toEqual(['0', '0'])
      expect(wrapper.attributes('data-expanded')).toBe('true')
      vi.advanceTimersByTime(320)
      expect(queue.toasts).toHaveLength(0)
    } finally {
      wrapper.unmount()
      vi.useRealTimers()
    }
  })

  it('expands on the exact keyboard shortcut and collapses on Escape', async () => {
    const queue = new ToastQueue()
    queue.add({ title: 'First' }, { timeout: 0 })
    queue.add({ title: 'Second' }, { timeout: 0 })
    const wrapper = mount(Toast.Provider, { attachTo: document.body, props: { queue } })
    try {
      document.dispatchEvent(new KeyboardEvent('keydown', { altKey: true, ctrlKey: true, code: 'KeyT' }))
      await flush()
      expect(wrapper.attributes('data-expanded')).toBeUndefined()
      document.dispatchEvent(new KeyboardEvent('keydown', { altKey: true, code: 'KeyT', cancelable: true }))
      await flush()
      expect(document.activeElement).toBe(wrapper.element)
      expect(wrapper.attributes('data-expanded')).toBe('true')
      await wrapper.trigger('keydown', { key: 'Escape' })
      expect(wrapper.attributes('data-expanded')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })

  it('renders queued toasts and marks the frontmost one', async () => {
    const wrapper = mount(ToastHarness, { attachTo: document.body })
    await flush()

    const toasts = wrapper.findAll('[data-slot="toast"]')
    expect(toasts).toHaveLength(2)
    // Newest first, so the last one added is in front.
    expect(toasts[0]?.attributes('data-frontmost')).toBe('true')
    expect(toasts[1]?.attributes('data-frontmost')).toBeUndefined()
    expect(toasts[0]?.text()).toContain('Second')

    wrapper.unmount()
  })

  it('emits the slot names React does, so the shipped CSS matches', async () => {
    const wrapper = mount(ToastHarness, { attachTo: document.body })
    await flush()

    // `.toast__indicator [data-slot="toast-default-icon"]` sizes the fallback
    // icon; without the slot that rule never matches and the glyph is unbounded.
    const defaultIcon = wrapper.find('[data-slot="toast-default-icon"]')
    expect(defaultIcon.exists()).toBe(true)
    // The slot belongs on the icon itself, not on the indicator wrapper.
    expect(defaultIcon.attributes('data-slot')).not.toBe('toast-indicator')

    expect(wrapper.find('[data-slot="toast-close"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="toast-action-button"]').exists()).toBe(true)
    // The pre-rename names must be gone, or consumers get both contracts.
    expect(wrapper.find('[data-slot="toast-close-button"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="toast-action"]').exists()).toBe(false)

    wrapper.unmount()
  })

  it('drops the default icon when the caller supplies its own', async () => {
    const wrapper = mount(CustomIndicatorToast, { attachTo: document.body })
    await flush()

    expect(wrapper.find('[data-slot="custom-icon"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="toast-default-icon"]').exists()).toBe(false)

    wrapper.unmount()
  })

  it('exposes the queue class on the namespace, as Toast.Queue', () => {
    expect(Toast.Queue).toBe(ToastQueue)
    expect(new Toast.Queue({ maxVisibleToasts: 2 }).maxVisibleToasts).toBe(2)
  })

  // toast.css sizes the region with `sm:min-w-(--toast-width)` and every toast is
  // absolutely positioned inside it, so an unset variable collapses the region to
  // zero width and each toast shrink-wraps to its longest word. jsdom does no
  // layout, so only the variable itself can be asserted here.
  it('sets the width variable the stylesheet sizes the region with', async () => {
    const wrapper = mount(ToastHarness, { attachTo: document.body })
    await flush()

    const region = wrapper.get('[data-slot="toast-region"]')
    expect(region.attributes('style')).toContain(`--toast-width: ${DEFAULT_TOAST_WIDTH}px`)

    wrapper.unmount()
  })

  it('numbers the stack so each toast knows its depth', async () => {
    const wrapper = mount(ToastHarness, { attachTo: document.body })
    await flush()

    const toasts = wrapper.findAll('[data-slot="toast"]')
    expect(toasts.map((toast) => toast.attributes('data-index'))).toEqual(['0', '1'])

    wrapper.unmount()
  })

  it('announces new toasts through a polite live region', async () => {
    const wrapper = mount(ToastHarness, { attachTo: document.body })
    await flush()

    const region = wrapper.get('[data-slot="toast-region"]')
    expect(region.attributes('role')).toBe('region')
    expect(region.attributes('aria-live')).toBe('polite')
    // Only newly added toasts should be announced, not removals/timer ticks.
    expect(region.attributes('aria-relevant')).toBe('additions')
    expect(region.attributes('aria-label')).toBe('Notifications')

    wrapper.unmount()
  })

  it('uses the polite status role for ordinary toasts', async () => {
    const wrapper = mount(ToastHarness, { attachTo: document.body })
    await flush()

    const toasts = wrapper.findAll('[data-slot="toast"]')
    expect(toasts.map((toast) => toast.attributes('role'))).toEqual(['status', 'status'])

    wrapper.unmount()
  })

  it('escalates danger toasts to an assertive alertdialog', async () => {
    const wrapper = mount(StackedToasts, { attachTo: document.body })
    await flush()

    const danger = wrapper.get('[data-variant="danger"]')
    expect(danger.attributes('role')).toBe('alertdialog')
    // Non-danger variants stay polite even within the same stack.
    expect(wrapper.get('[data-variant="success"]').attributes('role')).toBe('status')
    expect(wrapper.findAll('[data-variant="default"]')[0]!.attributes('role')).toBe('status')

    wrapper.unmount()
  })

  it('hides toasts stacked past the visibility limit from AT and tab order', async () => {
    const wrapper = mount(StackedToasts, { attachTo: document.body })
    await flush()

    const toasts = wrapper.findAll('[data-slot="toast"]')
    expect(toasts).toHaveLength(4)

    // Newest first: the first three stay interactive, the oldest is inert.
    const [first, second, third, oldest] = toasts
    for (const toast of [first, second, third]) {
      expect(toast!.attributes('inert')).toBeUndefined()
      expect(toast!.attributes('aria-hidden')).toBeUndefined()
      expect(toast!.attributes('data-hidden')).toBeUndefined()
    }
    expect(oldest!.attributes('inert')).toBeDefined()
    expect(oldest!.attributes('aria-hidden')).toBe('true')
    expect(oldest!.attributes('data-hidden')).toBe('true')

    wrapper.unmount()
  })
})
