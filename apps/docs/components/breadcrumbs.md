# Breadcrumbs

Navigation breadcrumbs showing the current page location within a hierarchy.

## Import

```vue
<script setup lang="ts">
import { Breadcrumbs, BreadcrumbsItem } from '@rysinal/heroui-vue'
</script>
```

## Usage

### Basic

:::preview

demo-preview=../demos/breadcrumbs-basic.vue

:::

### Level 2

:::preview

demo-preview=../demos/breadcrumbs-level-2.vue

:::

### Level 3

:::preview

demo-preview=../demos/breadcrumbs-level-3.vue

:::

### Custom Separator

:::preview

demo-preview=../demos/breadcrumbs-custom-separator.vue

:::

### Disabled

:::preview

demo-preview=../demos/breadcrumbs-disabled.vue

:::

### Render Function

:::preview

demo-preview=../demos/breadcrumbs-render-function.vue

:::

### Custom Styles

:::preview

demo-preview=../demos/breadcrumbs-custom-styles.vue

:::

## Anatomy

```vue
<template>
  <Breadcrumbs>
    <BreadcrumbsItem href="#">Home</BreadcrumbsItem>
    <BreadcrumbsItem href="#">Products</BreadcrumbsItem>
    <BreadcrumbsItem>Current Page</BreadcrumbsItem>
  </Breadcrumbs>
</template>
```

## API

### Breadcrumbs Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `string \| Component` | `'ol'` | Element or Vue component used to render the list. |
| `separator` | `'chevron' \| 'slash'` | `'chevron'` | Built-in separator shown between items. Use the `separator` slot for custom icons. |
| `isDisabled` | `boolean` | `false` | Disable every breadcrumb link. |
| `class` | `string` | `undefined` | Additional classes for the list. |

### BreadcrumbsItem Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `string \| Component` | `'li'` | Element or Vue component used to render the item. |
| `href` | `string` | `undefined` | Link destination. Items without a destination render as text. |
| `isCurrent` | `boolean` | `undefined` | Overrides the default current state, which belongs to the last item. |
| `isDisabled` | `boolean` | `false` | Disable this item. |
| `target` | `string` | `undefined` | Anchor target. |
| `rel` | `string` | `undefined` | Anchor relationship. |
