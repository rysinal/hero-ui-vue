import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, shallowRef, type VNode } from 'vue'
import { Modal } from '../modal'
import { Sheet } from './index'
import { normalizeSnapPoints, releaseSheet, sheetEase, sheetFade, sheetOffset, sheetStops } from './geometry'

function trigger(text: string) {
  return h(Sheet.Trigger, {}, () => h('button', { type: 'button' }, text))
}

function backdrop(title: string, children: () => VNode[] = () => [], attrs = {}) {
  return h(Sheet.Backdrop, attrs, () => h(Sheet.Content, {}, () => h(Sheet.Dialog, {}, () => [
    h(Sheet.Heading, {}, () => title),
    ...children(),
    h(Sheet.Close, {}, () => h('button', { type: 'button' }, 'Done')),
  ])))
}

let wrapper: VueWrapper | undefined
let host: HTMLDivElement | undefined
function mountExample(render: () => VNode) {
  host = document.createElement('div')
  document.body.append(host)
  wrapper = mount({ setup: () => render }, { attachTo: host })
  return wrapper
}

const dialog = () => document.querySelectorAll<HTMLElement>('[data-slot="sheet-dialog"]').item(document.querySelectorAll('[data-slot="sheet-dialog"]').length - 1)
const key = (element: HTMLElement, name: string) => element.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))

afterEach(() => {
  wrapper?.unmount()
  host?.remove()
  wrapper = undefined
  host = undefined
})

describe('Sheet', () => {
  it('labels the dialog, contains focus, and returns focus after Escape', async () => {
    const page = mountExample(() => h(Sheet, {}, () => [trigger('Show'), backdrop('Details')]))
    const button = page.get('button')
    ;(button.element as HTMLElement).focus()
    await button.trigger('click')
    await flushPromises()
    const panel = dialog()!
    expect(panel.getAttribute('role')).toBe('dialog')
    expect(document.getElementById(panel.getAttribute('aria-labelledby')!)?.textContent).toBe('Details')
    expect(document.activeElement).toBe(panel)
    expect(host?.hasAttribute('inert')).toBe(true)
    key(panel, 'Escape')
    await flushPromises()
    expect(document.querySelector('[data-slot="sheet-dialog"]')).toBeNull()
    expect(document.activeElement).toBe(button.element)
    expect(host?.hasAttribute('inert')).toBe(false)
  })

  it('allows explicit closure while escape and outside dismissal are disabled', async () => {
    const page = mountExample(() => h(Sheet, { isDismissable: false }, () => [trigger('Show'), backdrop('Details')]))
    await page.get('button').trigger('click')
    await flushPromises()
    key(dialog()!, 'Escape')
    document.querySelector<HTMLElement>('[data-sheet-scroll]')?.click()
    await flushPromises()
    expect(dialog()).toBeTruthy()
    dialog()?.querySelector('button')?.click()
    await flushPromises()
    expect(document.querySelector('[data-slot="sheet-dialog"]')).toBeNull()
  })

  it('dismisses only the active nested sheet and restores its trigger', async () => {
    const page = mountExample(() => h(Sheet, {}, () => [trigger('Show parent'), backdrop('Parent', () => [
      h(Sheet.NestedRoot, {}, () => [trigger('Show child'), backdrop('Child')]),
    ])]))
    await page.get('button').trigger('click')
    await flushPromises()
    const parent = dialog()!
    const childTrigger = parent.querySelector('button')!
    childTrigger.click()
    await flushPromises()
    expect(parent.closest('[data-slot="sheet-overlay"]')?.hasAttribute('inert')).toBe(true)
    expect(dialog()?.closest('[data-slot="sheet-content"]')?.getAttribute('data-stack-index')).toBe('1')
    key(dialog()!, 'Escape')
    await flushPromises()
    expect(dialog()).toBe(parent)
    expect(document.activeElement).toBe(childTrigger)
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('closes a sheet above a modal without dismissing or unlocking the modal', async () => {
    const page = mountExample(() => h(Modal, {}, () => [
      h(Modal.Trigger, { as: 'button' }, () => 'Show modal'),
      h(Modal.Backdrop, {}, () => h(Modal.Container, {}, () => h(Modal.Dialog, {}, () => [
        h(Modal.Heading, {}, () => 'Parent modal'),
        h(Sheet, {}, () => [trigger('Show sheet'), backdrop('Child sheet')]),
      ]))),
    ]))
    await page.get('button').trigger('click')
    await flushPromises()
    const parent = document.querySelector<HTMLElement>('[data-slot="modal-backdrop"]')!
    const childTrigger = parent.querySelector('button')!
    childTrigger.click()
    await flushPromises()
    expect(parent.hasAttribute('inert')).toBe(true)

    key(dialog()!, 'Escape')
    await flushPromises()
    expect(document.querySelector('[data-slot="sheet-dialog"]')).toBeNull()
    expect(parent.isConnected).toBe(true)
    expect(parent.hasAttribute('inert')).toBe(false)
    expect(document.activeElement).toBe(childTrigger)
    expect(document.documentElement.style.overflow).toBe('hidden')
  })

  it('keeps requested content mounted without locking the page after exit', async () => {
    const open = shallowRef(true)
    const emitted: boolean[] = []
    mountExample(() => h(Sheet, { isOpen: open.value, onAnimationEnd: (value) => emitted.push(value) }, () => [
      backdrop('Retained', undefined, { isExiting: true }),
    ]))
    await flushPromises()
    const initial = dialog()
    open.value = false
    await flushPromises()
    expect(dialog()).toBe(initial)
    expect(initial?.closest<HTMLElement>('[data-slot="sheet-overlay"]')?.style.display).toBe('none')
    expect(document.body.style.overflow).toBe('')
    open.value = true
    await flushPromises()
    expect(dialog()).toBe(initial)
    expect(emitted).toEqual([true, false, true])
  })
})

describe('sheet snap geometry', () => {
  it('normalizes legacy final values and keeps full detents inside the inset', () => {
    expect(normalizeSnapPoints([120, '50%', '100%'])).toEqual([120, '50%'])
    expect(sheetStops([150, 350, 150, 900], 700, 8)).toEqual([150, 350, 708])
    expect(sheetOffset(150, 708, true)).toBe(558)
    expect(sheetOffset(150, 708, false)).toBe(150)
    expect(sheetFade(350, [150, 350, 708])).toBe(0)
    expect(sheetFade(529, [150, 350, 708])).toBe(0.5)
  })

  it('honors release velocity, the first detent, and non-dismissable state', () => {
    const args = { stops: [148, 355, 720], start: 148, reveal: 420, velocity: 1, dismissable: true }
    expect(releaseSheet(args)).toBe(720)
    expect(releaseSheet({ ...args, reveal: 150, velocity: 0 })).toBe(148)
    expect(releaseSheet({ ...args, reveal: 60, velocity: -0.2 })).toBe(0)
    expect(releaseSheet({ ...args, reveal: 60, velocity: -1, dismissable: false })).toBe(148)
    expect(sheetEase(0)).toBe(0)
    expect(sheetEase(1)).toBeCloseTo(1)
  })
})
