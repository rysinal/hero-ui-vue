import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import type { Color } from '../../utils'
import { ColorSwatchPicker, ColorSwatchPickerItem } from './index'

enableAutoUnmount(afterEach)

const press = (keyName: string) =>
  new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true })

const flush = async (ticks = 2) => {
  for (let i = 0; i < ticks; i += 1) await nextTick()
}

const swatches = (colors: string[]) =>
  colors.map((color) => h(ColorSwatchPickerItem, { color, key: color }))

const mountPicker = (props: Record<string, unknown> = {}, colors = ['#ff0000', '#00ff00', '#0000ff']) =>
  mount(ColorSwatchPicker, {
    attachTo: document.body,
    props,
    slots: { default: () => swatches(colors) },
  })

describe('ColorSwatchPicker keyboard navigation', () => {
  it('keeps a single roving tab stop and skips disabled swatches', async () => {
    const wrapper = mount(ColorSwatchPicker, {
      attachTo: document.body,
      slots: {
        default: () => [
          h(ColorSwatchPickerItem, { color: '#ff0000', key: 'r' }),
          h(ColorSwatchPickerItem, { color: '#00ff00', key: 'g', isDisabled: true }),
          h(ColorSwatchPickerItem, { color: '#0000ff', key: 'b' }),
        ],
      },
    })
    await flush()

    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(options).toHaveLength(3)

    let tabbables = options.filter((el) => el.tabIndex === 0)
    expect(tabbables).toHaveLength(1)
    expect(tabbables[0]).toBe(options[0])
    expect(options[1]?.tabIndex).toBe(-1)

    list.dispatchEvent(press('ArrowDown'))
    await flush()
    tabbables = options.filter((el) => el.tabIndex === 0)
    expect(tabbables).toHaveLength(1)
    // Green is disabled, so the spotlight jumps Red -> Blue.
    expect(tabbables[0]).toBe(options[2])
  })

  it('moves with arrows and Home/End along a single row', async () => {
    const wrapper = mountPicker({ columns: 3 }, ['#ff0000', '#00ff00', '#0000ff'])
    await flush()
    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]

    list.dispatchEvent(press('ArrowRight'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[1])

    list.dispatchEvent(press('End'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])

    list.dispatchEvent(press('ArrowLeft'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[1])

    list.dispatchEvent(press('Home'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[0])
  })

  it('navigates a two-dimensional grid with columnCount', async () => {
    const wrapper = mountPicker(
      { columns: 2 },
      ['#ff0000', '#00ff00', '#0000ff', '#ffff00'],
    )
    await flush()
    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]

    list.dispatchEvent(press('ArrowDown'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])

    list.dispatchEvent(press('ArrowUp'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[0])
  })

  it('does type-ahead to a swatch by its colour value', async () => {
    // css strings drive type-ahead: the first character distinguishes hsl/rgb.
    const wrapper = mountPicker(
      {},
      ['#00ff00', 'rgb(0, 0, 255)', 'hsl(0, 100%, 50%)'],
    )
    await flush()
    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]

    list.dispatchEvent(press('h'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])
  })

  it('selects the active swatch on Enter', async () => {
    const wrapper = mountPicker({}, ['#ff0000', '#00ff00'])
    await flush()
    const list = wrapper.element as HTMLElement

    list.dispatchEvent(press('ArrowRight'))
    await flush()
    ;([...list.querySelectorAll('[role="option"]')][1] as HTMLElement).dispatchEvent(press('Enter'))
    await flush()

    const events = wrapper.emitted<[Color]>('change')
    expect(events?.at(-1)?.[0]?.toString('css')).toBe('#00ff00')
  })

  it('spots the roving index on the selected swatch initially', async () => {
    const wrapper = mountPicker({ defaultValue: '#0000ff' }, ['#ff0000', '#00ff00', '#0000ff'])
    await flush(3)
    const list = wrapper.element as HTMLElement
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])
  })
})
