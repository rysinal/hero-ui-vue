# Sheet

Swipeable overlay with native scroll snapping, partial positions, and nested sheets.

## Usage

:::preview

demo-preview=../demos/sheet-basic.vue

:::

## Anatomy

```vue
<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'
</script>

<template>
  <Sheet>
    <Sheet.Trigger><Button>Open sheet</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header><Sheet.Heading>Details</Sheet.Heading></Sheet.Header>
          <Sheet.Body>Sheet content</Sheet.Body>
          <Sheet.Footer><Sheet.Close><Button>Done</Button></Sheet.Close></Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
```

## Examples

### Placements

:::preview

demo-preview=../demos/sheet-placements.vue

:::

### Snap Points

Numeric points are pixels; strings are CSS lengths. A percentage is relative to the sheet. Full expansion is implicit.

:::preview

demo-preview=../demos/sheet-snap-points.vue

:::

### Snap Points (Sequential)

:::preview

demo-preview=../demos/sheet-snap-points-sequential.vue

:::

### Snap Points (Custom Fade)

:::preview

demo-preview=../demos/sheet-snap-points-custom-fade.vue

:::

### Backdrop Variants

:::preview

demo-preview=../demos/sheet-backdrop-variants.vue

:::

### Non-Dismissable

:::preview

demo-preview=../demos/sheet-non-dismissable.vue

:::

### Scrollable Content

:::preview

demo-preview=../demos/sheet-scrollable-content.vue

:::

### With Form

:::preview

demo-preview=../demos/sheet-with-form.vue

:::

### Detached

:::preview

demo-preview=../demos/sheet-detached.vue

:::

### Controlled State

:::preview

demo-preview=../demos/sheet-controlled.vue

:::

### Handle Only

:::preview

demo-preview=../demos/sheet-handle-only.vue

:::

### Nested Sheets

:::preview

demo-preview=../demos/sheet-nested.vue

:::

### Professions Picker

:::preview

demo-preview=../demos/sheet-professions-picker.vue

:::

## Customization

Pass classes to each part. Keep the sheet's positioning and scrolling intact so drag, scrolling, and exit can cooperate.

## API

### Sheet / Sheet.Root / Sheet.NestedRoot

| Prop | Type | Default | Description |
|---|---|---|---|
| `isOpen` / `modelValue` | `boolean` | - | Controlled visibility. Use `v-model` or `open-change`. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled state |
| `placement` | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` | Physical viewport edge |
| `isDismissable` | `boolean` | `true` | Allow Escape, outside clicks, and swipes to dismiss |
| `isDetached` | `boolean` | `false` | Inset the sheet and round all corners |
| `snapPoints` | `(number \| string)[]` | - | Partial resting positions. Full expansion is implicit |

`open-change` reports requested changes, `close` reports requested closure, and `animation-end` reports completion with the resulting open state. `Sheet.NestedRoot` must be inside a `Sheet`.

### Compound Parts

| Part | Purpose |
|---|---|
| `Trigger` | Wraps a single pressable child without rendering a new element |
| `Backdrop` | Portal and backdrop with `variant` (`opaque`, `blur`, `transparent`) and optional `isExiting` retention |
| `Content` | Positions the panel and exposes `isExpanded`, `isEntering`, `isExiting`, `swipeDirection`, and `stackIndex` as slot props |
| `Dialog` | Labelled dialog surface. Accepts `aria-label`, `aria-labelledby`, and `aria-describedby` |
| `Heading` | Visible dialog title. Changes semantic level with `level` |
| `Header`, `Body`, `Footer` | Standard layout slots. Body scrolls after full expansion |
| `Handle` | Pointer grip. Renders the default bar if no slot is provided |
| `Close`, `CloseTrigger` | Wrap a pressable child or render the standard close button |

Use a visible `Sheet.Heading` or provide an accessible name directly on `Sheet.Dialog`. Always include a keyboard-accessible way to close the sheet. `Sheet` does not replace [Drawer](/components/drawer).
