<template>
  <ComboBox class="w-[256px]">
    <Label>Country</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Search countries..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
        <template v-for="(region, index) in regions" :key="region">
          <Separator v-if="index > 0" is-decorative />
          <ListBoxSection :label="region">
            <Header>{{ region }}</Header>
            <ListBoxItem
              v-for="country in byRegion(region)"
              :key="country.id"
              :text-value="country.name"
              :value="country.id"
            >
              {{ country.name }}
              <ListBoxItemIndicator />
            </ListBoxItem>
          </ListBoxSection>
        </template>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>

<script setup lang="ts">
import {
  ComboBox,
  Header,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxItemIndicator,
  ListBoxSection,
  Separator,
} from '@rysinal/heroui-vue'
import { countries } from './combo-box-data'

const regions = [...new Set(countries.map((country) => country.region))]
const byRegion = (region: string) => countries.filter((country) => country.region === region)
</script>
