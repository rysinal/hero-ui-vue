<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RangeCalendar, Label, ListBox, Select } from '@rysinal/heroui-vue'

const days = ref(5)
const locale = ref('en-US')
onMounted(() => { locale.value = navigator.language })
const options = [1, 5, 7, 8, 10, 14, 21].map((count) => ({ id: String(count), name: `${count} day${count === 1 ? '' : 's'}` }))
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <Select :value="String(days)" class="w-40" @change="value => { if (value) days = Number(value) }">
      <Label>Visible days</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="option in options" :id="option.id" :key="option.id" :text-value="option.name">
            {{ option.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <RangeCalendar :key="days" :locale="locale" :visible-duration="{ days }" aria-label="Trip dates">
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
  </div>
</template>
