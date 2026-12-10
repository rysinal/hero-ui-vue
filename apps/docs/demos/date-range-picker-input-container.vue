<template>
  <DateRangePicker
    v-model="range"
    :hour-cycle="12"
    class="w-full min-w-0 max-w-2xs sm:min-w-80"
    granularity="second"
    should-force-leading-zeros
  >
    <Label>Date range</Label>
    <DateField.Group>
      <DateField.InputContainer>
        <DateField.Input v-slot="{ segments }" slot="start">
          <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
        </DateField.Input>
        <DateRangePicker.RangeSeparator />
        <DateField.Input v-slot="{ segments }" slot="end">
          <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
        </DateField.Input>
      </DateField.InputContainer>
      <DateField.Suffix>
        <DateRangePicker.Trigger>
          <DateRangePicker.TriggerIndicator />
        </DateRangePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DateRangePicker.Popover class="flex w-full flex-col gap-3">
      <RangeCalendar aria-label="Trip dates">
        <RangeCalendar.Header>
          <RangeCalendar.YearPickerTrigger>
            <RangeCalendar.YearPickerTriggerHeading />
            <RangeCalendar.YearPickerTriggerIndicator />
          </RangeCalendar.YearPickerTrigger>
          <RangeCalendar.NavButton slot="previous" />
          <RangeCalendar.NavButton slot="next" />
        </RangeCalendar.Header>
        <RangeCalendar.Grid v-slot="{ weeks }">
          <RangeCalendar.GridHeader />
          <RangeCalendar.GridBody>
            <tr v-for="(week, index) in weeks" :key="index">
              <RangeCalendar.Cell v-for="day in week" :key="day.toString()" :date="day" />
            </tr>
          </RangeCalendar.GridBody>
        </RangeCalendar.Grid>
        <RangeCalendar.YearPickerGrid>
          <RangeCalendar.YearPickerGridBody v-slot="{ years }">
            <RangeCalendar.YearPickerCell v-for="year in years" :key="year" :year="year" />
          </RangeCalendar.YearPickerGridBody>
        </RangeCalendar.YearPickerGrid>
      </RangeCalendar>
      <div class="flex flex-col gap-3">
        <div v-for="{ key, label } in ends" :key="key" class="flex items-center justify-between gap-2">
          <Label>{{ label }}</Label>
          <TimeField
            :aria-label="label"
            :hour-cycle="12"
            :model-value="clock(key)"
            granularity="second"
            should-force-leading-zeros
            @update:model-value="(time) => setClock(key, time)"
          >
            <TimeField.Group variant="secondary">
              <TimeField.Input v-slot="{ segments }">
                <TimeField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
              </TimeField.Input>
            </TimeField.Group>
          </TimeField>
        </div>
      </div>
    </DateRangePicker.Popover>
  </DateRangePicker>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { DateField, DateRangePicker, Label, RangeCalendar, TimeField, type DateRange, type TimeValue } from '@rysinal/heroui-vue'
import { parseDateTime, Time, toCalendarDateTime } from '@internationalized/date'

// Keep prerendered and hydrated markup identical across local time zones.
const range = shallowRef<DateRange | null>({
  end: parseDateTime('2026-02-10T18:45:00'),
  start: parseDateTime('2026-02-03T08:45:00'),
})
const ends = [
  { key: 'start', label: 'Start Time' },
  { key: 'end', label: 'End Time' },
] as const

function clock(key: keyof DateRange) {
  const date = range.value?.[key]
  return date && 'hour' in date ? new Time(date.hour, date.minute, date.second) : null
}

function setClock(key: keyof DateRange, time: TimeValue | null) {
  if (!range.value || !time) return
  range.value = { ...range.value, [key]: toCalendarDateTime(range.value[key], time) }
}
</script>
