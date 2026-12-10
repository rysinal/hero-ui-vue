# ErrorMessage

A low-level error message component for displaying errors in non-form components.

## Import

```ts
import { ErrorMessage } from '@rysinal/heroui-vue'
```

## Usage

`ErrorMessage` is designed for collection-style components such as `TagGroup`, `Calendar`, and similar non-form contexts.

Inside `TagGroup`, place `ErrorMessage` after `TagGroup.List` so the list can reference it. Keep the message mounted and update its contents when the selection changes.

:::preview

demo-preview=../demos/error-message-basic.vue

:::

## Anatomy

```vue
<TagGroup label="Required categories" selection-mode="multiple">
  <TagGroup.List>
    <Tag />
  </TagGroup.List>
  <Description />
  <ErrorMessage />
</TagGroup>
```

## When To Use

Use `ErrorMessage` for non-form components. For form fields, prefer [Field Error](/components/field-error), which is tied to field validation behavior.

## ErrorMessage vs FieldError

| Component | Use Case | Form Integration |
|-----------|----------|------------------|
| `ErrorMessage` | Non-form components | No |
| `FieldError` | Form fields | Yes |

## Styling

The component uses the `.error-message` class from `@rysinal/heroui-vue-styles`.

## Custom Styles

:::preview

demo-preview=../demos/error-message-custom-styles.vue

:::

## API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | `undefined` | Additional CSS classes |
| `id` | `string` | `undefined` | Optional ID for the message element |
