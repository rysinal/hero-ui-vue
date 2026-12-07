# Calendar

A calendar for selecting a single date.

## Import

```ts
import { Calendar } from '@rysinal/heroui-vue'
```

## Usage

:::preview

demo-preview=../demos/calendar-basic.vue

:::

## Weeks in Month

:::preview

demo-preview=../demos/calendar-weeks-in-month.vue

:::

## Week View

:::preview

demo-preview=../demos/calendar-week-view.vue

:::

## Day View

:::preview

demo-preview=../demos/calendar-day-view.vue

:::

## Multiple Selection

:::preview

demo-preview=../demos/calendar-multiple-selection.vue

:::

## Booking Calendar

:::preview

demo-preview=../demos/calendar-booking-calendar.vue

:::

## Controlled

:::preview

demo-preview=../demos/calendar-controlled.vue

:::

## Custom Icons

:::preview

demo-preview=../demos/calendar-custom-icons.vue

:::

## Custom Styles

:::preview

demo-preview=../demos/calendar-custom-styles.vue

:::

## Default Value

:::preview

demo-preview=../demos/calendar-default-value.vue

:::

## Disabled

:::preview

demo-preview=../demos/calendar-disabled.vue

:::

## Focused Value

:::preview

demo-preview=../demos/calendar-focused-value.vue

:::

## International Calendar

:::preview

demo-preview=../demos/calendar-international-calendar.vue

:::

## Min Max Dates

:::preview

demo-preview=../demos/calendar-min-max-dates.vue

:::

## Multiple Months

:::preview

demo-preview=../demos/calendar-multiple-months.vue

:::

## Read Only

:::preview

demo-preview=../demos/calendar-read-only.vue

:::

## Unavailable Dates

:::preview

demo-preview=../demos/calendar-unavailable-dates.vue

:::

## With Indicators

:::preview

demo-preview=../demos/calendar-with-indicators.vue

:::

## Year Picker

:::preview

demo-preview=../demos/calendar-year-picker.vue

:::

## Visible Range and Selection

`visibleDuration` accepts `{ months: n }`, `{ weeks: n }`, or `{ days: n }`.
Navigation advances by the visible duration unless `pageBehavior="single"`.
`selectionAlignment` can be `start`, `center`, or `end`.
`weeksInMonth` fixes the number of rows in the month view.
`Calendar.Grid` accepts `weekdayStyle` (`short`, `narrow`, or `long`).

Use `selectionMode="multiple"` with an array of dates in `v-model`, `value`,
or `defaultValue`. Clicking or pressing Space on a selected date removes it.
