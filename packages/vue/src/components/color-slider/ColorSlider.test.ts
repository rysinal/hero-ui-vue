import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { ColorSwatch } from '../color-swatch'
import HueSlider from './__fixtures__/HueSlider.vue'

enableAutoUnmount(afterEach)

const thumb = () => '[data-slot="color-slider-thumb"]'

describe('ColorSlider', () => {
  it('renders every part and resolves the dotted names', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    expect(wrapper.html()).not.toMatch(/<colorslider\.[a-z]+/i)
    expect(wrapper.find('[data-slot="color-slider-track"]').exists()).toBe(true)
    expect(wrapper.find(thumb()).exists()).toBe(true)
  })

  it('shows the channel value rather than the whole colour', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    expect(wrapper.get('[data-slot="color-slider-output"]').text()).toBe('0°')
  })

  it('paints the track with a gradient across the channel', async () => {
    const wrapper = mount(HueSlider, {
      attachTo: document.body,
      props: { defaultValue: 'hsl(210, 40%, 33%)' },
    })
    await nextTick()

    const track = wrapper.get<HTMLElement>('[data-slot="color-slider-track"]').element
    expect(track.style.background).toContain('linear-gradient')
    expect(track.style.getPropertyValue('--track-start-color')).toBe('rgb(255, 0, 0)')
    expect(track.style.getPropertyValue('--track-end-color')).toBe('rgb(255, 0, 0)')
    expect(wrapper.get<HTMLElement>(thumb()).element.style.backgroundColor).toBe('rgb(0, 128, 255)')
  })

  it('exposes the channel range and value text to assistive tech', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    const el = wrapper.get(thumb())
    expect(el.attributes('aria-valuemin')).toBe('0')
    expect(el.attributes('aria-valuemax')).toBe('360')
    expect(el.attributes('aria-valuenow')).toBe('0')
    expect(el.attributes('aria-valuetext')).toBe('0°')
    expect(el.attributes('role')).toBe('slider')
  })

  it('names the channel on the slider by default', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    expect(wrapper.get(thumb()).attributes('aria-label')).toBe('Hue')
  })

  it('forwards aria-label and aria-labelledby from the root onto the slider', async () => {
    const wrapper = mount(HueSlider, {
      attachTo: document.body,
      props: { ariaLabel: 'Custom hue', ariaLabelledby: 'hue-label' },
    })
    await nextTick()

    const el = wrapper.get(thumb())
    expect(el.attributes('aria-label')).toBe('Custom hue')
    expect(el.attributes('aria-labelledby')).toBe('hue-label')
  })

  it('omits aria-orientation while horizontal and sets it vertical', async () => {
    const horizontal = mount(HueSlider, { attachTo: document.body })
    await nextTick()
    expect(horizontal.get(thumb()).attributes('aria-orientation')).toBeUndefined()

    const vertical = mount(HueSlider, {
      attachTo: document.body,
      props: { orientation: 'vertical' },
    })
    await nextTick()
    expect(vertical.get(thumb()).attributes('aria-orientation')).toBe('vertical')
  })

  it('moves the channel with the horizontal arrow keys', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    const el = () => wrapper.get(thumb())
    expect(el().attributes('aria-valuenow')).toBe('0')

    await el().trigger('keydown', { key: 'ArrowRight' })
    expect(el().attributes('aria-valuenow')).toBe('1')

    await el().trigger('keydown', { key: 'ArrowLeft' })
    expect(el().attributes('aria-valuenow')).toBe('0')

    // The cross-axis arrows are accepted on a horizontal slider too.
    await el().trigger('keydown', { key: 'ArrowUp' })
    expect(el().attributes('aria-valuenow')).toBe('1')
    await el().trigger('keydown', { key: 'ArrowDown' })
    expect(el().attributes('aria-valuenow')).toBe('0')
  })

  it('drives a vertical slider with Up/Down and accepts Left/Right', async () => {
    const wrapper = mount(HueSlider, {
      attachTo: document.body,
      props: { orientation: 'vertical' },
    })
    await nextTick()

    const el = () => wrapper.get(thumb())
    await el().trigger('keydown', { key: 'ArrowUp' })
    expect(el().attributes('aria-valuenow')).toBe('1')
    await el().trigger('keydown', { key: 'ArrowDown' })
    expect(el().attributes('aria-valuenow')).toBe('0')

    await el().trigger('keydown', { key: 'ArrowRight' })
    expect(el().attributes('aria-valuenow')).toBe('1')
    await el().trigger('keydown', { key: 'ArrowLeft' })
    expect(el().attributes('aria-valuenow')).toBe('0')
  })

  it('jumps a tenth of the range with Shift+arrow and PageUp/PageDown', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    const el = () => wrapper.get(thumb())
    await el().trigger('keydown', { key: 'ArrowRight', shiftKey: true })
    expect(el().attributes('aria-valuenow')).toBe('36')
    expect(el().attributes('aria-valuetext')).toBe('36°')

    await el().trigger('keydown', { key: 'PageDown' })
    expect(el().attributes('aria-valuenow')).toBe('0')
    await el().trigger('keydown', { key: 'PageUp' })
    expect(el().attributes('aria-valuenow')).toBe('36')
  })

  it('sends the channel to its edges with Home and End', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    const el = () => wrapper.get(thumb())
    await el().trigger('keydown', { key: 'End' })
    expect(el().attributes('aria-valuenow')).toBe('360')
    expect(el().attributes('aria-valuetext')).toBe('360°')

    await el().trigger('keydown', { key: 'Home' })
    expect(el().attributes('aria-valuenow')).toBe('0')
  })

  it('ignores keyboard input while disabled', async () => {
    const wrapper = mount(HueSlider, {
      attachTo: document.body,
      props: { isDisabled: true },
    })
    await nextTick()

    await wrapper.get(thumb()).trigger('keydown', { key: 'ArrowRight' })
    await wrapper.get(thumb()).trigger('keydown', { key: 'End' })
    expect(wrapper.get(thumb()).attributes('aria-valuenow')).toBe('0')
  })

  // color-slider.css only switches the thumb to a grabbing cursor from
  // [data-dragging="true"], so without this attribute the rule never applies.
  it('marks the thumb as dragging for the duration of a pointer drag', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    const el = wrapper.get(thumb())
    expect(el.attributes('data-dragging')).toBeUndefined()

    await wrapper.get('[data-slot="color-slider-track"]').trigger('pointerdown')
    expect(wrapper.get(thumb()).attributes('data-dragging')).toBe('true')

    document.dispatchEvent(new PointerEvent('pointerup'))
    await nextTick()
    expect(wrapper.get(thumb()).attributes('data-dragging')).toBeUndefined()
  })

  it('snaps a pointer position to the same channel step used by the keyboard', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()

    const track = wrapper.get('[data-slot="color-slider-track"]')
    vi.spyOn(track.element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 20))
    track.element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 63, clientY: 10 }))
    document.dispatchEvent(new PointerEvent('pointerup'))
    await nextTick()
    expect(wrapper.get(thumb()).attributes('aria-valuenow')).toBe('227')

    await wrapper.get(thumb()).trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.get(thumb()).attributes('aria-valuenow')).toBe('228')
  })

  it('stops tracking the drag once unmounted', async () => {
    const wrapper = mount(HueSlider, { attachTo: document.body })
    await nextTick()
    await wrapper.get('[data-slot="color-slider-track"]').trigger('pointerdown')

    wrapper.unmount()

    // A drag released after teardown must not reach the removed listeners.
    expect(() => document.dispatchEvent(new PointerEvent('pointerup'))).not.toThrow()
  })
})

describe('ColorSwatch', () => {
  it('paints from the css variable the stylesheet reads', () => {
    const wrapper = mount(ColorSwatch, { props: { color: '#7434ff' } })

    expect(wrapper.attributes('style')).toContain('--color-swatch-current: #7434ff')
    expect(wrapper.classes().join(' ')).toContain('color-swatch')
  })

  it('accepts a parsed colour as well as a string', () => {
    const wrapper = mount(ColorSwatch, { props: { color: 'rgb(1, 2, 3)', shape: 'square' } })

    expect(wrapper.attributes('style')).toContain('rgb(1, 2, 3)')
    expect(wrapper.classes().join(' ')).toContain('color-swatch--square')
  })
})
