<template>
  <Breadcrumbs :as="CustomList">
    <BreadcrumbsItem
      v-for="(item, index) in items"
      :key="item"
      :as="CustomItem"
      :href="index === items.length - 1 ? undefined : '#'"
    >{{ item }}</BreadcrumbsItem>
  </Breadcrumbs>
</template>

<script setup lang="ts">
import { h, type FunctionalComponent } from 'vue'
import { Breadcrumbs, BreadcrumbsItem } from '@rysinal/heroui-vue'

const items = ['Home', 'Products', 'Electronics', 'Laptop']
const CustomList: FunctionalComponent = (_, { slots }) => h('ol', { 'data-custom': 'foo' }, slots.default?.())
const CustomItem: FunctionalComponent = (_, { slots }) => h('li', { 'data-custom': 'bar' }, slots.default?.())
</script>
