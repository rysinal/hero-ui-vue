# Slider

A control for choosing a value, or a range, from a continuous scale.

## Import

```ts
import { Label, Slider } from '@rysinal/heroui-vue'
```

## Usage

:::preview

demo-preview=../demos/slider-default.vue

:::

## Anatomy

```vue
<template>
  <Slider :default-value="30">
    <Label>Volume</Label>
    <Slider.Output />
    <Slider.Track>
      <Slider.Fill />
      <Slider.Thumb />
    </Slider.Track>
  </Slider>
</template>
```

## Range

Pass an array to get a range. `Slider.Track` exposes the values, so you can
render one thumb per value.

:::preview

demo-preview=../demos/slider-range.vue

:::

## Steps

Put `Slider.Steps` inside the track to show the allowed increments. More than
1,000 dots are omitted. The last dot is only shown if it falls on a step.

:::preview

demo-preview=../demos/slider-with-steps.vue

:::

## Marks

Put `Slider.Marks` after the track. Marks label positions without changing the
step or responding to clicks. Use a slot to replace the formatted value.

:::preview

demo-preview=../demos/slider-with-marks.vue

:::

## Steps and Marks

:::preview

demo-preview=../demos/slider-with-steps-and-marks.vue

:::

## Range with Steps and Marks

:::preview

demo-preview=../demos/slider-range-with-steps-and-marks.vue

:::

## Vertical

:::preview

demo-preview=../demos/slider-vertical.vue

:::

## Vertical Steps and Marks

:::preview

demo-preview=../demos/slider-vertical-with-steps-and-marks.vue

:::

## Disabled

:::preview

demo-preview=../demos/slider-disabled.vue

:::

## Controlled Value

:::preview

demo-preview=../demos/slider-controlled.vue

:::

## Custom Value Formatting

:::preview

demo-preview=../demos/slider-custom-value-formatting.vue

:::

## Custom Output

:::preview

demo-preview=../demos/slider-custom-output.vue

:::

## Custom Element

:::preview

demo-preview=../demos/slider-custom-render-function.vue

:::

## Custom Styles

:::preview

demo-preview=../demos/slider-custom-styles.vue

:::

## API

### Slider

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `number \| number[]` | `undefined` | Current value. Supports `v-model`. Pass an array for a range |
| `value` | `number \| number[]` | `undefined` | Controlled value when `modelValue` is not set |
| `defaultValue` | `number \| number[]` | `undefined` | Initial value when uncontrolled |
| `minValue` | `number` | `0` | Lower bound |
| `maxValue` | `number` | `100` | Upper bound |
| `step` | `number` | `1` | Step increment |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction |
| `dir` | `'ltr' \| 'rtl'` | `'ltr'` | Reading direction |
| `isDisabled` | `boolean` | `false` | Disables the slider |
| `formatOptions` | `Intl.NumberFormatOptions` | `undefined` | Formats the output label |
| `as` | `string` | `undefined` | Root element |
| `class` | `string` | `undefined` | Additional classes |

The value comes back in the shape it was given: a number in, a number out.

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `number \| number[]` | Value changed. Supports `v-model` |
| `change` | `number \| number[]` | Value changed |
| `change-end` | `number \| number[]` | A pointer or keyboard interaction committed a value |

| Slot prop | Type | Description |
|-----------|------|-------------|
| `values` | `number[]` | Current thumb values |
| `percents` | `number[]` | Thumb positions from 0 to 1 |
| `labels` | `string[]` | Formatted labels |

### Slider.Output

Renders the formatted value, joining a range with an en dash. Override it
through the slot.

### Slider.Track / Slider.Fill / Slider.Thumb

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | `undefined` | Additional classes |

`Slider.Track` exposes the same slot props as the root, so a range can render
a thumb per value. `Slider.Thumb` accepts `index` for the position in that range.

### Slider.Steps / Slider.Marks / Slider.Mark

Each part accepts `as` and `class`. `Slider.Steps` generates decorative dots.
`Slider.Marks` wraps the labels with `Slider.Mark :value="number"`. Non-finite
and out-of-bounds values are not rendered.
