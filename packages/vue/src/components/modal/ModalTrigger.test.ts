import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Button } from '../button'
import Modal from './Modal.vue'
import ModalBackdrop from './ModalBackdrop.vue'
import ModalContainer from './ModalContainer.vue'
import ModalDialog from './ModalDialog.vue'
import ModalTrigger from './ModalTrigger.vue'

const flush = async () => {
  await new Promise((resolve) => setTimeout(resolve, 50))
}

const isDialogVisible = () => document.querySelector('[data-slot="modal-dialog"]') !== null

describe('Modal trigger semantics', () => {
  it('does not open from a disabled ModalTrigger', async () => {
    const wrapper = mount(
      {
        components: { Modal, ModalTrigger, ModalBackdrop, ModalContainer, ModalDialog, Button },
        template: `
          <Modal>
            <ModalTrigger is-disabled><Button>open</Button></ModalTrigger>
            <ModalBackdrop><ModalContainer><ModalDialog>body</ModalDialog></ModalContainer></ModalBackdrop>
          </Modal>
        `,
      },
      { attachTo: document.body },
    )

    await wrapper.find('button').trigger('click')
    await flush()

    expect(isDialogVisible()).toBe(false)
    wrapper.unmount()
  })

  it('does not open when clicking a non-trigger descendant', async () => {
    const wrapper = mount(
      {
        components: { Modal, ModalBackdrop, ModalContainer, ModalDialog },
        template: `
          <Modal>
            <span data-test="bystander">not a trigger</span>
            <ModalBackdrop><ModalContainer><ModalDialog>body</ModalDialog></ModalContainer></ModalBackdrop>
          </Modal>
        `,
      },
      { attachTo: document.body },
    )

    await wrapper.find('[data-test="bystander"]').trigger('click')
    await flush()

    expect(isDialogVisible()).toBe(false)
    wrapper.unmount()
  })

  it('still opens from the first child acting as trigger', async () => {
    const wrapper = mount(
      {
        components: { Modal, ModalBackdrop, ModalContainer, ModalDialog, Button },
        template: `
          <Modal>
            <Button>Open Modal</Button>
            <ModalBackdrop><ModalContainer><ModalDialog>body</ModalDialog></ModalContainer></ModalBackdrop>
          </Modal>
        `,
      },
      { attachTo: document.body },
    )

    await wrapper.find('button').trigger('click')
    await flush()

    expect(isDialogVisible()).toBe(true)
    wrapper.unmount()
  })

  it('still opens from an explicit enabled ModalTrigger', async () => {
    const wrapper = mount(
      {
        components: { Modal, ModalTrigger, ModalBackdrop, ModalContainer, ModalDialog, Button },
        template: `
          <Modal>
            <ModalTrigger><Button>open</Button></ModalTrigger>
            <ModalBackdrop><ModalContainer><ModalDialog>body</ModalDialog></ModalContainer></ModalBackdrop>
          </Modal>
        `,
      },
      { attachTo: document.body },
    )

    await wrapper.find('button').trigger('click')
    await flush()

    expect(isDialogVisible()).toBe(true)
    wrapper.unmount()
  })

  it('removes a disabled trigger from the tab sequence', () => {
    const disabled = mount(ModalTrigger, {
      attrs: { 'data-test': 'trigger' },
      props: { isDisabled: true },
      slots: { default: 'open' },
    })
    const enabled = mount(ModalTrigger, {
      attrs: { 'data-test': 'trigger' },
      slots: { default: 'open' },
    })

    expect(disabled.get('[data-slot="modal-trigger"]').attributes('tabindex')).toBe('-1')
    expect(enabled.get('[data-slot="modal-trigger"]').attributes('tabindex')).toBe('0')
  })
})

describe('ModalBackdrop used without a Modal root', () => {
  it('applies its own placement to the dialog', async () => {
    const wrapper = mount(
      {
        components: { ModalBackdrop, ModalContainer, ModalDialog },
        template: `
          <ModalBackdrop is-open placement="top">
            <ModalContainer><ModalDialog>body</ModalDialog></ModalContainer>
          </ModalBackdrop>
        `,
      },
      { attachTo: document.body },
    )
    await flush()

    const dialog = document.querySelector('[data-slot="modal-dialog"]')
    expect(dialog?.getAttribute('data-placement')).toBe('top')
    wrapper.unmount()
  })

  it('defaults to auto placement when none is given', async () => {
    const wrapper = mount(
      {
        components: { ModalBackdrop, ModalContainer, ModalDialog },
        template: `
          <ModalBackdrop is-open>
            <ModalContainer><ModalDialog>body</ModalDialog></ModalContainer>
          </ModalBackdrop>
        `,
      },
      { attachTo: document.body },
    )
    await flush()

    const dialog = document.querySelector('[data-slot="modal-dialog"]')
    expect(dialog?.getAttribute('data-placement')).toBe('auto')
    wrapper.unmount()
  })
})
