import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { Typography } from './index'

describe('Typography', () => {
  it('defaults to a paragraph and forwards DOM attributes and variants', () => {
    const wrapper = mount(Typography, {
      props: { align: 'end', color: 'muted', truncate: true, weight: 'bold' },
      attrs: { id: 'message' },
      slots: { default: 'Body copy' },
    })

    expect(wrapper.get('p#message').text()).toBe('Body copy')
    expect(wrapper.attributes('data-slot')).toBe('typography')
    expect(wrapper.attributes('data-type')).toBe('body')
    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'typography--body', 'typography--align-end', 'typography--color-muted',
      'typography--truncate', 'typography--weight-bold',
    ]))
  })

  it('renders each compound part as the expected semantic tag', () => {
    expect(mount(Typography.Heading, { props: { level: 3 } }).element.tagName).toBe('H3')
    expect(mount(Typography.Paragraph, { props: { size: 'xs' } }).get('p').attributes('data-type')).toBe('body-xs')
    expect(mount(Typography.Code).element.tagName).toBe('CODE')
    const prose = mount(Typography.Prose, { slots: { default: () => h('h2', 'Writing') } })
    expect(prose.get('h2').text()).toBe('Writing')
    expect(prose.attributes('data-slot')).toBe('prose')
  })

  it('allows a custom element and a slotted child without changing styles', () => {
    const heading = mount(Typography, { props: { as: 'h2', type: 'h1' } })
    expect(heading.get('h2').attributes('data-type')).toBe('h1')

    const wrapper = mount(Typography, {
      props: { asChild: true, type: 'body-sm', class: 'font-bold' },
      slots: { default: () => h('span', { class: 'own-class' }, 'Inline text') },
    })
    expect(wrapper.find('p').exists()).toBe(false)
    expect(wrapper.get('span').classes()).toEqual(expect.arrayContaining([
      'own-class', 'font-bold', 'typography--body-sm',
    ]))
  })
})
