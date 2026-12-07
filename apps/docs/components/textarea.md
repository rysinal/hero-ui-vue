# Textarea

Multi-line text input field for longer text entry.

## Import

```ts
import { Textarea } from '@rysinal/heroui-vue'
```

## Usage

### Basic

:::preview

demo-preview=../demos/textarea-basic.vue

:::

### Variants

:::preview

demo-preview=../demos/textarea-variants.vue

:::

### On Surface

:::preview

demo-preview=../demos/textarea-on-surface.vue

:::

### Full Width

:::preview

demo-preview=../demos/textarea-full-width.vue

:::

### Controlled

:::preview

demo-preview=../demos/textarea-controlled.vue

:::

### Rows

Control the height with the `rows` prop:

:::preview

demo-preview=../demos/textarea-rows.vue

:::

### Disabled

```vue
<template>
  <Textarea :disabled="true" placeholder="Disabled textarea" />
</template>
```

### Resize

Control resize behavior:

```vue
<template>
  <Textarea class="resize-none" placeholder="Cannot be resized" />
  <Textarea class="resize-y" placeholder="Resize vertically" />
  <Textarea class="resize" placeholder="Resize both ways" />
</template>
```

### Custom Styles

:::preview

demo-preview=../demos/text-area-custom-styles.vue

:::

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placeholder` | `string` | `undefined` | Placeholder text |
| `rows` | `number` | `2` (native default) | Number of visible text rows |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Field appearance |
| `fullWidth` | `boolean` | `false` | Fill the parent width |
| `disabled` | `boolean` | `false` | Whether the textarea is disabled |
| `readonly` | `boolean` | `false` | Whether the textarea is read-only |
| `required` | `boolean` | `false` | Whether the textarea is required |
| `modelValue` | `string` | `undefined` | v-model value |

### Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Emitted when textarea value changes |
| `input` | `InputEvent` | Native input event |
| `change` | `Event` | Native change event |
| `focus` | `FocusEvent` | Emitted when textarea receives focus |
| `blur` | `FocusEvent` | Emitted when textarea loses focus |

## Accessibility

- Proper label association with `id` and `for` attributes
- Keyboard navigation support
- Screen reader friendly
- Focus visible indicator
