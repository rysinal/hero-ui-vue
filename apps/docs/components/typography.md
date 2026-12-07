# Typography

Semantic headings, body text, inline code, and prose styles for authored content.

## Usage

:::preview

demo-preview=../demos/typography-default.vue

:::

## Examples

### Scale

:::preview

demo-preview=../demos/typography-typography-scale.vue

:::

### Primitives

:::preview

demo-preview=../demos/typography-primitives.vue

:::

### Prose

:::preview

demo-preview=../demos/typography-prose.vue

:::

### Custom Elements

Use `as` to change the semantic element without changing the visual type. Use `as-child` to pass the styles and attributes to a single child element.

:::preview

demo-preview=../demos/typography-render-props.vue

:::

## Customization

:::preview

demo-preview=../demos/typography-custom-styles.vue

:::

## API

| Prop | Type | Default |
| --- | --- | --- |
| `type` | `'h1'` to `'h6'`, `'body'`, `'body-sm'`, `'body-xs'`, `'code'` | `'body'` |
| `align` | `'start' \| 'center' \| 'end' \| 'justify'` | `'start'` |
| `color` | `'default' \| 'muted'` | `'default'` |
| `weight` | `'normal' \| 'medium' \| 'semibold' \| 'bold'` | By type |
| `truncate` | `boolean` | `false` |
| `as` | HTML tag name | The semantic tag for the type |
| `asChild` | `boolean` | `false` |

`Typography.Heading` uses `level` (1 to 6, default 1). `Typography.Paragraph` uses `size` (`base`, `sm`, or `xs`). `Typography.Code` uses the inline code type. `Typography.Prose` styles the native HTML inside its default slot.

[Text](/components/text) remains available for existing code.
