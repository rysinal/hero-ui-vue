<template>
  <div class="flex flex-col gap-4">
    <DatePicker
      :key="granularity"
      v-model="selected"
      :granularity="granularity"
      :hide-time-zone="hideTimeZone"
      :hour-cycle="hourCycle"
      :should-force-leading-zeros="forceZeros"
      class="w-fit max-w-full"
      name="date"
    >
      <Label>Date and time</Label>
      <DateField.Group full-width>
        <DateField.InputContainer>
          <DateField.Input v-slot="{ segments }">
            <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
          </DateField.Input>
        </DateField.InputContainer>
        <DateField.Suffix>
          <DatePicker.Trigger>
            <DatePicker.TriggerIndicator />
          </DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <DatePicker.Popover class="flex flex-col gap-3">
        <Calendar aria-label="Event date">
          <Calendar.Header>
            <Calendar.YearPickerTrigger>
              <Calendar.YearPickerTriggerHeading />
              <Calendar.YearPickerTriggerIndicator />
            </Calendar.YearPickerTrigger>
            <Calendar.NavButton slot="previous" />
            <Calendar.NavButton slot="next" />
          </Calendar.Header>
          <Calendar.Grid v-slot="{ weeks }">
            <Calendar.GridHeader />
            <Calendar.GridBody>
              <tr v-for="(week, index) in weeks" :key="index">
                <Calendar.Cell v-for="day in week" :key="day.toString()" :date="day" />
              </tr>
            </Calendar.GridBody>
          </Calendar.Grid>
          <Calendar.YearPickerGrid>
            <Calendar.YearPickerGridBody v-slot="{ years }">
              <Calendar.YearPickerCell v-for="year in years" :key="year" :year="year" />
            </Calendar.YearPickerGridBody>
          </Calendar.YearPickerGrid>
        </Calendar>
        <TimeField
          v-if="timeGranularity"
          :granularity="timeGranularity"
          :hide-time-zone="hideTimeZone"
          :hour-cycle="hourCycle"
          :model-value="selected && 'hour' in selected ? selected : null"
          :should-force-leading-zeros="forceZeros"
          class="w-full flex-row! flex-wrap items-center justify-between"
          name="time"
          @change="setTime"
        >
          <Label>Time</Label>
          <TimeField.Group variant="secondary">
            <TimeField.Input v-slot="{ segments }">
              <TimeField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
            </TimeField.Input>
          </TimeField.Group>
        </TimeField>
      </DatePicker.Popover>
    </DatePicker>

    <Separator class="my-5" />
    <Label class="text-xs font-medium text-muted">Format Options</Label>
    <div class="flex flex-wrap gap-4">
      <Select :value="granularity" class="w-[120px]" variant="secondary" @change="onGranularity">
        <Label>Granularity</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item
              v-for="option in granularityOptions"
              :key="option.value"
              :text-value="option.label"
              :value="option.value"
            >
              {{ option.label }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>

      <Select :value="hourCycle" class="w-[120px]" variant="secondary" @change="onHourCycle">
        <Label>Hour cycle</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item
              v-for="option in hourCycleOptions"
              :key="option.value"
              :text-value="option.label"
              :value="option.value"
            >
              {{ option.label }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
    <div class="flex flex-col gap-2">
      <Switch v-model="hideTimeZone">
        <Switch.Content><Switch.Control><Switch.Thumb /></Switch.Control>Hide timezone</Switch.Content>
      </Switch>
      <Switch v-model="forceZeros">
        <Switch.Content><Switch.Control><Switch.Thumb /></Switch.Control>Force leading zeros</Switch.Content>
      </Switch>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from 'vue'
import {
  Calendar,
  DateField,
  DatePicker,
  Label,
  ListBox,
  Select,
  Separator,
  Switch,
  TimeField,
  type SelectKey,
  type TimeValue,
} from '@rysinal/heroui-vue'
import { getLocalTimeZone, parseDate, parseZonedDateTime, type DateValue } from '@internationalized/date'

type Granularity = 'day' | 'hour' | 'minute' | 'second'
type HourCycle = 12 | 24

const granularityOptions: { label: string; value: Granularity }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Hour', value: 'hour' },
  { label: 'Minute', value: 'minute' },
  { label: 'Second', value: 'second' },
]
const hourCycleOptions: { label: string; value: HourCycle }[] = [
  { label: '12-hour', value: 12 },
  { label: '24-hour', value: 24 },
]

const granularity = ref<Granularity>('minute')
const hourCycle = ref<HourCycle>(12)
const hideTimeZone = ref(false)
const forceZeros = ref(false)
const timeZone = ref('UTC')
const timeGranularity = computed(() => granularity.value === 'day' ? null : granularity.value)

const defaultValue = computed<DateValue>(() =>
  granularity.value === 'day'
    ? parseDate('2026-02-03')
    : parseZonedDateTime(`2026-02-03T08:45:00[${timeZone.value}]`),
)
const selected = shallowRef<DateValue | null>(defaultValue.value)
watch(defaultValue, value => { selected.value = value })
// After SSR hydration, use the browser's local time zone.
onMounted(() => { timeZone.value = getLocalTimeZone() })

const setTime = (value: TimeValue | null) => {
  if (value && 'day' in value) selected.value = value
}

type SelectChangeValue = SelectKey | SelectKey[] | null

const onGranularity = (value: SelectChangeValue) => {
  if (Array.isArray(value) || value == null) return
  granularity.value = String(value) as Granularity
}

const onHourCycle = (value: SelectChangeValue) => {
  if (Array.isArray(value) || value == null) return
  hourCycle.value = Number(value) as HourCycle
}
</script>
