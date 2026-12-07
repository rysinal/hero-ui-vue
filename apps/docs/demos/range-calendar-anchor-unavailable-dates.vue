<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getLocalTimeZone, today, type CalendarDate, type DateValue } from '@internationalized/date'
import { Description, RangeCalendar } from '@rysinal/heroui-vue'

const now = today(getLocalTimeZone())
const locale = ref('en-US')
onMounted(() => { locale.value = navigator.language })
const isDateUnavailable = (date: DateValue, anchor: CalendarDate | null) =>
  anchor !== null && Math.abs(date.compare(anchor)) > 7
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar :is-date-unavailable="isDateUnavailable" :locale="locale" :min-value="now" aria-label="Trip dates">
      <RangeCalendar.Header>
        <RangeCalendar.Heading />
        <RangeCalendar.NavButton slot="previous" />
        <RangeCalendar.NavButton slot="next" />
      </RangeCalendar.Header>
      <RangeCalendar.Grid v-slot="{ weeks }">
        <RangeCalendar.GridHeader />
        <RangeCalendar.GridBody>
          <tr v-for="(week, index) in weeks" :key="index">
            <RangeCalendar.Cell v-for="date in week" :key="date.toString()" :date="date" />
          </tr>
        </RangeCalendar.GridBody>
      </RangeCalendar.Grid>
    </RangeCalendar>
    <Description class="text-center">After selecting a start date, only dates within 7 days are available</Description>
  </div>
</template>
