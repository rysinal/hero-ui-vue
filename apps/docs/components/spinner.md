# Spinner

A loading indicator component for showing progress or activity.

## Import

```vue
<script setup lang="ts">
import { Spinner } from '@rysinal/heroui-vue'
</script>
```

## Usage

### Basic

:::preview

demo-preview=../demos/spinner-basic.vue

:::

## Examples

### Colors

:::preview

demo-preview=../demos/spinner-colors.vue

:::

### Sizes

:::preview

demo-preview=../demos/spinner-sizes.vue

:::

### Speed

Set `animation-duration` to adjust a spinner's speed. The spinner stays still when reduced motion is enabled.

:::preview

demo-preview=../demos/spinner-speed.vue

:::

## Customization

### Tailwind CSS

:::preview

demo-preview=../demos/spinner-custom-styles.vue

:::

### In Button

```vue
<template>
  <Button :disabled="loading">
    <Spinner v-if="loading" size="sm" />
    {{ loading ? 'Loading...' : 'Submit' }}
  </Button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>
```

## API

### Spinner Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | The spinner size |
| `color` | `'current' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | The spinner color |
| `label` | `string` | `'Loading'` | The loading label for assistive technologies |

## Accessibility

- Spinner uses `role="status"` for proper semantics
- Includes `aria-label` for screen readers
- Label is properly associated with the spinner
- Announces loading state to assistive technologies
