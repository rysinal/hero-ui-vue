import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { Disclosure, DisclosureContent, DisclosureTrigger } from './index'

enableAutoUnmount(afterEach)

const createDisclosure = () =>
  mount(
    {
      components: { Disclosure, DisclosureContent, DisclosureTrigger },
      template: `
        <Disclosure default-expanded>
          <DisclosureTrigger data-test="trigger">More</DisclosureTrigger>
          <DisclosureContent data-test="panel">Details</DisclosureContent>
        </Disclosure>
      `,
    },
    { attachTo: document.body },
  )

describe('Disclosure aria wiring', () => {
  it('wires the trigger to the panel with aria-controls and a shared unique id', async () => {
    const wrapper = createDisclosure()
    await nextTick()

    const trigger = wrapper.get('[data-test="trigger"]').element as HTMLElement
    const panel = wrapper.get('[data-test="panel"]').element as HTMLElement

    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    const controls = trigger.getAttribute('aria-controls')
    expect(controls).toBeTruthy()
    expect(panel.id).toBe(controls)
  })

  it('toggles aria-expanded and keeps the pairing when collapsed', async () => {
    const wrapper = createDisclosure()
    await nextTick()

    const trigger = wrapper.get('[data-test="trigger"]')
    await trigger.trigger('click')
    await nextTick()

    expect((trigger.element as HTMLElement).getAttribute('aria-expanded')).toBe('false')
    const panel = wrapper.get('[data-test="panel"]').element as HTMLElement
    expect((trigger.element as HTMLElement).getAttribute('aria-controls')).toBe(panel.id)
  })
})
