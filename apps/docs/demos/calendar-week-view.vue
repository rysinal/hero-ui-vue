<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Calendar, Label, ListBox, Select } from '@rysinal/heroui-vue'

const weeks = ref(1)
const locale = ref('en-US')
onMounted(() => { locale.value = navigator.language })
const options = [1, 2, 3, 4, 5, 6, 8].map((count) => ({ id: String(count), name: `${count} week${count === 1 ? '' : 's'}` }))
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <Select :value="String(weeks)" class="w-40" @change="value => { if (value) weeks = Number(value) }">
      <Label>Visible weeks</Label>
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
    <Calendar :locale="locale" :visible-duration="{ weeks }" aria-label="Week view">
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
  </div>
</template>
