<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Calendar, Description } from '@rysinal/heroui-vue'

const locale = ref('en-US')
onMounted(() => { locale.value = navigator.language })
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar :locale="locale" :weeks-in-month="6" aria-label="Event date">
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
    <Description class="text-center">Always shows 6 weeks per month to avoid layout shift when navigating</Description>
  </div>
</template>
