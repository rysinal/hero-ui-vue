import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Fragment, h } from 'vue'
import Avatar from '../avatar/Avatar.vue'
import AvatarFallback from '../avatar/AvatarFallback.vue'
import { AvatarGroup, AvatarGroupCount } from './index'

const avatars = () => ['AB', 'CD', 'EF'].map((name) =>
  h(Avatar, { key: name }, () => h(AvatarFallback, {}, () => name)))

describe('AvatarGroup', () => {
  it('limits items from a v-for and updates the automatic count', async () => {
    const wrapper = mount(AvatarGroup, {
      props: { max: 2 },
      slots: { default: () => h(Fragment, avatars()) },
    })
    expect(wrapper.findAll('[data-slot="avatar"]')).toHaveLength(2)
    expect(wrapper.get('[data-slot="avatar-group-count"]').text()).toBe('+1')
    await wrapper.setProps({ max: 0 })
    expect(wrapper.get('[data-slot="avatar-group-count"]').text()).toBe('+3')
    await wrapper.setProps({ max: 3 })
    expect(wrapper.find('[data-slot="avatar-group-count"]').exists()).toBe(false)
  })

  it('uses explicit count, inherits current group options, and keeps child overrides', async () => {
    const wrapper = mount(AvatarGroup, {
      props: { color: 'accent', max: 1, size: 'sm', variant: 'soft' },
      slots: { default: () => [
        h(AvatarGroupCount, { size: 'lg' }, () => '+9'),
        ...avatars(),
      ] },
    })
    const child = wrapper.get('[data-slot="avatar"]')
    const count = wrapper.get('[data-slot="avatar-group-count"]')
    expect(child.classes()).toContain('avatar--sm')
    expect(count.classes()).toContain('avatar--lg')
    expect(count.text()).toBe('+9')
    expect(count.get('[data-slot="avatar-fallback"]').classes()).toContain('avatar__fallback--accent')

    await wrapper.setProps({ color: 'danger', isGrid: true, overlap: 'ring' })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['avatar-group--grid', 'avatar-group--ring']))
    expect(child.get('[data-slot="avatar-fallback"]').classes()).toContain('avatar__fallback--danger')
  })
})
