<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RangeCalendar, Description } from '@rysinal/heroui-vue'

const locale = ref('en-US')
onMounted(() => { locale.value = navigator.language })
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar :locale="locale" :weeks-in-month="6" aria-label="Trip dates">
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
    <Description class="text-center">Always shows 6 weeks per month to avoid layout shift when navigating</Description>
  </div>
</template>
