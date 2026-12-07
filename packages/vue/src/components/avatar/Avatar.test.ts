import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick, shallowRef } from 'vue'
import Avatar from './Avatar.vue'
import AvatarFallback from './AvatarFallback.vue'
import AvatarImage from './AvatarImage.vue'

const fallback = () => h(AvatarFallback, {}, () => 'JD')

describe('Avatar', () => {
  it('uses fallback until an image loads and recovers if the source changes', async () => {
    const src = shallowRef('/first.jpg')
    const wrapper = mount({
      setup: () => () => h(Avatar, {}, () => [h(AvatarImage, { src: src.value, alt: 'John' }), fallback()]),
    })
    const image = wrapper.getComponent(AvatarImage)
    expect(wrapper.get('[data-slot="avatar-fallback"]').text()).toBe('JD')
    await wrapper.get('img').trigger('load')
    expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(false)
    expect(wrapper.get('img').attributes('aria-hidden')).toBeUndefined()

    await wrapper.get('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.get('[data-slot="avatar-fallback"]').text()).toBe('JD')
    expect(image.emitted('error')).toHaveLength(1)

    src.value = '/second.jpg'
    await nextTick()
    expect(wrapper.get('img').attributes('src')).toBe('/second.jpg')
    await wrapper.get('img').trigger('load')
    expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(false)
  })

  it('forwards native image props and events to its asChild slot', async () => {
    const wrapper = mount(Avatar, {
      slots: {
        default: () => [h(AvatarImage, { asChild: true, src: '/custom.jpg', height: 40 }, () =>
          h('img', { alt: 'Custom avatar', id: 'custom-avatar' })), fallback()],
      },
    })
    const image = wrapper.get('img#custom-avatar')
    expect(image.attributes('src')).toBe('/custom.jpg')
    expect(image.attributes('height')).toBe('40')
    await image.trigger('load')
    expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(false)
  })
})
