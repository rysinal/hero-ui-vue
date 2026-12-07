<script setup lang="ts">
import { shallowRef } from 'vue'
import { Autocomplete, EmptyState, Label, ListBox, SearchField, useFilter } from '@rysinal/heroui-vue'
import { extendedStates } from './autocomplete-data'

const selected = shallowRef<(string | number)[]>(['california', 'texas'])
const { contains } = useFilter({ sensitivity: 'base' })
</script>

<template>
  <div class="space-y-2">
    <Autocomplete :value="selected" class="w-64 max-w-full" placeholder="Select states" selection-mode="multiple" @change="selected = Array.isArray($event) ? $event : []">
      <Label>States</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
          <SearchField variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input aria-label="Search states" placeholder="Search states..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <ListBox.Item v-for="item in extendedStates" :id="item.id" :key="item.id" :text-value="item.name">
              {{ item.name }}<ListBox.ItemIndicator />
            </ListBox.Item>
            <EmptyState v-if="!extendedStates.some(({ name }) => contains(name, inputValue))">No results found</EmptyState>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
    <p class="m-0! text-sm text-[color:var(--color-muted)]">Selected: {{ selected.join(', ') || 'None' }}</p>
  </div>
</template>
