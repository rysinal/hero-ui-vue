import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BasicComboBox from './__fixtures__/BasicComboBox.vue'

const flush = () => new Promise((resolve) => setTimeout(resolve, 120))
describe('ComboBox combobox semantics and keyboard', () => {
  const input = () => document.querySelector<HTMLInputElement>('input')!
  const options = () => [...document.querySelectorAll<HTMLElement>('[data-slot="list-box-item"]')]
  const press = (key: string) =>
    input().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))

  const mounted: { unmount: () => void }[] = []
  const open = async () => {
    const wrapper = mount(BasicComboBox, { attachTo: document.body })
    mounted.push(wrapper)
    await flush()
    return wrapper
  }
  afterEach(() => {
    mounted.splice(0).forEach((wrapper) => wrapper.unmount())
    document.body.innerHTML = ''
  })

  it('exposes the combobox role and wiring on the input', async () => {
    await open()

    expect(input().getAttribute('role')).toBe('combobox')
    expect(input().getAttribute('aria-autocomplete')).toBe('list')
    expect(input().getAttribute('aria-expanded')).toBe('true')
    expect(input().getAttribute('aria-haspopup')).toBe('listbox')
    // aria-controls points at the real listbox element.
    const controls = input().getAttribute('aria-controls')
    expect(controls).toBeTruthy()
    expect(document.getElementById(controls!)).not.toBeNull()
    expect(document.getElementById(controls!)?.getAttribute('role')).toBe('listbox')
  })

  it('keeps DOM focus on the input and highlights via aria-activedescendant', async () => {
    await open()

    press('ArrowDown')
    await flush()

    const active = input().getAttribute('aria-activedescendant')
    expect(active).toBeTruthy()
    const activeOption = document.getElementById(active!)
    expect(activeOption).not.toBeNull()
    expect(activeOption?.getAttribute('data-focus')).toBe('true')
    // Options are never tab stops in combobox mode.
    expect(options().every((o) => o.tabIndex === -1)).toBe(true)
  })

  it('moves the highlight with arrows and commits with Enter', async () => {
    await open()

    // Aardvark is first; two steps down lands on Dog.
    press('ArrowDown')
    await flush()
    press('ArrowDown')
    await flush()
    expect(
      document.getElementById(input().getAttribute('aria-activedescendant')!)?.textContent,
    ).toContain('Dog')

    press('Enter')
    await flush()
    // Committing puts the chosen label in the input and closes the popup.
    expect(input().value).toBe('Dog')
    expect(document.querySelector('[data-slot="combo-box-popover"]')).toBeNull()
  })

  it('closes on Escape without committing', async () => {
    await open()

    press('ArrowDown')
    await flush()
    press('Escape')
    await flush()

    // Escape closes without committing, so the input keeps its own text.
    expect(input().value).toBe('')
    expect(document.querySelector('[data-slot="combo-box-popover"]')).toBeNull()
    expect(input().hasAttribute('aria-activedescendant')).toBe(false)
  })
})
