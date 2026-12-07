# Menu

A standalone menu for actions or selectable options. It can stay visible on the page or be placed in another component. Use [Dropdown](/components/dropdown) when you need a trigger and nested floating menus.

## Import

```ts
import { Menu, MenuItem, MenuSection } from '@rysinal/heroui-vue'
```

## Usage

:::preview

demo-preview=../demos/menu-basic.vue

:::

## Anatomy

```vue
<Menu aria-label="Project options">
  <Menu.Section>
    <Header>Actions</Header>
    <Menu.Item id="rename" text-value="Rename">
      <Label>Rename</Label>
    </Menu.Item>
  </Menu.Section>
</Menu>
```

`Menu.Root` is an alias for `Menu`. `Menu.Item`, `Menu.Section` and `Menu.ItemIndicator` are also available as `MenuItem`, `MenuSection`, and `MenuItemIndicator`. Give every item a stable `id` and name the menu with `aria-label` or `aria-labelledby`.

## With Sections

:::preview

demo-preview=../demos/menu-with-sections.vue

:::

## Single Selection

:::preview

demo-preview=../demos/menu-single-selection.vue

:::

## Multiple Selection

:::preview

demo-preview=../demos/menu-multiple-selection.vue

:::

## Section Level Selection

:::preview

demo-preview=../demos/menu-section-selection.vue

:::

## Long Labels

:::preview

demo-preview=../demos/menu-narrow.vue

:::

## Dynamic Items

:::preview

demo-preview=../demos/menu-dynamic.vue

:::

## In Popover

:::preview

demo-preview=../demos/menu-in-popover.vue

:::

## Custom Styles

:::preview

demo-preview=../demos/menu-custom-styles.vue

:::

## API

### Menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `Iterable<T>` | | Data rendered by the `#item` slot. Pass the entry as `Menu.Item`'s `value` to receive it with `action`. |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'none'` | Makes items actions, radio items, or checkbox items. |
| `selectedKeys` | `Iterable<MenuKey> \| 'all'` | | Controlled selection. Use `v-model:selected-keys` for two-way binding. |
| `defaultSelectedKeys` | `Iterable<MenuKey> \| 'all'` | | Initial uncontrolled selection. |
| `disabledKeys` | `Iterable<MenuKey>` | | Keys excluded from activation and keyboard navigation. |
| `disallowEmptySelection` | `boolean` | `false` | Prevents deselecting the last selected item. |
| `autoFocus` | `boolean \| 'first' \| 'last'` | `false` | Moves focus into the menu at mount. `true` prefers the selected item. |
| `shouldFocusWrap` | `boolean` | `true` | Wraps arrow navigation at the ends. |
| `shouldCloseOnSelect` | `boolean` | | Overrides when to emit `close` after an item activates. |

`MenuKey` is `string | number`. `@action` receives the key and optional `value`; `@selection-change` and `@update:selected-keys` receive a `Set<MenuKey>` or `'all'`. Use `#empty` for a menu with no items. Up/Down, Home/End, and typing an item's name move focus without changing selection; Enter or Space activates the item. In a multiple selection menu, Shift+Up/Down extends the selection and Cmd or Ctrl+A selects all enabled items.

### Menu.Item

| Prop | Type | Description |
| --- | --- | --- |
| `id` | `MenuKey` | Collection key used for actions, selection, and disabled state. |
| `value` | `object` | Optional data included with the `action` event. |
| `textValue` | `string` | Type-ahead text. Defaults to the `Label` text or the item's text. |
| `href` | `string` | Renders a native link rather than a selectable item. |
| `variant` | `'default' \| 'danger'` | Applies default or destructive styling. |
| `isDisabled` | `boolean` | Disables the individual item. |
| `shouldCloseOnSelect` | `boolean` | Overrides the section and menu settings. |

The default slot receives `isSelected`, `isDisabled`, `isFocused`, `isFocusVisible`, `isHovered`, `isPressed`, `selectionMode`, `hasSubmenu`, and `isOpen`. `Label`, `Description`, and `Kbd` with `slot="keyboard"` supply the item's accessible name and description.

### Menu.Section

Groups items under a `Header` or an `aria-label`. Accepts `items` and `#item` for dynamic sections. A section with its own `selectionMode` accepts `selectedKeys`, `defaultSelectedKeys`, `disallowEmptySelection`, and `v-model:selected-keys` independently of the rest of the menu. `shouldCloseOnSelect` can override the menu default.

### Menu.ItemIndicator

Use `type="checkmark"` (default), `type="dot"`, or a custom default slot. The slot receives the item state. `as` and `as-child` control the containing element.

The React package exports Menu separately but has no standalone React web docs page for it. These demos are based on the React source, including its inline layout tests and its `MenuTrigger` fixture. In Vue, use `Popover` with `@close` for that fixture's floating composition; for nested or long-press menus use `Dropdown`.
