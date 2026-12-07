<script setup lang="ts">
import { onMounted, ref, shallowRef } from 'vue'
import type { DateValue } from '@internationalized/date'
import { Calendar, Description } from '@rysinal/heroui-vue'

const dates = shallowRef<readonly DateValue[] | null>([])
const locale = ref('en-US')
onMounted(() => { locale.value = navigator.language })
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar v-model="dates" :locale="locale" aria-label="Event dates" selection-mode="multiple">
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
    <Description class="text-center">{{ dates?.length ? `${dates.length} date(s) selected` : 'Select multiple dates' }}</Description>
  </div>
</template>
