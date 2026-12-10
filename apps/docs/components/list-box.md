# ListBox

A listbox displays a list of options and allows a user to select one or more of them.

## Import

```ts
import { ListBox, ListBoxItem, ListBoxItemIndicator, ListBoxSection } from '@rysinal/heroui-vue'
```

## Usage

:::preview

demo-preview=../demos/list-box-default.vue

:::

## Anatomy

```vue
<ListBox>
  <ListBoxItem>
    <Label />
    <Description />
    <ListBoxItemIndicator />
  </ListBoxItem>
  <ListBoxSection>
    <Header />
    <ListBoxItem>
      <Label />
    </ListBoxItem>
  </ListBoxSection>
</ListBox>
```

## With Sections

:::preview

demo-preview=../demos/list-box-with-sections.vue

:::

## Multi Select

:::preview

demo-preview=../demos/list-box-multi-select.vue

:::

## With Disabled Items

:::preview

demo-preview=../demos/list-box-with-disabled-items.vue

:::

## Custom Check Icon

:::preview

demo-preview=../demos/list-box-custom-check-icon.vue

:::

## Controlled

:::preview

demo-preview=../demos/list-box-controlled.vue

:::

## Custom Render Function

:::preview

demo-preview=../demos/list-box-custom-render-function.vue

:::

## Virtualization

Place `ListBox.VirtualRows` inside a scrollable `ListBox`. Pass items with an `id` and `textValue`, and set `rowHeight` to the option height. The default slot receives the full item. Selection and keyboard navigation include options that are not currently rendered.

:::preview

demo-preview=../demos/list-box-virtualization.vue

:::

## Custom Styles

:::preview

demo-preview=../demos/list-box-custom-styles.vue

:::

## Scrollbar Modes

Set `data-scrollbar` on an ancestor to use the themed thin scrollbar, the browser scrollbar, or a hidden scrollbar. Hidden scrollbars still allow scrolling and keyboard navigation.

:::preview

demo-preview=../demos/list-box-release-scrollbar-modes.vue

:::

## Related Components

- [Autocomplete](/components/autocomplete)
- ComboBox
- Select

## Styling

Use component props for selection, disabled state, and variants first. Demo-only layout classes are kept in the demo source so the preview code remains complete.

## API

### ListBox Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `ariaLabel` | `string` | `undefined` | Accessibility label for the listbox |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'single'` | Selection behavior |
| `selectedKeys` | `Array<string \| number>` | `undefined` | Controlled selected keys |
| `defaultSelectedKeys` | `Array<string \| number>` | `[]` | Initial selected keys |
| `disabledKeys` | `Array<string \| number>` | `[]` | Disabled item keys |
| `disabled` / `isDisabled` | `boolean` | `false` | Disables the whole listbox |
| `variant` | `'default' \| 'danger'` | `'default'` | Visual variant inherited by items |

### ListBoxItem Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` / `value` | `string \| number` | `undefined` | Unique item key |
| `textValue` | `string` | `undefined` | Text value used for accessible naming |
| `disabled` / `isDisabled` | `boolean` | `false` | Disables the item |
| `variant` | `'default' \| 'danger'` | inherited | Item variant |

### Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:selectedKeys` | `Array<string \| number>` | Emitted when selection changes |
| `selection-change` | `Array<string \| number>` | Emitted when selection changes |
| `action` | `string \| number` | Emitted when an enabled item is activated |
