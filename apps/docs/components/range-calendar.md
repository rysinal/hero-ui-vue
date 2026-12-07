# RangeCalendar

A calendar for selecting a range of dates.

## Import

```ts
import { RangeCalendar } from '@rysinal/heroui-vue'
```

## Usage

:::preview

demo-preview=../demos/range-calendar-basic.vue

:::

## Anchor Unavailable Dates

`isDateUnavailable(date, anchorDate)` receives the first selected date while
the range is in progress, or `null` when it is not.

:::preview

demo-preview=../demos/range-calendar-anchor-unavailable-dates.vue

:::

## Weeks in Month

:::preview

demo-preview=../demos/range-calendar-weeks-in-month.vue

:::

## Week View

:::preview

demo-preview=../demos/range-calendar-week-view.vue

:::

## Day View

:::preview

demo-preview=../demos/range-calendar-day-view.vue

:::

## Allows Non Contiguous Ranges

:::preview

demo-preview=../demos/range-calendar-allows-non-contiguous-ranges.vue

:::

## Booking Calendar

:::preview

demo-preview=../demos/range-calendar-booking-calendar.vue

:::

## Controlled

:::preview

demo-preview=../demos/range-calendar-controlled.vue

:::

## Default Value

:::preview

demo-preview=../demos/range-calendar-default-value.vue

:::

## Disabled

:::preview

demo-preview=../demos/range-calendar-disabled.vue

:::

## Focused Value

:::preview

demo-preview=../demos/range-calendar-focused-value.vue

:::

## International Calendar

:::preview

demo-preview=../demos/range-calendar-international-calendar.vue

:::

## Invalid

:::preview

demo-preview=../demos/range-calendar-invalid.vue

:::

## Min Max Dates

:::preview

demo-preview=../demos/range-calendar-min-max-dates.vue

:::

## Multiple Months

:::preview

demo-preview=../demos/range-calendar-multiple-months.vue

:::

## Read Only

:::preview

demo-preview=../demos/range-calendar-read-only.vue

:::

## Three Months

:::preview

demo-preview=../demos/range-calendar-three-months.vue

:::

## Unavailable Dates

:::preview

demo-preview=../demos/range-calendar-unavailable-dates.vue

:::

## With Indicators

:::preview

demo-preview=../demos/range-calendar-with-indicators.vue

:::

## Year Picker

:::preview

demo-preview=../demos/range-calendar-year-picker.vue

:::

## Custom Styles

:::preview

demo-preview=../demos/range-calendar-custom-styles.vue

:::

## Visible Range

`visibleDuration` accepts `{ months: n }`, `{ weeks: n }`, or `{ days: n }`.
Use `pageBehavior="single"` to advance one unit, `selectionAlignment` to
align the initial visible range, and `weeksInMonth` to fix month row count.
