<template>
  <div class="flex w-full flex-col gap-4">
    <DateRangePicker
      :key="granularity"
      v-model="selected"
      :granularity="granularity"
      :hide-time-zone="hideTimeZone"
      :hour-cycle="hourCycle"
      :should-force-leading-zeros="forceZeros"
      class="w-max max-w-full"
      end-name="endDate"
      start-name="startDate"
    >
      <template #default="{ value }">
        <Label>Date range</Label>
        <DateField.Group>
          <DateField.InputContainer>
            <DateField.Input v-slot="{ segments }" slot="start">
              <DateField.Segment
                v-for="(segment, index) in segments"
                :key="index"
                :segment="segment"
              />
            </DateField.Input>
            <DateRangePicker.RangeSeparator />
            <DateField.Input v-slot="{ segments }" slot="end">
              <DateField.Segment
                v-for="(segment, index) in segments"
                :key="index"
                :segment="segment"
              />
            </DateField.Input>
          </DateField.InputContainer>
          <DateField.Suffix>
            <DateRangePicker.Trigger>
              <DateRangePicker.TriggerIndicator />
            </DateRangePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>
        <DateRangePicker.Popover class="flex w-full flex-col gap-3">
          <RangeCalendar aria-label="Trip dates" class="w-full">
            <RangeCalendar.Header>
              <RangeCalendar.YearPickerTrigger>
                <RangeCalendar.YearPickerTriggerHeading />
                <RangeCalendar.YearPickerTriggerIndicator />
              </RangeCalendar.YearPickerTrigger>
              <RangeCalendar.NavButton slot="previous" />
              <RangeCalendar.NavButton slot="next" />
            </RangeCalendar.Header>
            <RangeCalendar.Grid v-slot="{ weeks }">
              <RangeCalendar.GridHeader />
              <RangeCalendar.GridBody>
                <tr v-for="(week, index) in weeks" :key="index">
                  <RangeCalendar.Cell v-for="day in week" :key="day.toString()" :date="day" />
                </tr>
              </RangeCalendar.GridBody>
            </RangeCalendar.Grid>
            <RangeCalendar.YearPickerGrid>
              <RangeCalendar.YearPickerGridBody v-slot="{ years }">
                <RangeCalendar.YearPickerCell v-for="year in years" :key="year" :year="year" />
              </RangeCalendar.YearPickerGridBody>
            </RangeCalendar.YearPickerGrid>
          </RangeCalendar>
          <div v-if="timeGranularity" class="flex flex-col gap-3">
            <TimeField
              v-for="clock in clocks"
              :key="clock.part"
              :granularity="timeGranularity"
              :hide-time-zone="hideTimeZone"
              :hour-cycle="hourCycle"
              :model-value="getTime(clock.part)"
              :name="clock.name"
              :should-force-leading-zeros="forceZeros"
              class="w-full flex-row! flex-wrap items-center justify-between"
              @change="setTime(clock.part, $event)"
            >
              <Label>{{ clock.label }}</Label>
              <TimeField.Group variant="secondary">
                <TimeField.Input v-slot="{ segments }">
                  <TimeField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>
          </div>
          <span class="mt-1 text-xs text-muted">
            Selected: {{ value ? formatRange(value) : 'No date selected' }}
          </span>
        </DateRangePicker.Popover>
      </template>
    </DateRangePicker>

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
  DateField,
  DateRangePicker,
  Label,
  ListBox,
  RangeCalendar,
  Select,
  Separator,
  Switch,
  TimeField,
  type DateRange,
  type SelectKey,
  type TimeValue,
} from '@rysinal/heroui-vue'
import {
  DateFormatter,
  getLocalTimeZone,
  parseDate,
  parseZonedDateTime,
} from '@internationalized/date'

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

const locale = 'en-US'
const granularity = ref<Granularity>('minute')
const hourCycle = ref<HourCycle>(12)
const hideTimeZone = ref(false)
const forceZeros = ref(false)
const timeZone = ref('UTC')
const timeGranularity = computed(() => granularity.value === 'day' ? null : granularity.value)
const clocks = [
  { part: 'start', label: 'Start Time', name: 'startTime' },
  { part: 'end', label: 'End Time', name: 'endTime' },
] as const

const dateFormatter = computed(() => new DateFormatter(locale, {
  day: 'numeric',
  month: 'short',
  timeZone: timeZone.value,
  year: 'numeric',
}))

const formatRange = (range: DateRange) => {
  const zone = timeZone.value

  return dateFormatter.value.formatRange(range.start.toDate(zone), range.end.toDate(zone))
}

const defaultValue = computed<DateRange>(() =>
  granularity.value === 'day'
    ? { end: parseDate('2025-02-10'), start: parseDate('2025-02-03') }
    : {
        end: parseZonedDateTime(`2026-02-10T18:45:00[${timeZone.value}]`),
        start: parseZonedDateTime(`2026-02-03T08:45:00[${timeZone.value}]`),
      },
)
const selected = shallowRef<DateRange | null>(defaultValue.value)
watch(defaultValue, value => { selected.value = value })
// After SSR hydration, use the browser's local time zone.
onMounted(() => { timeZone.value = getLocalTimeZone() })

const getTime = (part: 'start' | 'end') => {
  const value = selected.value?.[part]
  return value && 'hour' in value ? value : null
}

const setTime = (part: 'start' | 'end', value: TimeValue | null) => {
  if (!selected.value || !value || !('day' in value)) return
  const next = { ...selected.value, [part]: value }
  if (next.start.compare(next.end) <= 0) selected.value = next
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
