import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterAll, afterEach, beforeEach, describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import { Description } from '../description'
import { FieldError } from '../field-error'
import { Label } from '../label'
import { ListBox, ListBoxItem, ListBoxItemIndicator } from '../list-box'
import { Select, SelectClearButton, SelectIndicator, SelectPopover, SelectTrigger, SelectValue } from './index'

enableAutoUnmount(afterEach)

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const originalResizeObserver = globalThis.ResizeObserver
globalThis.ResizeObserver = ResizeObserverStub as typeof ResizeObserver

beforeEach(() => {
  document.body.innerHTML = '<div id="select-portal"></div>'
})

afterEach(async () => {
  await nextTick()
  document.body.innerHTML = ''
})

afterAll(() => {
  globalThis.ResizeObserver = originalResizeObserver
})

const flushSelect = async () => {
  await nextTick()
  await Promise.resolve()
  await nextTick()
}

const components = {
  Description,
  FieldError,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxItemIndicator,
  Select,
  SelectClearButton,
  SelectIndicator,
  SelectPopover,
  SelectTrigger,
  SelectValue,
}

const keyboardSelect = (attrs = '', isClearable = true, triggerAttrs = '') => ({
  components,
  template: `
    <Select ${attrs}>
      <Label>State</Label>
      <SelectTrigger id="state-trigger" ${triggerAttrs}>
        <SelectValue id="state-value" />
        ${isClearable ? '<SelectClearButton />' : ''}
      </SelectTrigger>
      <SelectPopover portal-container="#select-portal">
        <ListBox>
          <ListBoxItem id="california" text-value="California">California</ListBoxItem>
          <ListBoxItem id="washington" text-value="Washington">Washington</ListBoxItem>
        </ListBox>
      </SelectPopover>
    </Select>
  `,
})

