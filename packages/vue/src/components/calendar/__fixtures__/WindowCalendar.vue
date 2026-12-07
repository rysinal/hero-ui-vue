<script setup lang="ts">
import { CalendarDate, type DateValue } from '@internationalized/date'
import { shallowRef } from 'vue'
import { Calendar, type CalendarVisibleDuration } from '../index'

defineProps<{ duration?: CalendarVisibleDuration; pageBehavior?: 'single' | 'visible'; weeksInMonth?: number }>()
const selected = shallowRef<readonly DateValue[] | null>([])
</script>

<template>
  <Calendar
    v-model="selected"
    :default-focused-value="new CalendarDate(2026, 12, 2)"
    :visible-duration="duration"
    :page-behavior="pageBehavior"
    :weeks-in-month="weeksInMonth"
    locale="en-GB"
    selection-mode="multiple"
  >
    <Calendar.Header>
      <Calendar.Heading />
      <Calendar.NavButton slot="previous" />
      <Calendar.NavButton slot="next" />
    </Calendar.Header>
    <Calendar.Grid v-slot="{ weeks }">
      <Calendar.GridHeader />
      <Calendar.GridBody>
        <tr v-for="(week, index) in weeks" :key="index">
          <Calendar.Cell v-for="date in week" :key="date.toString()" :date="date" />
        </tr>
      </Calendar.GridBody>
    </Calendar.Grid>
  </Calendar>
</template>
