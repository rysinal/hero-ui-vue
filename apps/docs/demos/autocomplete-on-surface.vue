<script setup lang="ts">
import { Autocomplete, EmptyState, Label, ListBox, SearchField, Surface, useFilter } from '@rysinal/heroui-vue'
import { states } from './autocomplete-data'

const { contains } = useFilter({ sensitivity: 'base' })
</script>

<template>
  <Surface class="w-80 max-w-full rounded-3xl! p-6!">
    <Autocomplete class="w-full" variant="secondary">
      <Label>State</Label>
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
            <ListBox.Item v-for="item in states" :id="item.id" :key="item.id" :text-value="item.name">
              {{ item.name }}<ListBox.ItemIndicator />
            </ListBox.Item>
            <EmptyState v-if="!states.some(({ name }) => contains(name, inputValue))">No results found</EmptyState>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  </Surface>
</template>
