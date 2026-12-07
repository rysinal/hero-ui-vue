# AvatarGroup

Group avatars with optional overlap and overflow counting.

## Usage

:::preview

demo-preview=../demos/avatar-group-basic.vue

:::

## Anatomy

```vue
<script setup lang="ts">
import { Avatar, AvatarGroup } from '@rysinal/heroui-vue'
</script>

<template>
  <AvatarGroup>
    <Avatar>
      <Avatar.Image alt="John Doe" src="/john.jpg" />
      <Avatar.Fallback>JD</Avatar.Fallback>
    </Avatar>
    <AvatarGroup.Count>+2</AvatarGroup.Count>
  </AvatarGroup>
</template>
```

## Examples

### Max

:::preview

demo-preview=../demos/avatar-group-max.vue

:::

### With Count

:::preview

demo-preview=../demos/avatar-group-count.vue

:::

### Sizes

:::preview

demo-preview=../demos/avatar-group-sizes.vue

:::

### Grid

:::preview

demo-preview=../demos/avatar-group-grid.vue

:::

### Overlap

:::preview

demo-preview=../demos/avatar-group-overlap.vue

:::

## Customization

### Tailwind CSS

:::preview

demo-preview=../demos/avatar-group-custom-styles.vue

:::

The overlap distance and outline thickness are controlled by `--avatar-group-overlap` and `--avatar-group-seam`.

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `string` | `'div'` | Root element |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Default size for direct avatars and the count |
| `color` | `Avatar` color | `undefined` | Default fallback color for direct avatars and the count |
| `variant` | `'default' \| 'soft'` | `undefined` | Default variant for direct avatars and the count |
| `max` | `number` | `undefined` | Maximum visible avatars. Adds a `+N` count when avatars are hidden |
| `overlap` | `'clip' \| 'ring'` | `'clip'` | Cuts into the previous avatar or outlines each one |
| `isGrid` | `boolean` | `false` | Wraps avatars without overlap |

### AvatarGroup.Count

The optional count slot replaces the automatic overflow count. It inherits the group's `size`, `color`, and `variant`, or accepts its own values.
