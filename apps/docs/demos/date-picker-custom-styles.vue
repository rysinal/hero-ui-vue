<template>
  <DatePicker class="w-72 max-w-full" name="event-date">
    <Label>Event date</Label>
    <DateField.Group
      full-width
      class="rounded-xl! border! border-border/80! bg-default! shadow-sm!"
      variant="secondary"
    >
      <DateField.Input v-slot="{ segments }">
        <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
      </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger class="text-muted">
          <DatePicker.TriggerIndicator />
        </DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DatePicker.Popover class="border border-border/80 shadow-sm!">
      <Calendar aria-label="Event date" class="rounded-2xl bg-surface p-2">
        <Calendar.Header>
          <Calendar.Heading class="font-medium text-foreground" />
          <Calendar.NavButton slot="previous" class="text-muted! hover:bg-default" />
          <Calendar.NavButton slot="next" class="text-muted! hover:bg-default" />
        </Calendar.Header>
        <Calendar.Grid v-slot="{ weeks }">
          <Calendar.GridHeader v-slot="{ weekdays }">
            <Calendar.HeaderCell v-for="day in weekdays" :key="day.title" :title="day.title" class="text-xs text-muted">
              {{ day.label }}
            </Calendar.HeaderCell>
          </Calendar.GridHeader>
          <Calendar.GridBody>
            <tr v-for="(week, index) in weeks" :key="index">
              <Calendar.Cell
                v-for="day in week"
                :key="day.toString()"
                :date="day"
                class="rounded-lg! data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
              />
            </tr>
          </Calendar.GridBody>
        </Calendar.Grid>
      </Calendar>
    </DatePicker.Popover>
  </DatePicker>
</template>

<script setup lang="ts">
import { Calendar, DateField, DatePicker, Label } from '@rysinal/heroui-vue'
</script>
