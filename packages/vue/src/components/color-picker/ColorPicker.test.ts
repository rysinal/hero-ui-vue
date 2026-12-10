import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import { h } from 'vue'
import { ColorArea } from '../color-area'
import { ColorField } from '../color-field'
import { ColorSlider } from '../color-slider'
import { ColorSwatch } from '../color-swatch'
import { ColorSwatchPicker } from '../color-swatch-picker'
import { ColorPicker } from './index'

enableAutoUnmount(afterEach)

const slot = (name: string) => `[data-slot="${name}"]`
const mountColorEditor = () => mount(ColorPicker, {
  props: { defaultValue: '#FF0000' },
  slots: {
    default: () => [
      h(ColorSwatch),
      h(ColorArea, { colorSpace: 'rgb', xChannel: 'red', yChannel: 'green' }, {
        default: () => h(ColorArea.Thumb),
      }),
      h(ColorSlider, { channel: 'hue' }, {
        default: () => h(ColorSlider.Track, {}, { default: () => h(ColorSlider.Thumb) }),
      }),
      h(ColorField, { name: 'color' }, {
        default: () => h(ColorField.Group, {}, { default: () => h(ColorField.Input) }),
      }),
      h(ColorSwatchPicker, {}, {
        default: () => h(ColorSwatchPicker.Item, { color: '#00FF00' }, {
          default: () => h(ColorSwatchPicker.Swatch),
        }),
      }),
    ],
  },
})

it('keeps the swatch, color area, slider and field in sync without individual models', async () => {
  const wrapper = mountColorEditor()
  const rootSwatch = wrapper.get(slot('color-swatch'))
  const field = wrapper.get<HTMLInputElement>(slot('color-input-group-input'))
  const slider = wrapper.get(slot('color-slider-thumb'))
  const area = wrapper.get(slot('color-area-thumb'))
  const preset = wrapper.get(slot('color-swatch-picker-item'))

  expect(field.element.value).toBe('#FF0000')
  await area.trigger('keydown', { key: 'ArrowDown' })
  expect(field.element.value).toBe('#FF0000')
  await preset.trigger('click')
  expect(preset.attributes('aria-selected')).toBe('true')
  expect(field.element.value).toBe('#00FF00')
  expect(rootSwatch.attributes('aria-label')).toBe('#00ff00')
  expect(slider.attributes('aria-valuenow')).toBe('120')
  expect(area.attributes('aria-valuenow')).toBe('0')

  await slider.trigger('keydown', { key: 'ArrowRight' })
  expect(slider.attributes('aria-valuenow')).toBe('121')
  expect(field.element.value).toBe('#00FF04')
  expect(preset.attributes('aria-selected')).toBe('false')
})

it('commits a shorthand hex on blur and rejects invalid text without replacing the color', async () => {
  const wrapper = mountColorEditor()
  const input = wrapper.get<HTMLInputElement>(slot('color-input-group-input'))
  const hidden = wrapper.get<HTMLInputElement>('input[name="color"]')
  await input.setValue('#E64')
  expect(input.element.value).toBe('#E64')
  expect(hidden.element.value).toBe('#FF0000')
  await input.trigger('blur')
  expect(input.element.value).toBe('#EE6644')
  expect(hidden.element.value).toBe('#EE6644')

  await input.setValue('#GGGGGG')
  expect(input.element.value).toBe('#EE6644')
  expect(hidden.element.value).toBe('#EE6644')
})