describe('Select', () => {
  it('describes the trigger with the helper text or visible validation error', async () => {
    const invalid = ref(false)
    const wrapper = mount({
      components,
      setup: () => ({ invalid }),
      template: `
        <Select :is-invalid="invalid">
          <Label>State</Label>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <Description id="hint">Billing state</Description>
          <FieldError v-if="invalid" id="error">Choose a state</FieldError>
        </Select>
      `,
    })
    const trigger = wrapper.get('button')
    await flushSelect()
    expect(trigger.attributes('aria-describedby')).toBe('hint')
    invalid.value = true
    await flushSelect()
    expect(trigger.attributes('aria-invalid')).toBe('true')
    expect(trigger.attributes('aria-describedby')).toBe('error')
    invalid.value = false
    await flushSelect()
    expect(trigger.attributes('aria-describedby')).toBe('hint')
  })

  it('exposes the label, value and controlled listbox, and supports opening with ArrowUp', async () => {
    const wrapper = mount(keyboardSelect(), { attachTo: document.body })
    await flushSelect()
    const label = wrapper.get('label')
    const trigger = wrapper.get('button')
    expect(label.attributes('for')).toBe('state-trigger')
    expect(trigger.attributes('aria-haspopup')).toBe('listbox')
    expect(trigger.attributes('aria-labelledby')).toBe(`state-value ${label.attributes('id')}`)
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await trigger.trigger('keydown', { key: 'ArrowUp' })
    await flushSelect()
    const listbox = document.getElementById(trigger.attributes('aria-controls')!)!
    expect(listbox.getAttribute('role')).toBe('listbox')
    expect(listbox.getAttribute('aria-labelledby')).toBe(label.attributes('id'))
    expect(document.activeElement?.textContent).toBe('Washington')
  })

  it.each(['click', 'Delete', 'Backspace'])('clears without opening on %s', async (action) => {
    const wrapper = mount(keyboardSelect('default-value="california"'), { attachTo: document.body })
    const trigger = wrapper.get('button')
    const clear = wrapper.get('[data-slot="select-clear-button"]')
    expect(clear.element.tagName).toBe('SPAN')
    expect(clear.attributes('aria-hidden')).toBe('true')
    await clear.trigger('click', { button: 2 })
    expect(wrapper.get('[data-slot="select-value"]').text()).toBe('California')

    if (action === 'click') await clear.trigger('click')
    else await trigger.trigger('keydown', { key: action })

    expect(clear.attributes('data-empty')).toBe('true')
    expect(wrapper.findComponent(Select).emitted('clear')).toEqual([[]])
    expect(wrapper.get('[data-slot="select-value"]').text()).toBe('Select one')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(wrapper.findComponent(Select).emitted('open-change')).toBeUndefined()
  })

  it('does not clear when disabled or when the clear control is not composed', async () => {
    const disabled = mount(keyboardSelect('default-value="california"', true, 'disabled'))
    await disabled.get('[data-slot="select-clear-button"]').trigger('click')
    await disabled.get('button').trigger('keydown', { key: 'Delete' })
    expect(disabled.get('[data-slot="select-value"]').text()).toBe('California')

    const plain = mount(keyboardSelect('default-value="california"', false))
    await plain.get('button').trigger('keydown', { key: 'Backspace' })
    expect(plain.get('[data-slot="select-value"]').text()).toBe('California')
  })

  it('opens from the trigger, selects one item, and closes the popover', async () => {
    const value = ref<string | number | null>(null)
    const wrapper = mount(
      {
        components,
        setup() {
          return { value }
        },
        template: `
          <Select v-model="value" placeholder="Select one">
            <SelectTrigger data-test="trigger">
              <SelectValue data-test="value" />
              <SelectIndicator />
            </SelectTrigger>
            <SelectPopover portal-container="#select-portal">
              <ListBox>
                <ListBoxItem value="florida" text-value="Florida" data-test="option-florida">
                  Florida
                  <ListBoxItemIndicator />
                </ListBoxItem>
                <ListBoxItem value="texas" text-value="Texas" data-test="option-texas">
                  Texas
                  <ListBoxItemIndicator />
                </ListBoxItem>
              </ListBox>
            </SelectPopover>
          </Select>
        `,
      },
      { attachTo: document.body },
    )

    expect(wrapper.get('[data-test="value"]').text()).toBe('Select one')

    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flushSelect()

    expect(document.querySelector('[data-slot="select-popover"]')).not.toBeNull()

    document
      .querySelector<HTMLElement>('[data-test="option-florida"]')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await flushSelect()

    expect(value.value).toBe('florida')
    expect(wrapper.get('[data-test="value"]').text()).toBe('Florida')
    expect(document.querySelector('[data-slot="select-popover"]')).toBeNull()
  })

  it('keeps multiple selection popovers open while selected keys accumulate', async () => {
    const value = ref<(string | number)[]>([])
    const wrapper = mount(
      {
        components,
        setup() {
          return { value }
        },
        template: `
          <Select v-model="value" selection-mode="multiple">
            <SelectTrigger data-test="trigger">
              <SelectValue data-test="value" />
              <SelectIndicator />
            </SelectTrigger>
            <SelectPopover portal-container="#select-portal">
              <ListBox>
                <ListBoxItem value="florida" text-value="Florida" data-test="option-florida">
                  Florida
                  <ListBoxItemIndicator />
                </ListBoxItem>
                <ListBoxItem value="texas" text-value="Texas" data-test="option-texas">
                  Texas
                  <ListBoxItemIndicator />
                </ListBoxItem>
              </ListBox>
            </SelectPopover>
          </Select>
        `,
      },
      { attachTo: document.body },
    )

    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flushSelect()

    document
      .querySelector<HTMLElement>('[data-test="option-florida"]')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    document
      .querySelector<HTMLElement>('[data-test="option-texas"]')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await flushSelect()

    expect(value.value).toEqual(['florida', 'texas'])
    expect(wrapper.get('[data-test="value"]').text()).toBe('Florida, Texas')
    expect(document.querySelector('[data-slot="select-popover"]')).not.toBeNull()
  })

  it('does not select disabled keys from the select context', async () => {
    const value = ref<string | number | null>(null)
    const wrapper = mount(
      {
        components,
        setup() {
          return { value }
        },
        template: `
          <Select v-model="value" :disabled-keys="['texas']">
            <SelectTrigger data-test="trigger">
              <SelectValue />
              <SelectIndicator />
            </SelectTrigger>
            <SelectPopover portal-container="#select-portal">
              <ListBox>
                <ListBoxItem value="texas" text-value="Texas" data-test="option-texas">
                  Texas
                  <ListBoxItemIndicator />
                </ListBoxItem>
              </ListBox>
            </SelectPopover>
          </Select>
        `,
      },
      { attachTo: document.body },
    )

    await wrapper.get('[data-test="trigger"]').trigger('click')
    await flushSelect()

    const option = document.querySelector<HTMLElement>('[data-test="option-texas"]')
    expect(option?.getAttribute('data-disabled')).toBe('true')

    option?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await flushSelect()

    expect(value.value).toBeNull()
  })

  it('supports root element customization and attribute passthrough', () => {
    const wrapper = mount({
      components,
      template: `
        <Select as="section" data-custom="foo">
          <SelectTrigger>
            <SelectValue />
            <SelectIndicator />
          </SelectTrigger>
        </Select>
      `,
    })

    const root = wrapper.get('[data-slot="select"]')

    expect(root.element.tagName).toBe('SECTION')
    expect(root.attributes('data-custom')).toBe('foo')
  })
})

describe('Select value label before first open', () => {
  const template = (selectProps: string) => `
    <Select ${selectProps}>
      <SelectTrigger data-test="trigger">
        <SelectValue data-test="value" />
        <SelectIndicator />
      </SelectTrigger>
      <SelectPopover portal-container="#select-portal">
        <ListBox>
          <ListBoxItem value="california" text-value="California">California</ListBoxItem>
          <ListBoxItem value="texas" text-value="Texas">Texas</ListBoxItem>
        </ListBox>
      </SelectPopover>
    </Select>
  `

  it('renders the item label for defaultValue while the popover has never opened', async () => {
    const wrapper = mount(
      { components, template: template('default-value="california"') },
      { attachTo: document.body },
    )
    await flushSelect()

    expect(wrapper.get('[data-test="value"]').text()).toBe('California')
  })

  it('renders the item label for a disabled select', async () => {
    const wrapper = mount(
      { components, template: template('default-value="texas" is-disabled') },
      { attachTo: document.body },
    )
    await flushSelect()

    expect(wrapper.get('[data-test="value"]').text()).toBe('Texas')
  })

  it('renders labels for a multiple selection before opening', async () => {
    const wrapper = mount(
      {
        components,
        template: template(':default-value="[\'california\', \'texas\']" selection-mode="multiple"'),
      },
      { attachTo: document.body },
    )
    await flushSelect()

    expect(wrapper.get('[data-test="value"]').text()).toBe('California, Texas')
  })
})
