<script setup lang="ts">
import { parseDate } from '@internationalized/date'
import { RangeCalendar } from '@rysinal/heroui-vue'

const range = { start: parseDate('2025-02-08'), end: parseDate('2025-02-14') }
const navigation = 'rounded-md! text-success! hover:bg-success-soft! active:scale-95'
</script>

<template>
  <RangeCalendar
    :default-value="range"
    aria-label="Hotel stay"
    class="w-63 rounded-xl border border-border/80 bg-surface p-3 shadow-sm ring-1 ring-success/10"
    first-day-of-week="mon"
  >
    <RangeCalendar.Header class="px-0.5 pb-4">
      <RangeCalendar.Heading class="text-sm font-medium text-foreground" />
      <RangeCalendar.NavButton :class="navigation" slot="previous" />
      <RangeCalendar.NavButton :class="navigation" slot="next" />
    </RangeCalendar.Header>
    <RangeCalendar.Grid v-slot="{ weeks }">
      <RangeCalendar.GridHeader v-slot="{ weekdays }">
        <RangeCalendar.HeaderCell v-for="day in weekdays" :key="day.title" class="pb-2 text-xs font-medium text-muted" :title="day.title">
          {{ day.label }}
        </RangeCalendar.HeaderCell>
      </RangeCalendar.GridHeader>
      <RangeCalendar.GridBody>
        <tr v-for="(week, index) in weeks" :key="index">
          <RangeCalendar.Cell v-for="date in week" :key="date.toString()" class="hotel-day" :date="date" />
        </tr>
      </RangeCalendar.GridBody>
    </RangeCalendar.Grid>
  </RangeCalendar>
</template>

<style scoped>
.hotel-day.hotel-day,
.hotel-day :deep(.range-calendar__cell-button) {
  border-radius: var(--radius-md);
}
.hotel-day[data-selected='true'] {
  background-color: var(--color-success-soft);
  border-radius: 0;
}
.hotel-day[data-outside-month='true'] {
  opacity: 0.5;
}
.hotel-day[data-today='true'] :deep(.range-calendar__cell-button) {
  background-color: var(--color-success-soft);
  color: var(--color-success-soft-foreground);
}
.hotel-day[data-selection-start='true'] {
  border-start-start-radius: var(--radius-md);
  border-end-start-radius: var(--radius-md);
}
.hotel-day[data-selection-end='true'] {
  border-start-end-radius: var(--radius-md);
  border-end-end-radius: var(--radius-md);
}
.hotel-day:is([data-selection-start='true'], [data-selection-end='true']) :deep(.range-calendar__cell-button) {
  border-radius: var(--radius-md);
  background-color: var(--color-success);
  color: var(--color-success-foreground);
}
.hotel-day:is([data-selection-start='true'], [data-selection-end='true'])[data-pressed='true'] :deep(.range-calendar__cell-button) {
  background-color: var(--color-success-hover);
}
</style>
