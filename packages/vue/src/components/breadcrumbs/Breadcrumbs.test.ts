import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import { h, type FunctionalComponent } from 'vue'
import { Breadcrumbs, BreadcrumbsItem } from './index'

enableAutoUnmount(afterEach)

const CustomItem: FunctionalComponent = (_, { slots }) => h('li', { 'data-custom': 'item' }, slots.default?.())

it('derives the current item from a dynamic list without requiring hrefs', async () => {
  const wrapper = mount({
    components: { Breadcrumbs, BreadcrumbsItem },
    setup: () => ({ CustomItem: () => CustomItem }),
    props: { items: { type: Array<string>, required: true } },
    template: `
      <Breadcrumbs>
        <BreadcrumbsItem v-for="item in items" :key="item" :as="CustomItem()">{{ item }}</BreadcrumbsItem>
      </Breadcrumbs>
    `,
  }, { props: { items: ['Home', 'Products', 'Laptop'] } })

  expect(wrapper.findAll('li[data-custom="item"]')).toHaveLength(3)
  expect(wrapper.findAll('[aria-current="page"]')).toHaveLength(1)
  expect(wrapper.get('[aria-current="page"]').text()).toBe('Laptop')
  expect(wrapper.findAll('[data-slot="breadcrumbs-separator"]')).toHaveLength(2)

  await wrapper.setProps({ items: ['Home', 'Products'] })
  expect(wrapper.get('[aria-current="page"]').text()).toBe('Products')
})

it('preserves an explicit current item even when it is not last', () => {
  const wrapper = mount({
    components: { Breadcrumbs, BreadcrumbsItem },
    template: `
      <Breadcrumbs>
        <BreadcrumbsItem is-current>Products</BreadcrumbsItem>
        <BreadcrumbsItem href="/laptop">Laptop</BreadcrumbsItem>
      </Breadcrumbs>
    `,
  })
  expect(wrapper.findAll('[aria-current="page"]')).toHaveLength(1)
  expect(wrapper.get('[aria-current="page"]').text()).toBe('Products')
  expect(wrapper.get('a').attributes('href')).toBe('/laptop')
})
