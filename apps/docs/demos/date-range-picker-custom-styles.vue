<template>
  <DateRangePicker class="w-80 max-w-full" end-name="checkout" start-name="checkin">
    <Label>Stay dates</Label>
    <DateField.Group
      full-width
      class="rounded-xl! border! border-border/80! bg-default! shadow-sm!"
      variant="secondary"
    >
      <DateField.Input v-slot="{ segments }" slot="start">
        <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
      </DateField.Input>
      <DateRangePicker.RangeSeparator class="text-muted!" />
      <DateField.Input v-slot="{ segments }" slot="end">
        <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
      </DateField.Input>
      <DateField.Suffix>
        <DateRangePicker.Trigger class="text-muted">
          <DateRangePicker.TriggerIndicator />
        </DateRangePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DateRangePicker.Popover class="border border-border/80 shadow-sm!">
      <RangeCalendar aria-label="Stay dates" class="rounded-2xl bg-surface p-2">
        <RangeCalendar.Header>
          <RangeCalendar.Heading class="font-medium text-foreground" />
          <RangeCalendar.NavButton slot="previous" class="text-muted! hover:bg-default" />
          <RangeCalendar.NavButton slot="next" class="text-muted! hover:bg-default" />
        </RangeCalendar.Header>
        <RangeCalendar.Grid v-slot="{ weeks }">
          <RangeCalendar.GridHeader v-slot="{ weekdays }">
            <RangeCalendar.HeaderCell v-for="day in weekdays" :key="day.title" :title="day.title" class="text-xs text-muted">
              {{ day.label }}
            </RangeCalendar.HeaderCell>
          </RangeCalendar.GridHeader>
          <RangeCalendar.GridBody>
            <tr v-for="(week, index) in weeks" :key="index">
              <RangeCalendar.Cell v-for="day in week" :key="day.toString()" :date="day" />
            </tr>
          </RangeCalendar.GridBody>
        </RangeCalendar.Grid>
      </RangeCalendar>
    </DateRangePicker.Popover>
  </DateRangePicker>
</template>

<script setup lang="ts">
import { DateField, DateRangePicker, Label, RangeCalendar } from '@rysinal/heroui-vue'
</script>
