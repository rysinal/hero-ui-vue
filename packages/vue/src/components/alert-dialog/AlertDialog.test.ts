import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogContainer,
  AlertDialogDialog,
  AlertDialogHeader,
  AlertDialogHeading,
  AlertDialogTrigger,
} from './index'

enableAutoUnmount(afterEach)

afterEach(() => {
  document.body.innerHTML = ''
})

const flush = async () => {
  await nextTick()
  await Promise.resolve()
  await new Promise((resolve) => setTimeout(resolve, 60))
  await nextTick()
}

const createAlertDialog = () =>
  mount(
    {
      components: {
        AlertDialog,
        AlertDialogBackdrop,
        AlertDialogBody,
        AlertDialogContainer,
        AlertDialogDialog,
        AlertDialogHeader,
        AlertDialogHeading,
        AlertDialogTrigger,
      },
      template: `
        <AlertDialog>
          <AlertDialogTrigger data-test="trigger">Delete</AlertDialogTrigger>
          <AlertDialogBackdrop>
            <AlertDialogContainer>
              <AlertDialogDialog>
                <AlertDialogHeader>
                  <AlertDialogHeading>Are you sure?</AlertDialogHeading>
                </AlertDialogHeader>
                <AlertDialogBody>This cannot be undone.</AlertDialogBody>
                <button data-test="regular-action" type="button">Keep open</button>
                <button data-test="close-action" slot="close" type="button">Cancel</button>
              </AlertDialogDialog>
            </AlertDialogContainer>
          </AlertDialogBackdrop>
        </AlertDialog>
      `,
    },
    { attachTo: document.body },
  )

describe('AlertDialog animation state', () => {
  it('clears data-entering once the enter animation settles', async () => {
    const wrapper = createAlertDialog()

    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flush()

    const backdrop = document.querySelector('[data-slot="alert-dialog-backdrop"]')
    expect(backdrop).not.toBeNull()
    // data-entering must not stay pinned on forever, otherwise the enter
    // animation class never unloads and will-change is never released.
    expect(backdrop?.getAttribute('data-entering')).not.toBe('true')
  })

  it('labels the dialog with its heading', async () => {
    const wrapper = createAlertDialog()

    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flush()

    const dialog = document.querySelector('[data-slot="alert-dialog-dialog"]')
    const heading = document.querySelector('[data-slot="alert-dialog-heading"]')

    expect(document.activeElement).toBe(dialog)
    expect(heading?.id).toBeTruthy()
    expect(dialog?.getAttribute('aria-labelledby')).toBe(heading?.id)
  })

  it('locks background scroll while open', async () => {
    const wrapper = createAlertDialog()
    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flush()
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('closes from a slot="close" control but not an ordinary action', async () => {
    const wrapper = createAlertDialog()
    const trigger = wrapper.get<HTMLElement>('[data-test="trigger"]')
    trigger.element.focus()
    await trigger.trigger('click')
    await flush()

    document.querySelector<HTMLElement>('[data-test="regular-action"]')!.click()
    expect(document.querySelector('[data-slot="alert-dialog-dialog"]')).not.toBeNull()

    document.querySelector<HTMLElement>('[data-test="close-action"]')!.click()
    await flush()
    expect(document.querySelector('[data-slot="alert-dialog-dialog"]')).toBeNull()
    expect(document.activeElement).toBe(trigger.element)
  })

  it('traps Tab focus inside the dialog', async () => {
    const wrapper = mount(
      {
        components: {
          AlertDialog,
          AlertDialogBackdrop,
          AlertDialogBody,
          AlertDialogContainer,
          AlertDialogDialog,
          AlertDialogHeader,
          AlertDialogHeading,
          AlertDialogTrigger,
        },
        template: `
          <AlertDialog>
            <AlertDialogTrigger data-test="trigger">Delete</AlertDialogTrigger>
            <AlertDialogBackdrop>
              <AlertDialogContainer>
                <AlertDialogDialog>
                  <AlertDialogHeader><AlertDialogHeading>Sure?</AlertDialogHeading></AlertDialogHeader>
                  <AlertDialogBody>
                    <button data-test="choice-a" type="button">A</button>
                    <button data-test="choice-b" type="button">B</button>
                  </AlertDialogBody>
                </AlertDialogDialog>
              </AlertDialogContainer>
            </AlertDialogBackdrop>
          </AlertDialog>
        `,
      },
      { attachTo: document.body },
    )
    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flush()

    const backdrop = document.querySelector<HTMLElement>('[data-slot="alert-dialog-backdrop"]')
    const a = backdrop!.querySelector<HTMLElement>('[data-test="choice-a"]')
    const b = backdrop!.querySelector<HTMLElement>('[data-test="choice-b"]')
    expect(backdrop).not.toBeNull()

    // Forward Tab on the last control wraps to the first; without the trap it
    // would leave the dialog (the trigger/body is after it in tab order).
    b!.focus()
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }),
    )
    expect(document.activeElement).toBe(a)

    // Shift-Tab on the first wraps back to the last.
    a!.focus()
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }),
    )
    expect(document.activeElement).toBe(b)
  })
})

describe('AlertDialog background isolation', () => {
  it('marks the rest of the page inert while open and restores on close', async () => {
    const outside = document.createElement('div')
    outside.setAttribute('data-outside', '')
    document.body.appendChild(outside)

    const wrapper = createAlertDialog()
    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flush()

    expect(outside.hasAttribute('inert')).toBe(true)
    expect(outside.getAttribute('aria-hidden')).toBe('true')

    // Escape is disabled by default; drive the context close directly.
    const dialog = document.querySelector('[data-slot="alert-dialog-backdrop"]') as HTMLElement
    expect(dialog).not.toBeNull()
    wrapper.unmount()
    await flush()

    expect(outside.hasAttribute('inert')).toBe(false)
    expect(outside.hasAttribute('aria-hidden')).toBe(false)
    outside.remove()
  })
})
