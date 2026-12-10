import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import BasicColorArea from './__fixtures__/BasicColorArea.vue'

enableAutoUnmount(afterEach)

// hsl(220, 100%, 50%) parses to rgb(0, 68, 255): saturation 100 on the x
// axis and brightness 100 on the (inverted) y axis.
const thumb = () => '[data-slot="color-area-thumb"]'

// HSL saturation and HSB brightness couple through RGB, so the keyboard tests
// drive an HSB colour where the two axes (saturation/brightness) are orthogonal
// and each nudge lands on an exact integer on both channels.
const HSB_ORIGIN = 'hsb(220, 100%, 100%)'
const mountArea = (props: Record<string, unknown> = {}) =>
  mount(BasicColorArea, { attachTo: document.body, props: { defaultValue: HSB_ORIGIN, ...props } })

describe('ColorArea', () => {
  it('renders every part and resolves the dotted names', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()

    expect(wrapper.html()).not.toMatch(/<colorarea\.[a-z]+/i)
    expect(wrapper.find('[data-slot="color-area"]').exists()).toBe(true)
    expect(wrapper.find(thumb()).exists()).toBe(true)
  })

  it('places the thumb from the two channels, with y inverted', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()

    // hsl(220, 100%, 50%) is fully saturated, so the thumb sits at the right
    // edge; brightness is at its maximum, which is the top once y is flipped.
    const style = wrapper.get(thumb()).attributes('style')
    expect(style).toContain('left: 100%')
    expect(style).toContain('top: 0%')
  })

  it('uses distinct axes for the selected colour space, preserving explicit overrides', async () => {
    const wrapper = mountArea({ colorSpace: 'rgb' })
    const area = wrapper.get('[data-slot="color-area"]')
    const slider = wrapper.get(thumb())
    expect(slider.attributes('aria-label')).toBe('Red and Green')
    const rgb = area.attributes('style')
    await wrapper.setProps({ colorSpace: 'hsl' })
    expect(slider.attributes('aria-label')).toBe('Hue and Saturation')
    expect(area.attributes('style')).not.toBe(rgb)
    await wrapper.setProps({ xChannel: 'lightness' })
    expect(slider.attributes('aria-label')).toBe('Lightness and Hue')
  })

  it('exposes the x channel numeric range to assistive tech', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()

    const el = wrapper.get(thumb())
    expect(el.attributes('role')).toBe('slider')
    expect(el.attributes('aria-valuemin')).toBe('0')
    expect(el.attributes('aria-valuemax')).toBe('100')
    expect(el.attributes('aria-valuenow')).toBe('100')
  })

  it('preserves the y coordinate when nudging a colour provided as RGB', async () => {
    const wrapper = mountArea({ defaultValue: 'rgb(100, 80, 200)' })
    const slider = wrapper.get<HTMLElement>(thumb())
    const y = slider.element.style.top
    const x = slider.element.style.left

    await slider.trigger('keydown', { key: 'ArrowLeft' })
    expect(slider.element.style.left).not.toBe(x)
    expect(Number.parseFloat(slider.element.style.top)).toBeCloseTo(Number.parseFloat(y), 2)
  })

  it('announces both channels (not the colour string) in aria-valuetext', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()

    const valueText = wrapper.get(thumb()).attributes('aria-valuetext')
    expect(valueText).toBe('Saturation 100%, Brightness 100%')
    expect(valueText).not.toMatch(/^hsl\(/)
  })

  it('names both channels in the default accessible name', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()

    expect(wrapper.get(thumb()).attributes('aria-label')).toBe('Saturation and Brightness')
  })

  it('forwards aria-label and aria-labelledby from the root onto the slider', async () => {
    const wrapper = mount(BasicColorArea, {
      attachTo: document.body,
      props: { ariaLabel: 'Custom picker', ariaLabelledby: 'picker-label' },
    })
    await nextTick()

    const el = wrapper.get(thumb())
    expect(el.attributes('aria-label')).toBe('Custom picker')
    expect(el.attributes('aria-labelledby')).toBe('picker-label')
  })

  it('nudges one step per axis with the arrow keys', async () => {
    const wrapper = mountArea()
    await nextTick()

    const el = () => wrapper.get(thumb())
    // x starts at its max; ArrowLeft steps the x channel down.
    await el().trigger('keydown', { key: 'ArrowLeft' })
    expect(el().attributes('aria-valuenow')).toBe('99')

    // y also starts at its max; ArrowDown steps it down and ArrowUp restores.
    await el().trigger('keydown', { key: 'ArrowDown' })
    expect(el().attributes('aria-valuetext')).toBe('Saturation 99%, Brightness 99%')
    await el().trigger('keydown', { key: 'ArrowUp' })
    expect(el().attributes('aria-valuetext')).toBe('Saturation 99%, Brightness 100%')

    // ArrowRight restores the x channel.
    await el().trigger('keydown', { key: 'ArrowRight' })
    expect(el().attributes('aria-valuenow')).toBe('100')
  })

  it('clamps the arrow steps at the channel edges', async () => {
    const wrapper = mountArea()
    await nextTick()

    const el = () => wrapper.get(thumb())
    // Both channels already at their maximum.
    await el().trigger('keydown', { key: 'ArrowRight' })
    await el().trigger('keydown', { key: 'ArrowUp' })
    expect(el().attributes('aria-valuenow')).toBe('100')
    expect(el().attributes('aria-valuetext')).toBe('Saturation 100%, Brightness 100%')
  })

  it('jumps a tenth of the range with Shift+arrow', async () => {
    const wrapper = mountArea()
    await nextTick()

    const el = () => wrapper.get(thumb())
    await el().trigger('keydown', { key: 'ArrowLeft', shiftKey: true })
    expect(el().attributes('aria-valuenow')).toBe('90')

    await el().trigger('keydown', { key: 'ArrowDown', shiftKey: true })
    expect(el().attributes('aria-valuetext')).toBe('Saturation 90%, Brightness 90%')
  })

  it('moves both channels with PageUp/PageDown', async () => {
    const wrapper = mountArea()
    await nextTick()

    const el = () => wrapper.get(thumb())
    // From (100, 100) PageDown subtracts the large step (10) from both axes.
    await el().trigger('keydown', { key: 'PageDown' })
    expect(el().attributes('aria-valuenow')).toBe('90')
    expect(el().attributes('aria-valuetext')).toBe('Saturation 90%, Brightness 90%')

    await el().trigger('keydown', { key: 'PageUp' })
    expect(el().attributes('aria-valuenow')).toBe('100')
    expect(el().attributes('aria-valuetext')).toBe('Saturation 100%, Brightness 100%')
  })

  it('sends both channels to their edges with Home and End', async () => {
    const wrapper = mountArea()
    await nextTick()

    const el = () => wrapper.get(thumb())
    await el().trigger('keydown', { key: 'Home' })
    expect(el().attributes('aria-valuenow')).toBe('0')
    expect(el().attributes('aria-valuetext')).toBe('Saturation 0%, Brightness 0%')

    await el().trigger('keydown', { key: 'End' })
    expect(el().attributes('aria-valuenow')).toBe('100')
    expect(el().attributes('aria-valuetext')).toBe('Saturation 100%, Brightness 100%')
  })

  it('ignores keyboard input while disabled', async () => {
    const wrapper = mount(BasicColorArea, {
      attachTo: document.body,
      props: { isDisabled: true },
    })
    await nextTick()

    await wrapper.get(thumb()).trigger('keydown', { key: 'ArrowLeft' })
    await wrapper.get(thumb()).trigger('keydown', { key: 'End' })
    expect(wrapper.get(thumb()).attributes('aria-valuenow')).toBe('100')
  })

  // color-area.css only enlarges the thumb from [data-dragging="true"], so
  // without this attribute the rule never applies and a drag has no feedback.
  it('marks the thumb as dragging for the duration of a pointer drag', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()

    const el = wrapper.get(thumb())
    expect(el.attributes('data-dragging')).toBeUndefined()

    await wrapper.get('[data-slot="color-area"]').trigger('pointerdown')
    expect(wrapper.get(thumb()).attributes('data-dragging')).toBe('true')
    expect(document.activeElement).toBe(el.element)

    document.dispatchEvent(new PointerEvent('pointerup'))
    await nextTick()
    expect(wrapper.get(thumb()).attributes('data-dragging')).toBeUndefined()
  })

  it('clears the dragging state when the browser cancels the pointer', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await wrapper.get('[data-slot="color-area"]').trigger('pointerdown')
    document.dispatchEvent(new PointerEvent('pointercancel'))
    await nextTick()
    expect(wrapper.get(thumb()).attributes('data-dragging')).toBeUndefined()
  })

  it('ignores a drag while disabled', async () => {
    const wrapper = mount(BasicColorArea, {
      attachTo: document.body,
      props: { isDisabled: true },
    })
    await nextTick()

    await wrapper.get('[data-slot="color-area"]').trigger('pointerdown')

    expect(wrapper.get(thumb()).attributes('data-dragging')).toBeUndefined()
  })

  it('stops tracking the drag once unmounted', async () => {
    const wrapper = mount(BasicColorArea, { attachTo: document.body })
    await nextTick()
    await wrapper.get('[data-slot="color-area"]').trigger('pointerdown')

    wrapper.unmount()

    // A drag released after teardown must not reach the removed listeners.
    expect(() => document.dispatchEvent(new PointerEvent('pointerup'))).not.toThrow()
  })
})
